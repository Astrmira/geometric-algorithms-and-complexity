// Pure weighted hyperedge recursion + fixed feasible metric region controls; no physical source/LP optimizer.
function adj(n,E){let A=Array.from({length:n},()=>[]);for(const [u,v] of E){A[u].push(v);A[v].push(u)}return A}
function make(n,t,type){
 let bags=[],bt=[],anc=[],H=[],weights=Array.from({length:n},(_,i)=>1+((i*17+5)%11));
 if(type==="path"){for(let i=0;i<n-t;i++){const B=Array.from({length:t+1},(_,j)=>i+j);bags.push(B);H.push({scope:B,w:5});if(i)bt.push([i-1,i])}anc=Array.from({length:n},(_,i)=>Math.min(i,n-t-1))}
 else{bags=[[0]];anc=[0];for(let i=1;i<n;i++){let p=Math.floor((i-1)/2);bags.push([p,i]);anc.push(i);bt.push([p,i]);H.push({scope:[p,i],w:5})}}
 let F=[];for(let i=0;i<n;i+=3){let B=[...new Set(Array.from({length:4+(i%13)},(_,j)=>(i+j*23)%n))];if(B.length>t+1)F.push({scope:B,w:1+(i%3)})}
 const T=Math.max(...bags.map(B=>B.reduce((s,i)=>s+weights[i],0)));
 return {n,t,bags,bt,anc,H,F,weights,T}
}
function primal(n,rows){const S=new Set();for(const {scope} of rows)for(let i=0;i<scope.length;i++)for(let j=i+1;j<scope.length;j++)S.add([scope[i],scope[j]].sort((a,b)=>a-b).join(","));return [...S].map(s=>s.split(",").map(Number))}
function verify(n,rows,bags,tree,alpha){const A=adj(bags.length,tree);for(let v=0;v<n;v++){let ids=bags.map((B,i)=>B.includes(v)?i:-1).filter(i=>i>=0);if(!ids.length)throw Error("vertex missing");
 let S=new Set(ids),Q=[ids[0]],seen=new Set(Q);for(let i=0;i<Q.length;i++)for(const w of A[Q[i]])if(S.has(w)&&!seen.has(w)){seen.add(w);Q.push(w)}
 if(seen.size!==ids.length)throw Error("running intersection")}
 for(const r of rows)if(!bags.some(B=>r.scope.every(v=>B.includes(v))))throw Error("row scope missing");
 return Math.max(...bags.map(B=>B.reduce((s,v)=>s+alpha[v],0)))}
function centroid(S,anc,A,alpha){let W=new Array(A.length).fill(0),total=0;for(const v of S){W[anc[v]]+=alpha[v];total+=alpha[v]}
 for(let b=0;b<A.length;b++){let ok=true;for(const a of A[b]){const Q=[a],seen=new Set([a,b]);for(let i=0;i<Q.length;i++)for(const v of A[Q[i]])if(!seen.has(v)){seen.add(v);Q.push(v)}
 if(Q.reduce((s,v)=>s+W[v],0)*2>total){ok=false;break}}if(ok)return b}throw Error("centroid")}
let out={graphs:3,nodes:0,scopeInvariantChecks:0,spacingChecks:0,boundaryBalanceNodes:0,boundaryLocalTests:0,depthUniqueChecks:0,rowCoverChecks:0,cases:[],regionCases:[]};
for(const S of [make(180,2,"path"),make(180,1,"tree"),make(240,3,"path")]){
 const {n,t,bags,bt,anc,H,F,weights:alpha,T}=S,a=t+1,mass=U=>[...U].reduce((s,i)=>s+alpha[i],0),full=H.concat(F),eta=F.reduce((s,r)=>s+r.w,0);
 verify(n,H,bags,bt,alpha);const HA=adj(n,primal(n,H)),BA=adj(bags.length,bt),paid=new Set(),outB=[],outE=[],depthActive=new Map();let maxDepth=0;
 function split(U,B){const W=new Set([...U,...B]),S0=new Set(bags[centroid(U,anc,BA,alpha)].filter(v=>W.has(v)));
 if(mass(B)>=8*T){for(const v of bags[centroid(B,anc,BA,alpha)])if(W.has(v))S0.add(v)}
 if(S0.size>2*a||mass(S0)>2*T)throw Error("separator");const U0=new Set([...U].filter(v=>!S0.has(v))),B0=new Set([...B].filter(v=>!S0.has(v))),rem=new Set([...U0,...B0]),parts=[];
 while(rem.size){let p=[...rem][0],Q=[p];rem.delete(p);for(let i=0;i<Q.length;i++)for(const v of HA[Q[i]])if(rem.has(v)){rem.delete(v);Q.push(v)}parts.push(new Set(Q))}
 for(const P of parts){const u=mass([...P].filter(v=>U0.has(v))),b=mass([...P].filter(v=>B0.has(v)));
 if(3*u>2*mass(U0)||5*u>4*mass(U))throw Error("interior spacing");
 if(mass(B)>=8*T&&(3*b>2*mass(B0)||5*b>4*mass(B)))throw Error("boundary spacing");out.spacingChecks++}
 return {S0,parts,U0,B0}}
 function rec(U,B,dep,par){out.nodes++;maxDepth=Math.max(dep,maxDepth);if(mass(B)>10*T||[...U].some(v=>B.has(v)))throw Error("state bound");
 const W=new Set([...U,...B]),A0=[];if(!depthActive.has(dep))depthActive.set(dep,new Set());const trace=depthActive.get(dep);
 for(let j=0;j<full.length;j++)if(!paid.has(j)&&full[j].scope.some(v=>U.has(v))){if(!full[j].scope.every(v=>W.has(v)))throw Error("scope invariant");
 if(trace.has(j))throw Error("row active twice depth");trace.add(j);A0.push(j);out.scopeInvariantChecks++;out.depthUniqueChecks++}
 let node=outB.length;if(par!==null)outE.push([par,node]);
 if(mass(U)<=8*T){outB.push([...W]);return}
 if(mass(B)>=8*T)out.boundaryBalanceNodes++;
 const {S0,parts,U0,B0}=split(U,B);outB.push([...new Set([...B,...S0])]);
 for(const j of A0){const r=full[j],Q=r.scope.filter(v=>!S0.has(v));if(!Q.some(v=>U0.has(v)))continue;
 const ids=new Set(Q.map(v=>parts.findIndex(P=>P.has(v))));if(ids.size>1){if(j<H.length)throw Error("cut retained row");paid.add(j)}}
 for(const P of parts){const Ui=new Set([...P].filter(v=>U0.has(v)));if(!Ui.size)continue;const Bi=new Set([...P].filter(v=>B0.has(v)));for(const v of S0)Bi.add(v);
 if(5*mass(Ui)>4*mass(U)||mass(Bi)>10*T)throw Error("child bound");rec(Ui,Bi,dep+1,node)}
 }
 rec(new Set(Array.from({length:n},(_,i)=>i)),new Set(),0,null);
 let maxCharge=0;for(const set of depthActive.values()){const c=[...set].filter(j=>j>=H.length).reduce((z,j)=>z+full[j].w,0);if(c>eta)throw Error("depth charge");maxCharge=Math.max(maxCharge,c)}
 const kept=full.filter((_,i)=>!paid.has(i)),W=verify(n,kept,outB,outE,alpha);if(W>18*T)throw Error("weighted bag bound");out.rowCoverChecks+=kept.length;
 const Btest=new Set(Array.from({length:n},(_,i)=>i).filter(i=>i%3===0)),Utest=new Set(Array.from({length:n},(_,i)=>i).filter(i=>!Btest.has(i)));
 if(mass(Btest)>=8*T&&mass(Utest)>8*T){const Z=split(Utest,Btest);out.boundaryLocalTests+=Z.parts.length}
 out.cases.push({n,t,T,hiddenRows:H.length,hiddenPay:eta,actualPaid:[...paid].reduce((s,j)=>s+full[j].w,0),massWidth:W,depth:maxDepth,nodes:outB.length,maxCharge});
}
// Pure fractional hyperedge region-volume rounding checks on supplied metric (no LP solve).
for(const S of [
 {n:6,D:12,metric:(i,j)=>2*Math.abs(i-j),rows:[{scope:[0,1,2],w:3},{scope:[2,3,4,5],w:2},{scope:[0,3,5],w:4},{scope:[1,2],w:7}]},
 {n:8,D:12,metric:(i,j)=>Math.floor(i/2)===Math.floor(j/2)?0:12,rows:[{scope:[0,1],w:20},{scope:[2,3],w:20},{scope:[4,5],w:20},{scope:[6,7],w:20},{scope:[0,3,5,7],w:2},{scope:[1,4,6],w:1}]}
]){
 const {n,D,rows}=S,A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>S.metric(i,j))); // exact scaled distances
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++)if(A[i][j]>A[i][k]+A[k][j]||A[i][j]>D)throw Error("metric");
 const y=rows.map(r=>Math.max(0,...r.scope.flatMap(i=>r.scope.map(j=>A[i][j])))),C=rows.reduce((s,r,i)=>s+r.w*y[i],0),L=6*Math.ceil(Math.log2(n+1))+6;
 let U=new Set(Array.from({length:n},(_,i)=>i)),parts=[],active=rows.map((_,i)=>i),paid=0,charge=0;
 while(U.size){let p=[...U][0],vals=[...new Set([0,D/6,...[...U].map(v=>A[p][v]).filter(x=>x>0&&x<D/6)])].sort((a,b)=>a-b),pick=null;
 for(let k=0;k<vals.length-1;k++){const lo=vals[k],hi=vals[k+1],B=[...U].filter(v=>2*A[p][v]<lo+hi),M=new Set(B);let cut=0,b=C,inc=0;
 for(const i of active){const row=rows[i],inside=row.scope.filter(v=>M.has(v));if(!inside.length)continue;inc+=row.w*y[i];if(inside.length===row.scope.length)b+=n*row.w*y[i];else{cut+=row.w;b-=n*row.w*Math.min(...row.scope.map(v=>A[p][v]))}}
 const slope=n*cut;if(cut*D*n>=L*(slope*hi+b))continue;let ln=lo,ld=1;if(cut){const tn=cut*D*n-L*b,td=L*slope;if(tn>lo*td){ln=tn;ld=td}}
 const rn=ln+hi*ld,rd=2*ld,V=slope*rn+b*rd;if(!(rn>lo*rd&&rn<hi*rd)||cut*D*n*rd>L*V||V>(C+n*inc)*rd)throw Error("region radius");pick={B,cut,inc};break}
 if(!pick)throw Error("no region radius");parts.push(pick.B);paid+=pick.cut;charge+=pick.inc;for(const v of pick.B)U.delete(v);active=active.filter(i=>rows[i].scope.every(v=>U.has(v)));
 }
 let owner=[];parts.forEach((B,i)=>B.forEach(v=>owner[v]=i));const actual=rows.reduce((z,r)=>z+(new Set(r.scope.map(v=>owner[v])).size>1?r.w:0),0);
 if(actual!==paid||paid*D>2*L*C||charge>C)throw Error("hyper region pay");out.regionCases.push({n,rows:rows.length,objectiveNum:C,objectiveDen:D,parts:parts.length,paid});
}
console.log(JSON.stringify(out));
// Verified output:
// {"graphs":3,"nodes":45,"scopeInvariantChecks":2393,"spacingChecks":54,"boundaryBalanceNodes":0,"boundaryLocalTests":8,"depthUniqueChecks":2393,"rowCoverChecks":594,"cases":[{"n":180,"t":2,"T":26,"hiddenRows":178,"hiddenPay":60,"actualPaid":60,"massWidth":161,"depth":3,"nodes":15,"maxCharge":60},{"n":180,"t":1,"T":22,"hiddenRows":179,"hiddenPay":60,"actualPaid":60,"massWidth":181,"depth":3,"nodes":15,"maxCharge":60},{"n":240,"t":3,"T":32,"hiddenRows":237,"hiddenPay":73,"actualPaid":73,"massWidth":216,"depth":3,"nodes":15,"maxCharge":73}],"regionCases":[{"n":6,"rows":4,"objectiveNum":78,"objectiveDen":12,"parts":6,"paid":16},{"n":8,"rows":6,"objectiveNum":36,"objectiveDen":12,"parts":4,"paid":3}]}
