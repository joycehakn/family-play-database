import { createClient } from 'npm:@supabase/supabase-js@2'

const cors={
  'Access-Control-Allow-Origin':'https://joycehakn.github.io',
  'Access-Control-Allow-Headers':'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods':'POST, OPTIONS'
}
const json=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,'Content-Type':'application/json'}})

const promptSchema={type:'object',additionalProperties:false,properties:{zh_prompts:{type:'array',minItems:10,maxItems:10,items:{type:'string'}},en_prompts:{type:'array',minItems:10,maxItems:10,items:{type:'string'}}},required:['zh_prompts','en_prompts']}
const identifySchema={
  type:'object',additionalProperties:false,
  properties:{
    name:{type:'string'},english_name:{type:'string'},description:{type:'string'},category:{type:'string'},
    min_age:{type:'integer',minimum:0,maximum:216},max_age:{type:'integer',minimum:0,maximum:216},
    skills:{type:'array',items:{type:'string'},maxItems:6},play_idea:{type:'string'},
    zh_prompts:{type:'array',minItems:10,maxItems:10,items:{type:'string'}},
    en_prompts:{type:'array',minItems:10,maxItems:10,items:{type:'string'}},
    pairings:{type:'array',items:{type:'string'},maxItems:6},safety_note:{type:'string'},
    age_plans:{type:'array',minItems:4,maxItems:4,items:{type:'string'}},
    confidence:{type:'string',enum:['high','medium','low']},needs_clarification:{type:'string'}
  },
  required:['name','english_name','description','category','min_age','max_age','skills','play_idea','zh_prompts','en_prompts','pairings','safety_note','age_plans','confidence','needs_clarification']
}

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
    if(action==='identify'&&!['owner','admin'].includes(member.role))return json({error:'只有管理員可以辨識並修改資料'},403)

    let instructions=''
    let parts:any[]=[]
    let schema:any
    if(action==='identify'){
      if(!body.photoPath?.startsWith(`${householdId}/`))return json({error:'照片路徑不正確'},400)
      const {data:signed,error:signedError}=await admin.storage.from('toy-photos').createSignedUrl(body.photoPath,120)
      if(signedError||!signed?.signedUrl)throw signedError||new Error('無法讀取照片')
      const photoResponse=await fetch(signed.signedUrl)
      if(!photoResponse.ok)throw new Error('無法下載照片')
      const photoBytes=new Uint8Array(await photoResponse.arrayBuffer())
      instructions=`你是謹慎的幼兒玩具資料整理助手。辨識照片中的主要玩具、童書或育兒用品，使用繁體中文。寶寶目前 ${Number(ageMonths)||16} 個月。若無法確認品牌或型號，使用一般品名，絕不可猜測品牌。提供適齡玩法與正確、簡短、自然、可直接對孩子說的中英文句子；中英文陣列須逐項對應，各 10 句。英文難度需適合家長對 ${Number(ageMonths)||16} 個月幼兒說。安全提醒必須保守，並提醒依產品標示及成人陪同。age_plans 依序對應 6–11、12–17、18–35、36–72 個月。description 與 play_idea 都要精簡。照片證據不足時在 needs_clarification 說明要使用者確認什麼。`
      parts=[{text:'請分析這張照片並建立可供家長確認的資料草稿。'},{inlineData:{mimeType:photoResponse.headers.get('content-type')||'image/jpeg',data:toBase64(photoBytes)}}]
      schema=identifySchema
    }else if(action==='prompts'){
      const toy=body.toy||{}
      instructions=`你是親子共玩語言助手。寶寶目前 ${Number(ageMonths)||16} 個月。針對指定玩具產生剛好 10 組全新的中英文陪玩短句。兩個陣列必須逐項互為自然對應翻譯。句子要短、口語、正向，適合家長直接說；包含描述動作、選擇、輪流、空間或感官詞彙，但不測驗、不施壓，也不提出不符合月齡或不安全的玩法。使用繁體中文。`
      parts=[{text:`玩具資料：${JSON.stringify(toy)}`}]
      schema=promptSchema
    }else return json({error:'未知的 AI 動作'},400)

    const apiKey=Deno.env.get('GEMINI_API_KEY')
    if(!apiKey)return json({error:'免費 AI 尚未完成啟用，請管理員設定 Gemini 金鑰'},503)
    const configuredModel=Deno.env.get('GEMINI_MODEL')
    const models=configuredModel?[configuredModel]:['gemini-3.5-flash','gemini-2.5-flash-lite-preview-09-2025']
    const requestBody=JSON.stringify({systemInstruction:{parts:[{text:instructions}]},contents:[{role:'user',parts}],generationConfig:{responseMimeType:'application/json',responseJsonSchema:schema,temperature:.3}})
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
    return json(JSON.parse(text))
  }catch(error){console.error(error);return json({error:error instanceof Error?error.message:'服務暫時無法使用'},500)}
})
