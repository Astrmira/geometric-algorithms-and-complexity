
const assert=(v,m)=>{if(!v)throw Error(m||"assert")};
const sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>a[0]*b[1]-a[1]*b[0],cmpSlope=(a,b)=>-Number(cross(a,b)>0n)+Number(cross(a,b)<0n);
function stock(m){
 const B=8n,L=8*m+20,R=[];
 for(let i=0;i<=m;i++){R.push({name:"A"+i,r:4*i+6,s:4*i+6});if(i!==1)R.push({name:"B"+i,r:4*i,s:4*i+12});}
 R.push({name:"X",r:1,s:3});let P=R.map(q=>({...q,p:[B**BigInt(q.r),-(B**BigInt(L-q.s))]})).sort((a,b)=>a.p[0]<b.p[0]?-1:1),p=name=>P.find(q=>q.name===name).p;
 let e=sub(p("A"+m),p("B"+(m-1))),f=sub(p("A"+m),p("B"+m)),l=[2n*e[0]*f[0],e[1]*f[0]+f[1]*e[0]],h=[1n,0n];
 assert(cmpSlope(f,l)<0&&cmpSlope(l,e)<0);
 return{P,l,h};
}
function geometry(P,l,h){
 let n=P.length,E=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  assert(P[i].p[0]<P[j].p[0]);for(let k=j+1;k<n;k++)assert(cross(sub(P[j].p,P[i].p),sub(P[k].p,P[i].p))!==0n,"GP");
  let e=sub(P[j].p,P[i].p);assert(cmpSlope(e,h)!==0&&cmpSlope(e,l)!==0);
  let s=cmpSlope(e,l)<0?0:cmpSlope(e,h)>0?2:1;E.push({i,j,e,s});
 }
 E.sort((a,b)=>cmpSlope(a.e,b.e));return E;
}
function scan(n,S,start,len){
 let D=Array(n).fill(0);
 for(let k=0;k<len;k++)for(let[i,j]of S[(start+k)%6])D[j]=Math.max(D[j],D[i]+1);
 return Math.max(0,...D);
}
function ranks(P,E){
 let S=Array.from({length:6},(_,s)=>E.filter(q=>q.s===s%3).map(q=>s<3?[q.i,q.j]:[q.j,q.i]));
 return[scan(P.length,S,0,3),scan(P.length,S,2,3),scan(P.length,S,4,3),scan(P.length,S,0,1),scan(P.length,S,2,1),scan(P.length,S,4,1)];
}
function matrix(n,E,reverse,allow=()=>true){
 let D=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-9999));
 for(let {i,j,s} of reverse?E.slice().reverse():E)if(allow(s))for(let k=0;k<=i;k++)if(D[k][i]>=0)D[k][j]=Math.max(D[k][j],D[k][i]+1);return D;
}
function chi(P,E){
 if(!P.length)return 0;let U=matrix(P.length,E,false),C=matrix(P.length,E,true),best=1;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)best=Math.max(best,U[i][j]+C[i][j]);return best;
}
function strictHull(P){
 if(P.length<=2)return P.length;const chain=Q=>{let a=[];for(let p of Q){while(a.length>1&&cross(sub(a.at(-1),a.at(-2)),sub(p,a.at(-1)))<=0n)a.pop();a.push(p)}return a};return chain(P).length+chain(P.slice().reverse()).length-2;
}
function one(m){
 let{P,l,h}=stock(m),n=P.length,E=geometry(P,l,h),R=ranks(P,E),K=m+2;
 assert(String(R)===String([2,2,m+1,1,1,1]));assert(chi(P,E)===K);
 const id=name=>P.findIndex(q=>q.name===name),beta=Array(n).fill(0),alpha=beta.slice();
 for(let {i,j,s} of E)if(s>0)beta[i]=Math.max(beta[i],beta[j]+1);
 for(let {i,j,s} of E.slice().reverse())if(s<2)alpha[j]=Math.max(alpha[j],alpha[i]+1);
 assert(E.filter(q=>q.s===1).length===1);
 for(let i=0;i<=m;i++){
  assert(beta[id("A"+i)]===m-i);if(i!==1)assert(beta[id("B"+i)]===m-i-Number(i===0));
 }
 assert(beta[id("X")]===m+1);
 let U=matrix(n,E,false),C=matrix(n,E,true,s=>s<2),H=matrix(n,E,true,s=>s===2),u=id("X"),w=id("B"+m),z=id("A"+m);
 assert(H[u][w]===m);let tail=Math.max(...Array.from({length:n-w},(_,j)=>U[u][w+j]+C[w][w+j]));assert(tail===2&&H[u][w]+tail===K&&U[u][z]+C[w][z]===2);
 let omissions=[],rows=[],subsets=0;
 for(let j=0;j<=m-2;j++){
  let path=["X",...Array.from({length:j+1},(_,i)=>"A"+i),...Array.from({length:m-j-1},(_,i)=>"B"+(j+2+i))].map(id);
  assert(path[0]===u&&path.at(-1)===w&&path.length===m+1);
  let ed=path.slice(1).map((q,i)=>E.find(e=>e.i===path[i]&&e.j===q));assert(ed.every(e=>e?.s===2));
  for(let i=1;i<ed.length;i++)assert(cmpSlope(ed[i-1].e,ed[i].e)>0);
  let missing=Array.from({length:m+2},(_,i)=>i).filter(i=>!path.some(q=>beta[q]===i));assert(String(missing)===String([m-j-1]));omissions.push(missing[0]);
 }
 for(let j=1;j<=m-1;j++){
  let remove=P.filter((q,i)=>beta[i]===j),T=P.filter((q,i)=>beta[i]!==j),TE=geometry(T,l,h),r=ranks(T,TE),c=chi(T,TE);
  assert(c===K&&r[2]<=m&&remove.length===2);
  rows.push({j,removed:remove.map(q=>q.name),remainingConvex:c,newB:r[2]});
 }
 // Additional independent exhaustive hull subset controls where small enough.
 if(m<=5){let best=0;for(let i=1;i<1<<n;i++){let Q=P.filter((p,j)=>i>>j&1).map(q=>q.p);if(strictHull(Q)===Q.length)best=Math.max(best,Q.length);subsets++;}assert(best===K);}
 return{m,n,K,ranks:R,Hprefix:H[u][w],tail,omissions,rows,subsets};
}
function packet(mode){
 let out=[];for(let m=3;m<=(mode==="small"?8:34);m++)out.push(one(m));
 return{mode,stocks:out.length,points:out.reduce((a,b)=>a+b.n,0),rows:out.reduce((a,b)=>a+b.rows.length,0),subsets:out.reduce((a,b)=>a+b.subsets,0),largest:out.at(-1),smallest:out[0]};
}
if(typeof process!=="undefined")console.log(JSON.stringify(packet(process.argv[2]||"default")));
