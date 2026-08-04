const SUPABASE_URL='https://ecpqjkyvsgkqwdizqczw.supabase.co';
const SUPABASE_KEY='sb_publishable_5d3SJuPgXl62axc0uB8I-w_A9b69r3y';
const db=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
const starterItems=items.map(item=>({...item,agePlans:agePlayPlans[item.id]}));
let cloud={session:null,household:null,role:null,members:[]};
const esc=value=>String(value??'').replace(/[&<>'"]/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));
const split=value=>String(value||'').split(/[,，\n]/).map(x=>x.trim()).filter(Boolean);
const urlList=value=>[...new Set((Array.isArray(value)?value:[value]).filter(Boolean))];
const toApp=row=>{const d=row.book_details||{};return{id:row.id,cloudId:row.id,name:d.official_name||d.productName||row.name,productName:d.official_name||d.productName||row.name,official_name:d.official_name||d.productName||row.name,brand:d.brand||'',series:d.series||'',model:d.model||d.variant||d.productModel||'',variant:d.model||d.variant||d.productModel||'',productModel:d.model||d.variant||d.productModel||'',manufacturer:d.manufacturer||'',category:row.category,subcategory:d.subcategory||'',tags:d.tags||[],abilities:d.abilities||row.skills||[],play_types:d.play_types||[],english_keywords:d.english_keywords||[],age_min:d.age_min??row.min_age,age_max:d.age_max??row.max_age,confidence:d.confidence||String(d.recognitionConfidence||'low').toUpperCase(),verified_by_user:!!d.verified_by_user,ownership:d.ownership||'owned',source:d.source||'',cover_image_url:d.cover_image_url||'',official_image_url:d.official_image_url||'',box_photo_url:d.box_photo_url||'',purchase_price:d.purchase_price??d.purchasePrice??null,purchase_date:d.purchase_date||d.purchaseDate||'',purchase_source:d.purchase_source||'',condition:d.condition||'unknown',storage_location:d.storage_location||d.storage?.room||'',rotation_group:d.rotation_group||'',currently_available:d.currently_available!==false,manual_url:d.manual_url||'',official_url:d.official_url||'',purchaseDate:d.purchase_date||d.purchaseDate||'',purchasePrice:d.purchase_price??d.purchasePrice??null,purchaseUrl:d.purchaseUrl||'',age:[d.age_min??row.min_age,d.age_max??row.max_age],skills:row.skills||[],play:row.play_idea,zh:row.zh_prompts||[],eng:row.en_prompts||[],pair:row.pairings||[],safety:row.safety_note,agePlans:row.age_plans||[],photoPath:row.photo_path,type:row.item_type||(row.category==='書本'?'book':'toy'),book:d,image:d.image||{},imageCandidates:d.imageCandidates||[],observableGoals:d.observableGoals||[],preparation:d.preparation||[],durationPlans:d.durationPlans||{},cleanup:d.cleanup||'',relatedToyIds:d.relatedToyIds||[],relatedBookIds:d.relatedBookIds||[],storage:d.storage||{},rotation:d.rotation||{},photos:d.photos||[],notes:d.notes||'',needsConfirmation:!!d.needsConfirmation,recognitionConfidence:d.recognitionConfidence||String(d.confidence||'low').toLowerCase(),toyMetadataVersion:d.toyMetadataVersion||0,storageLocation:d.storageLocation||'',visualFingerprint:d.visualFingerprint||{},inventory:d.inventory||{},sourcePhotoIds:d.sourcePhotoIds||[],createdBy:d.createdBy||'',cloud:true,slug:row.slug}};
const toRow=(item,householdId,userId)=>({household_id:householdId,slug:item.assetId||item.slug||item.id,name:item.official_name||item.productName||item.name,english_name:item.en||'',category:item.category||'其他',min_age:item.age_min??item.age?.[0]??6,max_age:item.age_max??item.age?.[1]??72,skills:item.skills||item.abilities||[],play_idea:item.play||'',zh_prompts:item.zh||[],en_prompts:item.eng||[],pairings:[],safety_note:item.safety||'',age_plans:item.agePlans||agePlayPlans[item.id]||[],item_type:item.type||'toy',book_details:{...(item.book||{}),image:item.image||{},imageCandidates:item.imageCandidates||[],brand:item.brand||'',series:item.series||'',variant:item.model||item.variant||item.productModel||'',productName:item.productName||item.name,storageLocation:item.storageLocation||item.book?.storageLocation||'',visualFingerprint:item.visualFingerprint||{},inventory:item.inventory||{},sourcePhotoIds:item.sourcePhotoIds||[],createdBy:item.createdBy||'',...(item.type!=='book'?{official_name:item.official_name||item.productName||item.name,model:item.model||item.variant||item.productModel||'',manufacturer:item.manufacturer||'',subcategory:item.subcategory||'',tags:item.tags||[],abilities:item.abilities||[],play_types:item.play_types||[],english_keywords:item.english_keywords||[],age_min:item.age_min??item.age?.[0]??6,age_max:item.age_max??item.age?.[1]??72,confidence:item.confidence||'LOW',verified_by_user:!!item.verified_by_user,cover_image_url:item.cover_image_url||'',official_image_url:item.official_image_url||'',box_photo_url:item.box_photo_url||'',purchase_price:item.purchase_price??item.purchasePrice??null,purchase_date:item.purchase_date||item.purchaseDate||'',purchase_source:item.purchase_source||'',condition:item.condition||'unknown',storage_location:item.storage_location||item.storage?.room||item.storage?.location||'',rotation_group:item.rotation_group||'',currently_available:item.currently_available!==false,manual_url:item.manual_url||'',official_url:item.official_url||'',observableGoals:item.observableGoals||[],preparation:item.preparation||[],durationPlans:item.durationPlans||{},cleanup:item.cleanup||'',relatedToyIds:item.relatedToyIds||[],relatedBookIds:item.relatedBookIds||[],storage:{...(item.storage||{}),room:item.storage_location||item.storage?.room||item.storage?.location||''},rotation:item.rotation||{},ownership:item.ownership||'owned',source:item.source||'',purchaseDate:item.purchaseDate||'',purchasePrice:item.purchasePrice??null,purchaseUrl:item.purchaseUrl||'',photos:item.photos||[],notes:item.notes||'',needsConfirmation:!!item.needsConfirmation,recognitionConfidence:item.recognitionConfidence||'low',toyMetadataVersion:item.toyMetadataVersion||window.TOY_METADATA_VERSION||1}:{})},created_by:userId,updated_by:userId});
const canEdit=()=>['owner','admin'].includes(cloud.role);

function updateCloudChrome(){
  const button=$('cloudButton');
  button.classList.toggle('online',!!cloud.household);
  button.textContent=cloud.household?'☁ 已同步':cloud.session?'☁ 設定家庭':'☁ 登入';
  $('addToyButton').hidden=!canEdit();
  $('addBookButton').hidden=!canEdit();
  document.querySelector('footer p').textContent=cloud.household?'小日子遊戲庫 · 已與家庭雲端同步':'小日子遊戲庫 · 未登入時資料與照片留在這台裝置';
}

async function initializeCloud(){
  const {data:{session}}=await db.auth.getSession();
  cloud.session=session;
  if(session) await loadHousehold();
  const urlInvite=new URLSearchParams(location.search).get('invite');
  if(urlInvite)localStorage.setItem('fpd-pending-invite',urlInvite);
  const invite=urlInvite||localStorage.getItem('fpd-pending-invite');
  if(invite&&session) await acceptInvite(invite);
  db.auth.onAuthStateChange(async(_event,next)=>{cloud.session=next;if(next)await loadHousehold();else{cloud.household=null;cloud.role=null;items=starterItems.map(x=>({...x}));renderAll()}updateCloudChrome()});
  updateCloudChrome();
}

async function loadHousehold(){
  const {data,error}=await db.from('household_members').select('household_id,role,households(id,name)').eq('user_id',cloud.session.user.id).limit(1);
  if(error)throw error;
  if(!data?.length){cloud.household=null;cloud.role=null;updateCloudChrome();return}
  cloud.household=data[0].households;cloud.role=data[0].role;
  await loadCloudToys();
  if(canEdit()&&await syncToyMetadataMigration())await loadCloudToys();
  if(canEdit()&&await syncRecognizedBooks())await loadCloudToys();
}

async function syncToyMetadataMigration(){
  const key=`fpd-cloud-home-inventory-${cloud.household.id}`,version=String(window.HOME_INVENTORY_VERSION||1);if(localStorage.getItem(key)===version)return false;
  for(const item of items.filter(x=>x.type!=='book')){const row=toRow(item,cloud.household.id,cloud.session.user.id);if(item.cloud){delete row.created_by;const {error}=await db.from('toys').update({...row,updated_at:new Date().toISOString()}).eq('id',item.id);if(error)throw error}else{const {error}=await db.from('toys').insert(row);if(error)throw error}}
  localStorage.setItem(key,version);return true;
}

async function syncRecognizedBooks(){
  const sources=(window.RECOGNIZED_BOOKS||[]).map(recognizedToItem).map(item=>{const image=window.VERIFIED_IMAGE_DATA?.[item.slug]||{};item.image={...emptyImage(),...image};item.imageCandidates=image.remoteUrl?[{...image}]:[];return item}),existingBySlug=new Map(items.map(item=>[item.slug||item.id,item]));
  const inserts=[],updates=[];
  for(const incoming of sources){const existing=existingBySlug.get(incoming.slug);if(!existing){inserts.push(toRow(incoming,cloud.household.id,cloud.session.user.id));continue}const merged=fillMissing(existing,incoming),needsImage=!!incoming.image?.remoteUrl&&!existing.book?.image?.remoteUrl;if(JSON.stringify(merged)!==JSON.stringify(existing)||needsImage){if(needsImage){merged.image=incoming.image;merged.imageCandidates=incoming.imageCandidates}const row=toRow(merged,cloud.household.id,cloud.session.user.id);delete row.created_by;updates.push({id:existing.id,row:{...row,updated_at:new Date().toISOString()}})}}
  if(inserts.length){const {error}=await db.from('toys').insert(inserts);if(error)throw error}
  for(const update of updates){const {error}=await db.from('toys').update(update.row).eq('id',update.id);if(error)throw error}
  if(inserts.length||updates.length)localStorage.setItem('fpd-cloud-books-import-version',window.RECOGNIZED_BOOKS_VERSION||'recognized-books-v1');
  return !!(inserts.length||updates.length);
}

async function loadCloudToys(){
  const {data,error}=await db.from('toys').select('*').eq('household_id',cloud.household.id).is('deleted_at',null).order('created_at');
  if(error)throw error;
  items=(data||[]).map(toApp);window.migrateToyMetadata?.(items,{applyLocal:false});window.migrateHomeInventory?.(items,{applyLocal:false});migrateImageMetadata();await cloudLoadMediaAssets();window.migrateMediaAssets?.(items);if(canEdit())await cloudSyncMediaAssets();
  agePlayPlans && data?.forEach(row=>{agePlayPlans[row.id]=row.age_plans?.length?row.age_plans:['','','','']});
  localStorage.setItem('fpd-cloud-cache',JSON.stringify(items));
  renderAll();updateCloudChrome();
}

async function createFamily(name){
  const {data,error}=await db.rpc('create_household',{household_name:name||'我們家的遊戲庫'});if(error)throw error;
  cloud.household={id:data,name:name||'我們家的遊戲庫'};cloud.role='owner';
  const rows=starterItems.map(item=>toRow(item,data,cloud.session.user.id));
  const {error:seedError}=await db.from('toys').insert(rows);if(seedError)throw seedError;
  await loadCloudToys();
}

async function sendMagicLink(email){
  const {error}=await db.auth.signInWithOtp({email,options:{emailRedirectTo:'https://joycehakn.github.io/family-play-database/'}});if(error)throw error;
}

async function signInWithGoogle(){
  const {error}=await db.auth.signInWithOAuth({provider:'google',options:{redirectTo:'https://joycehakn.github.io/family-play-database/'}});if(error)throw error;
}

async function acceptInvite(token){
  const {error}=await db.rpc('accept_household_invite',{invite_token:token});if(error){alert('邀請連結無效、已過期，或登入信箱與受邀信箱不同。');return}
  localStorage.removeItem('fpd-pending-invite');history.replaceState({},'',location.pathname);await loadHousehold();alert('已加入家庭遊戲庫，資料會自動同步。');
}

function renderCloudDialog(){
  const root=$('cloudContent');
  if(!cloud.session){root.innerHTML=`<button class="detail-close" data-close-cloud>×</button><p class="eyebrow">FAMILY CLOUD</p><h2>登入並同步</h2><p>使用 Google 登入，可在手機、電腦和平板同時同步，不需要重複寄登入信。</p><button class="google-button" type="button" data-google-login><span>G</span> 使用 Google 帳號登入</button><div class="login-divider"><span>或使用 Email 登入信</span></div><form id="loginForm"><label>Email</label><input name="email" type="email" required autocomplete="email" placeholder="你的 Email"><button class="primary-button">寄送登入信</button></form><p class="sync-note">只有登入且受邀的家庭成員能看見私人資料與照片。</p>`;return}
  if(!cloud.household){root.innerHTML=`<button class="detail-close" data-close-cloud>×</button><p class="eyebrow">FIRST SETUP</p><h2>建立家庭資料庫</h2><p>第一次設定會把目前 13 筆玩具範例複製到你的私人雲端。</p><form id="familyForm"><label>家庭資料庫名稱</label><input name="name" required value="我們家的遊戲庫"><button class="primary-button">建立並開始同步</button></form><div class="cloud-actions"><button class="secondary-button" data-signout>登出</button></div>`;return}
  root.innerHTML=`<button class="detail-close" data-close-cloud>×</button><p class="eyebrow">SYNCED</p><h2>${esc(cloud.household.name)}</h2><div class="cloud-status">● 已同步 · ${esc(cloud.session.user.email)} · ${cloud.role==='owner'?'擁有者':cloud.role==='admin'?'管理員':'唯讀成員'}</div>${cloud.role==='owner'?`<form id="inviteForm"><h3>邀請家庭成員</h3><label>對方 Email</label><input name="email" type="email" required><label>權限</label><select name="role"><option value="admin">管理員（可增刪修改）</option><option value="viewer">唯讀（只能查看）</option></select><button class="primary-button">產生邀請連結</button></form><div id="inviteResult"></div>`:''}<div class="cloud-actions"><button class="secondary-button" data-refresh-cloud>立即重新同步</button><button class="secondary-button" data-signout>登出</button></div><p class="sync-note">玩具文字與照片存放於私人 Supabase 空間，未登入的人無法讀取。</p>`;
}

function showToyForm(item,options={}){
  if(!canEdit())return;
  const isEdit=!!item;
  const type=item?.type||options.type||'toy',isBook=type==='book',book=item?.book||{};
  const common=`<div class="prompt-pair"><label>最小月齡<input name="minAge" type="number" min="0" max="216" value="${item?.age?.[0]??6}"></label><label>最大月齡<input name="maxAge" type="number" min="0" max="216" value="${item?.age?.[1]??72}"></label></div><label>可搭配玩具（逗號分隔）</label><input name="pair" value="${esc(item?.pair?.join('，'))}"><label>可用英文句型（每行或逗號分隔）</label><textarea name="eng" rows="5">${esc(item?.eng?.join('\n'))}</textarea>`;
  const bookFields=`<label>語言</label><select name="language">${['中文','英文','中英對照','英文／中英對照','中英雙語','其他'].map(x=>`<option ${book.language===x?'selected':''}>${x}</option>`).join('')}</select><label>主題（逗號分隔）</label><input name="topics" value="${esc((book.topics||[]).join('，'))}">${common}<label>共讀方式</label><textarea name="readingMethod" rows="4">${esc(book.readingMethod)}</textarea><label>孩子目前興趣</label><textarea name="currentInterest" rows="3">${esc(book.currentInterest)}</textarea><label class="check-label"><input name="kidsRead" type="checkbox" ${book.kidsRead?'checked':''}> KidsRead 點讀書</label>`;
  const relationChecks=(name,list,selected)=>`<div class="relation-checks">${list.map(x=>`<label><input type="checkbox" name="${name}" value="${esc(x.id)}" ${(selected||[]).includes(x.id)?'checked':''}> ${esc(x.name)}</label>`).join('')}</div>`;
  const toyFields=`<label>分類</label><select name="category">${[...categories.filter(x=>!['全部','書本'].includes(x)),'其他'].map(x=>`<option ${item?.category===x?'selected':''}>${x}</option>`).join('')}</select>${common}<label>發展能力（逗號分隔）</label><input name="skills" value="${esc(item?.skills?.join('，'))}"><label>可觀察發展目標（每行一項）</label><textarea name="observableGoals" rows="4">${esc(item?.observableGoals?.join('\n'))}</textarea><label>準備物品（每行一項）</label><textarea name="preparation" rows="3">${esc(item?.preparation?.join('\n'))}</textarea><label>玩法簡介</label><textarea name="play" rows="3">${esc(item?.play)}</textarea><label>收拾方式</label><textarea name="cleanup" rows="3">${esc(item?.cleanup)}</textarea><div class="prompt-pair"><label>收納位置<input name="storageLocation" value="${esc(item?.storage?.location)}"></label><label>收納容器<input name="storageContainer" value="${esc(item?.storage?.container)}"></label></div><label class="check-label"><input name="childAccessible" type="checkbox" ${item?.storage?.childAccessible?'checked':''}> 讓孩子自行取用</label><label>輪替狀態</label><select name="rotationStatus">${window.TOY_ROTATION_STATUSES.map(x=>`<option ${item?.rotation?.status===x?'selected':''}>${x}</option>`).join('')}</select><label>興趣程度</label><select name="interestLevel">${[0,1,2,3,4,5].map(n=>`<option value="${n}" ${Number(item?.rotation?.interestLevel||0)===n?'selected':''}>${n?`${n} 顆星`:'尚未評分'}</option>`).join('')}</select><label>輪替備註</label><input name="rotationNotes" value="${esc(item?.rotation?.notes)}"><fieldset><legend>相關玩具</legend>${relationChecks('relatedToyIds',items.filter(x=>x.type!=='book'&&x.id!==item?.id),item?.relatedToyIds)}</fieldset><fieldset><legend>相關繪本</legend>${relationChecks('relatedBookIds',items.filter(x=>x.type==='book'),item?.relatedBookIds)}</fieldset><label>中文陪玩句（每行或逗號分隔）</label><textarea name="zh" rows="5">${esc(item?.zh?.join('\n'))}</textarea><label>安全提醒</label><textarea name="safety" rows="3">${esc(item?.safety)}</textarea>`;
  $('toyFormContent').innerHTML=`<button class="detail-close" data-close-toy>×</button><p class="eyebrow">${isBook?'BOOK LIBRARY':options.aiDraft?'AI DRAFT':isEdit?'EDIT ITEM':'NEW ITEM'}</p><h2>${isBook?(isEdit?'修改書籍':'新增一本書'):options.aiDraft?'確認 AI 辨識結果':isEdit?'修改玩具':'新增玩具'}</h2>${options.aiDraft?`<div class="ai-draft-note"><strong>照片辨識已完成</strong><span>請檢查資料；按下儲存後才會更新資料庫。</span></div>`:''}<form id="toyForm" data-id="${isEdit?item.id:''}" data-type="${type}"><label>${isBook?'書名':'中文名稱'}</label><input name="name" required value="${esc(item?.name)}"><label>${isBook?'英文書名（選填）':'英文名稱'}</label><input name="en" value="${esc(item?.en)}">${isBook?bookFields:toyFields}<button class="primary-button">儲存並同步</button>${isEdit?'<button class="danger-button" type="button" data-delete-toy>從資料庫移除</button>':''}</form>`;
  $('toyDialog').showModal();
}

async function saveToy(form){
  const f=new FormData(form),existing=items.find(x=>x.id===form.dataset.id);
  const isBook=form.dataset.type==='book';
  const item={...existing,type:isBook?'book':'toy',name:f.get('name').trim(),en:f.get('en').trim(),category:isBook?'書本':f.get('category'),age:[Number(f.get('minAge')),Number(f.get('maxAge'))],skills:isBook?['共讀']:split(f.get('skills')),play:isBook?f.get('readingMethod').trim():f.get('play').trim(),zh:isBook?(existing?.zh||[]):split(f.get('zh')),eng:split(f.get('eng')),pair:split(f.get('pair')),safety:isBook?'共讀時留意書頁破損與尖銳邊緣。':f.get('safety').trim(),book:isBook?{...(existing?.book||{}),language:f.get('language'),topics:split(f.get('topics')),readingPromptsEn:split(f.get('eng')),relatedToyIds:split(f.get('pair')),readingMethod:f.get('readingMethod').trim(),currentInterest:f.get('currentInterest').trim(),kidsRead:f.get('kidsRead')==='on'}:{},slug:existing?.slug||`${isBook?'book':'item'}-${Date.now()}`,agePlans:existing?agePlayPlans[existing.id]:['','','','']};
  if(!isBook)Object.assign(item,{observableGoals:split(f.get('observableGoals')),preparation:split(f.get('preparation')),cleanup:f.get('cleanup').trim(),relatedToyIds:f.getAll('relatedToyIds'),relatedBookIds:f.getAll('relatedBookIds'),storage:{...(existing?.storage||{}),location:f.get('storageLocation').trim(),container:f.get('storageContainer').trim(),childAccessible:f.get('childAccessible')==='on'},rotation:{...(existing?.rotation||{}),status:f.get('rotationStatus'),interestLevel:Number(f.get('interestLevel')),notes:f.get('rotationNotes').trim()}});
  if(!isBook){window.persistToyMetadata?.(item);if(existing)Object.assign(existing,item)}
  const row=toRow(item,cloud.household.id,cloud.session.user.id);
  let error;if(existing){delete row.created_by;({error}=await db.from('toys').update({...row,updated_at:new Date().toISOString()}).eq('id',existing.id))}else({error}=await db.from('toys').insert(row));
  if(error)throw error;await loadCloudToys();$('toyDialog').close();
}

async function deleteToy(id){if(!confirm('要把這個項目從家庭資料庫移除嗎？'))return;const {error}=await db.from('toys').update({deleted_at:new Date().toISOString(),updated_by:cloud.session.user.id}).eq('id',id);if(error)throw error;await loadCloudToys();$('toyDialog').close();$('detailDialog').close()}

window.cloudPhotoUrl=async item=>{if(!cloud.household||!item.photoPath)return null;const {data}=await db.storage.from('toy-photos').createSignedUrl(item.photoPath,3600);return data?.signedUrl||null};
window.cloudUploadPhoto=async(id,blob)=>{if(!canEdit())throw new Error('read only');const item=items.find(x=>x.id===id),path=`${cloud.household.id}/${id}/photo.jpg`;const {error}=await db.storage.from('toy-photos').upload(path,blob,{contentType:'image/jpeg',upsert:true});if(error)throw error;const {error:updateError}=await db.from('toys').update({photo_path:path,updated_by:cloud.session.user.id,updated_at:new Date().toISOString()}).eq('id',id);if(updateError)throw updateError;item.photoPath=path;window.addMediaAsset?.({ownerType:item.type==='book'?'book':'toy',ownerId:item.assetId||item.slug||item.id,assetType:'user_product_photo',storagePath:path,mimeType:'image/jpeg',fileName:'photo.jpg',fileSize:blob.size,title:'家庭實拍',altText:`${item.name} 家庭實拍`,sourceType:'user_upload',sourceName:'家庭上傳',matchConfidence:'high',recognitionConfidence:'high',verified:true,verifiedByUser:true,verifiedAt:new Date().toISOString(),visibility:'private',usageScope:'family_private',metadata:{migratedFrom:'cloudUploadPhoto',bucket:'toy-photos'}})};
async function invokeToyAI(action,payload){
  if(!cloud.session||!cloud.household)throw new Error('請先登入家庭雲端');
  const {data,error}=await db.functions.invoke('ai-toy-assistant',{body:{action,householdId:cloud.household.id,...payload}});
  if(error)throw new Error(error.message||'AI 服務暫時無法使用');
  if(data?.error)throw new Error(data.error);
  return data;
}
window.cloudIdentifyToy=async(id,ageMonths)=>{
  if(!canEdit())throw new Error('只有管理員可以更新玩具資料');
  const item=items.find(x=>x.id===id);if(!item?.photoPath)throw new Error('找不到剛上傳的照片');
  const draft=await invokeToyAI('identify',{photoPath:item.photoPath,ageMonths});
  const merged={...item,name:draft.name||item.name,en:draft.english_name||item.en,category:draft.category||item.category,age:[draft.min_age??item.age[0],draft.max_age??item.age[1]],skills:draft.skills||item.skills,play:draft.play_idea||draft.description||item.play,zh:draft.zh_prompts||item.zh,eng:draft.en_prompts||item.eng,pair:draft.pairings||item.pair,safety:draft.safety_note||item.safety,agePlans:draft.age_plans||item.agePlans};
  showToyForm(merged,{aiDraft:true,note:draft.needs_clarification||''});
};
window.cloudGeneratePrompts=async(item,ageMonths)=>invokeToyAI('prompts',{toy:{name:item.name,english_name:item.en,category:item.category,skills:item.skills,play_idea:item.play,safety_note:item.safety},ageMonths});
window.cloudSavePrompts=async(id,zh,eng)=>{if(!canEdit())return;const {error}=await db.from('toys').update({zh_prompts:zh,en_prompts:eng,updated_by:cloud.session.user.id,updated_at:new Date().toISOString()}).eq('id',id);if(error)throw error;const item=items.find(x=>x.id===id);if(item){item.zh=zh;item.eng=eng}};
window.cloudRemovePhoto=async id=>{if(!canEdit())throw new Error('read only');const item=items.find(x=>x.id===id);if(item?.photoPath)await db.storage.from('toy-photos').remove([item.photoPath]);await db.from('toys').update({photo_path:null,updated_by:cloud.session.user.id}).eq('id',id);if(item)item.photoPath=null};
window.cloudSaveImageMetadata=async item=>{if(!canEdit()||!item?.cloud)return;const details=toRow(item,cloud.household.id,cloud.session.user.id).book_details;const {error}=await db.from('toys').update({book_details:details,updated_by:cloud.session.user.id,updated_at:new Date().toISOString()}).eq('id',item.id);if(error)console.error('image metadata sync failed',error)};
window.cloudSaveToyMetadata=async item=>{if(!canEdit()||!item?.cloud)return;const row=toRow(item,cloud.household.id,cloud.session.user.id);delete row.created_by;const {error}=await db.from('toys').update({...row,updated_at:new Date().toISOString()}).eq('id',item.id);if(error)console.error('toy metadata sync failed',error)};
window.cloudInventoryAnalyze=async(photo,blob,ageMonths)=>{if(!canEdit())throw new Error('只有管理員可以執行照片盤點');const path=`${cloud.household.id}/imports/${photo.uploadId}.jpg`,{error}=await db.storage.from('toy-photos').upload(path,blob,{contentType:'image/jpeg',upsert:true});if(error)throw error;photo.cloudPath=path;return invokeToyAI('inventory',{photoPath:path,photoId:photo.uploadId,ageMonths})};
window.cloudSaveInventoryBatch=async batch=>{if(!canEdit())return;const {error}=await db.from('photo_import_batches').upsert({id:batch.id,household_id:cloud.household.id,user_id:cloud.session.user.id,status:batch.status,image_count:batch.photoIds.length,result_json:batch});if(error){console.warn('photo import cloud sync unavailable',error.message);return}const rows=batch.candidates.map(record=>({id:record.id,batch_id:batch.id,household_id:cloud.household.id,entity_type:record.candidate.entityType,candidate_json:record.candidate,duplicate_score:record.duplicateCandidates[0]?.score||0,duplicate_item_id:record.duplicateCandidates[0]?.itemId||null,decision:record.decision}));if(rows.length){const {error:candidateError}=await db.from('photo_import_candidates').upsert(rows);if(candidateError)console.warn('candidate cloud sync unavailable',candidateError.message)}};
window.cloudSyncPhotoInventory=async inventory=>{if(!canEdit())return;for(const batch of inventory.batches.slice(0,1))await window.cloudSaveInventoryBatch?.(batch)};
window.cloudImportCandidate=async item=>{if(!canEdit())throw new Error('只有管理員可以加入資料庫');const row=toRow(item,cloud.household.id,cloud.session.user.id),{data,error}=await db.from('toys').insert(row).select('*').single();if(error)throw error;const imported=toApp(data);items.push(imported);window.migrateHomeInventory?.(items,{applyLocal:false});renderAll();return imported};
window.cloudUpdateInventoryObservation=async(item,observation)=>{if(!canEdit())return;const sourcePhotoId=observation.sourcePhotoIds?.[0]||null,photoPath=sourcePhotoId?`${cloud.household.id}/imports/${sourcePhotoId}.jpg`:item.photoPath;if(sourcePhotoId){item.box_photo_url=urlList(item.box_photo_url);if(!item.box_photo_url.includes(photoPath))item.box_photo_url.push(photoPath);item.book={...(item.book||{}),box_photo_url:item.box_photo_url}}const details=toRow(item,cloud.household.id,cloud.session.user.id).book_details;const {error}=await db.from('toys').update({book_details:details,photo_path:photoPath,updated_by:cloud.session.user.id,updated_at:new Date().toISOString()}).eq('id',item.id);if(error)throw error;if(photoPath)item.photoPath=photoPath;window.upsertHomeAsset?.(item);const {error:observationError}=await db.from('inventory_observations').insert({id:observation.id,household_id:cloud.household.id,item_type:observation.itemType,item_id:item.id,source_photo_id:sourcePhotoId,observed_at:observation.observedAt,storage_location:observation.storageLocation||null,metadata:observation.metadata||{}});if(observationError)console.warn('observation cloud sync unavailable',observationError.message)};

const mediaToRow=asset=>({id:asset.id,household_id:cloud.household.id,owner_type:asset.ownerType,owner_id:asset.ownerId,asset_type:asset.assetType,url:asset.url||null,storage_path:asset.storagePath||null,thumbnail_url:asset.thumbnailUrl||null,mime_type:asset.mimeType||null,file_name:asset.fileName||null,file_size:asset.fileSize,width:asset.width,height:asset.height,duration_seconds:asset.durationSeconds,title:asset.title||null,description:asset.description||null,alt_text:asset.altText||null,source_type:asset.sourceType,source_name:asset.sourceName||null,source_page_url:asset.sourcePageUrl||null,original_url:asset.originalUrl||null,match_confidence:asset.matchConfidence,recognition_confidence:asset.recognitionConfidence,verified:asset.verified,verified_by_user:asset.verifiedByUser,verified_at:asset.verifiedAt||null,copyright_owner:asset.copyrightOwner||null,usage_scope:asset.usageScope,hotlinked:asset.hotlinked,visibility:asset.visibility,checksum:asset.checksum||null,perceptual_hash:asset.perceptualHash||null,is_primary:asset.isPrimary,display_order:asset.displayOrder,metadata:asset.metadata||{},created_by:cloud.session.user.id,updated_by:cloud.session.user.id,updated_at:new Date().toISOString()});
const mediaFromRow=row=>window.normalizeMediaAsset?.(row)||row;
async function cloudLoadMediaAssets(){if(!cloud.household||!window.replaceMediaAssets)return;const {data,error}=await db.from('media_assets').select('*').eq('household_id',cloud.household.id).is('deleted_at',null).order('display_order');if(error){if(error.code==='42P01')console.warn('media_assets migration 尚未部署');else throw error;return}window.replaceMediaAssets(data.map(mediaFromRow),{merge:true})}
async function cloudSyncMediaAssets(){if(!cloud.household||!window.getAllMediaAssets)return;const key=`fpd-cloud-media-assets-${cloud.household.id}`,version=String(window.MEDIA_ASSET_VERSION||1);if(localStorage.getItem(key)===version)return;const rows=window.getAllMediaAssets().map(mediaToRow);if(rows.length){const {error}=await db.from('media_assets').upsert(rows,{onConflict:'id'});if(error){if(error.code==='42P01'){console.warn('media_assets migration 尚未部署');return}throw error}}localStorage.setItem(key,version)}
window.cloudCanEdit=canEdit;
window.cloudSaveMediaAsset=async asset=>{if(!canEdit()||!cloud.household)return;const {error}=await db.from('media_assets').upsert(mediaToRow(asset),{onConflict:'id'});if(error)throw error};
window.cloudSetPrimaryMediaAsset=async asset=>{if(!canEdit())return;await db.from('media_assets').update({is_primary:false,updated_by:cloud.session.user.id}).eq('household_id',cloud.household.id).eq('owner_type',asset.ownerType).eq('owner_id',asset.ownerId);await window.cloudSaveMediaAsset(asset)};
window.cloudUploadMediaAsset=async(asset,blob)=>{if(!canEdit())throw new Error('只有管理員可以上傳媒體');const extension=(asset.fileName?.split('.').pop()||blob.type.split('/').pop()||'bin').replace(/[^a-z0-9]/gi,''),path=`${cloud.household.id}/${asset.ownerType}/${asset.ownerId}/${asset.assetType}-${asset.id}.${extension}`,{error}=await db.storage.from('family-media-private').upload(path,blob,{contentType:asset.mimeType,upsert:false});if(error)throw error;return{...asset,storagePath:path,url:'',hotlinked:false}};
window.cloudMediaAssetUrl=async asset=>{if(!asset.storagePath)return asset.url||'';const legacy=['photoPath','photos','box_photo_url'].includes(asset.metadata?.migratedFrom),bucket=asset.metadata?.bucket||(legacy?'toy-photos':'family-media-private'),{data,error}=await db.storage.from(bucket).createSignedUrl(asset.storagePath,3600);if(error)return'';return data?.signedUrl||''};
window.cloudDeleteMediaAsset=async asset=>{if(!canEdit())return;if(asset.storagePath){const legacy=['photoPath','photos','box_photo_url','cloudUploadPhoto'].includes(asset.metadata?.migratedFrom),bucket=asset.metadata?.bucket||(legacy?'toy-photos':'family-media-private');await db.storage.from(bucket).remove([asset.storagePath])}await db.from('media_assets').update({deleted_at:new Date().toISOString(),updated_by:cloud.session.user.id}).eq('id',asset.id)};

$('cloudButton').addEventListener('click',()=>{renderCloudDialog();$('cloudDialog').showModal()});
$('addToyButton').addEventListener('click',()=>showToyForm(null));
$('addBookButton').addEventListener('click',()=>showToyForm(null,{type:'book'}));
document.addEventListener('click',e=>{if(e.target.closest('[data-close-cloud]'))$('cloudDialog').close();if(e.target.closest('[data-close-toy]'))$('toyDialog').close();if(e.target.closest('[data-refresh-cloud]'))loadCloudToys();if(e.target.closest('[data-signout]'))db.auth.signOut();});
document.addEventListener('click',async e=>{if(!e.target.closest('[data-google-login]'))return;try{await signInWithGoogle()}catch(error){alert(`Google 登入無法啟動：${error.message}`)}});
document.addEventListener('submit',async e=>{try{if(e.target.id==='loginForm'){e.preventDefault();await sendMagicLink(new FormData(e.target).get('email'));e.target.innerHTML='<p class="cloud-status">登入信已寄出，請到信箱點擊連結。</p>'}if(e.target.id==='familyForm'){e.preventDefault();await createFamily(new FormData(e.target).get('name'));renderCloudDialog()}if(e.target.id==='inviteForm'){e.preventDefault();const f=new FormData(e.target),{data,error}=await db.rpc('create_household_invite',{target_household:cloud.household.id,target_email:f.get('email'),target_role:f.get('role')});if(error)throw error;const url=`${location.origin}${location.pathname}?invite=${data}`;$('inviteResult').innerHTML=`<div class="invite-result">把這個連結傳給對方：<br><a href="${url}">${url}</a><button class="secondary-button" type="button" data-copy-invite="${url}">複製連結</button></div>`}if(e.target.id==='toyForm'){e.preventDefault();await saveToy(e.target)}}catch(error){alert(`無法完成：${error.message}`)}});
document.addEventListener('click',async e=>{const copy=e.target.closest('[data-copy-invite]');if(copy){await navigator.clipboard.writeText(copy.dataset.copyInvite);copy.textContent='已複製'}const del=e.target.closest('[data-delete-toy]');if(del)await deleteToy(del.closest('form').dataset.id)});
document.addEventListener('click',e=>{const detail=e.target.closest('[data-detail]');if(!detail||!canEdit())return;setTimeout(()=>{const section=$('detailContent').querySelector('.photo-editor');if(section&&!section.querySelector('.toy-admin-actions'))section.insertAdjacentHTML('afterend',`<div class="toy-admin-actions"><button type="button" data-edit-current="${detail.dataset.detail}">修改資料</button></div>`)},0)});
document.addEventListener('click',e=>{const edit=e.target.closest('[data-edit-current]');if(edit)showToyForm(items.find(x=>x.id===edit.dataset.editCurrent))});
initializeCloud().catch(error=>{console.error(error);updateCloudChrome()});
