// Anonymous, optional classroom progress. Only team number and step are sent.
const statusLine=$('#status'),teams=new Map()
const steps=['פתיחה','בדיקת מלאי','החלמה','הרכבת קולגן','מבנה הקולגן','מערכת העיכול','הרכבת אנזים','שינוי הרצף','תיקון הרצף','מערכת החיסון','הרכבת נוגדן','אבחון','בחירת מזון','ממתינים לקוביות','השלמת נוגדן','סיום']
function connect(id,listen){
 statusLine.textContent=' · מתחברים לכיתה…'
 let script=document.createElement('script');script.src='mqtt.min.js'
 function offline(){statusLine.textContent=' · המעקב מנותק. אפשר להמשיך עצמאית.'}
 script.onerror=offline
 script.onload=()=>{
 const topic='technoda/protein/v1/'+id, client=mqtt.connect('wss://broker.emqx.io:8084/mqtt',{reconnectPeriod:5000})
 client.on('error',offline);client.on('offline',offline)
 client.on('connect',()=>{
 statusLine.textContent=' · '+(listen?'מעקב פעיל':'קבוצה '+state.team+' מחוברת')
 if(listen)client.subscribe(topic);else report()})
 if(listen)client.on('message',(name,data)=>{
 if(data.length>8||!/^([1-9]|[1-3]\d|40):([0-9]|1[0-5])$/.test(data.toString()))return
 const [team,n]=data.toString().split(':').map(Number);teams.set(team,{n,time:Date.now()});board()})
 else{report=()=>{if(client.connected&&state.team)client.publish(topic,state.team+':'+(state.max??state.n))};setInterval(report,6000)}
 }
 document.head.append(script)
}
function board(){
 $('#board').innerHTML=[...teams].sort((a,b)=>a[0]-b[0]).map(([id,{n,time}])=>'<div class="'+(n===13?'bad':n===15?'good':'hint')+'">קבוצה '+id+' · <b>'+steps[n]+'</b>'+(Date.now()-time>24000?' · אין עדכון':'')+'</div>').join('')||'ממתינים להצטרפות קבוצות…'
}
function startRoom(){
 let id=Array.from(crypto.getRandomValues(new Uint8Array(12)),x=>x.toString(16).padStart(2,'0')).join('')
 const url=location.href.split('?')[0]+'#'+id
 main.innerHTML='<section class="panel split"><div><h2>מעקב קבוצות</h2><p>הקצו מספר שונה לכל קבוצה. סרקו את הקוד בטאבלטים ובחרו את מספר הקבוצה. השאירו את המסך הזה פתוח. למחזור חדש רעננו את הדף ופתחו חדר חדש.</p><a style="overflow-wrap:anywhere" dir="ltr" target="_blank" href="'+url+'">'+url+'</a><div id="board" aria-live="polite"></div></div><div style="text-align:center" id="qr"></div></section>'
 let script=document.createElement('script');script.src='qrcode.js';script.onload=()=>{let qr=qrcode(0,'M');qr.addData(url);qr.make();$('#qr').innerHTML=qr.createSvgTag({scalable:true})};document.head.append(script)
 connect(id,true);board();setInterval(board,7000)
}
function join(){
 state.team=Number($('#team').value);save();showTeam();render();connect(room,false)
}
if(teacher){
 main.innerHTML='<section class="panel">'+head('עמדת המדריך','הכינו לכל קבוצה טאבלט, מגש, 4 קוביות מכל צבע כחול, צהוב, ירוק וסגול וקובייה אדומה אחת. שמרו אצלכם עוד שתי אדומות לכל קבוצה.')+'<p>במהלך משימת ייצור החלבונים, בטרם מסירת הקוביות החסרות, בקשו מהתלמידים להסביר מה חסר, כמה ומדוע בחרו במקור המזון. רק אז מסרו את שתי הקוביות. אספו אותן בתום הפעילות ואפסו את הטאבלטים.</p><p class="hint">המעקב אופציונלי. מספר הקבוצה והשלב בלבד עוברים דרך שרת MQTT ציבורי של EMQX. אין להזין שמות. אם החיבור חסום, בדקו את ההתקדמות בטאבלטים עצמם.</p>'+(location.protocol==='file:'?'מעקב בין מכשירים זמין באתר המקוון בלבד.':btn('פתיחת חדר והצגת QR','startRoom()'))+'</section>'
}else if(room&&!state.team){
 main.innerHTML='<section class="panel"><h2>הצטרפות לכיתה</h2><p>בחרו את המספר שקיבלתם מהמדריך. רק מספר הקבוצה ושלב ההתקדמות יועברו דרך שרת ציבורי.</p><label>קבוצה <select id="team">'+Array.from({length:40},(_,i)=>'<option>'+(i+1)+'</option>').join('')+'</select></label> '+btn('הצטרפות','join()')+' <a href="./">עבודה עצמאית</a></section>'
}else{render();if(room)connect(room,false)}
