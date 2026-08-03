const items = [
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
let state={age:Number(localStorage.getItem('fpd-age'))||16,category:'全部',query:'',day:(new Date().getDay()+6)%7,seed:Number(localStorage.getItem('fpd-seed'))||0};
const $=id=>document.getElementById(id);
const ageFit=item=>state.age>=item.age[0]&&state.age<=item.age[1];
const rating=item=>ageFit(item)?'適合現在':state.age<item.age[0]?`${item.age[0]} 個月後`:'可進階玩';
const ageText=([min,max])=>max===72?`${min} 個月–6 歲`:`${min}–${max} 個月`;

function renderAge(){ $('ageLabel').textContent=`${state.age} 個月`; $('ageRange').value=state.age; $('ageOutput').textContent=`${state.age} 個月`; }
function getAvailable(){return items.filter(ageFit)}
function pick(offset=0){const list=getAvailable();return list[(new Date().getDate()+state.seed+offset)%list.length]}
function renderToday(){const item=pick(0);$('todayCard').innerHTML=`<span class="mini">TODAY'S LITTLE IDEA · 10–15 MIN</span><h3>${item.name}</h3><p>${item.play}</p><button type="button" data-detail="${item.id}">看看怎麼玩 →</button>`}
function renderDays(){$('dayTabs').innerHTML=week.map((d,i)=>`<button class="day-tab ${state.day===i?'active':''}" role="tab" aria-selected="${state.day===i}" data-day="${i}">${d}<span class="sr-only">曜日</span></button>`).join('')}
function planForDay(day){const weekend=day>4;const count=weekend?4:3;return Array.from({length:count},(_,i)=>pick(day*2+i+1))}
function renderPlan(){const weekend=state.day>4;const list=planForDay(state.day);$('planCard').innerHTML=`<div class="plan-time"><strong>${weekend?'30':'15'}</strong><span>分鐘 · ${weekend?'週末慢慢玩':'平日晚間'}</span></div><div class="plan-items">${list.map((x,i)=>`<div class="plan-item"><span class="number">0${i+1}</span><p>${x.name}</p><small>${x.play}</small></div>`).join('')}</div>`}
function renderFilters(){$('filters').innerHTML=categories.map(c=>`<button class="filter ${state.category===c?'active':''}" data-category="${c}">${c}</button>`).join('')}
function filteredItems(){const q=state.query.trim().toLowerCase();return items.filter(x=>(state.category==='全部'||x.category===state.category)&&(!q||[x.name,x.en,x.category,...x.skills,...x.zh,...x.eng].join(' ').toLowerCase().includes(q)))}
function renderCards(){const list=filteredItems();$('resultCount').textContent=`${list.length} 個項目`;$('emptyState').hidden=list.length!==0;$('cardGrid').innerHTML=list.map(x=>`<button class="play-card" data-detail="${x.id}"><span class="card-meta"><span>${x.category}</span><span>${ageText(x.age)}</span></span><h3>${x.name}</h3><p class="english">${x.en}</p><div class="skills">${x.skills.map(s=>`<span class="skill">${s}</span>`).join('')}</div><span class="rating">● ${rating(x)}</span><span class="arrow">↗</span></button>`).join('')}
function renderAll(){renderAge();renderToday();renderDays();renderPlan();renderFilters();renderCards()}
function showDetail(id){const x=items.find(i=>i.id===id);if(!x)return;$('detailContent').innerHTML=`<button class="detail-close" aria-label="關閉">×</button><p class="eyebrow">${x.category} · ${ageText(x.age)}</p><h2>${x.name}</h2><p class="detail-english">${x.en}</p><div class="skills">${x.skills.map(s=>`<span class="skill">${s}</span>`).join('')}</div><section class="detail-section"><h3>今天這樣玩</h3><p>${x.play}</p></section><section class="detail-section"><h3>陪玩句子</h3><div class="prompt-pair"><p><strong>中文</strong><br>${x.zh.join('<br>')}</p><p><strong>English</strong><br>${x.eng.join('<br>')}</p></div></section><section class="detail-section"><h3>可以搭配</h3><div class="pairings">${x.pair.map(p=>`<span>${p}</span>`).join('')}</div></section><section class="detail-section"><h3>安全提醒</h3><p class="safety">${x.safety}</p></section>`;$('detailDialog').showModal()}

$('ageButton').addEventListener('click',()=> $('ageDialog').showModal());
$('ageRange').addEventListener('input',e=>$('ageOutput').textContent=`${e.target.value} 個月`);
$('saveAge').addEventListener('click',()=>{state.age=Number($('ageRange').value);localStorage.setItem('fpd-age',state.age);renderAll()});
$('searchInput').addEventListener('input',e=>{state.query=e.target.value;renderCards()});
$('filters').addEventListener('click',e=>{if(!e.target.dataset.category)return;state.category=e.target.dataset.category;renderFilters();renderCards()});
$('dayTabs').addEventListener('click',e=>{if(e.target.dataset.day===undefined)return;state.day=Number(e.target.dataset.day);renderDays();renderPlan()});
$('refreshPlan').addEventListener('click',()=>{state.seed++;localStorage.setItem('fpd-seed',state.seed);renderToday();renderPlan()});
$('clearSearch').addEventListener('click',()=>{state.query='';state.category='全部';$('searchInput').value='';renderFilters();renderCards()});
document.addEventListener('click',e=>{const target=e.target.closest('[data-detail]');if(target)showDetail(target.dataset.detail);if(e.target.closest('.detail-close'))$('detailDialog').close()});
$('detailDialog').addEventListener('click',e=>{if(e.target===$('detailDialog'))$('detailDialog').close()});
renderAll();
