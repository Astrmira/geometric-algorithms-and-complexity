// Fixed m=1,M=1 actual cubic weighted terminal-deficiency near carrier. No hidden target.
const B=i=>1n<<BigInt(i),cmp=(a,b)=>a<b?-1:a>b?1:0;
// Generate logical 28 rank4 partial-projective rows, then 15 virtual-edge K3,3 packets.
let R=[],nv=15;for(let a=8;a<16;a++)for(let b=a+1;b<16;b++)R.push([a-1,b-1,(a^b)-1]);
for(let h=0;h<15;h++){let E=Array.from({length:3},()=>Array(3));for(let i=0;i<3;i++)for(let j=0;j<3;j++)E[i][j]=i===0&&j===0?h:nv++;for(let i=0;i<3;i++)R.push(E[i].slice());for(let j=0;j<3;j++)R.push(E.map(a=>a[j]))}
const L=R.length;
let rows=[],cl=Array.from({length:nv},()=>[]),N=0;for(let r of R)for(let k=0;k<3;k++)rows.push(r.map(v=>{cl[v].push(N);return N++}));
for(let C of cl){let pairs=[];if(C.length<3||C.length%3)throw Error("clones");for(let j=0;j<C.length;j++){let a=N++,b=N++;pairs.push([a,b]);rows.push([C[j],a,b],[C[(j+1)%C.length],a,b])}for(let j=0;j<pairs.length;j+=3){let z=N++;for(let k=0;k<3;k++)rows.push([...pairs[j+k],z])}}
if(N!==30*L||rows.length!==N)throw Error("size");
let deg=Array(N).fill(0),seen=new Set,inc=Array.from({length:N},()=>[]);rows.forEach((r,i)=>{let key=[...r].sort((a,b)=>a-b).join(",");if(r.length!==3||new Set(r).size!==3||seen.has(key))throw Error("proper");seen.add(key);for(let j of r){deg[j]++;inc[j].push(i)}});if(deg.some(x=>x!==3))throw Error("degree");let con=new Set([0]),todo=[0];while(todo.length){let r=todo.pop();for(let j of rows[r])for(let u of inc[j])if(!con.has(u)){con.add(u);todo.push(u)}}if(con.size!==N)throw Error("connected");
// Raw exact GF2 elimination with sparse low pivots; actual normal readouts in free variable form.
let piv=new Map,bits=Array.from({length:N},(_,i)=>B(i)),id=new Map(bits.map((b,i)=>[b,i]));for(let r of rows){let x=r.reduce((a,j)=>a^bits[j],0n);while(x){let u=x&(-x);if(piv.has(u))x^=piv.get(u);else{piv.set(u,x);break}}}
let norm=Array(N),d=0;for(let i=0;i<N;i++)if(!piv.has(bits[i]))norm[i]=B(d++);for(let i=N-1;i>=0;i--)if(piv.has(bits[i])){let x=piv.get(bits[i])^bits[i],v=0n;while(x){let u=x&(-x);x^=u;v^=norm[id.get(u)]}norm[i]=v}
let total=0;for(let r of rows)if(r.reduce((a,i)=>a^norm[i],0n))throw Error("norm");
let S=[...new Set(norm)],ss=new Set(S),stab=S.map(x=>x^S[0]).filter(e=>S.every(x=>ss.has(x^e)));if(stab.length!==1||d!==49+9*L)throw Error("chart/stabilizer");
// Raw projected distinct plane supports, private pairs eliminated (true zero response).
let T=new Map;for(let r of rows){let a=r.map(i=>norm[i]).sort(cmp);if(a[0]===0n||new Set(a).size!==3)throw Error("plane");let k=a.join(",");if(!T.has(k))T.set(k,{a,w:0});T.get(k).w++}
let dt=new Map;for(let P of T.values())for(let a of P.a)dt.set(a,(dt.get(a)||0)+1);
let P=[],privateP=[];for(let Q of T.values()){let p=Q.a.filter(a=>dt.get(a)===1);if(!p.length)P.push(Q);else if(p.length===2)privateP.push({...Q,p,e:Q.a.find(a=>!p.includes(a))});else throw Error("peel")}
if(P.length!==L||privateP.length!==9*L||[...T.values()].some(x=>x.w!==3))throw Error("plane counts");
let I=new Map;P.forEach((Q,i)=>Q.a.forEach(a=>{if(!I.has(a))I.set(a,[]);I.get(a).push(i)}));let high=[...I.keys()].filter(a=>I.get(a).length>=3),low=[...I.keys()].filter(a=>I.get(a).length===2);if(high.length!==15||low.length!==120||I.size!==135)throw Error("core");
let hs=new Set(high),adj=Array.from({length:P.length},()=>[]);for(let a of low){let [i,j]=I.get(a);adj[i].push(j);adj[j].push(i)}
let comp=[],vc=new Set;for(let i=0;i<P.length;i++)if(!vc.has(i)){let Q=[i],V=[],terms=[],intern=new Set;vc.add(i);while(Q.length){let p=Q.pop();V.push(p);for(let a of P[p].a){if(hs.has(a))terms.push({p,a});else intern.add(a)}for(let j of adj[p])if(!vc.has(j)){vc.add(j);Q.push(j)}}comp.push({V,terms,intern:[...intern]})}
let pair=comp.filter(c=>c.terms.length===2),sing=comp.filter(c=>c.terms.length===3);if(pair.length!==15||sing.length!==28||pair.some(c=>c.V.length!==6||c.terms[0].a!==c.terms[1].a)||sing.some(c=>c.V.length!==1))throw Error("split components");
// Soft parity support aliases exactly two-port packet classes (same high label), singleton isolated plane ports.
// Every hub has M=1 cap2 class; tree links it to two selected singleton terminals.
let H=new Map(high.map(a=>[a,{a,s:[],p:[]}]));
for(let c of pair)H.get(c.terms[0].a).p.push(c);
for(let c of sing)for(let e of c.terms)H.get(e.a).s.push(e);
let links=[],free=new Map(sing.map(c=>[c.V[0],[]])),Rmass=0,qhist={};for(let v of H.values()){v.s.sort((x,y)=>x.p-y.p);if(v.p.length!==1||v.s.length<3)throw Error("not deficient");qhist[v.s.length]=(qhist[v.s.length]||0)+1;links.push({a:v.a,u:v.s[0].p,v:v.s[1].p});for(let e of v.s.slice(2)){free.get(e.p).push(e.a);Rmass+=P[e.p].w}}
if(Rmass!==162)throw Error("R");
// Same fixed 15-link table, now exact TRUE physical weight objective; no change of links or stock.
const wc=new Map;for(let a of norm)wc.set(a,(wc.get(a)||0)+1);
const g=new Map([...I.keys()].map(a=>[a,[0,wc.get(a)]]));
for(let q of privateP){let s=g.get(q.e);s[0]+=Math.min(wc.get(q.p[0]),wc.get(q.p[1]))}
let opts=new Map,packetTests=0;for(let c of pair){let a=c.terms[0].a,T=[];for(let z=0;z<2;z++){let best=Infinity,bv=null;for(let m=0;m<1<<c.intern.length;m++){packetTests++;let v=new Map([[a,z]]);c.intern.forEach((x,i)=>v.set(x,m>>i&1));if(!c.V.every(p=>P[p].a.reduce((s,j)=>s+v.get(j),0)%2===1))continue;let w=c.intern.reduce((s,x)=>s+g.get(x)[v.get(x)],0);if(w<best){best=w;bv=v}}if(!bv)throw Error("packet no parity");T.push({w:best,v:bv})}opts.set(a,T)}
let best=null,bestW=Infinity,tests=0,feasible=0,formulaMin=Infinity;for(let mask=0;mask<1<<links.length;mask++){tests++;let cnt=Array(P.length).fill(0),W=0,slope=0;for(let i=0;i<links.length;i++){let e=links[i],b=(mask>>i)&1;cnt[e.u]^=b;cnt[e.v]^=b;W+=g.get(e.a)[b]+opts.get(e.a)[b].w;slope+=H.get(e.a).s.length*b}
if(sing.some(c=>!free.get(c.V[0]).length&&cnt[c.V[0]]!==1))continue;feasible++;formulaMin=Math.min(formulaMin,9*L+6*H.size+slope);if(W!==9*L+6*H.size+slope)throw Error("formula");if(W<bestW){bestW=W;best=mask}}
if(best===null||bestW!==formulaMin)throw Error("weight optimum");
let values=new Map;links.forEach((e,i)=>values.set(e.a,(best>>i)&1));let splitStates=new Map;for(let c of sing){let p=c.V[0],v=new Map(P[p].a.map(a=>[a,0]));let ct=0;for(let e of links)if(e.u===p||e.v===p){v.set(e.a,values.get(e.a));ct^=values.get(e.a)}if(!ct)v.set(free.get(p)[0],1);splitStates.set(p,v)}
for(let c of pair){let a=c.terms[0].a,h=values.get(a),v=opts.get(a)[h].v;c.intern.forEach(x=>values.set(x,v.get(x)));for(let p of c.V)splitStates.set(p,v)}
if(P.some((p,i)=>p.a.reduce((s,a)=>s+splitStates.get(i).get(a),0)%2!==1))throw Error("split parity");
let split3=P.reduce((s,p,i)=>s+(p.a.reduce((q,a)=>q+splitStates.get(i).get(a),0)===3?p.w:0),0);
let changed=0;for(let c of sing){let p=c.V[0];for(let a of free.get(p))if(splitStates.get(p).get(a)!==values.get(a))changed++}
for(let q of privateP){let b=values.get(q.e);if(b===undefined)throw Error("private adj");let first=wc.get(q.p[0])<=wc.get(q.p[1]);values.set(q.p[0],b?0:first?1:0);values.set(q.p[1],b?0:first?0:1)}
let Y=norm.map(a=>values.get(a));if(Y.some(v=>v!==0&&v!==1))throw Error("backfill");
function hist(Y){let H=[0,0,0,0];for(let R of rows)H[R.reduce((s,i)=>s+Y[i],0)]++;return H}
let HH=hist(Y),W=Y.reduce((a,b)=>a+b,0),D=HH[0]+HH[2];if(W!==bestW||W>N/3||D>Rmass||D>changed*3)throw Error("true weight invariant/legal");
console.log(JSON.stringify({L,N,d,rank:piv.size,support:S.length,high:high.length,Rmass,links:links.length,tests,feasible,packetTests,selectedMask:best,splitW:bestW,formulaMin,splitLocalQ:split3,changed,physical:{W,D,Q:N-HH[1],hist:HH}}))
