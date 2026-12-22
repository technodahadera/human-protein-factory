const $=s=>document.querySelector(s), main=$('main'), dialog=$('dialog')
const aa=['גליצין','אלנין','פרולין','לאוצין','ליזין'], codes=['Gly','Ala','Pro','Leu','Lys'], colors=['#226fbe','#f6c244','#18855c','#8247ae','#cd3542']
const seq=['024021','13213','341042','12313'], proteins=['קולגן','אנזים עיכול','נוגדן','המוגלובין']
const info=['חלבון מבני בעור, בגידים וברקמות חיבור. שלוש שרשראות מלופפות זו סביב זו יוצרות סליל משולש. הקולגן תורם לחוזק הרקמות ולהחלמת פצעים.','אנזימי עיכול הם חלבונים שמזרזים תגובות כימיות שבהן רכיבי מזון מתפרקים למולקולות קטנות יותר.','תאי פלזמה במערכת החיסון מייצרים נוגדנים. כל נוגדן נקשר באופן ייחודי למבנה מסוים באנטיגן וכך מסייע לתגובה החיסונית.','חלבון בתאי הדם האדומים שקושר חמצן ומוביל אותו מהריאות לרקמות הגוף.']
const cases=[
['החלמה לאחר ניתוח','הנער שהכרנו בתחילת השיעור עבר ניתוח. באזור הפצע נבנית רקמה חדשה. התאים זקוקים לחלבון מבני שתורם לחוזק הרקמה.','1302','חפשו במאגר המידע חלבון שמחזק את רקמות החיבור.','קולגן הוא חלבון מבני מרכזי ברקמות החיבור. הוא משתתף בתיקון רקמות ובהחלמת פצעים.','נער עם אמה חבושה לאחר ניתוח'],
['מערכת העיכול','המזון הגיע למערכת העיכול. תאים בלבלב מייצרים חלבונים שפועלים במעי הדק ומסייעים לפרק מולקולות מזון גדולות למולקולות קטנות יותר.','2103','חפשו במאגר חלבון שמזרז תגובות כימיות של פירוק מזון.','אנזימי העיכול מזרזים את פירוק רכיבי המזון במערכת העיכול.','הלבלב והמעי הדק'],
['מערכת החיסון','מערכת החיסון זיהתה גורם זר שחדר לגוף. תאים במערכת החיסון מייצרים חלבונים שיכולים להיקשר באופן ייחודי לאנטיגנים שעל פניו.','0312','איזה חלבון במאגר נקשר באופן ייחודי לאנטיגן?','נוגדנים נקשרים באופן ייחודי לאנטיגנים ומשתתפים בתגובה החיסונית.','תא דם לבן וגורם זר']]
const foods=['לחמנייה מחיטה מלאה','אורז לבן מבושל','עדשים מבושלות','ביצה קשה'], mg=[31,36,70,72]
const room=/^#[a-f0-9]{24}$/.test(location.hash)?location.hash.slice(1):'', key='factory2-'+room,teacher=location.search==='?teacher'
let state={n:0},report=()=>{}
try{state=JSON.parse(localStorage.getItem(key))||state}catch{}
if(state.max==null)state.max=state.n||0
if(!state.ok)state.ok={}
const dbHint='לרשותכם מאגר המידע הרפואי — תוכלו להיכנס אליו בכל שלב לבדוק את המידע'
const dbBtn=()=>btn('פתיחת מאגר המידע הרפואי','guide()','ghost')
function showTeam(){let el=$('#teamBadge');if(!el)return;if(!teacher&&state.team){el.hidden=false;el.textContent='צוות '+state.team}else el.hidden=true}
function solved(n=state.n){return !!(state.ok&&state.ok[n])||(n<(state.max||0)&&[2,4,5,8,9,11].includes(n))}
const btn=(label,action='next()',cls='')=>'<button class="btn '+cls+'" onclick="'+action+'">'+label+'</button>'
function modal(html){dialog.innerHTML='<div class="row between"><strong>מפעל החלבונים האנושי</strong>'+btn('סגירה ×','dialog.close()','ghost')+'</div><hr>'+html;dialog.showModal()}
function icon(i){
const art=['<path d="M8 20Q22 4 36 20T64 20M8 30Q22 14 36 30T64 30M8 40Q22 24 36 40T64 40" transform="translate(0 6)"/>','<path d="M52 18A24 24 0 1 0 58 46L35 35Z" fill="#bbb5ff"/><circle cx="56" cy="31" r="6" fill="#ffc95a"/>','<path d="M16 13L36 37L56 13M36 37V60M8 20L20 34M64 20L52 34"/>','<ellipse cx="36" cy="36" rx="26" ry="17" stroke="#c73a56" fill="#ff8a81"/><ellipse cx="36" cy="36" rx="11" ry="5" stroke="#c73a56"/>','<path d="M36 6L62 20V51L36 65L10 51V20ZM10 20L36 35L62 20M36 35V65"/>','<path d="M12 48L28 31L44 42L60 18"/>'+[[12,48],[28,31],[44,42],[60,18]].map(([x,y],j)=>'<circle cx="'+x+'" cy="'+y+'" r="8" fill="'+colors[j]+'" stroke="white" stroke-width="2"/>').join(''),'<path d="M15 35L29 50L58 18"/><circle cx="36" cy="36" r="32" stroke-width="3"/>','<path d="M18 14h36v44H18zM18 24h36M28 14V8h16v6"/><path d="M36 34v16M28 42h16"/>']
return '<svg aria-hidden="true" viewBox="0 0 72 72" fill="none" stroke="#5547bc" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">'+art[i]+'</svg>'}
function guide(){modal('<h2>מאגר המידע הרפואי</h2>'+info.map((x,i)=>'<div class="entry">'+icon(i)+'<div><h3>'+proteins[i]+'</h3>'+x+'</div></div>').join('')+btn('חזרה למשימה','dialog.close()'))}
function resetAsk(){modal('<h2>להתחיל מחדש בטאבלט הזה?</h2><p>ההתקדמות של הקבוצה במכשיר הזה תימחק.</p>'+btn('כן, לאפס','reset()')+' '+btn('ביטול','dialog.close()','ghost'))}
function reset(){dialog.close();state={n:0,max:0,ok:{}};save();location.href=location.pathname}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{}report()}
function next(){let first=state.n===(state.max||0);state.n++;state.max=Math.max(state.max||0,state.n);save();render();if(first&&state.n===9)alarm()}
function go(n){if(n<0||n>(state.max||0)||n>=screens.length)return;state.n=n;save();render()}
function back(){go(state.n-1)}
function forward(){go(state.n+1)}
function pager(){return '<div class="pager"><button class="btn ghost" onclick="back()" '+(state.n<=0?'disabled':'')+'>→ &nbsp; חזרה</button><button class="btn ghost" onclick="forward()" '+(state.n>=(state.max||0)?'disabled':'')+'>המשך &nbsp; ←</button></div>'}
function alarm(){try{let ctx=new AudioContext();[0,.25,.5].forEach((t,i)=>{let o=ctx.createOscillator(),g=ctx.createGain(),s=ctx.currentTime+t;o.frequency.value=i===1?710:530;g.gain.setValueAtTime(.045,s);g.gain.exponentialRampToValueAtTime(.001,s+.2);o.connect(g).connect(ctx.destination);o.start(s);o.stop(s+.22)});setTimeout(()=>ctx.close(),1000)}catch{}}
const cube=i=>'<span class="cube c'+i+'" style="--c:'+colors[i]+'">'+codes[i]+'</span>'
const chain=(i,label='')=>'<div class="track"><b>'+label+'</b><div class="chain">'+[...seq[i]].map(cube).join('')+'</div><small dir="ltr"><bdi>התחלה</bdi> &nbsp; ⟶ &nbsp; <bdi>סיום</bdi></small></div>'
const legend=()=>'<div class="legend">'+aa.map((x,i)=>'<span><i style="--c:'+colors[i]+'"></i>'+x+' · '+codes[i]+'</span>').join('')+'</div><small>הרצפים מקוצרים להמחשה בלבד. הצבעים מסמנים סוגים ואינם מייצגים מבנה כימי.</small>'
const head=(t,p='')=>'<h2>'+t+'</h2><p>'+p+'</p>', feedback='<div id="feedback" role="status"></div>'
function msg(x,ok=false){let f=$('#feedback');if(!f)return;f.className=ok?'good':'bad';f.innerHTML=x;f.scrollIntoView({block:'nearest'})}
function wrong(x){msg(x+' '+dbHint+'<div>'+dbBtn()+'</div>')}
let question
function quiz(title,options,correct,hint,answer,cta){
 question={correct,hint,answer,cta}
 return '<h3>'+title+'</h3><div class="choices">'+options.map((o,i)=>btn(o,'pick('+i+',this)')).join('')+'</div>'+feedback}
function succeed(anim){
 document.querySelectorAll('.choices button').forEach((x,i)=>{x.disabled=true;if(i===question.correct)x.classList.add('right')})
 msg('<b>נכון!</b> '+question.answer+(anim?'<canvas width="800" height="200" aria-label="הדמיה סכמטית"></canvas>':'')+'<div>'+btn(question.cta)+'</div>',true)
 if(anim)animateModel(state.n===4)
}
function pick(i,b){
 if(solved())return
 if(i!==question.correct){b.classList.add('tried');return wrong(question.hint+' נסו שוב.')}
 state.ok[state.n]=1;save()
 succeed([4,8].includes(state.n))
}
function restore(){
 if(question&&solved())succeed(false)
 if(state.n===11&&solved()){
  if($('#acid')){$('#acid').value='4';$('#qty').value='2'}
  msg('זיהיתם נכון! חסרות שתי יחידות ליזין. תשע מתוך 20 חומצות האמינו הנפוצות הן חיוניות. הגוף אינו יכול לייצר אותן בכמות הנדרשת ולכן צריך לקבל אותן מהמזון. ליזין היא אחת מהן. המחסור כאן נוצר לצורך המשחק בלבד.<p></p>'+btn('למרכז אספקת חומרי הגלם'),true)
 }
}
function scenario(i){let [t,p,order,h,a,alt]=cases[i];return '<section class="split"><div>'+head(t,p)+quiz('איזה חלבון נדרש בתהליך?', [...order].map(j=>proteins[j]),order.indexOf(i),h,a,'להוראות הייצור')+'</div><div role="img" aria-label="'+alt+'" class="photo" style="background-position:'+['0 0','100% 0','0 100%'][i]+'"></div></section>'}
function build(i,cta,extra=''){return head('הוראת ייצור · '+proteins[i],'הרכיבו את השרשרת משמאל לימין. השתמשו רק בקוביות הפנויות והשאירו את המודלים הקודמים בנויים על המגש.')+chain(i)+legend()+'<div class="row">'+cta+extra+'</div>'+feedback}
function intro(){return '<section class="hero"><div class="hero-copy"><p class="eyebrow">המעבדה לתזונה קלינית &nbsp; / &nbsp; פעילות 02</p><h1>מפעל החלבונים האנושי</h1><p>מה הגוף עושה עם החלבונים שאכלנו? צפו בסרטון והצטרפו לצוות הייצור.</p>'+btn('כניסה למפעל החלבונים &nbsp; ←')+'</div><video controls playsinline preload="metadata" poster="cover.webp" src="intro.mp4" aria-label="סרטון פתיחה"></video></section><h3>לפני שמתחילים</h3><div class="trio quad">'+[['מתארגנים בקבוצות','3–4 תלמידים וטאבלט אחד לקבוצה'],['מכינים את הציוד','מגש וקופסה עם 17 קוביות מתחברות'],['מייצרים שלושה חלבונים','לרשותכם כ־12–14 דקות']].map(([t,p],i)=>'<article class="panel">'+icon([5,4,6][i])+'<h3>'+t+'</h3><p>'+p+'</p></article>').join('')+'<article class="panel open-guide" onclick="guide()" role="button" tabindex="0" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();guide()}">'+icon(7)+'<h3>מאגר מידע רפואי</h3><p>לרשותכם מאגר מידע רפואי, שאליו תוכלו להיכנס בכל שלב במהלך הפעילות</p></article></div>'}

function diagnose(){
 if($('#acid').value!=='4'||$('#qty').value!=='2')return wrong('השוו כל סוג ברצף לקוביות הפנויות ולמה שכבר חיברתם בניסיון הזה. ספרו שוב כמה יחידות חסרות.')
 state.ok[11]=1;save()
 msg('זיהיתם נכון! חסרות שתי יחידות ליזין. תשע מתוך 20 חומצות האמינו הנפוצות הן חיוניות. הגוף אינו יכול לייצר אותן בכמות הנדרשת ולכן צריך לקבל אותן מהמזון. ליזין היא אחת מהן. המחסור כאן נוצר לצורך המשחק בלבד.<p></p>'+btn('למרכז אספקת חומרי הגלם'),true)}
function food(i){if(mg[i]<60){document.querySelectorAll('.food').forEach((x,j)=>x.classList.toggle('tried',j===i));return wrong('בכל גרם חלבון במזון שבחרתם יש פחות מ־60 מ״ג ליזין. השוו שוב את הנתונים.')}state.food=i;next()}
function checkAgain(){msg('בדקו ששני המודלים הקודמים נשארו בנויים, שהשתמשתם רק בקוביות הפנויות ושהרצף תואם בכל ששת המקומות.')}
const screens=[
intro,
()=>head('מאגר חומצות האמינו','בגוף האדם חלבונים מורכבים מ־20 סוגים נפוצים של חומצות אמינו. במודל שלנו נשתמש בחמישה מהם. ספרו את 17 הקוביות שבקופסה והשוו למלאי.')+'<div class="five">'+aa.map((x,i)=>'<div>'+cube(i)+'<b>'+x+'</b>'+(i===4?'קובייה אחת':'4 קוביות')+'</div>').join('')+'</div><p class="hint">השתמשו רק בקוביות הפנויות. השאירו כל מודל שסיימתם בנוי על המגש. אם המלאי שונה, פנו למדריך.</p>'+btn('בדקנו, המלאי תואם'),
()=>scenario(0),
()=>build(0,btn('סיימנו להרכיב את השרשרת')),
()=>head('האם השלמנו את בניית הקולגן?')+chain(0)+quiz('האם השרשרת שבניתם מייצגת מולקולת קולגן שלמה?',['כן, קולגן מורכב משרשרת אחת.','לא, בקולגן שלוש שרשראות מלופפות זו סביב זו.'],1,'בדקו במאגר כמה שרשראות משתתפות במבנה הקולגן.','שלוש שרשראות יוצרות סליל משולש שתורם לחוזק הרקמות. השאירו את השרשרת שבניתם על המגש. ההדמיה סכמטית.','למשימת הייצור הבאה'),
()=>scenario(1),
()=>build(1,btn('סיימנו להרכיב את החלבון')),
()=>head('תקלה בהוראות הייצור','שתי חומצות אמינו החליפו מקומות. שנו את השרשרת שבניתם לפי הרצף החדש.')+chain(3,'הרצף החדש')+legend()+'<div>'+btn('שינינו את סדר הקוביות')+'</div>',
()=>head('אותן קוביות, סדר שונה')+'<div class="mini">'+chain(3,'הרצף ששיניתם')+chain(1,'הרצף המקורי')+'</div>'+legend()+quiz('האם החלבון בהכרח יתפקד באותו אופן?',['כן, כי חומצות האמינו וכמותן לא השתנו.','לא בהכרח. סדר החיבור עשוי להשפיע על המבנה ועל התפקוד.'],1,'השוו בין המקומות השני והשלישי. איך שינוי בסדר עשוי להשפיע על הקיפול?','הרצף משפיע על הקיפול במרחב. שינוי ברצף עשוי לשנות את הפעילות, אך לא תמיד. ההדמיה מציגה אפשרות אחת. <b>החזירו לרצף המקורי והשאירו את המודל בנוי על המגש.</b>','תיקנו את הרצף · למשימה הבאה'),
()=>scenario(2),
()=>build(2,btn('סיימנו להרכיב את החלבון','checkAgain()'),btn('לא הצלחנו להשלים את החלבון','next()','ghost')),
()=>head('אבחון תקלה במפעל','השוו את הרצף הנדרש לקוביות שנותרו ולשרשרת שהתחלתם לבנות. מה חסר להשלמת הנוגדן?')+chain(2)+legend()+'<div class="row"><label>חומצת האמינו <select id="acid"><option value="">בחרו סוג</option>'+aa.map((x,i)=>'<option value="'+i+'">'+x+'</option>').join('')+'</select></label><label>מספר יחידות חסרות <select id="qty"><option value="">בחרו כמות</option>'+[1,2,3,4,5,6].map(x=>'<option>'+x+'</option>').join('')+'</select></label>'+btn('בדיקת האבחון','diagnose()')+'</div>'+feedback,
()=>head('מרכז אספקת חומרי הגלם','בחרו מזון שמכיל לפחות 60 מ״ג ליזין בכל גרם חלבון.')+'<div class="foods">'+foods.map((x,i)=>'<button class="food" onclick="food('+i+')"><div class="photo" style="background-position:'+(i%2?100:66.67)+'% '+(i>1?100:66.67)+'%"></div>'+x+'<b>'+mg[i]+' מ״ג</b>ליזין לגרם חלבון</button>').join('')+'</div>'+feedback+'<p class="hint">הערכים מקורבים ומתייחסים לגרם חלבון, ולא לגרם מזון. הסף נקבע למשחק בלבד ואינו המלצה תזונתית או מדד לאיכות המזון.</p>',
()=>head('חומר הגלם החסר אותר!', 'בחרתם במזון המכיל '+mg[state.food]+' מ״ג ליזין לגרם חלבון ('+foods[state.food]+'). גם עדשים וגם ביצה עומדות בתנאי. אפשר לקבל ליזין ממזונות מן הצומח ומן החי.')+'<div class="track"><div class="chain">'+cube(4)+cube(4)+'</div></div><h3>גשו למדריך והסבירו</h3><ul><li>איזו חומצת אמינו חסרה לכם?</li><li>כמה יחידות חסרות?</li><li>באיזה מזון בחרתם ומדוע?</li></ul>'+btn('קיבלנו את הקוביות החסרות'),
()=>build(2,btn('השלמנו את ייצור החלבון')),
()=>head('השלמתם את שלוש משימות הייצור!','השוו בין המודלים שעל המגש לבין הרצפים המקוצרים.')+'<div class="trio mini">'+['תיקון רקמות והחלמת פצעים','פירוק רכיבי מזון','השתתפות בתגובה החיסונית'].map((x,i)=>'<div><h3>'+proteins[i]+'</h3>'+x+chain(i)+'</div>').join('')+'</div><h3>מה למדנו?</h3><p>סדר חומצות האמינו משפיע על קיפול החלבון. המבנה התלת־ממדי חשוב לתפקודו. חומצות אמינו חיוניות חייבות להגיע מהמזון.</p><div class="hint"><b>לדיון עם המדריך</b><br>מדוע חשוב לשלב מקורות חלבון מגוונים בתפריט, במיוחד בזמן גדילה, החלמה ותיקון רקמות? איך תיישמו זאת בתפריט למטופל שהכרנו?</div>'+btn('הכנת העמדה לקבוצה הבאה','resetAsk()','ghost')]
function render(){
 question=null
 const n=state.n,k=[1,2,5,9,15].filter(v=>v<=n).length-1
 main.innerHTML=pager()+(n?'<div class="steps">'+['מלאי','משימה 1','משימה 2','משימה 3','סיכום'].map((x,i)=>'<span class="'+(i<k?'done':i===k?'on':'')+'">'+(i<k?'✓ ':'')+x+'</span>').join('')+'</div><section class="panel">'+screens[n]()+'</section>':intro())
 restore();showTeam()
 main.focus({preventScroll:true});scrollTo(0,0)
}
showTeam()
function animateModel(helix){
 let c=$('canvas'),ctx=c.getContext('2d'),start=performance.now()
 function frame(t){
 if(!c.isConnected)return
 let f=matchMedia('(prefers-reduced-motion:reduce)').matches?1:Math.min(1,(t-start)/3200),dots=[]
 ctx.clearRect(0,0,800,200);if(!helix){ctx.fillStyle='white';ctx.font='18px Rubik';ctx.textAlign='center';ctx.fillText('מקורי',200,21);ctx.fillText('שינוי',600,21)}
 if(helix){
 for(let j=0;j<3;j++)for(let i=0;i<160;i++){
 let a=2*Math.PI*(j/3+i/50)
 dots.push([40+i*4.5,100+(j-1)*50*(1-f)+49*Math.sin(a)*f,Math.cos(a)*f,colors[[0,1,4][j]],11])}
 }else for(let j=0;j<2;j++){
 let prev
 for(let i=0;i<5;i++){
 let a=i*(j?1.24:1.6),x=200+j*400+(i-2)*72*(1-f)+f*(j?68*Math.sin(a):Math.min(i-2,1)*55),y=109+f*(j?57*Math.cos(a):[45,-20,45,-20,-67][i])
 if(prev){ctx.strokeStyle='#b3c2eb';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(...prev);ctx.lineTo(x,y);ctx.stroke()}
 prev=[x,y];dots.push([x,y,Math.sin(a)*f,colors[seq[j?3:1][i]],24])}}
 for(let [x,y,z,col,r] of dots.sort((a,b)=>a[2]-b[2])){r+=z*2;let g=ctx.createRadialGradient(x-r*.3,y-r*.4,0,x,y,r);g.addColorStop(0,'#fff');g.addColorStop(.38,col);g.addColorStop(1,'#13213b');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}
 if(f<1)requestAnimationFrame(frame)}
 requestAnimationFrame(frame)
}
