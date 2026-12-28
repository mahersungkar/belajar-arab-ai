const {test}=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs'),ts=require('typescript'),vm=require('node:vm')
const js=ts.transpileModule(fs.readFileSync('app/api/interview/route.ts','utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText
const run=(user=true)=>{
 const exports={},calls=[]
 const context={exports,process:{env:{OPENAI_API_KEY:'test-only'}},URL,Response,FormData,AbortSignal,
 require:id=>id==='@/lib/session'?{getUser:async()=>user?{id:'example'}:null}:require(id),
 fetch:async(path,opts)=>{
  calls.push({path,body:opts.body})
  if(path.endsWith('transcriptions'))return Response.json({text:'أنا طالب'})
  return Response.json({choices:[{message:{content:JSON.stringify({feedback:Array.from({length:3},()=>({comment:'Tes',better:'أَنَا طَالِبٌ'}))})}}]})
 }}
 vm.runInNewContext(js,context)
 return {post:async (body,origin='https://example.org')=>{
  const req=new Request('https://example.org/api/interview',{method:'POST',headers:{origin,'X-Kuba-Interview':'1'},body})
  req.headers.set('content-length',String((await req.clone().arrayBuffer()).byteLength))
  return exports.POST(req)
 },calls}
}
const payload=JSON.stringify({id:'taaruf-diri',turns:Array.from({length:3},()=>({question:'مَا اسْمُكَ؟',answer:'اسمي حسن'}))})
test('wawancara menolak tamu, permintaan lintas situs dan jawaban tidak lengkap',async()=>{
 const guest=run(false),client=run()
 assert.equal((await guest.post(payload)).status,401)
 assert.equal((await client.post(payload,'https://invalid.example')).status,403)
 assert.equal((await client.post('{}')).status,400)
 assert.equal(client.calls.length+guest.calls.length,0)
})
test('wawancara memisahkan kiriman audio dan evaluasi teks dengan respons simulasi',async()=>{
 const client=run(),form=new FormData()
 form.set('audio',new Blob([new Uint8Array(350)],{type:'audio/webm'}),'test.webm')
 assert.equal((await (await client.post(form)).json()).text,'أنا طالب')
 assert.equal(client.calls[0].body.get('language'),'ar')
 assert.equal((await (await client.post(payload)).json()).feedback.length,3)
 assert.equal(typeof client.calls[1].body,'string')
})
