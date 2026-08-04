(function(){
'use strict';
const VERSION=1,KEY='fpd-official-image-candidates-v1';
const GENERIC=/^(木積木|球池|小車|動物公仔|球池球|骨牌組|疊疊杯|大顆粒拼圖|玩具|繪本)$/i;
const STABLE_URL=/^https:\/\//i;
const FORBIDDEN=/(googleusercontent|gstatic|bing\.com\/images|pinterest|pinimg|[?&](expires|signature|token)=)/i;
const CATALOG={
  'toyroyal-flex-plus-7034-t':[{remoteImageUrl:'https://cdn-general.cybassets.com/s/files/35704/ckeditor/pictures/content_2a8704e9-e0bd-478a-9c67-b234c6f30942.jpg',sourcePageUrl:'https://www.royalstore.com.tw/products/tr7034-t',sourceName:'樂雅趣 RoyalStore',sourceType:'official_distributor',expected:{brand:'Toyroyal',model:'7034-T'},copyrightOwner:'Toyroyal',matchedFields:['brand','model','official_name'],conflicts:[],matchConfidence:'high',notes:'官方代理商商品頁明載 NO.7034-T；95 件組。'}],
  'tomica-panorama-case':[{remoteImageUrl:'https://takaratomymall.jp/img/goods/5/4904810820932_24a5339fde1f4dbdb8ffebbe9cf762bd.jpg',sourcePageUrl:'https://takaratomymall.jp/shop/g/g4904810820932/',sourceName:'Takara Tomy Mall',sourceType:'official_retailer',expected:{brand:'Takara Tomy',official_name:'Tomica Panorama Case'},copyrightOwner:'Takara Tomy',matchedFields:['brand','official_name','series'],conflicts:[],matchConfidence:'high',notes:'官方商城商品編號 4904810820932；Panorama Case。'}]
};
const clone=value=>JSON.parse(JSON.stringify(value));
const itemId=item=>item.assetId||item.slug||item.id;
const ownerType=item=>item.type==='book'||item.category==='書本'?'book':'toy';
const items=()=>window.getFamilyItems?.()||window.items||[];
const assets=item=>window.getMediaAssets?.(ownerType(item),itemId(item))||[];
function stableCandidate(candidate){return STABLE_URL.test(candidate.remoteImageUrl)&&STABLE_URL.test(candidate.sourcePageUrl)&&!FORBIDDEN.test(candidate.remoteImageUrl)}
function sufficientIdentity(item){
  if(ownerType(item)==='book')return!!((item.name||item.official_name)&&((item.book?.author||item.author)||(item.book?.isbn||item.isbn)));
  const name=item.official_name||item.productName||item.name||'',confirmed=!/待確認/.test(name);
  return confirmed&&!!item.brand&&!!(item.model||(!GENERIC.test(name)&&name.length>=8));
}
function currentTypes(item){const types=assets(item).map(asset=>asset.assetType);return types.length?[...new Set(types)]:['placeholder']}
function hasVerifiedOfficial(item){return assets(item).some(asset=>asset.assetType==='official_product_image'&&asset.verified&&asset.matchConfidence==='high'&&(asset.url||asset.storagePath))}
function hasUsablePrimary(item){const primary=window.getPrimaryDisplayAsset?.(item);return!!(primary&&(primary.url||primary.storagePath)&&primary.assetType!=='listing_image'&&!(primary.assetType==='official_product_image'&&!primary.verified))}
function missingReason(item){const name=item.official_name||item.productName||item.name||'';if(!item.brand&&ownerType(item)==='toy')return'缺品牌';if(GENERIC.test(name))return'商品名稱過於泛用';if(/待確認/.test(name)||item.needsConfirmation)return'官方名稱或版本待確認';if(ownerType(item)==='toy'&&!item.model&&!name)return'缺型號';return sufficientIdentity(item)?'尚未搜尋':'辨識資料不足'}
function getItemsMissingPrimaryImage(source=items()){
  return source.filter(item=>!hasVerifiedOfficial(item)&&(!hasUsablePrimary(item)||currentTypes(item).some(type=>['placeholder','listing_image','official_product_image'].includes(type)))).map(item=>({item,itemId:itemId(item),productName:item.official_name||item.productName||item.name||'',brand:item.brand||'',series:item.series||item.book?.series||'',model:item.model||item.variant||item.book?.isbn||'',existingImageTypes:currentTypes(item),hasSufficientIdentity:sufficientIdentity(item),searchStatus:'not_searched',searchResults:[],needsBoxPhoto:!sufficientIdentity(item),reason:missingReason(item)}));
}
function exact(value,expected){return String(value||'').trim().toLowerCase()===String(expected||'').trim().toLowerCase()}
function validateCandidate(item,candidate){
  const conflicts=[...(candidate.conflicts||[])],expected=candidate.expected||{};
  if(expected.brand&&!exact(item.brand,expected.brand))conflicts.push('品牌不同');
  if(expected.model&&!exact(item.model,expected.model))conflicts.push('型號不同');
  if(expected.official_name&&!exact(item.official_name||item.productName||item.name,expected.official_name))conflicts.push('正式商品名稱不同');
  if(!stableCandidate(candidate))conflicts.push('圖片 URL 無法穩定使用');
  return{...clone(candidate),itemId:itemId(item),conflicts:[...new Set(conflicts)],matchConfidence:conflicts.length?'low':candidate.matchConfidence};
}
function findOfficialMediaCandidates(item){if(!sufficientIdentity(item))return[];return(CATALOG[itemId(item)]||[]).map(candidate=>validateCandidate(item,candidate)).filter(candidate=>candidate.matchConfidence!=='low')}
function read(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch{return[]}}
function save(records){localStorage.setItem(KEY,JSON.stringify(records));return records}
function scanOfficialImages(source=items()){
  const records=getItemsMissingPrimaryImage(source).map(record=>{const found=findOfficialMediaCandidates(record.item);return{...record,item:undefined,searchStatus:found.length?'found':record.hasSufficientIdentity?'not_found':'needs_photo',searchResults:found,needsBoxPhoto:!record.hasSufficientIdentity};});
  save(records);return report(records);
}
function report(records=read()){return{records,scanned:records.length,high:records.filter(r=>r.searchResults.some(c=>c.matchConfidence==='high'&&!c.conflicts.length)).length,medium:records.filter(r=>r.searchResults.some(c=>c.matchConfidence==='medium')).length,notFound:records.filter(r=>!r.searchResults.length).length,needsPhoto:records.filter(r=>r.needsBoxPhoto).length}}
function shouldReplacePrimary(item){const primary=window.getPrimaryDisplayAsset?.(item);if(!primary)return true;if(primary.verifiedByUser)return false;if(['user_product_photo','user_box_photo'].includes(primary.assetType)&&item.preferredMediaSource!=='official')return false;return primary.assetType==='listing_image'||primary.assetType==='official_product_image'}
function acceptCandidate(item,candidate,{verifiedByUser=false}={}){
  const checked=validateCandidate(item,candidate);if(checked.matchConfidence!=='high'||checked.conflicts.length)throw new Error('只有無衝突的 High 候選可以確認');
  const makePrimary=shouldReplacePrimary(item);
  const result=window.addMediaAsset({ownerType:ownerType(item),ownerId:itemId(item),assetType:'official_product_image',url:checked.remoteImageUrl,storagePath:'',originalUrl:checked.remoteImageUrl,sourcePageUrl:checked.sourcePageUrl,sourceName:checked.sourceName,sourceType:checked.sourceType,matchConfidence:'high',recognitionConfidence:'high',verified:true,verifiedByUser,verifiedAt:new Date().toISOString(),copyrightOwner:checked.copyrightOwner||checked.sourceName,usageScope:'reference_only',hotlinked:true,isPrimary:makePrimary,title:'官方商品圖',altText:`${item.official_name||item.productName||item.name} 官方商品圖片`,metadata:{pipeline:'official-image-v1',matchedFields:checked.matchedFields,notes:checked.notes}}, {sync:true});
  if(makePrimary)window.setPrimaryMediaAsset?.(result.asset.id);return result;
}
function acceptAllHigh(){const records=read();let accepted=0;for(const record of records){const item=items().find(entry=>itemId(entry)===record.itemId),candidate=record.searchResults.find(entry=>entry.matchConfidence==='high'&&!entry.conflicts.length);if(item&&candidate){acceptCandidate(item,candidate);record.searchStatus='accepted';accepted++}}save(records);window.renderAll?.();return accepted}
function rejectCandidate(itemIdValue,url){const records=read(),record=records.find(entry=>entry.itemId===itemIdValue);if(record){record.searchResults=record.searchResults.filter(candidate=>candidate.remoteImageUrl!==url);record.searchStatus='rejected';save(records)}return report(records)}
const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function render(){const summary=document.getElementById('officialImageSummary'),root=document.getElementById('officialImageResults'),data=report();if(!summary||!root)return;summary.innerHTML=`<div class="official-summary"><span>掃描 <b>${data.scanned}</b></span><span>High <b>${data.high}</b></span><span>Medium <b>${data.medium}</b></span><span>找不到 <b>${data.notFound}</b></span><span>需補拍 <b>${data.needsPhoto}</b></span></div>`;root.innerHTML=data.records.map(record=>`<article class="official-result"><header><div><strong>${esc(record.productName)}</strong><small>${esc([record.brand,record.series,record.model].filter(Boolean).join(' · ')||'辨識資料不足')}</small></div><span class="official-status ${record.searchStatus}">${record.searchStatus==='found'?'找到候選':record.searchStatus==='accepted'?'已接受':record.searchStatus==='needs_photo'?'需補拍':record.searchStatus==='rejected'?'已拒絕':'找不到'}</span></header><dl><div><dt>ID</dt><dd>${esc(record.itemId)}</dd></div><div><dt>現有圖片</dt><dd>${esc(record.existingImageTypes.join('、'))}</dd></div><div><dt>判斷</dt><dd>${esc(record.reason)}</dd></div></dl>${record.searchResults.map(candidate=>`<div class="official-candidate"><img src="${esc(candidate.remoteImageUrl)}" alt="候選官方商品圖" loading="lazy" referrerpolicy="no-referrer"><div><b>${esc(candidate.sourceName)} · ${candidate.matchConfidence.toUpperCase()}</b><small>${esc(candidate.matchedFields.join('、'))}</small><a href="${esc(candidate.sourcePageUrl)}" target="_blank" rel="noopener noreferrer">查看官方來源 ↗</a></div><div><button type="button" data-accept-official="${esc(record.itemId)}" data-candidate-url="${esc(candidate.remoteImageUrl)}">確認候選</button><button type="button" data-reject-official="${esc(record.itemId)}" data-candidate-url="${esc(candidate.remoteImageUrl)}">拒絕</button></div></div>`).join('')}${record.needsBoxPhoto?'<p class="official-photo-help">建議補拍：盒裝正面、背面、型號區、條碼、配件清單與官方名稱標籤。</p>':''}</article>`).join('')||'<p class="inventory-empty">請先掃描缺圖項目。</p>'}
function init(){const dialog=document.getElementById('officialImageDialog'),button=document.getElementById('officialImageButton');if(!dialog||!button)return;button.addEventListener('click',()=>{render();dialog.showModal()});document.addEventListener('click',event=>{if(event.target.closest('[data-close-official-images]'))dialog.close();if(event.target.closest('[data-scan-official-images]')){scanOfficialImages();render()}if(event.target.closest('[data-accept-high]')){acceptAllHigh();render()}const accept=event.target.closest('[data-accept-official]'),reject=event.target.closest('[data-reject-official]');if(accept){const record=read().find(entry=>entry.itemId===accept.dataset.acceptOfficial),item=items().find(entry=>itemId(entry)===accept.dataset.acceptOfficial),candidate=record?.searchResults.find(entry=>entry.remoteImageUrl===accept.dataset.candidateUrl);if(item&&candidate){acceptCandidate(item,candidate,{verifiedByUser:true});record.searchStatus='accepted';save(read().map(entry=>entry.itemId===record.itemId?record:entry));window.renderAll?.();render()}}if(reject){rejectCandidate(reject.dataset.rejectOfficial,reject.dataset.candidateUrl);render()}})}
window.OFFICIAL_IMAGE_PIPELINE_VERSION=VERSION;window.getItemsMissingPrimaryImage=getItemsMissingPrimaryImage;window.findOfficialMediaCandidates=findOfficialMediaCandidates;window.scanOfficialImages=scanOfficialImages;window.getOfficialImageReport=report;window.acceptOfficialMediaCandidate=acceptCandidate;window.batchAcceptHighOfficialImages=acceptAllHigh;window.rejectOfficialMediaCandidate=rejectCandidate;
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
