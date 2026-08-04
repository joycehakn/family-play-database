(function(){
const VERSION=5;
const KEY='fpd-home-inventory-v5';
const LEGACY_KEYS=['fpd-home-inventory-v4','fpd-home-inventory-v3','fpd-home-inventory-v2','fpd-home-inventory-v1'];
const COLLECTIONS=['toys','books','rentalToys','storageLocations','playRecords','purchases','milestones','mediaAssets'];
const clone=value=>structuredClone(value);
const blank=value=>value==null||value===''||(Array.isArray(value)&&!value.length)||(value&&typeof value==='object'&&!Array.isArray(value)&&!Object.keys(value).length);
const mergeMissing=(current,defaults)=>{const out={...(current||{})};Object.entries(defaults||{}).forEach(([key,value])=>{if(blank(out[key]))out[key]=clone(value);else if(value&&typeof value==='object'&&!Array.isArray(value)&&out[key]&&typeof out[key]==='object')out[key]=mergeMissing(out[key],value)});return out};
const confidenceLower=value=>{const normalized=String(value||'').toLowerCase();if(['high','medium','low'].includes(normalized))return normalized;if(value==='高'||Number(value)>=.85)return'high';if(value==='中'||Number(value)>=.55)return'medium';return'low'};
const confidenceUpper=value=>confidenceLower(value).toUpperCase();
const ownership=value=>['rental','租借','Toysub'].includes(value)?'rental':'owned';
const condition=value=>['new','used','gift','subscription','unknown'].includes(value)?value:'unknown';
const canonicalId=item=>item.assetId||item.slug||item.id;
const photoList=item=>{const result=[...(item.photos||[])];if(item.photoPath&&!result.some(x=>(x.path||x)===item.photoPath))result.push({type:'user',path:item.photoPath,source:'supabase'});for(const id of item.sourcePhotoIds||[])if(!result.some(x=>x.sourcePhotoId===id))result.push({type:'inventory',sourcePhotoId:id});return result};
const array=value=>Array.isArray(value)?[...value]:[];
const urlArray=value=>[...new Set((Array.isArray(value)?value:[value]).filter(Boolean))];

function normalizeToy(item={}){
  const persisted=item.book||{};
  const id=canonicalId(item),productName=item.productName||item.official_name||item.name||'待確認玩具';
  const ageMin=Object.hasOwn(item,'age_min')?item.age_min:(item.age?.[0]??6),ageMax=Object.hasOwn(item,'age_max')?item.age_max:(item.age?.[1]??72);
  const room=item.storage_location||item.storage?.room||item.storage?.location||item.storageLocation||'';
  const purchasePrice=item.purchase_price??item.purchasePrice??null,purchaseDate=item.purchase_date||item.purchaseDate||'';
  const officialName=item.official_name||productName,model=item.model||item.variant||item.productModel||'';
  const confidence=confidenceUpper(item.confidence||item.recognitionConfidence);
  return{
    id,official_name:officialName,brand:item.brand||'',series:item.series||'',model,manufacturer:item.manufacturer||'',category:item.category||'其他',subcategory:item.subcategory||'',
    tags:array(item.tags),abilities:array(item.abilities).length?array(item.abilities):array(item.skills),play_types:array(item.play_types),english_keywords:array(item.english_keywords),
    age_min:ageMin,age_max:ageMax,confidence,verified_by_user:!!item.verified_by_user,source:item.source||'',
    cover_image_url:urlArray(item.cover_image_url||persisted.cover_image_url),official_image_url:urlArray(item.official_image_url||persisted.official_image_url),box_photo_url:urlArray(item.box_photo_url||persisted.box_photo_url),purchase_proof_url:urlArray(item.purchase_proof_url||persisted.purchase_proof_url),
    purchase_price:purchasePrice,purchase_currency:item.purchase_currency||persisted.purchase_currency||'',purchase_date:purchaseDate,purchase_source:item.purchase_source||item.purchaseUrl||persisted.purchase_source||'',purchase_platform:item.purchase_platform||persisted.purchase_platform||'',purchase_type:item.purchase_type||persisted.purchase_type||'',condition_when_purchased:item.condition_when_purchased||persisted.condition_when_purchased||'',purchase_order_no:item.purchase_order_no||persisted.purchase_order_no||'',purchase_note:item.purchase_note||persisted.purchase_note||'',warranty_expire:item.warranty_expire||persisted.warranty_expire||'',shipping_fee:item.shipping_fee??persisted.shipping_fee??null,transaction_method:item.transaction_method||persisted.transaction_method||'',quantity:Number(item.quantity||persisted.quantity||1),quantity_note:item.quantity_note||persisted.quantity_note||'',expected_lifetime:item.expected_lifetime||persisted.expected_lifetime||'',condition:condition(item.condition||persisted.condition),
    storage_location:room,rotation_group:item.rotation_group||'',currently_available:item.currently_available!==false,
    notes:item.notes||item.rotation?.notes||'',manual_url:item.manual_url||'',official_url:item.official_url||'',
    productName,variant:model,ownership:ownership(item.ownership),purchaseDate,purchasePrice,purchaseUrl:item.purchaseUrl||'',
    storage:{room,container:item.storage?.container||'',childAccessible:item.storage?.childAccessible??true},
    rotation:{status:item.rotation?.status||'待整理',lastPlayedAt:item.rotation?.lastPlayedAt||'',playCount:Number(item.rotation?.playCount||0),lastDisplayedAt:item.rotation?.lastDisplayedAt||'',interestLevel:Number(item.rotation?.interestLevel||0),notes:item.rotation?.notes||''},
    age:[ageMin??6,ageMax??72],skills:array(item.skills).length?array(item.skills):array(item.abilities),observableGoals:array(item.observableGoals),preparation:array(item.preparation),durationPlans:clone(item.durationPlans||{}),cleanup:item.cleanup||'',
    relatedToyIds:array(item.relatedToyIds),relatedBookIds:array(item.relatedBookIds),pair_with:array(item.pair_with).length?array(item.pair_with):array(item.relatedToyIds),recommended_books:array(item.recommended_books),photos:photoList(item),image:clone(item.image||{}),needsConfirmation:item.needsConfirmation??!item.verified_by_user,
    recognitionConfidence:confidence.toLowerCase(),cloudId:item.cloudId||item.id,slug:id,type:'toy',name:productName,en:item.en||'',play:item.play||'',zh:array(item.zh),eng:array(item.eng),pair:[],safety:item.safety||'',agePlans:array(item.agePlans),
    basic_info:clone(item.basic_info||{}),purchase:clone(item.purchase||{}),development:clone(item.development||{}),age_best:item.age_best??item.development?.age_best??null,english_topics:array(item.english_topics),montessori_area:item.montessori_area||'',rotation_recommendation:item.rotation_recommendation||item.rotation?.recommendation||'',play_stage:item.play_stage||'',listing_image_urls:urlArray(item.listing_image_urls),activity_examples:array(item.activity_examples),development_goals:array(item.development_goals),
    photoPath:item.photoPath||'',mediaAssetIds:array(item.mediaAssetIds),imageCandidates:clone(item.imageCandidates||[]),brandCandidates:clone(item.brandCandidates||[]),visualFingerprint:clone(item.visualFingerprint||{}),inventory:clone(item.inventory||{}),sourcePhotoIds:array(item.sourcePhotoIds),createdBy:item.createdBy||'',cloud:!!item.cloud,toyMetadataVersion:item.toyMetadataVersion||window.TOY_METADATA_VERSION||1,
    book:{...clone(persisted),cover_image_url:urlArray(item.cover_image_url||persisted.cover_image_url),official_image_url:urlArray(item.official_image_url||persisted.official_image_url),box_photo_url:urlArray(item.box_photo_url||persisted.box_photo_url),purchase_proof_url:urlArray(item.purchase_proof_url||persisted.purchase_proof_url),purchase_currency:item.purchase_currency||persisted.purchase_currency||'',purchase_order_no:item.purchase_order_no||persisted.purchase_order_no||'',purchase_note:item.purchase_note||persisted.purchase_note||'',warranty_expire:item.warranty_expire||persisted.warranty_expire||''}
  };
}

function normalizeBook(item={}){const id=canonicalId(item);return{...clone(item),id,assetId:id,slug:id,cloudId:item.cloudId||item.id,type:'book',photos:photoList(item),mediaAssetIds:array(item.mediaAssetIds)}}

const BASE_FORMAL=[
  {id:'muffik',brand:'MUFFIK',official_name:'MUFFIK Sensory Orthopedic Mats',model:'基礎組',category:'感官',match:['muffik']},
  {id:'magformers',brand:'Magformers',official_name:'Magformers',category:'建構',match:['magformers','磁力片']},
  {id:'train-animals',brand:'巧連智',official_name:'IC 小火車動物語彙組',category:'認知',match:['ic小火車','巧連智火車','動物語彙']},
  {id:'ball-pit',official_name:'球池',category:'大動作',match:['球池']},
  {id:'ball-pit-balls-100',official_name:'球池球',model:'100 顆',category:'大動作',match:['球池球','100顆球']},
  {id:'animals',official_name:'動物公仔',category:'扮演',match:['動物公仔']},
  {id:'puzzle',official_name:'大顆粒拼圖',category:'認知',match:['大顆粒拼圖']},
  {id:'blocks',official_name:'木積木',category:'建構',match:['木積木']},
  {id:'cups',official_name:'疊疊杯',category:'建構',match:['疊疊杯']},
  {id:'dominoes',official_name:'骨牌組',category:'建構',match:['骨牌']}
].map(item=>({...item,confidence:'HIGH',verified_by_user:false,source:'photo_inventory',needsConfirmation:true}));

const METADATA_V2=[
  {id:'toyroyal-flex-plus-7034-t',official_name:'Toyroyal FLEX PLUS Marble Run Set',brand:'Toyroyal',series:'FLEX PLUS',model:'7034-T',category:'Construction',subcategory:'Marble Run',age_min:18,abilities:['cause_effect','spatial_reasoning','planning','problem_solving','fine_motor','hand_eye_coordination'],play_types:['independent','parent_child','construction','stem'],english_keywords:['track','bridge','ramp','ball','drop','spin','build','connect','higher','lower','fast','slow'],confidence:'HIGH',verified_by_user:true,source:'user_photo',match:['toyroyal','flexplus','7034-t','marblerun']},
  {id:'new-wis-nature-drawing-roll',official_name:'小牛津 彩繪創意塗鴉捲（自然主題）',brand:'小牛津 NEW WIS',category:'Art',subcategory:'Drawing',abilities:['creativity','fine_motor','color_recognition','pencil_control'],play_types:['art','parent_child'],english_keywords:['draw','circle','line','tree','flower','leaf','bird','color'],confidence:'HIGH',verified_by_user:true,source:'user_photo',match:['彩繪創意塗鴉捲','自然主題','塗鴉捲']},
  {id:'tomica-panorama-case',official_name:'Tomica Panorama Case',brand:'Takara Tomy',series:'Tomica',category:'Vehicle',subcategory:'Garage',abilities:['pretend_play','sorting','storytelling','vehicle_vocab'],play_types:['pretend','independent','parent_child'],english_keywords:['car','garage','parking','drive','go','stop','bus','ambulance','fire_truck'],confidence:'HIGH',verified_by_user:true,source:'user_photo',match:['tomicapanorama','panoramacase','tomica車庫']},
  {id:'plarail-animal-transport',official_name:'PlaRail 動物運輸組（官方名稱待確認）',brand:'Takara Tomy',series:'PlaRail',category:'Train',subcategory:'Animal',confidence:'MEDIUM',verified_by_user:true,source:'user_photo',needsConfirmation:true,match:['plarail動物','動物運輸組']},
  {id:'disney-dream-railway-electrical-bridge',official_name:'Disney Dream Railway Electrical Bridge Set（官方名稱待確認）',brand:'Takara Tomy',series:'Disney Dream Railway',category:'Train',subcategory:'Disney',confidence:'MEDIUM',verified_by_user:true,source:'user_photo',needsConfirmation:true,match:['disneydreamrailway','electricalbridge','夢幻鐵路']},
  {id:'new-wis-m43884',official_name:'小牛津 3D磁力積木',brand:'小牛津 NEW WIS',model:'M43884',category:'Construction',subcategory:'Magnetic Blocks',abilities:['spatial_reasoning','geometry','engineering','creativity','fine_motor'],play_types:['construction','stem','independent','parent_child'],english_keywords:['triangle','square','rectangle','cube','tower','roof','magnet','balance','strong','weak'],confidence:'HIGH',verified_by_user:true,source:'user_photo',match:['m43884','小牛津3d磁力積木','3d磁力積木']}
];

const METADATA_V3=[
  {id:'ed-inter-sound-blocks',official_name:'Ed.Inter Sound Blocks',brand:'Ed.Inter',category:'Construction',subcategory:'Sound Blocks',confidence:'HIGH',verified_by_user:true,source:'user_photo',match:['ed.intersoundblocks','ed inter sound blocks','音聲積木']},
  {id:'handiroom-childrens-play-house-50-balls',official_name:"HandiRoom Children's Play House（50 balls）",brand:'HandiRoom',model:'50 balls',category:'Gross Motor',subcategory:'Play House',confidence:'HIGH',verified_by_user:true,source:'user_photo',match:['handiroomchildren\'splayhouse','handiroomplayhouse','50balls']},
  {id:'swimava-p2-g1-s1',official_name:'Swimava P2+G1+S1',brand:'Swimava',model:'P2+G1+S1',category:'Gross Motor',subcategory:'Water Play',confidence:'HIGH',verified_by_user:true,source:'user_photo',match:['swimavap2+g1+s1','p2+g1+s1']}
];

const lower=value=>String(value||'').toLowerCase().replace(/\s+/g,'');
function applyFormalMetadata(toys,definitions){
  const list=[...toys],used=new Set();
  for(const formal of definitions){
    let index=list.findIndex((toy,i)=>!used.has(i)&&(toy.id===formal.id||(formal.match||[]).some(term=>lower(`${toy.official_name} ${toy.productName} ${toy.brand} ${toy.series} ${toy.model}`).includes(lower(term)))));
    if(index<0){list.push(normalizeToy({...formal,productName:formal.official_name,age:[formal.age_min??6,formal.age_max??72],skills:formal.abilities||[],play:'先讓孩子自由探索，再依月齡示範一個簡單玩法。',ownership:'owned',storage:{room:'',container:'',childAccessible:true}}));index=list.length-1}
    else{
      const existing=list[index],boxPhoto=[...new Set([...urlArray(existing.box_photo_url),...urlArray(formal.box_photo_url)])],purchaseProof=[...new Set([...urlArray(existing.purchase_proof_url),...urlArray(formal.purchase_proof_url)])];if(formal.source==='user_photo'&&existing.photoPath&&!boxPhoto.includes(existing.photoPath))boxPhoto.push(existing.photoPath);
      list[index]=normalizeToy({...existing,...formal,id:formal.id,slug:formal.id,assetId:formal.id,cloudId:existing.cloudId,productName:formal.official_name,box_photo_url:boxPhoto,purchase_proof_url:purchaseProof,photos:existing.photos,photoPath:existing.photoPath,image:existing.image,imageCandidates:existing.imageCandidates,inventory:existing.inventory,sourcePhotoIds:existing.sourcePhotoIds});
    }
    if(formal.confidence==='MEDIUM')list[index].needsConfirmation=true;
    used.add(index);
  }
  return list;
}
function formalize(toys){return applyFormalMetadata(applyFormalMetadata(applyFormalMetadata(applyFormalMetadata(toys,BASE_FORMAL),METADATA_V2),METADATA_V3),window.INVENTORY_METADATA_V4||[])}
function emptyInventory(){return{version:VERSION,toys:[],books:[],rentalToys:[],storageLocations:[],playRecords:[],purchases:[],milestones:[],mediaAssets:[]}}
function read(){for(const key of [KEY,...LEGACY_KEYS])try{const value=JSON.parse(localStorage.getItem(key)||'null');if(value)return value}catch{}return null}
function derive(inventory){const assets=[...inventory.toys,...inventory.rentalToys],locations=new Map((inventory.storageLocations||[]).map(x=>[x.id,x]));for(const asset of assets){const room=asset.storage_location||asset.storage?.room;if(!room)continue;const id=`room-${lower(room)}`,current=locations.get(id)||{id,room,containers:[]};if(asset.storage.container&&!current.containers.includes(asset.storage.container))current.containers.push(asset.storage.container);locations.set(id,current)}inventory.storageLocations=[...locations.values()];const recordIds=new Set((inventory.playRecords||[]).map(x=>x.id));for(const asset of assets)if(asset.rotation.lastPlayedAt&&asset.rotation.playCount){const id=`legacy-${asset.id}`;if(!recordIds.has(id))inventory.playRecords.push({id,toyId:asset.id,playedAt:asset.rotation.lastPlayedAt,count:asset.rotation.playCount,interestLevel:asset.rotation.interestLevel||0,notes:asset.rotation.notes||''})}return inventory}
function mergeCollection(saved,incoming){const map=new Map((incoming||[]).map(x=>[x.id,x]));for(const entry of saved||[])map.set(entry.id,mergeMissing(entry,map.get(entry.id)||{}));return[...map.values()]}
function project(inventory){return[...inventory.toys,...inventory.rentalToys].map(asset=>({...clone(asset),assetId:asset.id,id:asset.cloudId||asset.id,slug:asset.id,name:asset.productName,storage:{...asset.storage,location:asset.storage.room}})).concat(inventory.books.map(book=>({...clone(book),id:book.cloudId||book.id,slug:book.id,assetId:book.id})))}
function migrateHomeInventory(sourceItems=window.items||[],options={}){const previous=options.applyLocal===false?null:read(),base=emptyInventory(),normalized=sourceItems.map(item=>item.type==='book'||item.category==='書本'?normalizeBook(item):normalizeToy(item));base.books=normalized.filter(x=>x.type==='book');const toys=formalize(normalized.filter(x=>x.type!=='book'));base.toys=toys.filter(x=>x.ownership!=='rental');base.rentalToys=toys.filter(x=>x.ownership==='rental');let inventory=base;if(previous){inventory={...base,...previous,version:VERSION};for(const name of COLLECTIONS)inventory[name]=mergeCollection(previous[name],base[name]);inventory.toys=formalize(inventory.toys.map(normalizeToy));inventory.rentalToys=inventory.rentalToys.map(normalizeToy)}inventory=derive(inventory);window.homeInventory=inventory;localStorage.setItem(KEY,JSON.stringify(inventory));window.items=project(inventory);try{items=window.items}catch{}localStorage.setItem('fpd-home-inventory-version',String(VERSION));return inventory}
function upsertHomeAsset(item){const asset=normalizeToy(item),collection=asset.ownership==='rental'?'rentalToys':'toys',other=collection==='toys'?'rentalToys':'toys';window.homeInventory[other]=window.homeInventory[other].filter(x=>x.id!==asset.id);const index=window.homeInventory[collection].findIndex(x=>x.id===asset.id);if(index>=0)window.homeInventory[collection][index]=asset;else window.homeInventory[collection].push(asset);derive(window.homeInventory);localStorage.setItem(KEY,JSON.stringify(window.homeInventory));return asset}
function addPlayRecord(item,record){const toyId=canonicalId(item),entry={id:record.id||`play-${Date.now()}`,toyId,playedAt:record.playedAt||new Date().toISOString(),count:record.count||1,interestLevel:record.interestLevel||0,notes:record.notes||''};window.homeInventory.playRecords.push(entry);localStorage.setItem(KEY,JSON.stringify(window.homeInventory));return entry}
function restoreHomeInventory(value){if(!value||typeof value!=='object')return false;const inventory=emptyInventory();for(const name of COLLECTIONS)inventory[name]=Array.isArray(value[name])?clone(value[name]):[];window.homeInventory=derive(inventory);localStorage.setItem(KEY,JSON.stringify(window.homeInventory));window.items=project(window.homeInventory);try{items=window.items}catch{}return true}
function recognitionImages(item){return[...urlArray(item.box_photo_url),...urlArray(item.purchase_proof_url),...urlArray(item.official_image_url),...urlArray(item.cover_image_url)]}
function persistHomeInventory(){if(!window.homeInventory)return null;window.homeInventory.version=VERSION;localStorage.setItem(KEY,JSON.stringify(window.homeInventory));return window.homeInventory}
window.HOME_INVENTORY_VERSION=VERSION;window.INVENTORY_METADATA_VERSION=4;window.HOME_INVENTORY_COLLECTIONS=COLLECTIONS;window.INVENTORY_METADATA_V2=METADATA_V2;window.INVENTORY_METADATA_V3=METADATA_V3;window.migrateHomeInventory=migrateHomeInventory;window.upsertHomeAsset=upsertHomeAsset;window.addHomePlayRecord=addPlayRecord;window.restoreHomeInventory=restoreHomeInventory;window.persistHomeInventory=persistHomeInventory;window.projectHomeInventory=project;window.getInventoryRecognitionImages=recognitionImages;
migrateHomeInventory(typeof items!=='undefined'?items:[]);if(typeof renderAll==='function')renderAll();
})();
