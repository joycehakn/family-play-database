const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');

const memory=new Map();
const context={
  console,
  structuredClone:value=>JSON.parse(JSON.stringify(value)),
  localStorage:{getItem:key=>memory.get(key)||null,setItem:(key,value)=>memory.set(key,value)},
  items:[
    {id:'old-blocks',slug:'blocks',type:'toy',name:'木積木',brand:'',age:[12,72],skills:['精細動作'],photoPath:'family/blocks/photo.jpg',pair:['小車']},
    {id:'book-one',slug:'book-one',type:'book',name:'Brown Bear, Brown Bear, What Do You See?',book:{language:'英文'}}
  ],
  renderAll(){},
  TOY_METADATA_VERSION:1
};
context.window=context;
vm.createContext(context);
vm.runInContext(fs.readFileSync(require.resolve('../inventory-play-metadata-v4.js'),'utf8'),context);
vm.runInContext(fs.readFileSync(require.resolve('../home-inventory.js'),'utf8'),context);

const expected=['toys','books','rentalToys','storageLocations','playRecords','purchases','milestones','mediaAssets'];
assert.deepEqual(Array.from(context.HOME_INVENTORY_COLLECTIONS),expected);
const allToys=[...context.homeInventory.toys,...context.homeInventory.rentalToys];
assert.equal(allToys.filter(item=>['muffik','magformers','train-animals','ball-pit','ball-pit-balls-100','animals','puzzle','blocks','cups','dominoes'].includes(item.id)).length,10);
assert.equal(allToys.find(item=>item.id==='blocks').brand,'');
assert.equal(allToys.find(item=>item.id==='blocks').needsConfirmation,true);
assert.equal(allToys.find(item=>item.id==='blocks').photos[0].path,'family/blocks/photo.jpg');
assert.equal(allToys.find(item=>item.id==='magformers').series,'');
assert.equal(context.homeInventory.books.length,1);
assert.equal(context.INVENTORY_METADATA_VERSION,4);
const v2Ids=['toyroyal-flex-plus-7034-t','new-wis-nature-drawing-roll','tomica-panorama-case','plarail-animal-transport','disney-dream-railway-electrical-bridge','new-wis-m43884'];
assert.equal(allToys.filter(item=>v2Ids.includes(item.id)).length,6);
assert.equal(allToys.find(item=>item.id==='toyroyal-flex-plus-7034-t').model,'7034-T');
assert.equal(allToys.find(item=>item.id==='toyroyal-flex-plus-7034-t').age_min,18);
assert.equal(allToys.find(item=>item.id==='new-wis-m43884').verified_by_user,true);
assert.equal(allToys.find(item=>item.id==='plarail-animal-transport').confidence,'MEDIUM');
assert.equal(allToys.find(item=>item.id==='disney-dream-railway-electrical-bridge').needsConfirmation,true);
const v3Ids=['ed-inter-sound-blocks','handiroom-childrens-play-house-50-balls','swimava-p2-g1-s1'];
assert.equal(allToys.filter(item=>v3Ids.includes(item.id)).length,3);
assert.equal(allToys.find(item=>item.id==='ed-inter-sound-blocks').brand,'Ed.Inter');
assert.equal(allToys.find(item=>item.id==='handiroom-childrens-play-house-50-balls').model,'50 balls');
assert.equal(allToys.find(item=>item.id==='swimava-p2-g1-s1').model,'P2+G1+S1');
const completeIds=['qiaolianzh-happy-exploration-house','qiaolianzh-color-spirits-home','qiaolianzh-soft-book','qiaolianzh-life-flash-cards','qiaolianzh-ic-music-books-2','qiaolianzh-vehicle-puzzle','qiaolianzh-hand-puppets-2','qiaolianzh-ic-plate','qiaolianzh-fruit-inlay-game','qiaolianzh-color-matching-game','qiaolianzh-snack-sharing-game','qiaolianzh-ic-music-drum','qiaolianzh-maracas','qiaolianzh-stacking-game','qiaolianzh-bath-book'];
assert.equal(allToys.filter(item=>completeIds.includes(item.id)).length,15);
const explorationHouse=allToys.find(item=>item.id==='qiaolianzh-happy-exploration-house');
assert.equal(explorationHouse.purchase_price,180);
assert.equal(explorationHouse.purchase_platform,'Facebook');
assert.equal(explorationHouse.age_best,24);
assert.ok(explorationHouse.relatedToyIds.includes('ed-inter-sound-blocks'));
assert.ok(explorationHouse.relatedBookIds.includes('first-100-words-priddy'));
assert.equal(explorationHouse.purchase_proof_url.length,2);
assert.equal(explorationHouse.durationPlans[10].length,4);
assert.equal(explorationHouse.eng.length,5);
assert.ok(explorationHouse.observableGoals.length>=2);
for(const toy of allToys){
  assert.ok(Array.isArray(toy.relatedToyIds));
  assert.ok(Array.isArray(toy.relatedBookIds));
  assert.equal(Object.hasOwn(toy,'productName'),true);
  assert.equal(Object.hasOwn(toy,'purchasePrice'),true);
  assert.equal(Object.hasOwn(toy.storage,'room'),true);
  for(const field of ['official_name','manufacturer','subcategory','tags','abilities','play_types','english_keywords','age_min','age_max','confidence','verified_by_user','source','cover_image_url','official_image_url','box_photo_url','purchase_proof_url','purchase_price','purchase_currency','purchase_date','purchase_source','purchase_platform','purchase_type','condition_when_purchased','purchase_order_no','purchase_note','warranty_expire','shipping_fee','transaction_method','quantity','expected_lifetime','condition','storage_location','rotation_group','currently_available','notes','manual_url','official_url'])assert.equal(Object.hasOwn(toy,field),true,`${toy.id} missing ${field}`);
  for(const field of ['official_image_url','cover_image_url','box_photo_url','purchase_proof_url'])assert.equal(Array.isArray(toy[field]),true,`${toy.id} ${field} must be an array`);
}
const firstCount=allToys.length;
explorationHouse.purchase_proof_url.push('family/private/receipt.jpg');
context.upsertHomeAsset(explorationHouse);
context.migrateHomeInventory(context.items);
assert.equal(context.homeInventory.toys.length+context.homeInventory.rentalToys.length,firstCount);
assert.ok(context.homeInventory.toys.find(item=>item.id==='qiaolianzh-happy-exploration-house').purchase_proof_url.includes('family/private/receipt.jpg'));
assert.deepEqual(Array.from(context.getInventoryRecognitionImages({box_photo_url:['box-1','box-2'],purchase_proof_url:['proof'],official_image_url:['official'],cover_image_url:['cover']})),['box-1','box-2','proof','official','cover']);
console.log('home inventory tests: passed');
