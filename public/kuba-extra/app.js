const $=s=>document.querySelector(s), pop=$('#pop')
const ico=(k,n=21,w=1.9)=>'<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round">'+icons[k]+'</svg>'
const click=(action,html,cl='',label='')=>'<button class="'+cl+'" onclick="'+action+'" '+(label?'aria-label="'+label+'" title="'+label+'"':'')+'>'+html+'</button>'
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const ar=t=>'<span dir="rtl" lang="ar">'+esc(t)+'</span>'
const bar=(n,tot)=>'<div role="progressbar" aria-label="Progres" aria-valuemin="0" aria-valuemax="'+tot+'" aria-valuenow="'+Math.min(n,tot)+'" class="progress"><i style="width:'+Math.min(n*100/tot,100)+'%"></i></div>'
const key=new URLSearchParams(location.search).get('embed')==='1'?'kuba-scroll-supplement-v1':'kuba-curriculum-110',day=()=>new Date().toDateString()
let s={name:'Maher',id:1,last:{},done:{},goal:5,today:day(),minutes:0,days:[],xp:0,started:day(),partial:{}}
try{
 const current=new URLSearchParams(location.search).has('embed')?null:localStorage.getItem(key)
 if(current)Object.assign(s,JSON.parse(current))
 else if(!new URLSearchParams(location.search).has('embed')){
   const old=JSON.parse(localStorage.getItem('kuba-preview-01')||'null')
   if(old){
     const same=[1,2,3,4,23,24]
     s.name=old.name;s.goal=old.goal
     s.done=Object.fromEntries(Object.entries(old.done).filter(([id])=>same.includes(+id)))
     s.xp=Object.values(s.done).flat().length*10
     if(same.includes(old.id))s.id=old.id
   }
 }
}catch{}
const params=new URLSearchParams(location.search)
const embedded=params.get('embed')==='1'
const requestedTopic=curriculum.find(t=>t.id===params.get('topic'))
let requested=requestedTopic?.n||Number(params.get('unit'))
if(Number.isInteger(requested)&&requested>=1&&requested<=110)s.id=requested
if(!curriculum[s.id-1])s.id=1
s.last[Math.floor((s.id-1)/22)]=s.id
const units=curriculum
if(s.today!==day()){s.today=day();s.minutes=0}
const save=()=>{if(embedded)return;try{localStorage.setItem(key,JSON.stringify(s))}catch{}}
let u,level,group,done,next,progress,timer,sounds=[],audioURL,rec,stream,attempt=0
const tile=i=>'<span class="tile" style="--accent:'+activities[i][3]+';--soft:'+activities[i][4]+'">'+ico(activities[i][2],25)+'</span>'
const names=['Belajar','Latihan','TOAFL','Panggilan','Profil']
$('#tabs').innerHTML=names.map((t,i)=>click(['goHome()','practice()','exam()','talk(true)','profile()'][i],ico(['BookOpen','MessageSquareText','GraduationCap','Phone','UserRound'][i],20)+t,'tab '+(i?'':'active'))).join('')
function goHome(){closePop();window.scrollTo({top:0,behavior:'smooth'})}
function syncContext(){
 u=units[s.id-1];level=levels.indexOf(u.level);group=units.filter(v=>v.level===u.level)
 done=s.done[s.id]||[];next=activities.findIndex((_,i)=>!done.includes(i));progress=done.length
 activities[4][1]=u.questions.length+' giliran percakapan'
}
function activate(id){
 if(!units[id-1])return false
 s.id=id;s.last[Math.floor((id-1)/22)]=id;syncContext();save()
 const url=new URL(location.href);url.searchParams.set('unit',id);history.replaceState(null,'',url)
 return true
}
function jump(id){
 const target=document.getElementById?.('unit-'+units[id-1]?.id)
 target?.scrollIntoView({behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches?'instant':'smooth',block:'start'})
}
function choose(id){closePop();if(!activate(id))return;render();jump(id)}
function switchLevel(l){choose(1+l*22)}
function runFor(n,i){if(activate(n))run(i)}
function notesFor(n){if(activate(n))openUnitNotes()}
function sayFor(n){if(activate(n))say(u.short)}
function startFor(n){if(activate(n))run(next<0?0:next)}
function unitCard(v){
 const n=v.n,l=levels.indexOf(v.level),completed=s.done[n]||[],count=completed.length
 const upcoming=activities.findIndex((_,i)=>!completed.includes(i)),label='Unit '+n+' &nbsp;·&nbsp; '+v.level+' · '+labels[l]
 return '<article class="unit-card" id="unit-'+esc(v.id)+'" data-unit="'+n+'" tabindex="-1" aria-labelledby="heading-'+esc(v.id)+'">'+
 '<div class="hero '+(v.title.length>28?'longtitle':'')+'"><div class="heroContent"><div class="eyebrow">'+label+'</div><h2 id="heading-'+esc(v.id)+'">'+esc(v.title)+'</h2><div class="row sample"><span class="phrase" dir="rtl" lang="ar">'+esc(v.short)+'</span>'+click('sayFor('+n+')',ico('Volume2',18),'hear','Dengarkan kalimat Unit '+n)+'</div>'+click('startFor('+n+')',ico(upcoming<0?'RotateCcw':'Play',16)+(upcoming<0?'Ulangi unit':count?'Lanjutkan belajar':'Mulai belajar'),'start')+'</div>'+click('notesFor('+n+')',ico('NotebookText',21),'note','Catatan Unit '+n)+'</div>'+
 '<div class="between lessonhead"><h3>Aktivitas Unit '+n+'</h3><div class="row count">'+bar(count,6)+'<span>'+count+'/6 selesai</span></div></div><div class="timeline">'+activities.map((a,i)=>{
 const ok=completed.includes(i),locked=i===5&&count<5,active=i===upcoming,sub=s.partial[n+'-'+i]&&!ok?'Perlu diulang':i===4?v.questions.length+' giliran percakapan':a[1]
 return click('runFor('+n+','+i+')','<span class="point">'+(ok?ico('Check',16,3):'')+'</span><span class="entry">'+tile(i)+'<span class="grow"><strong>'+a[0]+'</strong><span class="meta">'+sub+'</span></span>'+(ok?'<span class="status">Selesai</span>':active?'<span class="status">Berikutnya</span>':'')+'<span class="trailing">'+ico(locked?'LockKeyhole':'ChevronRight',18)+'</span></span>','item '+(ok?'done':active?'now':locked?'locked':''),'Unit '+n+': '+a[0]+', '+(ok?'selesai':locked?'terkunci':active?'berikutnya':sub))
 }).join('')+'</div></article>'
}
let courseRendered=false
function render(){
 syncContext()
 $('#name').textContent=s.name
 $('#levels').innerHTML=levels.map((l,i)=>click('switchLevel('+i+')',l,i===level?'chosen':'','Lompat ke level '+l)).join('')+click('listUnits()',ico('LayoutList',17)+' Cari','find-button','Cari unit')
 $('#levels').querySelectorAll('button').forEach((b,i)=>{if(i<levels.length)b.setAttribute('aria-pressed',i===level)})
 let streak=0,d=new Date()
 if(!s.days.includes(day()))d.setDate(d.getDate()-1);while(s.days.includes(d.toDateString())){streak++;d.setDate(d.getDate()-1)}
 $('#score').innerHTML=click('target()',ico('Flame',21)+streak+' hari','stat')+click('profile()',ico('Zap',19)+s.xp+' XP','stat')+click('profile()',esc(s.name[0].toUpperCase()),'avatar','Profil')
 const goalMarkup=click('target()',ico('Target',18)+'Target hari ini'+bar(s.minutes,s.goal)+'<b>'+s.minutes+'/'+s.goal+' mnt</b>','compactgoal')
 if(!courseRendered){
   $('#course').innerHTML='<div id="mobile-goal">'+goalMarkup+'</div>'+
    levels.map((l,i)=>'<section class="level-group" id="level-'+l+'"><h2 class="level-heading">'+l+' · '+labels[i]+' <small>Unit '+(i*22+1)+'–'+((i+1)*22)+'</small></h2>'+units.filter(v=>v.level===l).map(unitCard).join('')+'</section>').join('')
   courseRendered=true
 }else{
   const mobileGoal=document.getElementById?.('mobile-goal');if(mobileGoal)mobileGoal.innerHTML=goalMarkup
   const card=document.getElementById?.('unit-'+u.id);if(card)card.outerHTML=unitCard(u)
 }
 $('#goal').innerHTML=goalPanel()
 $('#units').innerHTML='<div class="between"><h2 class="title">'+ico('LayoutList',21)+'Daftar unit</h2>'+click('listUnits()','Cari unit '+ico('LayoutList',16),'tag row')+'</div><p class="meta">Semua 110 unit tersedia di halaman. Pilih nomor untuk melompat.</p><div class="unitprogress">'+Object.values(s.done).filter(v=>v.length===6).length+'/110 unit selesai</div><div id="scrollUnits">'+unitList(units)+'</div>'
 centerSelected('#scrollUnits');save()
}
function unitList(list=units){
  return '<div class="ulist">'+list.map(v=>{
    const count=(s.done[v.n]||[]).length
    return click('choose('+v.n+')','<span class="idx">'+(count===6?ico('Check',18):String(v.n).padStart(2,'0'))+'</span><span class="unitText"><strong>'+esc(v.title)+'</strong><small>'+v.level+' · '+(count===6?'Selesai':count?count+'/6 aktivitas':'6 aktivitas')+'</small></span>'+ico('ChevronRight',16),'urow '+(v===u?'sel':''),'Unit '+v.n+' '+v.title)
  }).join('')+'</div>'
}
function searchUnits(value){
 const ask=value.toLowerCase().trim().replace(/^unit\s*/,'')
 const result=ask?curriculum.filter(v=>v.n===Number(ask)||v.title.toLowerCase().includes(ask)||v.level.toLowerCase()===ask):units
 $('#matches').innerHTML=result.length?unitList(result):'<p>Unit tidak ditemukan. Coba nomor 1–110 atau kata lain.</p>'
 $('#matches').scrollTop=0
}
function listUnits(){
 modal('Pilih unit','<input type="search" id="findUnit" aria-label="Cari semua unit" placeholder="Cari nomor 1–110 atau judul" oninput="searchUnits(this.value)"><div class="actions filter">'+levels.map((l,i)=>click('choose('+(1+i*22)+')',l,i===level?'start':'choice')).join('')+'</div><div id="matches">'+unitList()+'</div>')
 centerSelected('#matches')
}
function centerSelected(sel){
 const list=$(sel),row=list.querySelector('.sel')
 if(row)list.scrollTop=Math.max(0,row.offsetTop-list.clientHeight/2+row.clientHeight/2)
}


function goalPanel(){let today=(new Date().getDay()+6)%7;return '<div class="between"><h2 class="title"><span class="gold">'+ico('Target',21)+'</span>Target hari ini</h2>'+click('target()',ico('SlidersHorizontal',16),'round','Atur target')+'</div><div class="between meter"><span>Waktu belajar</span><b>'+s.minutes+' / '+s.goal+' menit</b></div>'+bar(s.minutes,s.goal)+'<div class="days">'+['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map((d,i)=>{let date=new Date();date.setDate(date.getDate()+i-today);let past=i<today&&(s.days.includes(date.toDateString()));return '<span class="day '+(past?'past':i===today?'today':'')+'">'+d+'<i>'+(past?ico('Check',15):i===today?ico('Flame',16):'')+'</i></span>'}).join('')+'</div>'}
function stop(){stopClip();attempt++;window.speechSynthesis?.cancel();if(rec?.state==='recording')rec.stop();stream?.getTracks().forEach(t=>t.stop());if(audioURL)URL.revokeObjectURL(audioURL);audioURL=null;rec=null;stream=null}
function returnToKuba(){window.parent.postMessage({type:'kuba-supplement-close'},location.origin)}
function closePop(){stop();if(pop.open)pop.close();if(embedded)returnToKuba()}
function modal(title,inner){
stop();sounds=[];pop.innerHTML='<div class="between"><h2 id="popTitle" tabindex="-1" autofocus>'+esc(title)+'</h2>'+click('closePop()',ico('X',19),'round','Tutup')+'</div><div class="body">'+inner+'</div><div role="status" id="info" class="meta"></div>';if(!pop.open)pop.showModal();pop.scrollTop=0}
pop.addEventListener('cancel',()=>{stop();if(embedded)returnToKuba()});pop.addEventListener('click',e=>{if(e.target===pop&&e.clientX!==0){const r=pop.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closePop()}})
function tell(t){let el=pop.open?$('#info'):$('#toast');if(!el)return;el.textContent=t;clearTimeout(timer);timer=setTimeout(()=>el.textContent='',4400)}
let sampleClip=null
function stopClip(){
 const a=sampleClip
 sampleClip=null
 if(a){a.onended=null;a.onerror=null;a.pause()}
}
function say(t,speed=1){
 stopClip()
 const item=typeof KUBA_AUDIO==='undefined'?null:KUBA_AUDIO[t]
 const actor=['rasyid','faris','maryam'][(u.n-1)%3]
 if(item?.[actor] && typeof Audio!=='undefined'){
   window.speechSynthesis?.cancel()
   const a=sampleClip=new Audio('speech/'+actor+'/'+item.id+'.mp3')
   a.playbackRate=speed
   a.onended=()=>{if(sampleClip===a)stopClip()}
   a.onerror=()=>{if(sampleClip===a){stopClip();tell('Audio belum termuat. Periksa koneksi dan coba lagi.')}}
   a.play().catch(()=>{if(sampleClip===a){stopClip();tell('Ketuk tombol suara untuk mencoba lagi.')}})
   return
 }
 let synth=window.speechSynthesis;if(!synth)return tell('Suara Arab belum tersedia di browser ini.');synth.cancel();let score=v=>(/natural|neural|enhanced|premium|google/i.test(v.name)?40:0)+(/^ar[-_]sa/i.test(v.lang)?20:0)+([/hamed/i,/fahed/i,/zariyah|salma|hoda/i][(u.n-1)%3].test(v.name)?50:0);let voice=synth.getVoices().filter(v=>/^ar([-_]|$)/i.test(v.lang)&&!/espeak|festival|mbrola/i.test(v.name)).sort((a,b)=>score(b)-score(a))[0];if(!voice&&synth.getVoices().length)return tell('Suara Arab tidak tersedia. Gunakan teks untuk berlatih.');let m=new SpeechSynthesisUtterance(t);m.lang=voice?.lang||'ar-SA';if(voice)m.voice=voice;m.rate=speed;m.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))tell('Audio tidak tersedia. Coba gunakan suara Arab di perangkat Anda.')};synth.speak(m)}
function target(){modal('Target harian','<p>Tentukan waktu belajar yang ingin dicapai setiap hari.</p><label>Durasi <b id="dur" class="gold">'+s.goal+' menit</b><input type="range" min="1" max="30" value="'+s.goal+'" oninput="document.getElementById(\'dur\').textContent=this.value+\' menit\'"></label>'+click("s.goal=+document.querySelector('dialog input').value;render();closePop()",'Simpan target','start'))}
function profile(){modal('Profil belajar','<label>Nama panggilan<input id="nick" maxlength="20" value="'+esc(s.name)+'"></label><p>'+s.xp+' XP · '+Object.values(s.done).filter(x=>x.length===6).length+' dari 110 unit selesai</p>'+click('target()','Target harian · '+s.goal+' menit','choice')+click("s.name=document.getElementById('nick').value.trim()||s.name;render();closePop()",'Simpan','start')+'<small>Progres tersimpan di browser ini. Durasi dihitung dari estimasi aktivitas yang selesai.</small>')}

function practice(){modal('Latihan · Unit '+s.id,activities.map((a,i)=>click('run('+i+')',tile(i)+'<span class="grow">'+a[0]+'<small>'+a[1]+'</small></span>'+ico('ChevronRight',17),'choice row')).join(''))}
function run(i){if(i===5&&progress<5&&!embedded)return modal('Tantangan Unit','<p>Selesaikan lima aktivitas sebelumnya untuk membuka evaluasi. Tersisa '+(5-progress)+' aktivitas.</p>'+click('run(next)','Lanjutkan belajar','start'));if(i===1)pattern();else if(i===0||i===5)quiz(i);else if(i===4)talk(false);else repeat(i,0)}
function finish(i){let first=!done.includes(i);if(first){s.done[s.id]=[...done,i];s.minutes+=[2,3,2,3,3,5][i];s.xp+=10;if(!s.days.includes(day()))s.days.push(day());delete s.partial[s.id+'-'+i];if(embedded){syncContext();save()}else render()}
if(embedded){
 modal('Latihan selesai','<div class="box"><span class="gold">'+ico('CircleCheck',45)+'</span><h3>'+activities[i][0]+'</h3><p>Latihan tambahan selesai; progres percakapan KUBA tidak diubah.</p></div><button class="start" onclick="returnToKuba()">Kembali ke KUBA</button>')
 return
}
let following=units[units.indexOf(u)+1],go=next>=0?'run(next)':following?'choose('+following.n+')':'listUnits()'
modal(progress===6?'Unit selesai!':'Latihan selesai','<div class="box"><span class="gold">'+ico('CircleCheck',45)+'</span><h3>'+activities[i][0]+'</h3><p>'+progress+' dari 6 aktivitas selesai'+(first?' · +10 XP':'')+'</p></div>'+click(go,next>=0?'Lanjut ke '+activities[next][0]:following?'Buka Unit '+following.n:'Pilih unit','start')+click('closePop()','Kembali ke unit','choice'))}
function shuffled(arr){let a=[...arr];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let answerAction
function openUnitNotes(){
 const samples=[...u.hints.map(h=>[h.arab,h.arti,h.latin]),...u.questions]
 const cards=samples.map(([a,b,c],idx)=>click('say(sounds['+idx+'])',ico('Volume2',18)+'<span class="grow" style="text-align:right">'+ar(a)+(c?'<small class="gold">'+esc(c)+'</small>':'')+'<small>'+esc(b)+'</small></span>','choice row'))
 modal('Catatan Unit '+s.id,'<h3>'+esc(u.title)+'</h3><p>'+esc(u.idPrompt)+'</p><h3>Kosakata & ungkapan</h3>'+cards.slice(0,u.hints.length).join('')+'<h3>Pertanyaan tutor</h3>'+cards.slice(u.hints.length).join('')+'<h3>Contoh jawaban</h3>'+click('say(u.model.join(\' \'))',ico('Volume2',18)+ar(u.model.join(' ')),'choice row'))
 sounds=samples.map(t=>t[0])
}
function quiz(i,k=0){
 const reverse=i===5&&k===1
 const qs=i===0?u.hints:[u.hints[1],u.hints[2],u.hints[0]]
 const q=qs[k], answer=reverse?q.arab:q.arti
 const other=u.hints.map(h=>reverse?h.arab:h.arti).filter(t=>t!==answer)
 const choices=shuffled([answer,...shuffled([...new Set(other)]).slice(0,2)])
 const listen=i===5&&k===2
 const text=listen?'<details><summary>Tampilkan teks Arab</summary>'+ar(q.arab)+'</details>':reverse?esc(q.arti):ar(q.arab)
 const instruction=listen?'Dengarkan ucapan tutor, lalu pilih artinya.':reverse?'Pilih ungkapan Arab yang sesuai.':'Pilih arti yang sesuai.'
 const total=i===5?4:qs.length
 modal(activities[i][0],'<div class="meta">Unit '+s.id+' · Soal '+(k+1)+' dari '+total+'</div>'+bar(k,total)+'<p>'+instruction+'</p><div class="box">'+(reverse?'':click('say(sounds[0])',ico('Volume2',18)+(listen?' Dengarkan':''),'row gold','Dengarkan'))+text+'</div>'+choices.map((o,j)=>click('answerAction('+j+',this)',reverse?ar(o):esc(o),'choice')).join(''))
 sounds=[q.arab]
 answerAction=(j,b)=>{
  if(choices[j]!==answer){b.classList.add('bad');b.disabled=true;tell('Belum tepat. Coba sekali lagi.');retryMark(i);return}
  if(k===qs.length-1){if(i===5)pattern(5,1);else finish(i)}
  else quiz(i,k+1)
 }
}
function retryMark(i){
 if(!done.includes(i)){s.partial[s.id+'-'+i]=1;if(embedded)save();else render()}
}
let selectWord,undoWord
function pattern(i=1,k=0){
 let [line,meaning]=u.patterns[k]
 const words=line.split(/\s+/),pieces=[],order=[]
 const blockSize=Math.ceil(words.length/8)
 for(let z=0;z<words.length;z+=blockSize)pieces.push(words.slice(z,z+blockSize).join(' '))
 let pool=shuffled(pieces)
 if(pool.join(' ')===line)pool.push(pool.shift())
 const count=i===5?4:2
 modal(activities[i][0],'<small>Unit '+s.id+' · Soal '+(i===5?4:k+1)+' dari '+count+'</small>'+bar(i===5?3:k,count)+'<p>Ketuk kata dari kanan ke kiri untuk menyusun ungkapan berikut.</p><div class="box">'+esc(meaning)+click('say(sounds[0],.85)',ico('Volume2',17)+' Dengarkan contoh','row gold')+'</div><div class="wordline" id="built" dir="rtl"></div><div class="wordline" id="pool" dir="rtl"></div><div class="actions">'+click('pattern('+i+','+k+')','Ulangi','choice')+'<button class="start" id="verify">Periksa</button></div>')
 sounds=[line]
 const draw=()=>{
  $('#info').textContent=''
  $('#built').innerHTML=order.map((a,j)=>click('undoWord('+j+')',ar(pool[a]),'chip')).join('')||'<small>Susun di sini</small>'
  $('#pool').innerHTML=pool.map((a,j)=>order.includes(j)?'':click('selectWord('+j+')',ar(a),'chip')).join('')
  $('#verify').disabled=order.length!==pool.length
 }
 selectWord=j=>{order.push(j);draw()};undoWord=j=>{order.splice(j,1);draw()}
 $('#verify').onclick=()=>{
  if(order.map(j=>pool[j]).join(' ')!==pieces.join(' ')){retryMark(i);tell('Urutan belum sesuai contoh. Ketuk kata untuk mengembalikannya.');return}
  if(i===1&&k===0)pattern(1,1);else finish(i)
 }
 draw()
}
function repeat(i,k){
 const tongue=i===2,steps=tongue?3:u.model.length+1,full=k===steps-1
 let t=tongue?u.twister:full?u.model.join(' '):u.model[k],speed=tongue?[.65,.9,1.13][k]:.84
 const label=tongue?'Putaran '+(k+1)+' dari 3 · Tempo '+['pelan','normal','cepat'][k]:'Bagian '+(k+1)+' dari '+steps+(full?' · Gabungkan semua bagian':'')
 modal(activities[i][0],'<p>'+label+'</p>'+bar(k,steps)+'<div class="box">'+ar(t)+click('say(sounds[0],'+speed+')',ico('Volume2',19)+' Dengarkan contoh','row gold')+'</div><p>Tirukan dengan suara lantang. Rekam dan bandingkan suaramu dengan contoh.</p>'+recbox()+click(full?'finish('+i+')':'repeat('+i+','+(k+1)+')',full?'Selesaikan latihan':'Sudah mencoba, lanjut','start')+'<small>Rekaman hanya diputar di perangkat ini dan dihapus saat berpindah langkah.</small>')
 sounds=[t]
}





function recbox(){return '<div class="actions">'+click('recordVoice(this)',ico('Mic',18)+' Rekam suara','choice')+'</div><div id="playback" hidden></div>'}
async function recordVoice(btn){
stopClip();window.speechSynthesis?.cancel()
if(rec?.state==='recording'){rec.stop();return}
if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return tell('Mikrofon tidak tersedia. Anda tetap bisa berlatih secara mandiri.')
let id=attempt;btn.disabled=true
try{let src=await navigator.mediaDevices.getUserMedia({audio:true});if(id!==attempt){src.getTracks().forEach(t=>t.stop());return}
stream=src;const chunks=[];let recorder=new MediaRecorder(src);rec=recorder;recorder.ondataavailable=e=>chunks.push(e.data)
recorder.onstop=()=>{src.getTracks().forEach(t=>t.stop());if(id!==attempt)return;btn.innerHTML=ico('Mic',18)+' Rekam ulang';let p=$('#playback');p.hidden=false;if(audioURL)URL.revokeObjectURL(audioURL);audioURL=URL.createObjectURL(new Blob(chunks,{type:recorder.mimeType}));p.innerHTML='<audio controls src="'+audioURL+'"></audio><small>Dengarkan kembali dan bandingkan dengan contoh.</small>';if($('#spoken'))$('#spoken').disabled=false}
recorder.start();btn.innerHTML=ico('Square',16)+' Hentikan rekaman';setTimeout(()=>{if(recorder.state==='recording')recorder.stop()},60000)
}catch(e){stream?.getTracks().forEach(t=>t.stop());tell('Mikrofon belum dapat digunakan. Periksa izin di browser atau latihan tanpa rekaman.')}finally{btn.disabled=false}}


let turns=[],voiceMode=false
function talk(voice){turns=[];voiceMode=voice;chat()}
function chat(){
const tutorName=['Rasyid','Faris','Maryam'][(u.n-1)%3]
let j=turns.length,qs=u.questions,N=qs.length
let liveId=encodeURIComponent(u.id)
let body='<div class="between"><b class="gold">Terpandu · '+j+'/'+N+' giliran</b>'+click('voiceMode=!voiceMode;chat()',ico(voiceMode?'MessageSquareText':'Phone',16)+(voiceMode?' Teks':' Suara'),'mini')+'</div>'+bar(j,N)+'<div class="chat">'+turns.map((a,y)=>'<div class="bubble" dir="rtl" lang="ar">'+esc(qs[y][0])+'</div><div class="bubble me" dir="auto">'+esc(a)+'</div>').join('')+'</div>'
if(j<N)body+='<div class="box">'+ar(qs[j][0])+'<small>'+esc(qs[j][1])+'</small>'+click('say(sounds[0])',ico('Volume2',18)+' Dengarkan '+tutorName,'row gold')+'</div>'+(voiceMode?recbox()+'<button class="start" id="spoken" onclick="sendTurn()" disabled>Lanjut setelah merekam</button>':'<form class="form" onsubmit="event.preventDefault();sendTurn()"><input id="reply" dir="auto" placeholder="Tulis jawaban…" aria-label="Jawaban" required maxlength="360"><button class="start">Kirim</button></form>')
else body+='<p>Kamu sudah menjawab semua pertanyaan '+tutorName+'.</p>'+click('finish(4)','Selesaikan latihan','start')
body+='<small>Percakapan contoh dengan pertanyaan tetap. Jawaban tidak dikirim ke server atau dinilai oleh AI.</small>'
if(liveId)body+='<a class="row gold mini" target="_blank" rel="noopener" href="https://belajar.kursuskuba.com/tutor?scenario=lesson-'+liveId+'&mode='+(voiceMode?'call':'chat')+'">Buka tutor di situs KUBA (tab baru)</a>'
modal(tutorName+' · '+u.title,body);sounds=[qs[j]?.[0]];let log=$('.chat');log.scrollTop=log.scrollHeight
}
function sendTurn(){let t=voiceMode?'Latihan suara selesai':$('#reply').value.trim();if(!t)return;turns.push(t);chat()}
function exam(k=0,n=0){let questions=[['هَذَا ... جَدِيدٌ','كِتَابٌ','كِتَابًا','كِتَابٍ'],['ذَهَبْتُ إِلَى ...','الْمَدْرَسَةِ','الْمَدْرَسَةَ','الْمَدْرَسَةُ'],['كَانَ الْجَوُّ ...','جَمِيلًا','جَمِيلٌ','جَمِيلٍ']]
if(k===3)return modal('Hasil latihan TOAFL','<div class="box"><h2>'+n+' dari 3 benar</h2><p>Latihan struktur bahasa</p></div>'+click('exam()','Coba lagi','start'))
const [text,...opt]=questions[k];modal('TOAFL · Latihan struktur','<p>Soal '+(k+1)+' dari 3 · Lengkapi kalimat.</p><div class="box">'+ar(text)+'</div>'+shuffled(opt).map(t=>click('answerAction('+opt.indexOf(t)+',this)',ar(t),'choice')).join(''));answerAction=(v,b)=>{pop.querySelectorAll('.choice').forEach(el=>el.disabled=true);b.classList.add(v?'bad':'ok');$('.body').insertAdjacentHTML('beforeend','<p>'+(v?'Jawaban yang tepat '+ar(opt[0]):'Benar!')+'</p>'+click('exam('+(k+1)+','+(n+(v===0))+')',k===2?'Lihat hasil':'Soal berikutnya','start'))}}
if(embedded){
 document.body.classList.add('embedded-mode')
 syncContext()
 const activity=Number(params.get('activity'))
 if(Number.isInteger(activity)&&activity>=0&&activity<6)run(activity)
 else openUnitNotes()
}else{
 render()
 if(requested>=1&&requested<=110&&document.getElementById)requestAnimationFrame(()=>jump(requested))
}
