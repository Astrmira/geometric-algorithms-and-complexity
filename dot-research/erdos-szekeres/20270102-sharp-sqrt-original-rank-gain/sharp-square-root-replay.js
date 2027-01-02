const assert = (ok, msg) => { if (!ok) throw new Error(msg || "rank control failed"); };
const ori = (P,i,j,k) => (P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[j][1]-P[i][1])*(P[k][0]-P[i][0]);
function ranks(P,sg,mode) {
  const n=P.length, D=Array.from({length:n},()=>Array(n).fill(-1)), I=Array.from({length:n},()=>[0,0]);
  let max=0;
  for(let j=0;j<n;j++) for(let i=0;i<j;i++) {
    if(mode==="pos"&&P[i][1]>=P[j][1]||mode==="neg"&&P[i][1]<=P[j][1]) continue;
    let v=1;
    for(let k=0;k<i;k++) if(D[k][i]>=0&&BigInt(sg)*ori(P,k,i,j)>0n) v=Math.max(v,D[k][i]+1);
    D[i][j]=v; max=Math.max(max,v); I[j][0]=Math.max(I[j][0],v);
    if(Array.from({length:i},(_,k)=>k).some(k=>ori(P,k,i,j)>0n)) I[j][1]=Math.max(I[j][1],v);
  }
  return {max,I};
}
const out=[];
for(let B=2;B<=12;B++){
  let b=B+1,L=BigInt(B),sx=100n*L**4n,sy=4n*L**2n;
  let P=[];
  for(let i=0;i<=B;i++){let q=BigInt(i);P.push([sx*q,sy*q*(2n*L+1n-q)]);}
  for(let j=0;j<B;j++){let q=BigInt(j);P.push([sx*(L+1n)+q,sy+q*(2n*L-q)]);}
  P.push([sx*(L+2n),sy*(10n*L**2n+10n)]);
  let n=P.length, counts=[0,0,0];
  for(let k=0;k<n;k++)for(let j=0;j<k;j++)for(let i=0;i<j;i++){let v=ori(P,i,j,k);counts[v<0n?0:v>0n?2:1]++;}
  let C=ranks(P,-1),U=ranks(P,1),N=P.filter((_,i)=>C.I[i][0]<=B),J=ranks(N,-1);
  let pos=ranks(P,-1,"pos"),neg=ranks(P,1,"neg"),rot=ranks(P.map(([x,y])=>[-y,x]).sort((p,q)=>p[0]<q[0]?-1:p[0]>q[0]?1:0),1);
  assert(new Set(P.map(p=>String(p[0]))).size===n&&new Set(P.map(p=>String(p[1]))).size===n);
  assert(counts[1]===0&&N.length===B+2&&C.max===B+1&&U.max===2&&C.I[n-1][0]===B&&C.I[n-1][1]===B&&J.I.at(-1)[0]===1&&J.I.at(-1)[1]===1&&pos.max===B&&neg.max===1&&rot.max===B);
  const d=(B+1)*(B+2)/2-N.length;
  assert(d===(B-1)*(B+2)/2);
  out.push({B,n,N:N.length,d,C:C.max,U:U.max,pos:pos.max,neg:neg.max,rot:rot.max,lastBefore:J.I.at(-1),lastAfter:C.I[n-1],signs:counts});
}
console.log(JSON.stringify(out));