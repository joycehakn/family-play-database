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
vm.runInContext(fs.readFileSync(require.resolve('../home-inventory.js'),'utf8'),context);

const expected=['toys','books','rentalToys','storageLocations','playRecords','purchases','milestones'];
assert.deepEqual(Array.from(context.HOME_INVENTORY_COLLECTIONS),expected);
const allToys=[...context.homeInventory.toys,...context.homeInventory.rentalToys];
assert.equal(allToys.filter(item=>['muffik','magformers','train-animals','ball-pit','ball-pit-balls-100','animals','puzzle','blocks','cups','dominoes'].includes(item.id)).length,10);
assert.equal(allToys.find(item=>item.id==='blocks').brand,'');
assert.equal(allToys.find(item=>item.id==='blocks').needsConfirmation,true);
assert.equal(allToys.find(item=>item.id==='blocks').photos[0].path,'family/blocks/photo.jpg');
assert.equal(allToys.find(item=>item.id==='magformers').series,'');
assert.equal(context.homeInventory.books.length,1);
for(const toy of allToys){
  assert.ok(Array.isArray(toy.relatedToyIds));
  assert.ok(Array.isArray(toy.relatedBookIds));
  assert.equal(Object.hasOwn(toy,'productName'),true);
  assert.equal(Object.hasOwn(toy,'purchasePrice'),true);
  assert.equal(Object.hasOwn(toy.storage,'room'),true);
}
console.log('home inventory tests: passed');
