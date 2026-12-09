/* CyberLearn: "Which cyber role suits you?" quiz (docs/roles.html). Ten questions, nine roles; each role links to its lesson here and its CyberQuest set.
   Only the last result is kept, in localStorage on this device. */
"use strict";
/* lesson = CyberLearn page, quest = CyberQuest page (resolved against questBase from site.config.json) */
const ROLES={
  soc:{name:'SOC Analyst',icon:'&#128737;&#65039;',
    blurb:'You are the security guard of the digital world. In a Security Operations Centre you watch alerts, spot the attack hiding among normal activity, and raise the alarm fast.',
    day:['Triage a queue of alerts: real attack or false alarm?','Search logs to piece together what happened','Hand over to the incident response team when it is serious'],
    skills:['Staying calm under pressure','Reading logs and spotting patterns','Clear, quick notes for the next shift'],
    lesson:['blueteam.html','Blue Team: Defending and Responding'],quest:['cyberquest-blueteam.html','SOC Analyst']},
  pentest:{name:'Penetration Tester',icon:'&#128275;',
    blurb:'Organisations hire you to break in, with written permission, before the real criminals do. You think like an attacker, then write the report that helps them fix it.',
    day:['Agree the scope and rules with the client','Look for weaknesses in websites, networks and people','Write up each finding and how to fix it'],
    skills:['Curiosity and persistence','Networking, Linux and the web','Strong ethics: permission is everything'],
    lesson:['pentest.html','Penetration Testing: Thinking Like an Attacker'],quest:['cyberquest-pentest.html','Red Team Lab']},
  forensics:{name:'Digital Forensics Investigator',icon:'&#128269;',
    blurb:'When something has happened, you find out exactly what. You recover evidence from phones, computers and networks, and your findings may be used in court.',
    day:['Make a forensic copy of a device without changing it','Rebuild a timeline from files, logs and emails','Write a report a jury could understand'],
    skills:['Patience and attention to detail','Careful record keeping','Explaining technical findings simply'],
    lesson:['forensics.html','Digital Forensics: Following the Evidence'],quest:['cyberquest-forensics.html','Digital Detectives']},
  crypto:{name:'Cryptographer',icon:'&#128272;',
    blurb:'You design and test the maths that keeps secrets secret: the encryption behind every bank transfer, message and website login.',
    day:['Check that encryption is used correctly in a product','Study how a cipher might be attacked','Help prepare systems for new kinds of computer'],
    skills:['Maths, especially number theory','Logical, step-by-step thinking','Spotting the tiny flaw in a big idea'],
    lesson:['crypto.html','Cryptography: Secrets and Proof'],quest:['cyberquest-crypto.html','Cipher Vault']},
  osint:{name:'Threat Intelligence Analyst',icon:'&#128752;&#65039;',
    blurb:'You research who the attackers are and what they are planning, using open sources and clues they leave behind, so defenders can get ready in time.',
    day:['Follow a trail of clues across websites and records','Track a criminal group\'s tools and habits','Brief your organisation on the threats that matter'],
    skills:['Research and checking sources','Writing clear briefings','Ethics and respect for privacy'],
    lesson:['osint.html','OSINT: Investigating with Open Sources'],quest:['cyberquest-osint.html','OSINT Investigator']},
  appsec:{name:'Application Security Engineer',icon:'&#128187;',
    blurb:'You help build software that is hard to break. You review code, find bugs before attackers do, and help developers fix them for good.',
    day:['Review new code for security bugs','Test a website or app before it launches','Teach developers safer ways to build'],
    skills:['Programming','How websites and apps work','Working well with developers'],
    lesson:['web.html','Web Security Basics'],quest:['cyberquest-web.html','Web Warriors']},
  network:{name:'Network Security Engineer',icon:'&#127760;',
    blurb:'You design and protect the networks everything runs on: firewalls, Wi-Fi, servers and the connections between them.',
    day:['Set up firewall rules and network segments','Investigate strange traffic','Keep systems patched and running'],
    skills:['How networks work','Linux and the command line','Troubleshooting step by step'],
    lesson:['network.html','How Networks Work'],quest:['cyberquest-network.html','Network Navigator']},
  social:{name:'Security Awareness Specialist',icon:'&#129309;',
    blurb:'Most attacks start with a person being tricked. You help people spot the tricks, run phishing simulations and build a culture where reporting is easy.',
    day:['Design a phishing simulation and training','Run a session that people actually enjoy','Turn incidents into lessons for everyone'],
    skills:['Communication and empathy','Understanding how people think','Creativity'],
    lesson:['social.html','Social Engineering: Hacking People'],quest:['cyberquest-social.html','Human Firewall']},
  grc:{name:'Cyber Risk and Policy Advisor',icon:'&#9878;&#65039;',
    blurb:'You make sure an organisation knows its risks and follows the law. You write the plans and rules, and you help leaders make good decisions in a crisis.',
    day:['Assess which risks matter most','Check the organisation meets data protection law','Plan and practise the response to an attack'],
    skills:['Organisation and planning','Clear writing and persuasion','Understanding law and business'],
    lesson:['law.html','Law, Ethics and Privacy'],quest:['cyberquest-lockdown.html','Lockdown (team adventure)']},
};
/* Ten questions, four options each. w = points each option gives to each role. */
const QS=[
  {q:'You\'re in an escape room. Which job do you grab first?',o:[
    ['Cracking the code on the padlock',{crypto:2,pentest:1}],
    ['Searching every corner for hidden clues',{forensics:2,osint:1}],
    ['Working out how the room\'s gadgets are wired up',{network:2,appsec:1}],
    ['Keeping the team organised and watching the clock',{grc:2,soc:1}]]},
  {q:'Which subject would you happily do extra lessons in?',o:[
    ['Maths',{crypto:2,network:1}],
    ['Computer Science',{appsec:2,pentest:1}],
    ['Psychology or Drama',{social:2,osint:1}],
    ['Business, Law or Politics',{grc:2,forensics:1}]]},
  {q:'A friend\'s laptop suddenly starts acting strangely. What do you do?',o:[
    ['Ask what they clicked and when it started',{forensics:2,soc:1}],
    ['Check what is connected to their Wi-Fi',{network:2,soc:1}],
    ['Try to work out how the problem got in',{pentest:2,appsec:1}],
    ['Show them how to avoid it next time',{social:2,grc:1}]]},
  {q:'Which of these sounds most satisfying?',o:[
    ['Spotting the one odd line in a thousand lines of logs',{soc:2,forensics:1}],
    ['Getting into a system (with permission) that everyone thought was safe',{pentest:2,crypto:1}],
    ['Building something that nobody can break',{appsec:2,network:1}],
    ['Writing the plan that keeps a whole organisation safe',{grc:2,social:1}]]},
  {q:'How do you like to work?',o:[
    ['Calm and methodical, writing notes as I go',{forensics:2,grc:1}],
    ['Fast-paced, reacting as things happen',{soc:2,network:1}],
    ['Creatively, trying odd ideas to see what happens',{pentest:2,social:1}],
    ['Deep focus on one hard problem for days',{crypto:2,appsec:1}]]},
  {q:'In a capture-the-flag contest, which challenge do you pick?',o:[
    ['Decode a secret message',{crypto:2}],
    ['Find where a photo was taken',{osint:2,forensics:1}],
    ['Find and fix the bug in a login page\'s code',{appsec:2,pentest:1}],
    ['Spot the attacker in a network capture',{network:2,soc:1}]]},
  {q:'People say you\'re good at…',o:[
    ['Talking to anyone and reading people',{social:2,osint:1}],
    ['Noticing tiny details other people miss',{forensics:2,soc:1}],
    ['Explaining complicated things simply',{grc:2,social:1}],
    ['Not giving up until a problem is solved',{pentest:2,crypto:1}]]},
  {q:'Which headline would you click first?',o:[
    ['"How investigators unmasked a hacking gang"',{osint:2,forensics:1}],
    ['"New rules force companies to protect your data"',{grc:2}],
    ['"Hospital stays open through a cyber attack"',{soc:2,network:1}],
    ['"Student finds a flaw in a popular app and gets it fixed"',{pentest:1,appsec:2}]]},
  {q:'You have a free afternoon. What do you make?',o:[
    ['A website or a small game',{appsec:2}],
    ['A home server on a Raspberry Pi',{network:2,soc:1}],
    ['A poster or video that gets people talking',{social:2,grc:1}],
    ['A code-breaking puzzle for your friends',{crypto:2,osint:1}]]},
  {q:'In a group project, you\'re usually the…',o:[
    ['Planner who keeps everyone on track',{grc:2}],
    ['Researcher who digs up the facts',{osint:2,forensics:1}],
    ['Tester who finds what\'s wrong before the deadline',{pentest:1,soc:1,appsec:1}],
    ['Presenter who wins the audience over',{social:2}]]},
];
const ORDER=Object.keys(ROLES);
const RQ_KEY='cyberlearn_roles_v1';
const QB=document.getElementById('rq').dataset.questBase;
const rq$=s=>document.querySelector(s);
const rqEsc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let answers=[],cur=0;

/* best possible score for each role, so roles that appear in fewer answers are not at a disadvantage */
const MAX=Object.fromEntries(ORDER.map(r=>[r,QS.reduce((a,q)=>a+Math.max(...q.o.map(o=>o[1][r]||0)),0)]));
function rank(ans){
  const pts=Object.fromEntries(ORDER.map(r=>[r,0]));
  ans.forEach((a,i)=>{const w=QS[i].o[a][1];for(const r in w)pts[r]+=w[r]});
  return ORDER.map(r=>({id:r,pct:pts[r]/MAX[r]})).sort((a,b)=>b.pct-a.pct||ORDER.indexOf(a.id)-ORDER.indexOf(b.id));
}
const links=r=>`<span class="rq-links"><a href="${r.lesson[0]}">📚 Lesson: ${rqEsc(r.lesson[1])}</a><a href="${QB}${r.quest[0]}" target="_blank" rel="noopener">🎯 Try: ${rqEsc(r.quest[1])} ↗</a></span>`;

function show(id){['rqWelcome','rqQuiz','rqResult','rqAll'].forEach(s=>rq$('#'+s).classList.toggle('rq-hidden',s!==id));window.scrollTo(0,0)}
function ask(){
  const q=QS[cur];
  rq$('#qNum').textContent=`Question ${cur+1} of ${QS.length}`;
  rq$('#qBar').style.width=(cur/QS.length*100)+'%';
  rq$('#prevBtn').classList.toggle('rq-hidden',cur===0);
  rq$('#qText').textContent=q.q;
  rq$('#qOpts').innerHTML=q.o.map((o,i)=>`<button class="rq-opt" data-i="${i}" aria-pressed="${answers[cur]===i}"><span class="k">${'ABCD'[i]}</span><span>${rqEsc(o[0])}</span></button>`).join('');
  document.querySelectorAll('#qOpts .rq-opt').forEach(b=>b.onclick=()=>{answers[cur]=+b.dataset.i;if(++cur<QS.length)ask();else finish()});
}
function finish(){
  const r=rank(answers),top=ROLES[r[0].id];
  try{localStorage.setItem(RQ_KEY,JSON.stringify({top:r[0].id,next:[r[1].id,r[2].id],at:Date.now()}))}catch(e){}
  rq$('#rqResult').innerHTML=`<div class="rq-card">
    <p class="rq-kicker">Your best match</p>
    <div class="rq-match"><div class="rq-ico">${top.icon}</div><div>
      <h2 id="topRole">${rqEsc(top.name)}</h2>
      <p>${rqEsc(top.blurb)}</p></div></div>
    <div class="rq-cols"><div><h3>A day might include</h3><ul>${top.day.map(x=>'<li>'+rqEsc(x)+'</li>').join('')}</ul></div>
    <div><h3>Skills you'll use</h3><ul>${top.skills.map(x=>'<li>'+rqEsc(x)+'</li>').join('')}</ul></div></div>
    <h3>Try it now</h3><p class="rq-row"><a class="btn" href="${top.lesson[0]}">📚 Read the lesson</a> <a class="btn sec" href="${QB}${top.quest[0]}" target="_blank" rel="noopener">🎯 Play ${rqEsc(top.quest[1])} ↗</a></p>
  </div>
  <div class="rq-card"><h3>Also a good fit</h3><div class="rq-also">${r.slice(1,3).map(x=>{const o=ROLES[x.id];return `<div class="rq-mini" data-role="${x.id}"><h3>${o.icon} ${rqEsc(o.name)}</h3><p>${rqEsc(o.blurb)}</p>${links(o)}</div>`}).join('')}</div></div>
  <div class="rq-card"><h3>How people get into cyber</h3><ul>
    <li><b>At school or college:</b> GCSE Computer Science, then A levels or a T Level in a digital subject. Maths, sciences and even English and psychology all help.</li>
    <li><b>Apprenticeships:</b> earn while you learn, with a cyber security apprenticeship at an employer.</li>
    <li><b>University:</b> degrees in cyber security, computer science, maths, forensics or law.</li>
    <li><b>Have a go now:</b> free, legal practice sites, competitions and the NCSC's CyberFirst programmes for young people.</li></ul>
    <blockquote class="remember"><p>This quiz is a starting point, not a verdict. Most people in cyber move between roles during their career, and every team needs a mix of people.</p></blockquote>
    <p class="rq-row noprint"><button class="btn" id="retakeBtn">↻ Take it again</button> <button class="btn sec" id="allBtn2">Browse all roles</button> <button class="btn sec" id="printBtn">🖨 Print</button></p></div>`;
  rq$('#retakeBtn').onclick=start;rq$('#allBtn2').onclick=all;rq$('#printBtn').onclick=()=>window.print();
  show('rqResult');
}
function all(){
  rq$('#rqAll').innerHTML=`<div class="rq-card"><p class="rq-kicker">All roles</p><h2>Nine ways into cyber</h2><p class="rq-dim">Each comes with a lesson to read and a CyberQuest set to try.</p><div class="rq-all">${ORDER.map(id=>{const o=ROLES[id];return `<div class="rq-mini" data-role="${id}"><h3>${o.icon} ${rqEsc(o.name)}</h3><p>${rqEsc(o.blurb)}</p>${links(o)}</div>`}).join('')}</div>
  <p class="rq-row"><button class="btn" id="startBtn2">Take the quiz</button></p></div>`;
  rq$('#startBtn2').onclick=start;show('rqAll');
}
function start(){answers=[];cur=0;show('rqQuiz');ask()}
rq$('#startBtn').onclick=start;rq$('#allBtn').onclick=all;
rq$('#prevBtn').onclick=()=>{if(cur>0){cur--;ask()}};
(function last(){let s=null;try{s=JSON.parse(localStorage.getItem(RQ_KEY))}catch(e){}
  if(s&&ROLES[s.top]){const el=rq$('#lastResult');el.innerHTML=`Last time on this device your best match was <b>${rqEsc(ROLES[s.top].name)}</b>. Take it again to see if it changes.`;el.classList.remove('rq-hidden')}})();
