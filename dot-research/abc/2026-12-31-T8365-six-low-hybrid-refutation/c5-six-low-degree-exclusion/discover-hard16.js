
function solve(D,ci,opts={}){
 const V=Array.from({length:16},(_,i)=>i),U=65535,C=(a,k)=>{let R=[];function f(j,s){if(s.length===k){R.push(s);return}for(let i=j;i<=a.length-(k-s.length);i++)f(i+1,[...s,a[i]])}f(0,[]);return R},mask=a=>a.reduce((s,x)=>s|(1<<x),0),bits=x=>V.filter(i=>x>>i&1),pc=x=>{let n=0;for(;x;x&=x-1)n++;return n}; 
 let E=new Int8Array(65536),A=new Int8Array(65536),T=new Int8Array(65536),Q=new Int8Array(65536),P={E,A,T,Q},P2=C(V,2).map(mask),P3=C(V,3).map(mask),P4=C(V,4).map(mask),P5=C(V,5).map(mask),P6=C(V,6).map(mask);
 let par=new Int32Array(65536),phase=new Int8Array(65536);for(let x of P5)par[x]=x;let changed=0,bad=null,proof=[];function f(x){let p=par[x];if(p===x)return[x,0];let [q,t]=f(p);phase[x]^=t;par[x]=q;return[q,phase[x]]}
 function put(x,y,r,why){let [p,s]=f(x),[q,t]=f(y);if(p===q){if((s^t)!==r)bad=["parity",x,y,r,why]}else{par[p]=q;phase[p]=s^t^r;changed++;proof.push(["P",x,y,r,why])}}
 function set(K,x,v,why){let a=P[K];if(a[x]&&a[x]!==v){bad=["value",K,x,v,why];return}if(!a[x]){a[x]=v;changed++;proof.push([K,x,v,why])}}
 function count(K,L,lb,ub,why){let a=P[K],n=L.filter(x=>a[x]===1).length,z=L.filter(x=>!a[x]);if(n>ub||n+z.length<lb){bad=["count",K,L,lb,ub,why];return}if(n===ub)for(let x of z)set(K,x,-1,why);if(n+z.length===lb)for(let x of z)set(K,x,1,why)}
 let X=D.cases[ci],el=new Set(D.reps[X.rep].E.map(mask)),R=X.data.rows;for(let e of P2){let [a,b]=bits(e);if(b<6)set("E",e,el.has(e)?1:-1,"low");else if(a<6)set("E",e,R[a]>>b&1?1:-1,"lowhigh")}
 for(let [e,z]of X.data.forced)set("E",e,z?1:-1,"derived high adjacency");
 for(let e of el){let w=R[bits(e)[0]]&R[bits(e)[1]];set("A",w,-1,"low edge equator");for(let f0 of C(bits(w),2))set("Q",e|mask(f0),1,"low edge quotient")}
 for(let [W,ee]of X.data.cliques){for(let t of C(bits(W),3))set("A",mask(t),1,"common nonneighbor clique");if(ee.length===1){let e=ee[0],r=W^e;set("E",e,-1,"repair clique missing pair");for(let j of bits(U^e))set("A",e|1<<j,r>>j&1?1:-1,"exact repair core");for(let a of bits(e))set("Q",r|1<<a,1,"repair core facets");for(let x of bits(U^W)){let J=W|1<<x,Y=bits(J);for(let i=1;i<6;i++)put(J^(1<<Y[0]),J^(1<<Y[i]),(Boolean(e>>Y[0]&1)!==Boolean(e>>Y[i]&1)?1:0)^(i&1),["repairRadon",J,e])}}}
 const pp=P2.map(e=>{let [a,b]=bits(e),out=bits(U^e);return {e,a,b,out,trip:out.map(x=>e|1<<x)}}),tt=P3.map(t=>{let v=bits(t);return{t,es:C(v,2).map(mask),fs:bits(U^t).map(x=>t|1<<x)}}),qq=P4.map(q=>({q,tr:C(bits(q),3).map(mask)})),five=P5.map(w=>C(bits(w),3).map(mask)),vert=V.map(v=>({e:bits(U^1<<v).map(x=>1<<v|1<<x),t:C(bits(U^1<<v),2).map(x=>1<<v|mask(x)),q:C(bits(U^1<<v),3).map(x=>1<<v|mask(x))}));
 let ss=P6.map(J=>{let W=bits(J),bs=W.map(x=>J^1<<x),ps=[];for(let kk of [2,3])for(let small of C(W,kk).map(mask)){let other=J^small;if(kk===3&&small>other)continue;let neb=kk===2?[small]:[],cap=kk===2?bits(U^J).map(x=>small|1<<x):[small,other];let s=W.map((x,i)=>(small>>x&1)^(i&1)),fac=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(Boolean(small>>W[i]&1)===Boolean(small>>W[j]&1))fac.push(J^1<<W[i]^1<<W[j]);ps.push({small,other,neb,cap,s,fac})}return{J,W,bs,ps}});
 let gp=[];
 let stats=[];
 for(let it=0;!bad&&it<100;it++){
  let st=changed;
  for(let {t,es,fs}of tt){let esv=es.map(e=>E[e]);if(esv.filter(x=>x===-1).length>=2)set("A",t,-1,"cap connected");if(A[t]===1)count("E",es,2,3,"cap connected");
   if(A[t]===-1||esv.includes(-1))set("T",t,-1,"triangle equivalence");if(A[t]===1&&esv.every(x=>x===1))set("T",t,1,"triangle equivalence");
   if(T[t]===1){set("A",t,1,"triangle true");for(let e of es)set("E",e,1,"triangle true");count("Q",fs,2,2,"two facet incidence")}
   if(T[t]===-1){for(let q of fs)set("Q",q,-1,"triangle false");if(A[t]===1)count("E",es,0,2,"missing triangle");if(esv.every(x=>x===1))set("A",t,-1,"missing triangle")}
   if(fs.some(q=>Q[q]===1))set("T",t,1,"facet contains triangle");
   if(fs.filter(q=>Q[q]!==-1).length<2)set("T",t,-1,"two possible facets");
   if(bad)break
  }
  if(bad)break;
  for(let {q,tr}of qq){if(tr.every(t=>T[t]===1))set("Q",q,1,"prime tetra");if(tr.some(t=>T[t]===-1))set("Q",q,-1,"prime tetra");if(Q[q]===1)for(let t of tr)set("T",t,1,"facet");if(Q[q]===-1&&tr.filter(t=>T[t]===1).length===3){let t=tr.find(t=>T[t]!==1);set("T",t,-1,"prime tetra")}if(bad)break}
  if(bad)break;
  for(let r of five){count("A",r,1,10,"safe five exclusion");count("T",r,0,9,"prime five");if(bad)break}
  if(bad)break;
  for(let {e,a,b,out,trip}of pp){
   let w=out.filter(x=>E[1<<a|1<<x]===-1&&E[1<<b|1<<x]===-1);if(w.length>5){bad=["common nonneighbors",e,w];break}
   if(w.length===5)for(let t of C(w,3).map(mask))set("A",t,1,"common nonneighbor complete caps");
   if(E[e]===1)count("T",trip,3,14,"edge link");
   if(E[e]===-1){count("A",trip,0,3,"repair cap bound");let r=out.filter(x=>A[e|1<<x]===1);for(let [x,y]of C(r,2))set("E",1<<x|1<<y,1,"repair adj");
    if(r.length===3){let z=mask(r);set("T",z,1,"3repair triangle");set("Q",z|1<<a,1,"3repair facet");set("Q",z|1<<b,1,"3repair facet")}
   }
   if(bad)break
  }
  if(bad)break;
  for(let v of V){let {e,t,q}=vert[v];count("E",e,v<6?7:8,v<6?7:15,"degree");let lo=e.filter(x=>E[x]===1).length,hi=e.filter(x=>E[x]!==-1).length;
   count("T",t,3*lo-6,3*hi-6,"link Euler");count("Q",q,2*lo-4,2*hi-4,"link F");
   let a=t.filter(x=>T[x]===1).length,b=t.filter(x=>T[x]!==-1).length;let c=q.filter(x=>Q[x]===1).length,d=q.filter(x=>Q[x]!==-1).length;
   count("E",e,Math.max(Math.ceil((a+6)/3),Math.ceil((c+4)/2)),Math.min(Math.floor((b+6)/3),Math.floor((d+4)/2)),"link counts");
   if(bad)break
  }
  if(bad)break;if(bad)break;
  let ep=new Set(),ap=new Set(),surv=0,min=99;
  for(let j of ss){
   let {J,W,bs}=j,fp=bs.map(f),ps=j.ps.filter(g=>{
    if(g.neb.some(e=>E[e]===1)||g.cap.some(t=>A[t]===1)||g.fac.some(q=>Q[q]===1))return false;
    for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)if(fp[a][0]===fp[b][0]&&(fp[a][1]^fp[b][1])!==(g.s[a]^g.s[b]))return false;
    return true
   });
   j.ps=ps;surv+=ps.length;min=Math.min(min,ps.length);if(!ps.length){bad=["Radon no partition",J];break}
   let S=ps[0],allE=new Set(S.neb),allA=new Set(S.cap);
   for(let g of ps){for(let e of g.neb)ep.add(e);for(let t of g.cap)ap.add(t);for(let e of [...allE])if(!g.neb.includes(e))allE.delete(e);for(let t of [...allA])if(!g.cap.includes(t))allA.delete(t)}
   for(let e of allE)set("E",e,-1,["forced Radon pair",J]);for(let t of allA)set("A",t,-1,["forced Radon cap",J]);
   for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)if(ps.every(g=>(g.s[a]^g.s[b])===(S.s[a]^S.s[b])))put(bs[a],bs[b],S.s[a]^S.s[b],["Radon parity",J,a,b]);
   if(bad)break
  }
  if(bad)break;
  if(bad)break;
  for(let g of []){let z=g.map(([a,b,c])=>{let [p,s]=f(a),[q,t]=f(b);return [p,q,s^t^c]});let t=z.map(([p,q,u])=>p===q?u:-1);
   if(t.every(x=>x>=0)){if(t.every(x=>x===t[0])){bad=["GP",g,z];break}continue}
   for(let i=0;i<3;i++){let a=(i+1)%3,b=(i+2)%3;if(t[a]>=0&&t[a]===t[b]&&t[i]<0){let [u,v,j]=g[i];put(u,v,t[a]^1^j,["GP parity",g,i,t]);break}}
   if(bad)break
  }
  stats.push({it,added:changed-st,surv,min,E:P2.filter(x=>E[x]).length,A:P3.filter(x=>A[x]).length,T:P3.filter(x=>T[x]).length,Q:P4.filter(x=>Q[x]).length,par:proof.filter(x=>x[0]==="P").length});
  if(changed===st)break
 }
 return {ci,bad,stats,proof,remaining:{E:P2.filter(x=>!E[x]),A:P3.filter(x=>!A[x]),T:P3.filter(x=>!T[x]),Q:P4.filter(x=>!Q[x])},E:P2.filter(x=>E[x]===1),A:P3.filter(x=>A[x]===1),T:P3.filter(x=>T[x]===1),Q:P4.filter(x=>Q[x]===1)}
}

const fs=require('fs');const D=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));const r=solve(D,16);console.log(JSON.stringify({case:r.ci,bad:r.bad,stats:r.stats,proof_steps:r.proof.length}));if(!r.bad)throw Error('No contradiction');
