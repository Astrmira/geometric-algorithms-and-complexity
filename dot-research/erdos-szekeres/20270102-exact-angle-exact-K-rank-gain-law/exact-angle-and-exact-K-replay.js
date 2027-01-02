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
function appendQ(P,B) {
 const n=P.length, miny=P.map(p=>p[1]).reduce((a,b)=>a<b?a:b),maxy=P.map(p=>p[1]).reduce((a,b)=>a>b?a:b);
 const qx=P.at(-1)[0]+1n,qy=miny-(maxy-miny+1n)*(qx-P[0][0])-1n,Q=P.concat([[qx,qy]]);
 const C=rank(P,-1),D=rank(Q,-1);
 assert(D.max===C.max+1&&D.I.slice(0,n).every(([i,j],k)=>i===C.I[k][0]&&j===C.I[k][1]));
 assert(D.I[n][0]>B&&C.I.filter(v=>v[0]<=B).length===D.I.filter(v=>v[0]<=B).length);
 for(let j=0;j<n;j++)for(let i=0;i<j;i++)assert(ori(Q,i,j,n)<0n);
 assert(rank(Q,1).max<=2&&rank(Q,1,"neg").max<=1&&rank(Q,-1,"pos").max===B);
 const rot=rank(Q.map(([x,y])=>[-y,x]).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0),1);
 assert(rot.max===B+1);
 return Q;
}
let summary=[], tails=0,total=0;
for(let B=1;B<=6;B++){
 const b=B+1,Dmax=M(B)-B-2, counts={};
 for(let d=0;d<=Dmax+1;d++){
  let r=0;if(d<=Dmax)while(threshold(r+1)<=d)r++;
  let P,cur;
  if(!r){P=[[0n,0n]];for(cur=0;cur<B;cur++)P=checkedPrefix(P,cur+2,cur);P=P.slice(0,M(B)-d);}
  else{cur=r+1;P=sharp(cur);let e=d-threshold(r);if(cur<B){P=checkedPrefix(P,cur+2-e,cur);cur++;}else assert(e===0);while(cur<B){P=checkedPrefix(P,cur+2,cur);cur++;}}
  const before=rank(P,-1);
  assert(before.max===(r?b:B)&&rank(P,-1,"pos").max===B);
  for(let K of [b+2,b+3,b+5]){
    let Q=P.slice();
    while(rank(Q,-1).max+1<K){Q=appendQ(Q,B);tails++;}
    const C=rank(Q,-1),U=rank(Q,1),Nidx=Q.map((p,i)=>i).filter(i=>C.I[i][0]<=B),N=Nidx.map(i=>Q[i]),CN=rank(N,-1);
    let g=Math.max(...Nidx.map((v,i)=>C.I[v][0]-CN.I[i][0]));
    assert(new Set(Q.map(p=>String(p[0]))).size===Q.length&&new Set(Q.map(p=>String(p[1]))).size===Q.length);
    for(let k=0;k<Q.length;k++)for(let j=0;j<k;j++)for(let i=0;i<j;i++)assert(ori(Q,i,j,k)!==0n);
    assert(U.max<=2&&rank(Q,1,"neg").max<=1&&rank(Q,-1,"pos").max===B&&N.length===M(B)-d&&g===r&&C.max===K-1);
    assert(rank(Q.map(([x,y])=>[-y,x]).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0),1).max===b);
    total++; counts[r]=(counts[r]||0)+1;
  }
 }
 summary.push({B,b,dmax:Dmax,feasibleDeficiencies:Dmax+2,checked:3*(Dmax+2),counts});
}
return {summary,additions,tails,total};
}
console.log(JSON.stringify(replay()));