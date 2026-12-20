const $=s=>document.querySelector(s)
const paths={bookmark:'M6 3h12v18l-6-4-6 4z',moon:'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',down:'m6 9 6 6 6-6',case:'M3 7h18v13H3zM9 7V4h6v3M3 12h18M12 11v3',pin:'M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6M12 7v.5',open:'M14 4h6v6m0-6L10 14m0-9H4v15h15v-6'}
const icon=(k,n=18)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`
document.querySelectorAll('[data-i]').forEach(i=>i.innerHTML=icon(i.dataset.i))
const countries=['All countries','United Kingdom','United States','Canada','India','Germany','Ireland','Australia','Singapore','France','Netherlands','Poland','Japan']
const companies={}
for(const line of `Google|3064ec|123456789abc|Google builds Search, Android, YouTube and Google Cloud. Be ready to explain how your solution scales to millions of users.
Adobe|cf3434|123456789ac|Adobe makes creative and document software including Photoshop and Acrobat. Consider memory use when processing large files.
ARM|087b98|12456|Arm designs processor architectures and IP. Practise explaining memory use and bitwise operations.
Airbnb|d63455|123456789ac|Airbnb connects travellers with hosts. Think through overlapping bookings, date ranges and search ranking.
Amazon|b96006|123456789abc|Amazon operates an online marketplace, logistics networks and AWS. Prepare an example of taking ownership and improving a customer experience.
Apple|50596c|123456789abc|Apple designs devices, operating systems and online services. Discuss trade-offs between performance, battery life and privacy.
Atlassian|1658cf|1234578ac|Atlassian builds Jira and Confluence for collaborative work. Consider dependencies between tasks and concurrent document edits.
Barclays|007aa7|12468ac|Barclays provides consumer and investment banking. Explain how you would prevent duplicate transactions.
Bloomberg|3551ae|1235789ac|Bloomberg delivers financial news and market data through its Terminal. Consider how to process updates with low latency.
Capital One|155b91|123|Capital One provides banking and credit cards. Think about detecting anomalous transactions in a stream.
Cisco|08779a|123456789abc|Cisco develops networking and security products. Practise modelling network routes as graphs.
Dropbox|245aca|12368|Dropbox builds tools for storing, syncing and sharing files.
Goldman Sachs|366da9|12345789bc|Goldman Sachs works in investment banking and asset management. Discuss numerical precision and handling incomplete market data.
IBM|154ecc|123456789abc|IBM builds enterprise software and hybrid cloud infrastructure. Prepare to explain how you would diagnose a service failure.
Intuit|245aca|12347|Intuit develops QuickBooks and TurboTax. Consider rounding, validation and financial record reconciliation.
LinkedIn|0866aa|123456789ac|LinkedIn runs a professional network and recruiting platform. Explore how to find mutual connections efficiently.
Meta|1665db|123456789abc|Meta operates Facebook, Instagram and WhatsApp. Think through graph traversal and ranking a personalised feed.
Microsoft|0878be|123456789abc|Microsoft builds Azure, Windows and Microsoft 365. Walk through edge cases and testing for a shared service.
Morgan Stanley|335c8a|12345789bc|Morgan Stanley provides investment banking and wealth management. Consider correctness when processing concurrent updates.
Netflix|ca1522|1234589ac|Netflix streams films and series globally. Consider caching and reliability when demand spikes.
Nvidia|52820a|12345789abc|NVIDIA designs GPUs and accelerated computing platforms. Explain which operations can run in parallel.
Oracle|bc392a|123456789abc|Oracle builds databases and cloud services. Compare indexing strategies for frequent lookups and writes.
PayPal|1057ab|123456789ac|PayPal processes digital payments. Explain what happens if a network request is retried.
Qualcomm|2456ba|12459c|Qualcomm develops wireless technologies and mobile processors.
Reddit|bc461c|1236|Reddit runs online communities organised around topics and interests.
Roku|6b3bb3|1234|Roku develops streaming devices, TV software and a streaming platform.
Salesforce|0077ad|123456789abc|Salesforce builds cloud software for customer relationships. Think about access permissions across organisations.
Samsung|203ca7|123456789abc|Samsung develops consumer devices and semiconductors. Consider algorithms that work with limited memory.
Spotify|098343|12345789ac|Spotify streams music and podcasts. Explore efficient ways to find the most played tracks.
Stripe|6453d7|123456789ac|Stripe builds payment infrastructure and APIs. Discuss failure recovery and preventing duplicate payments.
Tesla|c62739|1235789ac|Tesla develops electric vehicles and energy storage. Consider processing continuous sensor data efficiently.
TikTok|ab2664|12356789ac|TikTok runs a short-form video platform. Consider ranking content from a large stream of events.
Uber|343c51|12345789abc|Uber connects riders, drivers and delivery partners. Think about nearby driver searches and shortest paths.
Visa|273fa4|123456789abc|Visa operates a global payments network. Discuss availability and detecting repeated requests.`.split('\n')){
 const [name,color,locations,bio]=line.split('|')
 companies[name]={color:'#'+color,locations,bio}
}
const additionalCompanies=new Set(['ARM','Dropbox','Qualcomm','Reddit','Roku'])
function logo(name,size=21){
 if(additionalCompanies.has(name))return `<span class="company-initial ${size===72?'logo':''}" aria-hidden="true">${name[0]}</span>`
 return `<img alt="" class="${size===72?'logo':''}" width="${size}" height="${size}" src="logos/${name.toLowerCase().replaceAll(' ','')}.png">`
}
let name='Google',country=countries[0],data=[],level='All',page=0,descending=true,request=0,loading=false,loadFailed=false
const roles=[
 {label:'Software Engineer',topics:['Array','String','Linked List','Hash Table','Binary Search','Tree','Binary Tree','Graph Theory','Dynamic Programming','Design']},
 {label:'AI / ML Engineer',topics:['Math','Probability and Statistics','Matrix','Randomized','Reservoir Sampling','Divide and Conquer','Dynamic Programming']},
 {label:'Data Engineer',topics:['Database','Data Stream','Hash Table','Sorting','Heap (Priority Queue)','Counting','Design']},
 {label:'Backend Engineer',topics:['Database','Design','Data Stream','Hash Table','Queue','Graph Theory','Trie']},
 {label:'Frontend Engineer',topics:['Array','String','String Matching','Stack','Tree','Binary Tree','Recursion']},
 {label:'Embedded Systems Engineer',topics:['Bit Manipulation','Bitmask','Linked List','Queue','Stack','Simulation']},
 {label:'Quantitative Finance',topics:['Math','Probability and Statistics','Dynamic Programming','Prefix Sum','Greedy','Binary Search']}
]
const roleSelect=$('#role')
let role='',practiceQuestions=[]

function questionsForRole({topics}){
 return data.filter(r=>(r[4]||'').split(',').some(topic=>topics.includes(topic.trim())))
}
function refreshPractice(){
 const selected=roles.find(option=>option.label===role)
 practiceQuestions=selected?questionsForRole(selected):data
 $('#role-note').textContent=selected&&!loading&&!loadFailed
   ? `${practiceQuestions.length} of ${data.length} questions match ${selected.label} practice topics. Matches are based on topic tags.`
   : 'Choose a target role to filter by related problem topics.'
 if(!loading&&!loadFailed)profile()
 render()
 renderInsights()
 resetMock()
}
roleSelect.onchange=()=>{
 role=roleSelect.value
 page=0
 refreshPractice()
}
let saved=JSON.parse(localStorage.prepBookmarks||'{}')
$('#count').textContent=Object.keys(saved).length
const available=()=>Object.keys(companies).filter(n=>country===countries[0]||companies[n].locations.includes(countries.indexOf(country).toString(16))).sort()
function combo(id,label,get,options,choose){
 const box=$(id)
 box.innerHTML=`<label class="field">${icon(id==='#country'?'pin':'search')}<input autocomplete="off" aria-label="${label}">${icon('down',16)}</label><div class="menu" hidden></div>`
 const input=box.querySelector('input'),menu=box.lastElementChild
 function close(){menu.hidden=true;input.value=get()}
 function show(q=''){
   menu.hidden=false;menu.replaceChildren()
   const term=q.toLowerCase().trim()
   for(const n of options().filter(n=>(n+({'United Kingdom':' UK Britain England','United States':' US USA','Meta':' Facebook'}[n]||'')).toLowerCase().includes(term))){
     const b=document.createElement('button')
     b.innerHTML=(id==='#company'?logo(n):'')+n
     b.onclick=()=>{choose(n);close();input.blur()}
     menu.append(b)
   }
   if(!menu.children.length)menu.textContent='No matches'
 }
 input.onfocus=()=>{input.select();show()}
 input.onclick=()=>{if(menu.hidden)show();input.select()}
 input.oninput=()=>show(input.value)
 box.onfocusout=e=>{if(!box.contains(e.relatedTarget))close()}
 box.onkeydown=e=>{
   if(e.key==='Escape'){close();input.blur()}
   if(e.key==='Enter'&&e.target===input)menu.firstElementChild?.click()
   if(e.key==='ArrowDown'||e.key==='ArrowUp'){
     e.preventDefault()
     if(menu.hidden)show()
     const next=e.target===input?menu.firstElementChild:e.key==='ArrowDown'?e.target.nextElementSibling:e.target.previousElementSibling
     ;(next||input).focus()
   }
 }
 close()
}
combo('#company','Company',()=>name,available,n=>{name=n;loadCompany()})
combo('#country','Country',()=>country,()=>countries,n=>{country=n;if(!available().includes(name))name=available()[0];loadCompany()})
function theme(){
 const c=companies[name].color
 document.body.style.setProperty('--accent',document.body.classList.contains('dark')?'color-mix(in srgb,'+c+' 57%,white)':c)
}
document.body.classList.toggle('dark',localStorage.prepMode==='dark')
$('#theme').onclick=()=>{localStorage.prepMode=document.body.classList.toggle('dark')?'dark':'light';theme()}
function profile(){
 const questions=practiceQuestions
 const medium=questions.filter(r=>r[1]==='MEDIUM').length
 const tip=['','Internship: Talk through a simple solution before optimising it. Prepare a project example that shows how you learned a new tool.','Spring week / Insight: Start with easy problems. Prepare a reason for choosing this company and a question about its teams.','Placement: Explain your contribution to a team project, including how you tested and debugged your work.','Graduate scheme: Compare time and space complexity, then explain a technical trade-off from a project.'][$('#program').selectedIndex]
 $('#profile').innerHTML=`<div class="profile">${logo(name,72)}<div class="bio"><h2>${name}</h2><p>${companies[name].bio}</p></div><div class="stat"><small>Problems</small><strong>${questions.length}</strong></div><div class="stat"><small>Unique topics</small><strong>${new Set(questions.flatMap(r=>(r[4]||'').split(', ')).filter(Boolean)).size}</strong></div><div class="stat"><small>Medium difficulty</small><strong>${questions.length?Math.round(100*medium/questions.length)+'%':'—'}</strong></div></div>${tip?'<p id="tip">'+tip+'</p>':''}`
}
$('#program').onchange=()=>{if(data.length)profile()}
async function loadCompany(){
 const id=++request
 theme()
 $('#company input').value=name
 data=[];page=0;level='All';$('#query').value=''
 loading=true;loadFailed=false
 roleSelect.disabled=true
 refreshPractice()
 $('#profile').textContent='Loading '+name+'...'
 try{
   const response=await fetch('data/'+encodeURIComponent(name)+'.json')
   if(!response.ok)throw new Error('Company data unavailable')
   const records=await response.json()
   if(id!==request)return
   data=records
 }catch{
   if(id!==request)return
   loadFailed=true
   $('#profile').textContent='Could not load questions. Select the company again to retry.'
 }
 loading=false
 roleSelect.innerHTML='<option value="">All roles</option>'+roles.map(option=>
   `<option value="${option.label}">${option.label} (${questionsForRole(option).length})</option>`).join('')
 roleSelect.value=role
 roleSelect.disabled=!data.length
 refreshPractice()
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const link=r=>`<a target="_blank" rel="noopener" href="${esc(r[3])}">${esc(r[0])}${icon('open',14)}</a>`
function render(){
 $('#levels').innerHTML=['All','Easy','Medium','Hard'].map(l=>`<button class="${level===l?'active':''}">${l}</button>`).join('')
 const term=$('#query').value.trim().toLowerCase()
 const results=practiceQuestions.filter(r=>(level==='All'||r[1]===level.toUpperCase())&&(r[0]+' '+r[4]).toLowerCase().includes(term)).sort((a,b)=>(descending?1:-1)*(b[2]-a[2]))
 const start=page*10
 $('#rows').innerHTML=results.slice(start,start+10).map(r=>{
   const [title,d,f,url,t]=r,topics=t?t.split(', '):[],on=!!saved[url]
   return `<tr class="row"><td>${link(r)}</td><td><span class="level ${d}">${difficultyLabel(d)}</span></td><td title="${esc(t||'')}">${topics.slice(0,2).map(x=>'<span class="tag">'+esc(x)+'</span>').join('')}${topics.length>2?' +'+(topics.length-2):''}</td><td><div class="freq"><span><b style="width:${f}%"></b></span>${f}%</div></td><td><button class="mark ${on?'on':''}" aria-pressed="${on}" aria-label="Save ${esc(title)}" data-index="${data.indexOf(r)}">${icon('bookmark')}</button></td></tr>`
 }).join('')||`<tr><td colspan="5" class="empty">${loading?'Loading questions...':loadFailed?'Questions unavailable.':practiceQuestions.length?'No matching problems. Try another difficulty or search term.':data.length?'No questions match this role’s topics. Try another role or select All roles.':'No questions available for this company.'}</td></tr>`
 $('#range').textContent=results.length?`${start+1}–${Math.min(results.length,start+10)} of ${results.length} problems`:'0 problems'
 $('#prev').disabled=!page;$('#next').disabled=start+10>=results.length
}
$('#levels').onclick=e=>{if(e.target.matches('button')){level=e.target.textContent;page=0;render()}}
$('#query').oninput=()=>{page=0;render()}
$('#sort').onclick=()=>{
 descending=!descending
 $('#sort').innerHTML='Frequency '+(descending?'&darr;':'&uarr;')
 $('#sort').parentElement.setAttribute('aria-sort',descending?'descending':'ascending')
 page=0;render()
}
$('#prev').onclick=()=>{page--;render()}
$('#next').onclick=()=>{page++;render()}
function toggle(r){
 if(saved[r[3]])delete saved[r[3]];else saved[r[3]]=r
 localStorage.prepBookmarks=JSON.stringify(saved);$('#count').textContent=Object.keys(saved).length;render()
}
$('#rows').onclick=e=>{const b=e.target.closest('button');if(b)toggle(data[b.dataset.index])}
const dialog=$('dialog')
function modal(html){$('article').innerHTML=html;if(!dialog.open)dialog.showModal()}
$('#close').onclick=()=>dialog.close()
function bookmarks(){
 modal('<h2>Saved problems</h2>'+(Object.values(saved).map(r=>'<div class="flex">'+link(r)+'<button style="margin-left:auto">Remove</button></div>').join('')||'<p>Use the bookmark beside a problem to save it on this device.</p>'))
 $('article').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{toggle(Object.values(saved)[i]);bookmarks()})
}
$('#saved').onclick=bookmarks
$('#info').onclick=()=>{
 const source=additionalCompanies.has(name)
   ? '<p>This starter list contains up to three top-ranked questions per difficulty from Interview Solver&#39;s company tags.</p><a target="_blank" rel="noopener" href="https://interviewsolver.com/interview-questions/'+name.toLowerCase()+'">View '+name+' source '+icon('open')+'</a>'
   : '<p>This list uses a snapshot of the community dataset&#39;s &ldquo;Six Months&rdquo; file.</p><a target="_blank" rel="noopener" href="https://github.com/liquidslr/leetcode-company-wise-problems">View source dataset '+icon('open')+'</a>'
 modal(`<h2>About the data</h2>${source}<p>Frequency is a relative score. A score of 100% marks a top-ranked problem for this company. Interview counts are unavailable, so these scores cannot estimate interview odds or support comparisons across companies.</p><p>The role filter matches problem tags to common practice topics for the selected role. The source data covers interviews across roles, locations and programmes. The country filter uses curated company locations, and the programme selection changes prep guidance. Some links require LeetCode Premium.</p>`)
}

const difficulties=['EASY','MEDIUM','HARD']
const difficultyLabel=d=>d[0]+d.slice(1).toLowerCase()
const byFrequency=(a,b)=>b[2]-a[2]

function renderInsights(){
 const questions=practiceQuestions
 $('#insights').hidden=!questions.length
 $('#frequency-chart').innerHTML=[...questions].sort(byFrequency).slice(0,5).map(r=>`
   <li>${link(r)}<span class="chart-track" aria-hidden="true"><span style="width:${r[2]}%"></span></span><strong>${r[2]}%</strong></li>`).join('')
 const counts=difficulties.map(d=>questions.filter(r=>r[1]===d).length)
 const shares=counts.map(count=>questions.length?count/questions.length*100:0)
 $('#difficulty-chart').innerHTML=questions.length?`
   <div class="donut" aria-hidden="true" style="--easy-stop:${shares[0]}%;--medium-stop:${shares[0]+shares[1]}%">
     <span>${questions.length}<small>questions</small></span>
   </div>
   <ul class="legend">${difficulties.map((d,i)=>`<li class="share-${d.toLowerCase()}"><span>${difficultyLabel(d)}</span><strong>${Math.round(shares[i])}% (${counts[i]})</strong></li>`).join('')}</ul>`:''
}

let mockPicks=[]
function resetMock(){
 mockPicks=[]
 $('#generate-mock').disabled=!practiceQuestions.length
 $('#generate-mock').textContent='Generate mock test'
 $('#mock-result').replaceChildren()
 $('#mock-description').textContent=practiceQuestions.length
   ? 'Practise one Easy, one Medium and one Hard question where available in this practice list.'
   : loading?'Loading company questions...':'Mock tests require questions in the selected practice list.'
}

$('#generate-mock').onclick=()=>{
 const previous=new Map(mockPicks.map(r=>[r[1],r[3]]))
 const missing=[]
 mockPicks=difficulties.flatMap(d=>{
   const pool=[...new Map(practiceQuestions.filter(r=>r[1]===d).sort(byFrequency).map(r=>[r[3],r])).values()].slice(0,5)
   if(!pool.length){missing.push(difficultyLabel(d));return []}
   const alternatives=pool.filter(r=>r[3]!==previous.get(d))
   const choices=alternatives.length?alternatives:pool
   return [choices[Math.floor(Math.random()*choices.length)]]
 })
 $('#mock-result').innerHTML=`<ul class="mock-questions">${mockPicks.map(r=>`
   <li><span class="level ${r[1]}">${difficultyLabel(r[1])}</span>${link(r)}</li>`).join('')}</ul>
   ${missing.length?'<p>Unavailable in this practice list: '+missing.join(', ')+'.</p>':''}`
 $('#generate-mock').textContent='Generate another test'
}

const messages=[
 'Struggling to prepare for an interview?',
 'Are you wondering what they may ask?',
 'Which coding problems should you practise first?',
 'Ready to try a mock interview?'
]
const motion=matchMedia('(prefers-reduced-motion: reduce)')
let messageIndex=0,messageTimer,typingTimer,paused=motion.matches
const heroMessage=$('#hero-message')
const typingMessage=$('#typing-message')
const typedText=$('#typed-text')
const untypedText=$('#untyped-text')
const pauseMessages=$('#pause-messages')
// Reserve room for every prompt at the current width so nearby controls stay put.
for(const message of messages){
 const size=document.createElement('span')
 size.className='prompt-size'
 size.setAttribute('aria-hidden','true')
 size.textContent=message
 heroMessage.parentElement.append(size)
}
function finishTyping(){
 clearInterval(typingTimer)
 typingMessage.hidden=true
 heroMessage.classList.remove('visually-hidden')
}
function scheduleMessage(){
 if(!paused)messageTimer=setTimeout(nextMessage,5000)
}
function nextMessage(){
 messageIndex=(messageIndex+1)%messages.length
 const message=messages[messageIndex]
 heroMessage.textContent=message
 if(motion.matches){scheduleMessage();return}
 let length=1
 typedText.textContent=message[0]
 untypedText.textContent=message.slice(length)
 heroMessage.classList.add('visually-hidden')
 typingMessage.hidden=false
 typingTimer=setInterval(()=>{
   typedText.textContent=message.slice(0,++length)
   untypedText.textContent=message.slice(length)
   if(length===message.length){
     finishTyping()
     scheduleMessage()
   }
 },34)
}
function setMessageRotation(shouldPause){
 paused=shouldPause
 clearTimeout(messageTimer)
 finishTyping()
 pauseMessages.textContent=paused?'Play messages':'Pause messages'
 scheduleMessage()
}
pauseMessages.onclick=()=>setMessageRotation(!paused)
motion.addEventListener('change',e=>setMessageRotation(e.matches))
setMessageRotation(motion.matches)
loadCompany()
