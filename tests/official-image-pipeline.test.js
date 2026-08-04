const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const memory=new Map(),added=[];
const toyroyal={id:'toyroyal-flex-plus-7034-t',name:'Toyroyal FLEX PLUS Marble Run Set',official_name:'Toyroyal FLEX PLUS Marble Run Set',brand:'Toyroyal',model:'7034-T',type:'toy'};
const tomica={id:'tomica-panorama-case',name:'Tomica Panorama Case',official_name:'Tomica Panorama Case',brand:'Takara Tomy',series:'Tomica',type:'toy'};
const generic={id:'blocks',name:'木積木',official_name:'木積木',brand:'',type:'toy'};
const userPhoto={id:'user-photo-item',name:'Known Toy Full Name',official_name:'Known Toy Full Name',brand:'Known',model:'K1',type:'toy',preferredMediaSource:'user'};
const assets={
  'user-photo-item':[{id:'user-primary',ownerType:'toy',ownerId:'user-photo-item',assetType:'user_product_photo',url:'blob:user',verified:true,verifiedByUser:true,isPrimary:true}]
};
const context={console,structuredClone:value=>JSON.parse(JSON.stringify(value)),localStorage:{getItem:key=>memory.get(key)||null,setItem:(key,value)=>memory.set(key,value)},document:{readyState:'loading',addEventListener(){}},getFamilyItems:()=>[toyroyal,tomica,generic,userPhoto],getMediaAssets:(type,id)=>assets[id]||[],getPrimaryDisplayAsset:item=>(assets[item.id]||[]).find(asset=>asset.isPrimary)||null,addMediaAsset:value=>{const duplicate=(assets[value.ownerId]||[]).find(asset=>asset.originalUrl===value.originalUrl);if(duplicate)return{asset:duplicate,duplicate:true};const asset={id:`added-${added.length}`,...value};added.push(asset);(assets[value.ownerId]||=[]).push(asset);return{asset,duplicate:false}},setPrimaryMediaAsset:id=>{const owner=Object.keys(assets).find(key=>(assets[key]||[]).some(asset=>asset.id===id));for(const asset of assets[owner]||[])asset.isPrimary=asset.id===id},renderAll(){}};
context.window=context;vm.createContext(context);vm.runInContext(fs.readFileSync(require.resolve('../official-image-pipeline.js'),'utf8'),context);
assert.equal(context.findOfficialMediaCandidates(toyroyal).length,1);
assert.equal(context.findOfficialMediaCandidates(tomica).length,1);
assert.equal(context.findOfficialMediaCandidates(generic).length,0);
const scan=context.scanOfficialImages([toyroyal,tomica,generic,userPhoto]);
assert.equal(scan.high,2);
assert.equal(scan.needsPhoto,1);
const accepted=context.batchAcceptHighOfficialImages();
assert.equal(accepted,2);
assert.equal(added.every(asset=>asset.assetType==='official_product_image'&&asset.verified&&asset.hotlinked&&asset.usageScope==='reference_only'),true);
assert.equal(added.every(asset=>asset.isPrimary),true);
assert.equal((assets['user-photo-item']||[]).find(asset=>asset.id==='user-primary').isPrimary,true);
const again=context.batchAcceptHighOfficialImages();
assert.equal(again,2);
assert.equal(added.length,2);
assert.equal(context.findOfficialMediaCandidates({...toyroyal,model:'7035-T'}).length,0);
console.log('official image pipeline tests: passed');
