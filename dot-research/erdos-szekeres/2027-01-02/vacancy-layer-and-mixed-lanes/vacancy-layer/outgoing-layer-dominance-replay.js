function replay(){
const assert=(ok,msg)=>{if(!ok) throw Error(msg||"assertion");};
const threshold=r=>r*(r+3)/2;
const M=B=>(B+1)*(B+2)/2;
const sharp=B=>{const L=BigInt(B),sx=100n*L**4n,sy=4n*L**2n,P=[];for(let i=0;i<=B;i++){let q=BigInt(i);P.push([sx*q,sy*q*(2n*L+1n-q)]);}for(let j=0;j<B;j++){let q=BigInt(j);P.push([sx*(L+1n)+q,sy+q*(2n*L-q)]);}P.push([sx*(L+2n),sy*(10n*L**2n+10n)]);return P;};
const prefix=(P,k)=>{let minx=P[0][0],maxx=P.at(-1)[0],miny=P.map(p=>p[1]).reduce((a,b)=>a<b?a:b),maxy=P.map(p=>p[1]).reduce((a,b)=>a>b?a:b),K=BigInt(k),fmax=(K-1n)*(K+1n),span=maxx-minx+K+1n,T=fmax-miny+(maxy-miny+2n*K+1n)*span+1n;let A=Array.from({length:k},(_,i)=>{let I=BigInt(i);return [minx-K-1n+I,-T+I*(2n*K-I)]});return A.concat(P)};
const ori=(P,i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[j][1]-P[i][1])*(P[k][0]-P[i][0]);
const rank=(P,sign,mode)=>{let n=P.length,D=Array.from({length:n},()=>Array(n).fill(-1)),I=Array.from({length:n},()=>[0,0]),mx=0;for(let j=0;j<n;j++)for(let i=0;i<j;i++){if(mode==="pos"&&P[i][1]>=P[j][1]||mode==="neg"&&P[i][1]<=P[j][1])continue;let v=1;for(let k=0;k<i;k++)if(D[k][i]>=0&&BigInt(sign)*ori(P,k,i,j)>0n)v=Math.max(v,D[k][i]+1);D[i][j]=v;I[j][0]=Math.max(I[j][0],v);if(Array.from({length:i},(_,k)=>k).some(k=>ori(P,k,i,j)>0n))I[j][1]=Math.max(I[j][1],v);mx=Math.max(mx,v);}return {max:mx,I}};
let additions=0;
function checkedPrefix(P,k,Bold){
  assert(k>=2&&k<=Bold+2);
  let Q=prefix(P,k), IP=rank(P,-1).I, IQ=rank(Q,-1).I;
  for(let i=0;i<P.length;i++)assert(IQ[k+i][0]===IP[i][0]+1&&IQ[k+i][1]===IP[i][1]+1);
  let NP=P.filter((_,i)=>IP[i][0]<=Bold), NQ=Q.filter((_,i)=>IQ[i][0]<=Bold+1), JP=rank(NP,-1).I,JQ=rank(NQ,-1).I;
  assert(NQ.length===NP.length+k);
  for(let i=0;i<NP.length;i++)assert(JQ[k+i][0]===JP[i][0]+1&&JQ[k+i][1]===JP[i][1]+1);
  assert(IQ.slice(0,k).every(([i,j],a)=>i===a&&j===0));
  additions++;return Q;
}
const choose=(n,k)=>{let a=1;for(let j=1;j<=k;j++)a=a*(n-j+1)/j;return a;};
const range=(P,k)=>P.map(p=>p[k]).reduce((x,y)=>x<y?x:y);
const hi=(P,k)=>P.map(p=>p[k]).reduce((x,y)=>x>y?x:y);
function highJoin(L,R){
 if(!R.length)return L.slice();
 assert(L.length>0);
 let dx=hi(L,0)-range(R,0)+1n,span=hi(R,0)+dx-range(L,0),sl=(hi(L,1)-range(L,1))+(hi(R,1)-range(R,1))+1n;
 let dy=hi(L,1)-range(R,1)+(sl+1n)*span+1n;
 return L.concat(R.map(([x,y])=>[x+dx,y+dy]));
}
const memo=new Map();
function extremal(p,q){
 if(!p||!q)return [[0n,0n]];
 let key=p+","+q;
 if(!memo.has(key))memo.set(key,highJoin(extremal(p-1,q),extremal(p,q-1)));
 return memo.get(key);
}
function oneMaxCap(P){
 const n=P.length,D=Array.from({length:n},()=>Array(n).fill(null));let best=[0];
 for(let j=0;j<n;j++)for(let i=0;i<j;i++){
  let a=[i,j];for(let k=0;k<i;k++)if(D[k][i]&&ori(P,k,i,j)<0n&&D[k][i].length+1>a.length)a=D[k][i].concat(j);
  D[i][j]=a;if(a.length>best.length)best=a;
 }return best;
}
function retainCap(P,s){
 if(s>=P.length)return P.slice();
 let keep=new Set(oneMaxCap(P));
 if(keep.size>s)return P.slice(0,s);
 for(let i=0;i<P.length&&keep.size<s;i++)keep.add(i);
 return P.filter((_,i)=>keep.has(i));
}
function positiveBase(B,d,r){
 let cur=r+1,P=sharp(cur),e=d-threshold(r);
 if(cur<B){P=checkedPrefix(P,cur+2-e,cur);cur++;}else assert(e===0);
 while(cur<B){P=checkedPrefix(P,cur+2,cur);cur++;}
 return P;
}
function inspect(P,A,B,d,r){
 const n=P.length,C=rank(P,-1),U=rank(P,1),Nidx=P.map((p,i)=>i).filter(i=>C.I[i][0]<=B),N=Nidx.map(i=>P[i]),CN=rank(N,-1);
 assert(new Set(P.map(p=>String(p[0]))).size===n&&new Set(P.map(p=>String(p[1]))).size===n);
 for(let k=0;k<n;k++)for(let j=0;j<k;j++)for(let i=0;i<j;i++)assert(ori(P,i,j,k)!==0n,"GP");
 assert(N.length===choose(A+B,A)-d&&Math.max(...Nidx.map((v,i)=>C.I[v][0]-CN.I[i][0]))===r);
 assert(U.max<=A&&rank(P,1,"neg").max<=1&&rank(P,-1,"pos").max<=B);
 let rot=rank(P.map(([x,y])=>[-y,x]).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0),1).max;
 assert(rot<=B+1);
 return {n,C,rot,Nidx};
}
function ideals(A,B){
 let Q=[];function rec(a,max){if(a.length===A){Q.push(a);return;}for(let j=0;j<=max;j++)rec(a.concat(j),j);}
 rec([],B);return Q;
}
function outgoing(P,A){
 let n=P.length,C=Array.from({length:n},()=>Array(n).fill(0)),U=Array.from({length:n},()=>Array(n).fill(0)),O=Array.from({length:n},()=>Array(A).fill(0));
 for(let i=n-1;i>=0;i--)for(let j=i+1;j<n;j++){
  let c=1,u=1;for(let k=j+1;k<n;k++){let s=ori(P,i,j,k);if(s<0n)c=Math.max(c,1+C[j][k]);if(s>0n)u=Math.max(u,1+U[j][k]);}
  C[i][j]=c;U[i][j]=u;assert(u<=A);for(let a=0;a<u;a++)O[i][a]=Math.max(O[i][a],c);
 }return O;
}
function incoming(P,A){
 let n=P.length,C=Array.from({length:n},()=>Array(n).fill(0)),U=Array.from({length:n},()=>Array(n).fill(0)),I=Array.from({length:n},()=>Array(A).fill(0));
 for(let j=0;j<n;j++)for(let i=0;i<j;i++){
  let c=1,u=1;for(let k=0;k<i;k++){let s=ori(P,k,i,j);if(s<0n)c=Math.max(c,C[k][i]+1);if(s>0n)u=Math.max(u,U[k][i]+1);}
  C[i][j]=c;U[i][j]=u;assert(u<=A);for(let a=0;a<u;a++)I[j][a]=Math.max(I[j][a],c);
 }return I;
}
const key=a=>a.join(",");
function profiles(P,A,B,r,target){
 const I=incoming(P,A),idx=P.map((_,i)=>i).filter(i=>I[i][0]<=B),N=idx.map(i=>P[i]),IN=incoming(N,A),O=outgoing(N,A);
 const occ=new Set(O.map(key));assert(occ.size===N.length);const holes=ideals(A,B).filter(a=>!occ.has(key(a)));
 const j=idx.findIndex(i=>P[i]===target);assert(j>=0);
 const p=I[idx[j]],q=IN[j],D0=q.slice().reverse().map(x=>B-x),D1=p.slice().reverse().map(x=>B-x);
 assert(q[0]+r===p[0]&&q[1]+r===p[1]&&q[0]===q[1]&&p.slice(2).every((x,k)=>x===q[k+2]));
 assert(key(D1)===key(O[j]));
 const layer=[];for(let k=1;k<=r+1;k++){const n=holes.filter(x=>x.at(-1)>=k).length;assert(n===(k<=r?(r-k+1)*(r-k+2)/2:0));layer.push(n);}
 assert(holes.length===threshold(r));
 return {holes,layer,N:N.length,u:O[j],old:q,new:p};
}
let rows=[],transforms=0;
for(let r=1;r<=3;r++){
 let B0=r+1;
 for(let Bt=B0;Bt<=B0+1;Bt++){
  let P=sharp(B0),target=P.at(-1),A=2,B=B0,old=profiles(P,A,B,r,target);
  while(B<Bt){let P1=checkedPrefix(P,B+2,B);B++;let ne=profiles(P1,A,B,r,target);assert(key(ne.holes.map(key))===key(old.holes.map(key)));P=P1;old=ne;transforms++;}
  for(let At=2;At<= (r===1?4:3);At++){
    if(At>A){let Q=extremal(At,B-1);let P1=highJoin(P,Q),ne=profiles(P1,At,B,r,target);assert(key(ne.holes.map(key))===key(old.holes.map(h=>key([B,...h]))));P=P1;old=ne;A=At;transforms++;}
    rows.push({r,A,B,...old});
  }
 }
}
return {rows,transforms};
}
console.log(JSON.stringify(replay()));