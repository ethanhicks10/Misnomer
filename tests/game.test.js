const {JSDOM}=require('jsdom');const fs=require('fs');const dir=require('path').join(__dirname,'..')+'/';
function boot(storage={}){
  const html=fs.readFileSync(dir+'index.html','utf8').replace(/<script src="[^"]+"><\/script>/g,'');
  const dom=new JSDOM(html,{runScripts:'outside-only',url:'https://example.com/',pretendToBeVisual:true});
  const w=dom.window; for(const [k,v] of Object.entries(storage)) w.localStorage.setItem(k,v);
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.HTMLDialogElement.prototype.close=function(){this.open=false};
  w.scrollTo=()=>{};w.Element.prototype.scrollIntoView=()=>{};
  w.eval(fs.readFileSync(dir+'bank.js','utf8')+'\n'+fs.readFileSync(dir+'game.js','utf8')+'\nwindow.T={BANK,selectDeck,makeDaily,makeDuel,parseCode,rngFor,slotPlan,freshDeck,get game(){return game},get screen(){return screen},CATS,isMedical};');
  return w;
}
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('FAIL',m)}else console.log('ok  ',m)};
const click=(w,sel)=>{const b=w.document.querySelector(sel);if(!b)throw Error('no '+sel);b.click()};
let w=boot();const T=w.T;
ok(w.document.querySelector('.wordmark').textContent.includes('Mis'),'home renders Misnomer');
ok(w.document.querySelector('.seg .active').textContent==='Standard','Standard default');
// bank integrity
ok(T.BANK.length>=500,'bank >=500 ('+T.BANK.length+')');
ok(T.BANK.every(q=>q.bonuses.every(b=>new Set(b.options).size===4&&b.options.includes(b.correct))),'4 distinct options');
ok(T.BANK.filter(q=>q.category===4).every(q=>!/virus/i.test(q.word)),'no virus in virus prompts');
// daily determinism, 7/3, no repeats over 21 days
const d1=JSON.stringify(T.makeDaily('2027-01-05'));const w2=boot();ok(d1===JSON.stringify(w2.T.makeDaily('2027-01-05')),'daily deterministic across sessions');
let split=true,dupWin=0;const decks=[];for(let i=0;i<60;i++){const dt=new Date(Date.parse('2026-12-19')+i*864e5).toISOString().slice(0,10);const dk=T.makeDaily(dt);decks.push(dk.map(x=>x.id));if(dk.filter(x=>T.isMedical(T.BANK[x.id].category)).length!==7||new Set(dk.map(x=>x.id)).size!==10)split=false}
for(let i=0;i<decks.length;i++)for(let k=1;k<=21&&i-k>=0;k++)if(decks[i].some(id=>decks[i-k].includes(id)))dupWin++;
ok(split,'daily 7 medical / 3 non, no dup within deck (60 days)');ok(dupWin===0,'no daily word repeats within 21 days');
// difficulty changes selection
const avg=l=>{let s=0,n=0;for(let i=0;i<200;i++){for(const x of T.selectDeck(l,10,T.rngFor('t'+l+i))){s+=T.BANK[x.id].difficulty;n++}}return s/n};
const ac=avg('casual'),ae=avg('expert');ok(ac<ae-0.8,'difficulty shifts word tier casual '+ac.toFixed(2)+' vs expert '+ae.toFixed(2));
// duel code
const c=T.parseCode('L2-8-2-ABC123');ok(c&&JSON.stringify(T.makeDuel(c))===JSON.stringify(w2.T.makeDuel(w2.T.parseCode('l2-8-2-abc123'))),'challenge code reproducible');ok(!T.parseCode('L1-8-2-ABC123'),'L1 codes rejected');
// play daily: right category + right bonus, wrong category
click(w,'[data-value="daily"]');let g=T.game;let q=T.BANK[g.deck[0].id];
click(w,`[data-action="classify"][data-value="${q.category}"]`);ok(T.game.score===1&&T.game.phase==='bonus','correct category +1 and unlocks bonus');
const b=q.bonuses[g.deck[0].v];const bi=g.deck[0].opts.indexOf(b.correct);click(w,`[data-action="bonus"][data-value="${bi}"]`);ok(T.game.score===2,'correct bonus +1 more');
click(w,'[data-action="next"]');q=T.BANK[T.game.deck[1].id];click(w,`[data-action="classify"][data-value="${(q.category+1)%10}"]`);ok(T.game.score===2&&T.game.phase==='reveal','wrong category = 0, no bonus');
// resume daily
click(w,'[data-action="next"]');const saved=JSON.parse(w.localStorage.getItem('misnomer-dailyProgress-'+new Date().toISOString().slice(0,10)));ok(saved&&saved.index===2,'daily progress saved');
click(w,'[data-action="home"]');click(w,'[data-value="daily"]');ok(T.game.index===2&&T.game.score===2,'daily resumes');
// finish daily
for(let i=2;i<10;i++){const it=T.game.deck[T.game.index];const qq=T.BANK[it.id];click(w,`[data-action="classify"][data-value="${qq.category}"]`);click(w,'[data-action="bonus"][data-value="0"]');click(w,'[data-action="next"]')}
ok(T.screen==='results'&&w.document.querySelector('.bigscore').textContent.includes('/ 20'),'daily results out of 20');
click(w,'[data-action="home"]');click(w,'[data-value="daily"]');ok(T.screen==='results','completed daily shows result, no replay');
// free play: no score, endless, seen memory
w=boot();click(w,'[data-value="free"]');ok(!w.document.querySelector('.score'),'free play has no score');const seenIds=new Set();
for(let i=0;i<40;i++){const it=w.T.game.deck[w.T.game.index];seenIds.add(it.id);click(w,`[data-action="classify"][data-value="0"]`);if(w.T.game.phase==='bonus')click(w,'[data-action="bonus"][data-value="0"]');click(w,'[data-action="next"]')}
ok(seenIds.size===40,'40 free-play words with no repeats');
const stored=w.localStorage.getItem('misnomer-seen');const w3=boot({'misnomer-seen':stored});w3.document.querySelector('[data-value="free"]').click();ok(w3.T.game.deck.every(x=>!seenIds.has(x.id)),'new session avoids previously seen words');
// rapid
w=boot();click(w,'[data-value="rapid"]');click(w,'[data-action="seconds"][data-value="30"]');click(w,'[data-action="start-setup"]');ok(w.T.game.mode==='rapid'&&w.T.game.seconds===30,'rapid starts 30s');
click(w,`[data-action="classify"][data-value="${w.T.BANK[w.T.game.deck[0].id].category}"]`);ok(w.T.game.score===1&&!w.document.querySelector('.bonus-section'),'rapid +1, no bonus');
w.T.game.deadline=w.performance.now()-1;
// team battle
w=boot();click(w,'[data-value="team"]');click(w,'[data-action="teams"][data-value="3"]');click(w,'[data-action="length"][data-value="5"]');click(w,'[data-action="start-setup"]');ok(w.T.screen==='handoff','team handoff screen');
const allIds=[];for(let t=0;t<3;t++){click(w,'[data-action="start-member"]');allIds.push(...w.T.game.deck.map(x=>x.id));for(let i=0;i<5;i++){const qq=w.T.BANK[w.T.game.deck[w.T.game.index].id];click(w,`[data-action="classify"][data-value="${t===0?qq.category:(qq.category+1)%10}"]`);if(w.T.game.phase==='bonus')click(w,'[data-action="bonus"][data-value="0"]');click(w,'[data-action="next"]')}}
ok(new Set(allIds).size===15,'team decks never repeat words');ok(w.T.screen==='leaderboard'&&w.document.querySelectorAll('.ranktable tbody tr').length===3,'leaderboard with 3 teams');
// duel local identical decks
w=boot();click(w,'[data-value="duel"]');click(w,'[data-action="start-setup"]');click(w,'[data-action="start-member"]');const deckA=JSON.stringify(w.T.game.deck);
for(let i=0;i<10;i++){click(w,'[data-action="classify"][data-value="0"]');if(w.T.game.phase==='bonus')click(w,'[data-action="bonus"][data-value="0"]');click(w,'[data-action="next"]')}
click(w,'[data-action="start-member"]');ok(JSON.stringify(w.T.game.deck)===deckA,'duel players get identical decks and option order');
// variant rotation exists
ok(w.T.BANK.filter(q=>q.bonuses.length>1).length>150,'alternate bonuses: '+w.T.BANK.filter(q=>q.bonuses.length>1).length+' words');
console.log(fails?fails+" FAILED":"ALL PASSED");process.exit(fails?1:0);
