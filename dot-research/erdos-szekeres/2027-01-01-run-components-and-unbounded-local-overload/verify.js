function classify(w){let a=w.indexOf('0'),b=w.indexOf('1');if(a<0||b<0)return null;return w.split('').filter((_,i)=>i!==a&&i!==b).join('')}
function firstRun(v){let b=v[0],m=0;while(v[m]===b)m++;return{b,m,T:v.slice(m)}}
function f(v){let{b,m,T}=firstRun(v);if(!T)return null;return T[0]+b.repeat(m)+T.slice(1)}
function comp(v){let q=f(v);if(!q)return v;let r=f(q);return [q,r].sort()[0]}
function bin2(n){return n*(n-1)/2}
function ck(x,s){if(!x)throw Error(s||'assert')}
function control(){let st={levels:0,words:0,classes:0,components:0,codeSlots:0,prefix2:0,extremeClasses:0};for(let L=4;L<=13;L++){let t=L-2,W=Array.from({length:1<<L},(_,i)=>i.toString(2).padStart(L,'0')),classes=new Map;for(let w of W){let v=classify(w);if(v===null)continue;if(!classes.has(v))classes.set(v,[]);classes.get(v).push(w)}let C=new Map,slots=new Set;for(let [v,S]of classes){let {b,m,T}=firstRun(v),d=b==='0'?0:2;ck(S.length===m+2);let Exp=Array.from({length:m+2},(_,r)=>b.repeat(r)+(b==='0'?'1':'0')+b.repeat(m+1-r)+T);ck(Exp.every(w=>S.includes(w)));let codes=['1,'+v,...Array.from({length:m},(_,s)=>d+','+b.repeat(s)+(b==='0'?'1':'0')+b.repeat(m-1-s)+T)];for(let w of codes){ck(!slots.has(w),'disjoint default slots');slots.add(w)}let id=comp(v),z=C.get(id)||{classes:[],words:[],codes:[]};z.classes.push(v);z.words.push(...S);z.codes.push(...codes);C.set(id,z);st.classes++}
 slots.add('0,'+'0'.repeat(t));slots.add('2,'+'1'.repeat(t));ck(slots.size===3*2**t);st.codeSlots+=slots.size;
 for(let [id,z]of C){let F=f(id);if(!F){st.extremeClasses++;ck(z.classes.length===1&&z.words.length===L&&z.codes.length===L-1);continue}let c=id.startsWith('01')?id:F,S=c.slice(2),major=S[0]||'0',p=0;while(S[p]===major)p++;let R=S.slice(p),ell=p+4,minor=major==='0'?'1':'0';ck(z.words.length===bin2(ell)&&z.codes.length===bin2(ell)-(ell-2),'weight2 component capacity');let SetW=new Set(z.words);for(let i=0;i<ell;i++)for(let j=i+1;j<ell;j++){let w=Array.from({length:ell},(_,a)=>a===i||a===j?minor:major).join('')+R;ck(SetW.has(w),'prefix2 complete component')}st.prefix2++}st.components+=C.size;st.words+=W.length;st.levels++}return st}

console.log(JSON.stringify(control()));
