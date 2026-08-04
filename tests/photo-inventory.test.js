const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const node=()=>({addEventListener(){},querySelector(){return null},querySelectorAll(){return[]},closest(){return null},insertAdjacentHTML(){},showModal(){},close(){},style:{},dataset:{},classList:{toggle(){}},value:'strict',checked:false,hidden:false,disabled:false,innerHTML:''});
const elements=new Map(),document={body:node(),getElementById(id){if(!elements.has(id))elements.set(id,node());return elements.get(id)},addEventListener(){},createElement(){return node()}};
const storage=new Map(),localStorage={getItem:key=>storage.get(key)||null,setItem:(key,value)=>storage.set(key,String(value))};
const items=[
  {id:'first-words',type:'book',name:'First 100 Words',book:{author:'',series:'Priddy'}},
  {id:'first-animals',type:'book',name:'First 100 Animals',book:{author:'',series:'Priddy'}},
  {id:'jane-play',type:'book',name:"Let's Play!",book:{author:'Jane Foster',topics:['遊戲','生活']}},
  {id:'fish-play',slug:'lets-play-fish-book',type:'book',name:"Let's Play（小魚主題）",book:{author:'',topics:['魚','遊戲']}},
  {id:'fruits',type:'book',name:'FRUITS!',book:{}},{id:'veggies',type:'book',name:'VEGGIES!',book:{}},
  {id:'magformers',type:'toy',name:'Magformers',brand:'Magformers',productModel:'Basic 30',category:'建構'},
  {id:'other-magnets',type:'toy',name:'磁力片',brand:'Other Brand',productModel:'M30',category:'建構'},
  {id:'blocks',type:'toy',name:'木積木',brand:'',productModel:'',category:'建構'}
];
const context={console,document,localStorage,items,structuredClone,crypto:{randomUUID:()=>Math.random().toString(36).slice(2)},window:{},indexedDB:{},URL:{createObjectURL:()=>'',revokeObjectURL(){}},state:{age:16},emptyImage:()=>({}),renderAll(){},showDetail(){},confirm:()=>true,prompt:()=>'',Image:function(){},Blob,FormData,Event,Math,Date,setTimeout,clearTimeout};
context.window=context;vm.createContext(context);const source=fs.readFileSync('inventory.js','utf8')+'\n;globalThis.__inventoryTest={normalizeText,textSimilarity,calculateDuplicateScore,findDuplicateCandidates,deduplicateDetectedItems,classifyCandidate,mergeInventory};';vm.runInContext(source,context);
const t=context.__inventoryTest,candidate=(title,extra={})=>({entityType:'book',possibleTitle:title,visibleTitle:title,visibleText:[title],recognitionConfidence:.9,...extra});
assert.equal(t.normalizeText("Let’s   Play!"),'lets play');
assert.equal(t.normalizeText('ＬＥＴＳ　ＰＬＡＹ'),'lets play');
const twice=t.deduplicateDetectedItems([{...candidate('First 100 Words'),photoId:'p1'},{...candidate('FIRST 100 WORDS'),photoId:'p2'}]);
assert.equal(twice.length,1);assert.deepEqual([...twice[0].canonicalItem.sourcePhotoIds],['p1','p2']);
assert.equal(t.classifyCandidate(candidate('First 100 Words')).section,'existing');
assert.ok(t.calculateDuplicateScore(candidate('First 100 Words'),items[1]).score<.75);
assert.ok(t.calculateDuplicateScore(candidate("Let's Play",{visualDescription:'小魚 fish 在水中'}),items[2]).score<.75);
assert.ok(t.calculateDuplicateScore(candidate('FRUITS!'),items[5]).score<.75);
const mag={entityType:'toy',possibleTitle:'Magformers',brand:'Magformers',productModel:'Basic 30',category:'建構',visibleText:['Magformers']};
assert.ok(t.calculateDuplicateScore(mag,items[6]).score>=.75);
assert.ok(t.calculateDuplicateScore(mag,items[7]).score<.75);
const generic={entityType:'toy',possibleTitle:'木積木',brand:'',productModel:'',category:'建構',visibleText:[]};
assert.ok(t.calculateDuplicateScore(generic,{type:'toy',name:'Wooden blocks',brand:'Some Brand',productModel:'WB-1',category:'建構'}).score<.75);
const first=t.deduplicateDetectedItems([{...mag,photoId:'a'},{...mag,photoId:'b'}]);assert.equal(first.length,1);
assert.match(source,/data-merge-selected/);
assert.match(source,/photoPath:record\.candidate\.cloudPath/);
const restored=t.mergeInventory({pendingImports:[{id:'pending-1',decision:'merged'}],batches:[{id:'batch-1',candidates:[{id:'pending-1',decision:'pending'}]}]});
assert.equal(restored.batches[0].candidates[0],restored.pendingImports[0]);
assert.equal(restored.batches[0].candidates[0].decision,'merged');
console.log('photo inventory tests: 14 passed');
