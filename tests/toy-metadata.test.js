const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const storage=new Map(),localStorage={getItem:key=>storage.get(key)||null,setItem:(key,value)=>storage.set(key,String(value))};
const context={window:{},localStorage,structuredClone};context.window=context;vm.createContext(context);vm.runInContext(fs.readFileSync('toy-metadata.js','utf8'),context);
const ids=['ball-pit','muffik','cups','blocks','cars','animals','puzzle','toysub'];
const items=ids.map(id=>({id,type:'toy',name:id,age:[6,72],skills:[],safety:id==='blocks'?'保留這句':''}));
context.migrateToyMetadata(items);
assert.equal(items.length,8);
for(const item of items){assert.ok(item.observableGoals.length>=3,`${item.id} goals`);assert.ok(item.preparation.length>=2,`${item.id} preparation`);for(const minutes of [10,15,20])assert.ok(item.durationPlans[minutes].length,`${item.id} ${minutes}`);assert.ok(item.cleanup);assert.ok(item.storage);assert.ok(item.rotation.status)}
assert.equal(items.find(x=>x.id==='blocks').safety,'保留這句');
items.find(x=>x.id==='blocks').storage.location='孩子房';context.persistToyMetadata(items.find(x=>x.id==='blocks'));
const refreshed=ids.map(id=>({id,type:'toy',name:id,age:[6,72]}));context.migrateToyMetadata(refreshed);assert.equal(refreshed.find(x=>x.id==='blocks').storage.location,'孩子房');
context.migrateToyMetadata(refreshed);assert.equal(refreshed.length,8);assert.equal(new Set(refreshed.map(x=>x.id)).size,8);
const app=fs.readFileSync('app.js','utf8'),cloud=fs.readFileSync('cloud.js','utf8');
assert.match(app,/item\.durationPlans\?\.\[mode\.minutes\]/);
assert.match(app,/data-log-play/);assert.match(app,/data-played-today/);
assert.match(app,/x\.storage\?\.location/);assert.match(app,/relationNames\(x\)/);
assert.match(cloud,/observableGoals:d\.observableGoals/);assert.match(cloud,/window\.persistToyMetadata/);
console.log('toy metadata tests: 22 passed');
