// Node.js standalone. Exact integer rational geometry, no dependencies.
const assert = (v,m="assert")=>{if(!v)throw Error(m)};
let seed=0x7485ab39;function rand(m){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;return seed%m}
function det(p,q,r){return p[0]*(q[1]*r[2]-q[2]*r[1])-p[1]*(q[0]*r[2]-q[2]*r[0])+p[2]*(q[0]*r[1]-q[1]*r[0])}
function geom(P){
 let n=P.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
 let den=P[j][0]*P[i][2]-P[i][0]*P[j][2],num=P[j][1]*P[i][2]-P[i][1]*P[j][2];assert(den>0n,"x-order");E.push([i,j,num,den])}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)assert(det(P[i],P[j],P[k])!==0n,"GP");
 E.sort((a,b)=>{let d=a[2]*b[3]-b[2]*a[3];return d<0n?-1:d>0n?1:a[0]-b[0]||a[1]-b[1]});
 let rank=E=>{let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-999));for(let [i,j]of E)for(let h=0;h<=i;h++)if(A[h][i]>=0)A[h][j]=Math.max(A[h][j],A[h][i]+1);return A}
 let U=rank(E),C=rank(E.slice().reverse());return {E,U,C,H:U[0][n-1]+C[0][n-1]};
}



function rankP(P){
 let {E,U,C}=geom(P),n=P.length;
 let B=E.filter(x=>x[2]>0n),K=E.filter(x=>x[2]<0n);
 function ranks(ed){let R=Array(n).fill(0);for(let[i,j]of ed)R[j]=Math.max(R[j],R[i]+1);return R}
 function rev(ed){let R=Array(n).fill(0);for(let[i,j]of ed)R[i]=Math.max(R[i],R[j]+1);return R}
 let g=rev(K),h=ranks(K.slice().reverse()).map(x=>+(x>0)),d=Math.max(...ranks(K)),ioBcup=rev(B.slice().reverse()),icBcap=ranks(B.slice().reverse()),ocBcap=rev(B),u=Math.max(...U.flat()),v=Math.max(...C.flat()),b=Math.max(...ocBcap.map((x,i)=>x+ +(g[i]>0))),chi=Math.max(1,...U.flatMap((r,i)=>r.map((x,j)=>x+C[i][j])));
 return {a:u,b,v,chi,d,g,h,ioBcup,icBcap,ocBcap}
}
function tryit(N){
 let tested=0,hit=0,first=null;
 for(let k=0;k<N;k++){
 let n=4+rand(12),P;
 for(;;){P=Array.from({length:n},(_,i)=>[BigInt(i),BigInt(rand(2**20)),1n]);let gp=true;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let l=j+1;l<n;l++)if(!det(P[i],P[j],P[l]))gp=false;if(gp&&new Set(P.map(p=>String(p[1]))).size===n)break}
 let R=rankP(P);
 if(R.d!==1||R.chi>R.a+R.b||R.v>R.b+1)continue;tested++;
 let i=R.g.findIndex((g,i)=>g===1&&R.h[i]===1&&R.ioBcup[i]===R.a-1&&R.icBcap[i]===R.b);
 if(i>=0){hit++;if(!first)first={P:P.map(p=>p.map(String)),i,R};}
 }return {tested,hit,first}
}

function primary(P,mode="reverse",padding="min"){
 let R=rankP(P),n=P.length,{E}=geom(P),B=E.filter(e=>e[2]>0n);
 let W=Array(n).fill(""),X=Array(n).fill(0),Y=X.slice();
 if(mode==="reverse"){
  // reflected x order and slope sorting ascending => original B descending.
  for(let[i,j]of B.slice().reverse()){
   let z=Math.max(X[i],X[j]+1)-X[i],w=Math.max(Y[j],Y[i]+1)-Y[j];
   X[i]+=z;Y[j]+=w;W[i]+="H".repeat(z);W[j]+="V".repeat(w);
  }
  assert(X.every((x,i)=>x===R.ioBcup[i])&&Y.every((x,i)=>x===R.icBcap[i]));
 } else{
  for(let[i,j]of B){let z=Math.max(X[j],X[i]+1)-X[j],w=Math.max(Y[i],Y[j]+1)-Y[i];X[j]+=z;Y[i]+=w;W[j]+="H".repeat(z);W[i]+="V".repeat(w)}
 }
 let cap=w=>{let h=w.split("H").length-1,v=w.length-h;return Number(choose(R.a+R.b-w.length,R.a-h))}
 let I=[...new Set(W)],bad=[];for(let w of I){let C=W.map((s,i)=>[s,i]).filter(([s])=>s.startsWith(w)).map(z=>z[1]);if(C.length>cap(w))bad.push({w,need:C.length,cap:cap(w),C})}
 return {W,X,Y,R,bad}
}
function choose(n,k){if(k<0||k>n)return 0n;k=Math.min(k,n-k);let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z}
function test(N){
 let cnt=0,rf=0,ff=0,both=0,first=null,small=null;
 for(let w=0;w<N;w++){
 let n=4+rand(16),P;
 for(;;){P=Array.from({length:n},(_,i)=>[BigInt(i),BigInt(rand(2**20)),1n]);let gp=true;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let l=j+1;l<n;l++)if(!det(P[i],P[j],P[l]))gp=false;if(gp&&new Set(P.map(p=>String(p[1]))).size===n)break}
 let R=rankP(P);if(R.d!==1||R.chi>R.a+R.b||R.v>R.b+1)continue;cnt++;
 let A=primary(P,"reverse"),B=primary(P,"forward");if(A.bad.length){rf++;if(!first||n<first.P.length)first={P:P.map(p=>p.map(String)),A}}if(B.bad.length)ff++;if(A.bad.length&&B.bad.length){both++;if(!small||n<small.P.length)small={P:P.map(p=>p.map(String)),A,B}}
 }return {cnt,rf,ff,both,first,small}
}

function words(a,b){if(!a)return ["V".repeat(b)];if(!b)return ["H".repeat(a)];return words(a-1,b).map(s=>"H"+s).concat(words(a,b-1).map(s=>"V"+s))}
function hall(P,A,B,mode){
 let W=words(A.R.a,A.R.b),n=P.length,adj=[];
 for(let i=0;i<n;i++)adj.push(W.map((w,j)=>[w,j]).filter(([w])=>w.startsWith(A.W[i])||w.startsWith(B.W[i])||(mode===1&&(w.endsWith(A.W[i])||w.endsWith(B.W[i])))||(mode===2&&((w+w).includes(A.W[i])||(w+w).includes(B.W[i])))).map(z=>z[1]))
 let p=Array(W.length).fill(-1),count=0;
 function add(i,S){for(let j of adj[i])if(!S.has(j)){S.add(j);if(p[j]<0||add(p[j],S)){p[j]=i;return true}}return false}
 for(let i=0;i<n;i++)if(add(i,new Set()))count++;
 return{ok:count===n,count,W:W.length,adj:adj.map(a=>a.length)}
}

function switches(P){
 let R=rankP(P),n=P.length,{E}=geom(P),B=E.filter(x=>x[2]>0n),W=words(R.a,R.b),X=Array(n).fill(0),Y=X.slice(),F=X.map(()=>""),
 Xr=X.slice(),Yr=Y.slice(),G=F.slice(),history=[];
 for(let[i,j]of B.slice().reverse()){
  let z=Math.max(Xr[i],Xr[j]+1)-Xr[i],w=Math.max(Yr[j],Yr[i]+1)-Yr[j];
  Xr[i]+=z;Yr[j]+=w;G[i]+="H".repeat(z);G[j]+="V".repeat(w);history.unshift([z,w]);
 }
 let adj=Array.from({length:n},()=>new Set()),cyc=Array.from({length:n},()=>new Set()),single=[],first=null;
 let orb=W.map(w=>Array.from(new Set(Array.from({length:w.length},(_,i)=>w.slice(i)+w.slice(0,i)))));
 function match(A){let p=Array(W.length).fill(-1),count=0;function add(i,S){for(let j of A[i])if(!S.has(j)){S.add(j);if(p[j]<0||add(p[j],S)){p[j]=i;return true}}return false}for(let i=0;i<n;i++)if(add(i,new Set()))count++;return count}
 for(let k=0;k<=B.length;k++){
  let cur=F.map((w,i)=>W.map((s,j)=>[s,j]).filter(([s])=>s.startsWith(w)&&s.endsWith(G[i].split("").reverse().join(""))&&w.length+G[i].length<=s.length).map(z=>z[1]));
  for(let i=0;i<n;i++){assert(X[i]+Xr[i]<=R.a&&Y[i]+Yr[i]<=R.b,"front sum");assert(cur[i].length,"front empty");for(let j of cur[i]){adj[i].add(j);for(let w of orb[j])cyc[i].add(W.indexOf(w))}}
  single.push(match(cur));if(k===B.length)break;
  let[i,j]=B[k], [z,w]=history[k];Xr[i]-=z;Yr[j]-=w;G[i]=G[i].slice(0,G[i].length-z);G[j]=G[j].slice(0,G[j].length-w);
  z=Math.max(X[j],X[i]+1)-X[j];w=Math.max(Y[i],Y[j]+1)-Y[i];X[j]+=z;Y[i]+=w;F[j]+="H".repeat(z);F[i]+="V".repeat(w);
 }
 return {single:Math.max(...single),union:match(adj),cyc:match(cyc),adj:adj.map(s=>s.size),cyca:cyc.map(s=>s.size)}
}

function hallWitness(P,A,B,mode){
 let W=words(A.R.a,A.R.b),n=P.length,adj=P.map((_,i)=>W.map((w,j)=>[w,j]).filter(([w])=>w.startsWith(A.W[i])||w.startsWith(B.W[i])||(mode===1&&(w.endsWith(A.W[i])||w.endsWith(B.W[i])))||(mode===2&&((w+w).includes(A.W[i])||(w+w).includes(B.W[i])))).map(z=>z[1]));
 let best=null;for(let m=1;m<1<<n;m++){let I=Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1),S=new Set(I.flatMap(i=>adj[i]));if(S.size<I.length&&(!best||I.length<best.I.length))best={I,neighbors:[...S].map(j=>W[j]).sort()}}return best
}
function run(mode){
 let n=mode==="small"?5000:30000,stats={tested:0,extraCap:0,bothFixedFail:0,prefixUnionFail:0,prefixSuffixFail:0,cyclicFail:0,frontSinglePass:0,frontUnionFail:0,frontCyclicFail:0,identicalGroups:0,oneCoordinateSaturatedGroups:0,altSetCount:0,altTriples:0,oppositePhasePair:0,endpointGap:0},examples={};
 function control(P,label,expected){
 let R=rankP(P),A=primary(P,"reverse"),B=primary(P,"forward"),S=hall(P,A,B,1),T=hall(P,A,B,2),M=switches(P);
 let data={P:P.map(p=>p.map(String)),sector:R,A:A.W,B:B.W,prefixSuffix:S,cyclic:T,switches:M,prefixSuffixWitness:S.ok?null:hallWitness(P,A,B,1),cyclicWitness:T.ok?null:hallWitness(P,A,B,2)};
 if(expected==="fixed"){assert(R.d===1&&R.chi<=R.a+R.b&&R.v<=R.b+1&&!S.ok&&T.ok)}
 if(expected==="front"){assert(R.d===1&&R.chi<=R.a+R.b&&R.v<=R.b+1&&M.union<P.length&&M.cyc===P.length)}
 if(expected==="chi"){assert(R.d===1&&R.a===3&&R.b===3&&R.v===4&&R.chi===7&&!T.ok&&data.cyclicWitness.I.length===3&&data.cyclicWitness.neighbors.length===2)}
 examples[label]=data;
 }
 control([7216,204227,144942,228469,598611,474538,345243,649376,559030].map((y,i)=>[BigInt(i),BigInt(y),1n]),"fixed-prefix-suffix","fixed");
 control([263992,306601,54481,536156,946109,902169].map((y,i)=>[BigInt(i),BigInt(y),1n]),"mixed-front","front");
 control([[69000,1000],[85000,3000],[1446000,4000],[1459000,5000],[1462000,6000],[1565000,7000],[1581000,9000],[33222000,10000],[33238000,12000],[33341000,13000],[33344000,14000],[33344001,13999],[33357000,15000],[34718000,16000],[34721000,17000]].map(([x,y])=>[BigInt(x),BigInt(y),1n]),"no-convex-ceiling","chi");
 let sample=[[0,34],[3734,62],[4034,66],[4250,114],[72300,174],[72758,232],[73100,299],[78157,426],[78279,635],[79050,756],[1661100,457],[1663427,712],[1664745,620],[1665463,728],[1665935,670],[1667850,797],[1721861,819],[1731657,878],[1737101,900],[1745143,928]].map(([x,y])=>[BigInt(x),BigInt(y),1n]);
 control(sample,"actual-sharp-twenty",null);
 assert(examples["actual-sharp-twenty"].sector.chi===6&&examples["actual-sharp-twenty"].cyclic.ok);
 function check(P){
 let R=rankP(P);if(R.d!==1||R.chi>R.a+R.b)return;stats.tested++;let extra=R.v<=R.b+1;if(extra)stats.extraCap++;
 let A=primary(P,"reverse"),B=primary(P,"forward");let eq={};for(let i=0;i<P.length;i++){let k=A.W[i]+"/"+B.W[i];(eq[k]??=[]).push(i)}
 for(let I of Object.values(eq))if(I.length>1){stats.identicalGroups++;let i=I[0],Hf=B.X[i],Vf=B.Y[i],Hr=A.X[i],Vr=A.Y[i];for(let p of I)for(let q of I)if(p<q)assert(P[p][1]>P[q][1],"equal pair C chain");
  if((Hf===R.a||Vf===R.b)&&(Hr===R.a||Vr===R.b)){stats.oneCoordinateSaturatedGroups++;if(extra){assert(Hf===R.a&&Vr===R.b&&I.length<=2,"period-only repeated pair bound")}}
 }
 if(R.a===R.b&&R.a<=6){
 let W=words(R.a,R.b),alt=W.filter(w=>w===("HV").repeat(R.a)||w===("VH").repeat(R.a)),S=[];
 for(let i=0;i<P.length;i++){let O=W.filter(w=>(w+w).includes(A.W[i])||(w+w).includes(B.W[i]));if(O.every(w=>alt.includes(w))){let fill=w=>w+"H".repeat(R.a-(w.split("H").length-1))+"V".repeat(R.b-(w.split("V").length-1)),F=fill(B.W[i]),Q=fill(A.W[i]);assert(F!==Q&&alt.includes(F)&&alt.includes(Q),"phase");S.push([i,F[0]]);}}
 if(S.length){stats.altSetCount++;let Q=S.filter(z=>z[1]==="V"),T=S.filter(z=>z[1]==="H");assert(Q.length<=1);if(extra)assert(T.length<=2);if(S.length>=3)stats.altTriples++;
  for(let[i]of Q)for(let[j]of T){assert(i<j&&P[i][1]<P[j][1],"opposite phase B");stats.oppositePhasePair++;let G=geom(P);if(G.U[i][j]+G.C[i][j]!==R.a+R.b){stats.endpointGap++;if(!examples.endpointGap)examples.endpointGap={P:P.map(p=>p.map(String)),R,A:A.W,B:B.W,i,j,U:G.U[i][j],C:G.C[i][j],extra}}}
 }
 }
 if(!A.bad.length||!B.bad.length)return;stats.bothFixedFail++;
 let S=hall(P,A,B,0),T=hall(P,A,B,1),Y=hall(P,A,B,2),M=switches(P);if(!S.ok)stats.prefixUnionFail++;if(!T.ok)stats.prefixSuffixFail++;if(!Y.ok)stats.cyclicFail++;if(M.single===P.length)stats.frontSinglePass++;if(M.union!==P.length)stats.frontUnionFail++;if(M.cyc!==P.length)stats.frontCyclicFail++;
 }
 check(sample);
 for(let z=0;z<n;z++){
  let n=4+rand(15),P;for(;;){P=Array.from({length:n},(_,i)=>[BigInt(i),BigInt(rand(2**20)),1n]);let gp=true;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let l=j+1;l<n;l++)if(!det(P[i],P[j],P[l]))gp=false;if(gp&&new Set(P.map(p=>String(p[1]))).size===n)break}check(P);
 }
 return {mode,stats,examples}
}
if(typeof process!=="undefined"&&process.argv[1]&&process.argv[1].endsWith(".js"))console.log(JSON.stringify(run(process.argv[2]||"default")));
