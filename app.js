let items = [
  {id:'blocks',name:'木積木',en:'wooden blocks',category:'建構',age:[12,72],skills:['精細動作','空間概念','專注力'],play:'先疊三塊，再幫小車蓋一座橋。',zh:['疊高高。','倒下來了！再試一次。'],eng:['Stack it up.','It fell down! Let’s try again.'],pair:['小車','動物公仔','繪本'],safety:'避免尺寸過小的積木；玩後確認無裂痕或尖角。'},
  {id:'ball-pit',name:'球池',en:'ball pit',category:'大動作',age:[8,36],skills:['大動作','身體覺察','顏色'],play:'找一顆指定顏色的球，抱著走回來。',zh:['紅色的球在哪裡？','把球丟進去。'],eng:['Where is the red ball?','Throw the ball in.'],pair:['隧道','小籃子','動物公仔'],safety:'全程在旁看顧，保持球池乾淨，避免孩子把球咬破。'},
  {id:'muffik',name:'MUFFIK 地墊',en:'sensory mats',category:'感官',age:[10,72],skills:['感覺統合','平衡','大動作'],play:'赤腳走一小圈，說說腳底是硬、軟還是刺刺的。',zh:['慢慢走。','踩起來是什麼感覺？'],eng:['Walk slowly.','How does it feel?'],pair:['球池','平衡木','音樂'],safety:'放在平坦防滑的地面，初學時牽著孩子的手。'},
  {id:'cars',name:'小車',en:'toy cars',category:'扮演',age:[12,60],skills:['手眼協調','因果關係','語言'],play:'用紙膠帶貼一條路，開去積木做的車庫。',zh:['車子出發囉。','停在這裡。'],eng:['The car is going.','Park it here.'],pair:['木積木','紙膠帶','動物公仔'],safety:'檢查輪子不會脫落；避免含鈕扣電池的小車。'},
  {id:'animals',name:'動物公仔',en:'animal figures',category:'扮演',age:[12,72],skills:['想像力','語言','分類'],play:'讓動物排隊喝水，再依住在陸地或水裡分類。',zh:['小象要喝水。','誰住在水裡？'],eng:['The elephant is thirsty.','Who lives in the water?'],pair:['木積木','感官盆','繪本'],safety:'選擇一體成型、無小零件且容易清潔的公仔。'},
  {id:'books',name:'中英文繪本',en:'picture books',category:'書本',age:[6,72],skills:['語言','共同注意','情緒'],play:'讓孩子選一本，只讀喜歡的三頁也可以。',zh:['你看到什麼？','要再看一次嗎？'],eng:['What do you see?','Shall we read it again?'],pair:['動物公仔','手偶','音樂'],safety:'厚紙書若有破損請修補，避免尖銳紙邊。'},
  {id:'puzzle',name:'大顆粒拼圖',en:'knob puzzle',category:'認知',age:[12,36],skills:['精細動作','形狀配對','解決問題'],play:'先拿出兩片，觀察輪廓後一起找家。',zh:['它的家在哪裡？','轉一轉看看。'],eng:['Where does it go?','Turn it around.'],pair:['動物公仔','繪本','分類杯'],safety:'確認把手與拼片牢固，尺寸不可吞嚥。'},
  {id:'cups',name:'疊疊杯',en:'stacking cups',category:'建構',age:[6,30],skills:['手眼協調','大小概念','因果關係'],play:'大杯套小杯，再藏一顆球讓孩子找。',zh:['哪一個比較大？','球不見了！'],eng:['Which one is bigger?','Where did the ball go?'],pair:['小球','洗澡玩具','感官盆'],safety:'使用無裂痕、無尖角的杯子，玩水時全程陪伴。'},
  {id:'scarves',name:'彩色絲巾',en:'play scarves',category:'感官',age:[6,48],skills:['視覺追蹤','想像力','顏色'],play:'把絲巾往上拋，等它慢慢落下，再玩躲貓貓。',zh:['飄下來了。','找到你了！'],eng:['It’s floating down.','Peekaboo, I see you!'],pair:['音樂','小籃子','手偶'],safety:'不可纏繞頸部；收納於孩子不能自行取得之處。'},
  {id:'music',name:'樂器籃',en:'music basket',category:'音樂',age:[8,72],skills:['節奏','聽覺','輪流'],play:'唱一首熟悉的歌，輪流敲兩下、停一下。',zh:['換你囉。','大聲，然後小聲。'],eng:['Your turn.','Loud, then soft.'],pair:['彩色絲巾','繪本','動物公仔'],safety:'確認鈴鐺等零件不會脫落，避免音量過大。'},
  {id:'sensory-bin',name:'感官盆',en:'sensory bin',category:'感官',age:[18,72],skills:['觸覺探索','專注力','詞彙'],play:'用大湯匙舀乾燥義大利麵，在兩個容器間搬運。',zh:['舀一匙。','摸起來粗粗的。'],eng:['Scoop it up.','It feels rough.'],pair:['動物公仔','疊疊杯','夾子'],safety:'18 個月前不使用小顆粒；依孩子是否仍放入口中調整素材並全程陪伴。'},
  {id:'tunnel',name:'遊戲隧道',en:'play tunnel',category:'大動作',age:[9,48],skills:['大動作','空間覺察','自信'],play:'把最喜歡的玩具放在出口，邀請孩子爬過去拿。',zh:['爬過來。','我在這裡等你。'],eng:['Crawl through.','I’m waiting for you.'],pair:['球池','彩色絲巾','小車'],safety:'保持出入口暢通，遠離樓梯與家具尖角。'},
  {id:'toysub',name:'Toysub 租借玩具',en:'rental toy rotation',category:'Toysub',age:[6,72],skills:['新鮮感','輪替管理','多元探索'],play:'這週只留下 2–3 件租借玩具，觀察孩子反覆選哪一件。',zh:['你想選哪一個？','玩好我們送它回家。'],eng:['Which one do you choose?','Let’s put it back.'],pair:['收納籃','既有玩具','輪替清單'],safety:'收到與歸還前依廠商指示清潔，檢查零件完整。'}
];

const categories=['全部','建構','大動作','感官','扮演','認知','音樂','書本','Toysub'];
const week=['一','二','三','四','五','六','日'];
const ageStages=[
  {key:'baby',label:'6–11 個月',min:6,max:11,focus:'感官探索與動作因果'},
  {key:'one',label:'12–17 個月',min:12,max:17,focus:'放入取出、藏找與模仿'},
  {key:'toddler',label:'18–35 個月',min:18,max:35,focus:'功能玩法、配對與簡單假裝'},
  {key:'preschool',label:'3–6 歲',min:36,max:72,focus:'故事、分類、建構與規則'}
];
const agePlayPlans={
  blocks:['摸摸不同表面，大人示範敲一敲；選用不可吞嚥的大尺寸積木。','把積木放進杯子再倒出，或一起疊 2 塊。','疊塔、搭橋，照「拿一塊給我」的一步指令玩。','設計房子、道路或對稱圖案，再用作品說一個故事。'],
  'ball-pit':['躺坐時用手推球，練習追視與伸手拿取。','找一顆球放進籃子，再全部倒回球池。','依顏色找球、投進指定容器，加入「先拿再放」指令。','玩顏色接力、數量任務或自訂簡單得分規則。'],
  muffik:['坐著用手和腳觸摸 1–2 種紋理。','牽手走過短短兩片，說「硬、軟、刺刺」。','排成路線跨步、停下、轉身，模仿不同動物走路。','自己設計障礙路線，加入顏色、方向與動作規則。'],
  cars:['讓車慢慢滾近、滾遠，觀察移動與聲音。','推車前進、停下，藏在盒子後再找出來。','用積木蓋車庫，練習「開進去、停在旁邊」。','畫地圖、安排角色與目的地，延伸成完整情境故事。'],
  animals:['摸摸、看看並模仿一種熟悉動物的叫聲。','從兩隻中找出指定動物，放進籃子或躲起來。','餵動物、洗澡、睡覺，依陸地／水中做簡單分類。','建立動物園或救援故事，依棲地、特徵做多重分類。'],
  books:['一起翻厚紙頁、摸材質，大人指圖說單字。','讓孩子選書、指認熟悉物品，玩「在哪裡？」。','用短句描述圖片，停下來讓孩子補聲音或動作。','預測下一頁、換角色說故事，連結孩子自己的經驗。'],
  puzzle:['拿取大把手拼片，先體驗放入、拿出。','只留 1–2 片，對照輪廓並協助轉方向。','完成 3–6 片拼圖，說出形狀、動物或交通工具名稱。','挑戰多片與場景拼圖，描述策略並自己檢查答案。'],
  cups:['敲擊、抓握、推倒，觀察聲音和因果。','大杯套小杯、藏玩具再找出，練習放入取出。','依大小排序、疊高，玩一杯對一顆球的配對。','用杯子量水、設計建築，加入數量與規則挑戰。'],
  scarves:['追視緩慢飄落的絲巾，伸手抓取。','玩短暫躲貓貓、放進籃子再拉出來。','配音樂做快慢動作，把絲巾想像成披風或水。','編舞、說顏色故事，合作創造場景和角色。'],
  music:['大人輕敲單一樂器，讓孩子觸碰與聆聽。','模仿敲一下、停一下，輪流製造聲音。','跟著熟悉歌曲打拍子，分辨大聲／小聲、快／慢。','創作節奏、輪流當指揮，為故事設計不同音效。'],
  'sensory-bin':['此階段避免散裝小素材；改用密封感官袋並全程陪伴。','仍以大型、不可吞嚥素材為主，練習抓取與倒出。','用大湯匙舀、倒、找大型藏物，加入粗滑、乾濕詞彙。','設計主題世界、分類計數，記錄不同材料的觀察。'],
  tunnel:['在出口呼喚與躲貓貓，依孩子動作能力短距離探索。','放玩具在出口，鼓勵爬過去拿再帶回來。','加入前進、停下、倒退或送貨任務。','組合成障礙賽，自己規劃路線並制定安全規則。'],
  toysub:['每次只呈現一件適齡且可清潔、不可吞嚥的租借玩具。','一次保留 2 件，觀察孩子是否重複選擇和如何操作。','每週輪替 2–3 件，記錄功能玩法、配對與假裝遊戲。','讓孩子參與挑選、整理與歸還，說明最喜歡的玩法。']
};
let state={age:Number(localStorage.getItem('fpd-age'))||16,category:'全部',query:'',day:(new Date().getDay()+6)%7,seed:Number(localStorage.getItem('fpd-seed'))||0};
const $=id=>document.getElementById(id);
const ageFit=item=>state.age>=item.age[0]&&state.age<=item.age[1];
const rating=item=>ageFit(item)?'適合現在':state.age<item.age[0]?`${item.age[0]} 個月後`:'可進階玩';
const ageText=([min,max])=>max===72?`${min} 個月–6 歲`:`${min}–${max} 個月`;
const currentStageIndex=()=>ageStages.findIndex(s=>state.age>=s.min&&state.age<=s.max);
const defaultPromptPairs=[['我們一起玩吧。',"Let's play together."],['換你試試看。','Your turn to try.'],['再玩一次嗎？','Shall we do it again?'],['你想選哪一個？','Which one would you like?'],['做到了！','You did it!']];
function ensureFivePrompts(item){for(const [zh,en] of defaultPromptPairs){if(item.zh.length>=5)break;item.zh.push(zh);item.eng.push(en)}return item}
let photoDbPromise;
const openPhotoDb=()=>photoDbPromise||(photoDbPromise=new Promise((resolve,reject)=>{const request=indexedDB.open('family-play-photos',1);request.onupgradeneeded=()=>request.result.createObjectStore('photos');request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error)}));
async function photoStore(mode,id,value){const db=await openPhotoDb();return new Promise((resolve,reject)=>{const tx=db.transaction('photos',mode==='get'?'readonly':'readwrite');const store=tx.objectStore('photos');const req=mode==='get'?store.get(id):mode==='delete'?store.delete(id):store.put(value,id);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
const getPhoto=id=>photoStore('get',id);
const savePhoto=(id,blob)=>photoStore('put',id,blob);
const deletePhoto=id=>photoStore('delete',id);
async function compressPhoto(file){const url=URL.createObjectURL(file);const image=await new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src=url});const scale=Math.min(1,1200/Math.max(image.naturalWidth,image.naturalHeight));const canvas=document.createElement('canvas');canvas.width=Math.round(image.naturalWidth*scale);canvas.height=Math.round(image.naturalHeight*scale);canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);URL.revokeObjectURL(url);return new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.82))}

function renderAge(){ $('ageLabel').textContent=`${state.age} 個月`; $('ageRange').value=state.age; $('ageOutput').textContent=`${state.age} 個月`; }
function getAvailable(){return items.filter(ageFit)}
function pick(offset=0){const list=getAvailable();return list[(new Date().getDate()+state.seed+offset)%list.length]}
function renderToday(){const item=pick(0);$('todayCard').innerHTML=`<span class="mini">TODAY'S LITTLE IDEA · 10–15 MIN</span><h3>${item.name}</h3><p>${item.play}</p><button type="button" data-detail="${item.id}">看看怎麼玩 →</button>`}
function renderDays(){$('dayTabs').innerHTML=week.map((d,i)=>`<button class="day-tab ${state.day===i?'active':''}" role="tab" aria-selected="${state.day===i}" data-day="${i}">${d}<span class="sr-only">曜日</span></button>`).join('')}
function planForDay(day){const weekend=day>4;const count=weekend?4:3;return Array.from({length:count},(_,i)=>pick(day*2+i+1))}
function renderPlan(){const weekend=state.day>4;const list=planForDay(state.day);$('planCard').innerHTML=`<div class="plan-time"><strong>${weekend?'30':'15'}</strong><span>分鐘 · ${weekend?'週末慢慢玩':'平日晚間'}</span></div><div class="plan-items">${list.map((x,i)=>`<div class="plan-item"><span class="number">0${i+1}</span><p>${x.name}</p><small>${x.play}</small></div>`).join('')}</div>`}
function renderFilters(){$('filters').innerHTML=categories.map(c=>`<button class="filter ${state.category===c?'active':''}" data-category="${c}">${c}</button>`).join('')}
function filteredItems(){const q=state.query.trim().toLowerCase();return items.filter(x=>(state.category==='全部'||x.category===state.category)&&(!q||[x.name,x.en,x.category,...x.skills,...x.zh,...x.eng].join(' ').toLowerCase().includes(q)))}
function renderCards(){const list=filteredItems();$('resultCount').textContent=`${list.length} 個項目`;$('emptyState').hidden=list.length!==0;$('cardGrid').innerHTML=list.map(x=>`<button class="play-card" data-detail="${x.id}"><span class="photo-thumb" data-photo-thumb="${x.id}" aria-hidden="true"><span>＋ 照片</span></span><span class="card-meta"><span>${x.category}</span><span>${ageText(x.age)}</span></span><h3>${x.name}</h3><p class="english">${x.en}</p><div class="skills">${x.skills.map(s=>`<span class="skill">${s}</span>`).join('')}</div><span class="rating">● ${rating(x)}</span><span class="arrow">↗</span></button>`).join('');hydrateCardPhotos(list)}
async function hydrateCardPhotos(list){for(const item of list){const holder=document.querySelector(`[data-photo-thumb="${item.id}"]`);if(!holder)continue;const source=window.cloudPhotoUrl?await window.cloudPhotoUrl(item):null;const blob=source?null:await getPhoto(item.id);if(source||blob){holder.innerHTML=`<img src="${source||URL.createObjectURL(blob)}" alt="">`;holder.classList.add('has-photo')}}}
function renderAll(){renderAge();renderToday();renderDays();renderPlan();renderFilters();renderCards()}
async function showDetail(id){const x=items.find(i=>i.id===id);if(!x)return;ensureFivePrompts(x);const stage=currentStageIndex();const plans=x.agePlans?.length?x.agePlans:(agePlayPlans[id]||['依孩子目前能力自由探索。','','','']);const promptRows=Math.max(x.zh.length,x.eng.length);$('detailContent').innerHTML=`<button class="detail-close" aria-label="關閉">×</button><div class="photo-editor"><div class="photo-preview" id="photoPreview"><span>還沒有照片</span></div><div class="photo-actions"><label class="photo-button">拍照或選照片<input id="photoInput" type="file" accept="image/*" capture="environment" data-photo-id="${id}"></label><button class="remove-photo" id="removePhoto" type="button" data-remove-photo="${id}" hidden>移除照片</button><small>${window.cloudUploadPhoto?'照片會同步到家庭雲端並交由免費 AI 辨識；請避免拍到孩子臉部、姓名或其他個資。':'照片只儲存在這台裝置的瀏覽器'}</small></div></div><p class="eyebrow">${x.category} · ${ageText(x.age)}</p><h2>${x.name}</h2><p class="detail-english">${x.en}</p><div class="skills">${x.skills.map(s=>`<span class="skill">${s}</span>`).join('')}</div><section class="detail-section current-play"><span>現在 · ${ageStages[stage].label}</span><h3>${ageStages[stage].focus}</h3><p>${plans[stage]||x.play}</p></section><section class="detail-section"><h3>不同年齡怎麼玩</h3><div class="age-levels">${ageStages.map((s,i)=>`<div class="age-level ${i===stage?'active':''}"><span>${s.label}</span><div><strong>${s.focus}</strong><p>${plans[i]||'可請 AI 依月齡補充玩法。'}</p></div></div>`).join('')}</div></section><section class="detail-section"><div class="prompt-heading"><h3>陪玩句子 · 依 ${state.age} 個月</h3><span>${promptRows} 組</span></div><div class="prompt-list" id="promptList">${Array.from({length:promptRows},(_,i)=>`<div><span>${i+1}</span><p>${x.zh[i]||''}<small>${x.eng[i]||''}</small></p></div>`).join('')}</div>${window.cloudGeneratePrompts?`<button class="ai-expand-button" type="button" data-expand-prompts="${id}">✦ AI 再擴充 5 句</button><p class="ai-status" id="aiPromptStatus">內容會依右上角寶寶月齡調整。</p>`:''}</section><section class="detail-section"><h3>可以搭配</h3><div class="pairings">${x.pair.map(p=>`<span>${p}</span>`).join('')}</div></section><section class="detail-section"><h3>安全提醒</h3><p class="safety">${x.safety}</p><p class="source-note">AI 建議是陪玩靈感，不是發展測驗；請優先依產品標示與孩子實際能力調整。</p></section>`;$('detailDialog').showModal();await loadDetailPhoto(id)}
async function loadDetailPhoto(id){const item=items.find(x=>x.id===id);const source=window.cloudPhotoUrl&&item?await window.cloudPhotoUrl(item):null;const blob=source?null:await getPhoto(id);const preview=$('photoPreview');const remove=$('removePhoto');if(source||blob){preview.innerHTML=`<img src="${source||URL.createObjectURL(blob)}" alt="玩具存檔照片">`;remove.hidden=false}else{preview.innerHTML='<span>還沒有照片</span>';remove.hidden=true}}

$('ageButton').addEventListener('click',()=> $('ageDialog').showModal());
$('ageRange').addEventListener('input',e=>$('ageOutput').textContent=`${e.target.value} 個月`);
$('saveAge').addEventListener('click',()=>{state.age=Number($('ageRange').value);localStorage.setItem('fpd-age',state.age);renderAll()});
$('searchInput').addEventListener('input',e=>{state.query=e.target.value;renderCards()});
$('filters').addEventListener('click',e=>{if(!e.target.dataset.category)return;state.category=e.target.dataset.category;renderFilters();renderCards()});
$('dayTabs').addEventListener('click',e=>{if(e.target.dataset.day===undefined)return;state.day=Number(e.target.dataset.day);renderDays();renderPlan()});
$('refreshPlan').addEventListener('click',()=>{state.seed++;localStorage.setItem('fpd-seed',state.seed);renderToday();renderPlan()});
$('clearSearch').addEventListener('click',()=>{state.query='';state.category='全部';$('searchInput').value='';renderFilters();renderCards()});
document.addEventListener('click',e=>{const target=e.target.closest('[data-detail]');if(target)showDetail(target.dataset.detail);if(e.target.closest('.detail-close'))$('detailDialog').close()});
document.addEventListener('change',async e=>{if(e.target.id!=='photoInput'||!e.target.files[0])return;const input=e.target;input.disabled=true;try{const blob=await compressPhoto(input.files[0]);if(window.cloudUploadPhoto){await window.cloudUploadPhoto(input.dataset.photoId,blob);await loadDetailPhoto(input.dataset.photoId);if(window.cloudIdentifyToy){const status=document.createElement('p');status.className='ai-working';status.textContent='✦ AI 正在辨識照片並準備資料草稿…';input.closest('.photo-actions').append(status);await window.cloudIdentifyToy(input.dataset.photoId,state.age);status.remove()}}else{await savePhoto(input.dataset.photoId,blob);await loadDetailPhoto(input.dataset.photoId)}renderCards()}catch(error){alert(`照片已處理，但 AI 或雲端服務無法完成：${error.message||'請稍後再試'}`)}finally{input.disabled=false}});
document.addEventListener('click',async e=>{const button=e.target.closest('[data-expand-prompts]');if(!button)return;const item=items.find(x=>x.id===button.dataset.expandPrompts);if(!item)return;button.disabled=true;const status=$('aiPromptStatus');status.textContent='✦ AI 正依寶寶月齡準備 5 組新句子…';try{const result=await window.cloudGeneratePrompts(item,state.age);const zh=[...item.zh,...(result.zh_prompts||[])].filter((v,i,a)=>v&&a.indexOf(v)===i);const eng=[...item.eng,...(result.en_prompts||[])].filter((v,i,a)=>v&&a.indexOf(v)===i);await window.cloudSavePrompts?.(item.id,zh,eng);item.zh=zh;item.eng=eng;await showDetail(item.id);$('aiPromptStatus').textContent='已加入 5 組新的陪玩句。'}catch(error){status.textContent=`無法產生：${error.message||'請稍後再試'}`;button.disabled=false}});
document.addEventListener('click',async e=>{const button=e.target.closest('[data-remove-photo]');if(!button)return;if(window.cloudRemovePhoto)await window.cloudRemovePhoto(button.dataset.removePhoto);else await deletePhoto(button.dataset.removePhoto);await loadDetailPhoto(button.dataset.removePhoto);renderCards()});
$('detailDialog').addEventListener('click',e=>{if(e.target===$('detailDialog'))$('detailDialog').close()});
renderAll();
