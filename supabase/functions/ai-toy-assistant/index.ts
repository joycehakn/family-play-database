import { createClient } from 'npm:@supabase/supabase-js@2'

const cors={
  'Access-Control-Allow-Origin':'https://joycehakn.github.io',
  'Access-Control-Allow-Headers':'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods':'POST, OPTIONS'
}
const json=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,'Content-Type':'application/json'}})

const promptSchema={type:'object',additionalProperties:false,properties:{zh_prompts:{type:'array',minItems:5,maxItems:5,items:{type:'string'}},en_prompts:{type:'array',minItems:5,maxItems:5,items:{type:'string'}}},required:['zh_prompts','en_prompts']}
const identifySchema={
  type:'object',additionalProperties:false,
  properties:{
    name:{type:'string'},english_name:{type:'string'},description:{type:'string'},category:{type:'string'},
    min_age:{type:'integer',minimum:0,maximum:216},max_age:{type:'integer',minimum:0,maximum:216},
    skills:{type:'array',items:{type:'string'},maxItems:6},play_idea:{type:'string'},
    zh_prompts:{type:'array',minItems:5,maxItems:5,items:{type:'string'}},
    en_prompts:{type:'array',minItems:5,maxItems:5,items:{type:'string'}},
    pairings:{type:'array',items:{type:'string'},maxItems:6},safety_note:{type:'string'},
    age_plans:{type:'array',minItems:4,maxItems:4,items:{type:'string'}},
    confidence:{type:'string',enum:['high','medium','low']},needs_clarification:{type:'string'}
  },
  required:['name','english_name','description','category','min_age','max_age','skills','play_idea','zh_prompts','en_prompts','pairings','safety_note','age_plans','confidence','needs_clarification']
}
const inventoryItemSchema={type:'object',additionalProperties:false,properties:{temporaryId:{type:'string'},entityType:{type:'string',enum:['book','toy','unknown']},visibleTitle:{type:'string'},possibleTitle:{type:'string'},brand:{type:'string'},author:{type:'string'},series:{type:'string'},productModel:{type:'string'},language:{type:'string'},category:{type:'string'},visibleText:{type:'array',items:{type:'string'},maxItems:12},visualDescription:{type:'string'},boundingBox:{type:'object',additionalProperties:false,properties:{x:{type:'number',minimum:0,maximum:1},y:{type:'number',minimum:0,maximum:1},width:{type:'number',minimum:0,maximum:1},height:{type:'number',minimum:0,maximum:1}},required:['x','y','width','height']},recognitionConfidence:{type:'number',minimum:0,maximum:1},notes:{type:'string'},requiresCloserPhoto:{type:'boolean'}},required:['temporaryId','entityType','visibleTitle','possibleTitle','brand','author','series','productModel','language','category','visibleText','visualDescription','boundingBox','recognitionConfidence','notes','requiresCloserPhoto']}
const inventorySchema={type:'object',additionalProperties:false,properties:{photoId:{type:'string'},sceneType:{type:'string',enum:['bookshelf','toy-shelf','single-item','mixed']},privacyWarnings:{type:'array',items:{type:'string'},maxItems:8},detectedItems:{type:'array',items:inventoryItemSchema,maxItems:40}},required:['photoId','sceneType','privacyWarnings','detectedItems']}

function toBase64(bytes:Uint8Array){
  let binary=''
  for(let i=0;i<bytes.length;i+=32768)binary+=String.fromCharCode(...bytes.subarray(i,i+32768))
  return btoa(binary)
}

Deno.serve(async req=>{
  if(req.method==='OPTIONS')return new Response('ok',{headers:cors})
  if(req.method!=='POST')return json({error:'Method not allowed'},405)
  try{
    const auth=req.headers.get('Authorization')||''
    const supabaseUrl=Deno.env.get('SUPABASE_URL')!
    const anon=Deno.env.get('SUPABASE_ANON_KEY')!
    const service=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const client=createClient(supabaseUrl,anon,{global:{headers:{Authorization:auth}}})
    const admin=createClient(supabaseUrl,service)
    const {data:{user},error:userError}=await client.auth.getUser()
    if(userError||!user)return json({error:'請先登入'},401)

    const body=await req.json()
    const {action,householdId,ageMonths}=body
    const {data:member}=await admin.from('household_members').select('role').eq('household_id',householdId).eq('user_id',user.id).maybeSingle()
    if(!member)return json({error:'你不是這個家庭資料庫的成員'},403)
    if(['identify','inventory'].includes(action)&&!['owner','admin'].includes(member.role))return json({error:'只有管理員可以辨識並修改資料'},403)

    let instructions=''
    let parts:any[]=[]
    let schema:any
    if(action==='identify'||action==='inventory'){
      if(!body.photoPath?.startsWith(`${householdId}/`))return json({error:'照片路徑不正確'},400)
      const {data:signed,error:signedError}=await admin.storage.from('toy-photos').createSignedUrl(body.photoPath,120)
      if(signedError||!signed?.signedUrl)throw signedError||new Error('無法讀取照片')
      const photoResponse=await fetch(signed.signedUrl)
      if(!photoResponse.ok)throw new Error('無法下載照片')
      const photoBytes=new Uint8Array(await photoResponse.arrayBuffer())
      if(action==='inventory'){
        instructions=`你是嚴格的家庭書籍與玩具照片盤點助手。使用繁體中文，只根據照片清楚可見的證據辨識每一件商品。可以處理書櫃、玩具櫃、混合場景或單品近照。禁止猜 ISBN、看不清楚的作者、出版社、品牌或型號；不確定時留空並降低 recognitionConfidence。不得把人、家具、收納箱當成商品。同一照片中的同一物品只回傳一次。boundingBox 使用 0 到 1 的相對座標。若書脊、封面、品牌或型號不夠清楚，requiresCloserPhoto 設為 true。若可能看見人臉、姓名、地址、帳單、證件、信件或 QR code，只在 privacyWarnings 提醒，不要把這些資訊抄入 visibleText，也不得建立人物資料。photoId 必須原樣回傳。`
        parts=[{text:`photoId: ${body.photoId}\n請只輸出 JSON，格式為 {"photoId":"","sceneType":"single-item","privacyWarnings":[],"detectedItems":[{"temporaryId":"","entityType":"toy","visibleTitle":"","possibleTitle":"","brand":"","author":"","series":"","productModel":"","language":"","category":"","visibleText":[],"visualDescription":"","boundingBox":{"x":0,"y":0,"width":1,"height":1},"recognitionConfidence":0.8,"notes":"","requiresCloserPhoto":false}]} 。sceneType 只能是 bookshelf、toy-shelf、single-item、mixed；entityType 只能是 book、toy、unknown。`},{inlineData:{mimeType:photoResponse.headers.get('content-type')||'image/jpeg',data:toBase64(photoBytes)}}]
        schema=inventorySchema
      }else{
        instructions=`你是謹慎的幼兒玩具資料整理助手。辨識照片中的主要玩具、童書或育兒用品，使用繁體中文。寶寶目前 ${Number(ageMonths)||16} 個月。若無法確認品牌或型號，使用一般品名，絕不可猜測品牌。提供適齡玩法與正確、簡短、自然、可直接對孩子說的中英文句子；中英文陣列須逐項對應，各 5 句。英文難度需適合家長對 ${Number(ageMonths)||16} 個月幼兒說。安全提醒必須保守，並提醒依產品標示及成人陪同。age_plans 依序對應 6–11、12–17、18–35、36–72 個月。description 與 play_idea 都要精簡。照片證據不足時在 needs_clarification 說明要使用者確認什麼。`
        parts=[{text:'請分析這張照片並建立可供家長確認的資料草稿。'},{inlineData:{mimeType:photoResponse.headers.get('content-type')||'image/jpeg',data:toBase64(photoBytes)}}]
        schema=identifySchema
      }
    }else if(action==='prompts'){
      const toy=body.toy||{}
      instructions=`你是親子共玩語言助手。寶寶目前 ${Number(ageMonths)||16} 個月。針對指定玩具產生剛好 5 組全新的中英文陪玩短句。兩個陣列必須逐項互為自然對應翻譯。句子要短、口語、正向，適合家長直接說；包含描述動作、選擇、輪流、空間或感官詞彙，但不測驗、不施壓，也不提出不符合月齡或不安全的玩法。使用繁體中文。`
      parts=[{text:`玩具資料：${JSON.stringify(toy)}`}]
      schema=promptSchema
    }else return json({error:'未知的 AI 動作'},400)

    const apiKey=Deno.env.get('GEMINI_API_KEY')
    if(!apiKey)return json({error:'免費 AI 尚未完成啟用，請管理員設定 Gemini 金鑰'},503)
    const configuredModel=Deno.env.get('GEMINI_MODEL')
    const models=configuredModel?[configuredModel]:['gemini-3.5-flash','gemini-2.5-flash-lite-preview-09-2025']
    // Gemini may reject large, deeply nested structured-output schemas. Inventory
    // uses JSON mode plus server-side normalization; smaller actions keep strict schemas.
    const generationConfig:any={responseMimeType:'application/json',temperature:.3}
    if(action!=='inventory')generationConfig.responseJsonSchema=schema
    const requestBody=JSON.stringify({systemInstruction:{parts:[{text:instructions}]},contents:[{role:'user',parts}],generationConfig})
    let response:Response|undefined
    let result:any
    for(const model of models){
      response=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,{method:'POST',headers:{'x-goog-api-key':apiKey,'Content-Type':'application/json'},body:requestBody})
      result=await response.json()
      if(response.ok)break
      console.error({model,status:response.status,error:result?.error})
      if(![429,503].includes(response.status))break
    }
    if(!response?.ok){
      const busy=[429,503].includes(response?.status||0)
      return json({error:busy?'免費 AI 目前使用人數較多，請稍後再試。':`Gemini 無法完成：${result?.error?.message||'請稍後再試'}`})
    }
    const text=(result.candidates?.[0]?.content?.parts||[]).map((part:any)=>part.text||'').join('')
    if(!text)throw new Error('AI 沒有回傳內容')
    const parsed=JSON.parse(text)
    if(action==='inventory'){
      const clamp=(value:unknown,fallback=0)=>Math.max(0,Math.min(1,Number.isFinite(Number(value))?Number(value):fallback))
      const allowedScene=['bookshelf','toy-shelf','single-item','mixed']
      const allowedEntity=['book','toy','unknown']
      const detectedItems=Array.isArray(parsed?.detectedItems)?parsed.detectedItems.slice(0,40).map((item:any,index:number)=>{
        const box=item?.boundingBox||{}
        return {
          temporaryId:String(item?.temporaryId||`item-${index+1}`),
          entityType:allowedEntity.includes(item?.entityType)?item.entityType:'unknown',
          visibleTitle:String(item?.visibleTitle||''),possibleTitle:String(item?.possibleTitle||''),
          brand:String(item?.brand||''),author:String(item?.author||''),series:String(item?.series||''),
          productModel:String(item?.productModel||''),language:String(item?.language||''),category:String(item?.category||''),
          visibleText:Array.isArray(item?.visibleText)?item.visibleText.slice(0,12).map(String):[],
          visualDescription:String(item?.visualDescription||''),
          boundingBox:{x:clamp(box.x),y:clamp(box.y),width:clamp(box.width,1),height:clamp(box.height,1)},
          recognitionConfidence:clamp(item?.recognitionConfidence),notes:String(item?.notes||''),
          requiresCloserPhoto:Boolean(item?.requiresCloserPhoto)
        }
      }):[]
      return json({photoId:String(parsed?.photoId||body.photoId||''),sceneType:allowedScene.includes(parsed?.sceneType)?parsed.sceneType:'single-item',privacyWarnings:Array.isArray(parsed?.privacyWarnings)?parsed.privacyWarnings.slice(0,8).map(String):[],detectedItems})
    }
    return json(parsed)
  }catch(error){console.error(error);return json({error:error instanceof Error?error.message:'服務暫時無法使用'},500)}
})
