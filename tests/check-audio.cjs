const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const production = fs.existsSync('public/kuba-extra/interview.js')
const root = production?'public/kuba-extra/':'dist/'
const read = (path)=>fs.readFileSync(root+path,'utf8')
const units = JSON.parse(read('curriculum.js').split(/ = /,2)[1].trim().slice(0,-1))
const catalog = JSON.parse(read('speech/catalog.js').replace(/^const KUBA_AUDIO = /,'').trim().slice(0,-1))
const actors = ['rasyid','faris','maryam']
const script = new vm.Script(read('review.js')+'\n'+read('interview.js'))
const paths = new Set()
let total=0
for(const u of units){
 const actor=actors[(u.n-1)%3]
 const media=[], dom={}
 function get(id) {
  return dom[id]??={value:'',textContent:'',setAttribute(k,v){this[k]=v},pause(){},load(){},play(){return Promise.resolve()},removeAttribute(){},classList:{add(){},remove(){}}}
 }
 class Clip{
   constructor(){media.push(this)}
   play(){this.currentTime=.5;this.onplaying();return Promise.resolve()}
   pause(){this.paused=true}
   removeAttribute(){}
   load(){}
 }
 const ctx=vm.createContext({curriculum:units,KUBA_AUDIO:catalog,location:{pathname:'/interview.html',search:'?topic='+u.id},window:{matchMedia:()=>({matches:false}),addEventListener(){}},Audio:Clip,document:{getElementById:get,addEventListener(){}},requestAnimationFrame:()=>1,cancelAnimationFrame(){},setTimeout(){},clearTimeout(){},URLSearchParams,scrollTo(){}})
 script.runInContext(ctx)
 assert.equal(media.length,1)
 assert.equal(get('teacher').textContent.toLowerCase().split(' ')[0],actor)
 for(const [i,[arab,meaning]] of u.questions.entries()){
   if(i)vm.runInContext('showQuestion('+i+')',ctx)
   assert.equal(get('arab').textContent,arab)
   assert.equal(get('meaning').textContent,meaning)
   for(let j=0;j<actors.length;j++){
     const name=actors[(u.n-1+i*2+j)%3]
     const prev=media.at(-1), stale=prev.onended
     if(j)get(name).onclick()
     if(j){assert(prev.paused);stale()}
     const a=media.at(-1)
     assert.equal(get('stage')['data-phase'],'ask')
     const item=catalog[arab]
     assert.equal(a.src,'speech/'+name+'/'+item.id+'.mp3')
     assert.equal(item[name].length,arab.split(/\s+/).length)
     paths.add(a.src)
     total++
   }
   media.at(-1).onended()
   assert.equal(get('stage')['data-phase'],'listen')
 }
 get('pace').value='slow';get('pace').onchange()
 assert.equal(media.at(-1).playbackRate,.82)
 vm.runInContext('cleanup()',ctx)
 assert(media.at(-1).paused)
 for(const line of [u.short,u.arabPrompt]){
   const lookup=catalog[line];assert(lookup[actor])
   paths.add('speech/'+actor+'/'+lookup.id+'.mp3')
 }
}
for(const path of paths)assert(fs.statSync(root+path).size>1000)
if(production)assert.deepEqual(require('../lib/arabic/voiceCards.json'),JSON.parse(read('speech/cards.json')))
assert.equal(total,1650)
console.log('PASS:',total,'tutor/question combinations,',paths.size,'MP3 files. No system TTS or online speech service.')
