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
let row=[],tailTests=0,joins=0,fixtures=0;
for(let A=2;A<=4;A++)for(let B=1;B<=3;B++){
 const cap=choose(A+B,A),Dmax=cap-(B+2),cnt={};let saturated=0;
 for(let d=0;d<cap;d++){
  let r=0;if(d<=Dmax)while(r<B-1&&threshold(r+1)<=d)r++;
  let P;
  if(!r)P=retainCap(extremal(A,B),cap-d);
  else{
    const d0=Math.min(d,threshold(B-1));
    P=positiveBase(B,d0,r);
    let remaining=cap-d-(choose(B+2,2)-d0);
    for(let a=2;a<A;a++){
      const bank=extremal(a+1,B-1);
      assert(bank.length===choose(a+B,a+1));
      let m=Math.min(remaining,bank.length);
      let old=rank(P,-1).I;
      P=highJoin(P,bank.slice(0,m));
      let newer=rank(P,-1).I;
      assert(newer.slice(0,old.length).every(([i,j],k)=>i===old[k][0]&&j===old[k][1]));
      assert(newer.slice(old.length).every(([i,j])=>i<=B));
      remaining-=m;joins++;
    }
    assert(remaining===0);
  }
  let old=inspect(P,A,B,d,r);assert(old.C.max<=B+1);fixtures++;cnt[r]=(cnt[r]||0)+1;
  if(d<=Dmax+1){
    const b=B+1,K=b+A;let Q=P.slice();
    while(rank(Q,-1).max+1<K){
      let n=Q.length,lo=range(Q,1),up=hi(Q,1),qx=hi(Q,0)+1n,qy=lo-(up-lo+1n)*(qx-range(Q,0))-1n,R=Q.concat([[qx,qy]]);
      let c=rank(Q,-1),z=rank(R,-1);
      assert(z.max===c.max+1&&z.I.slice(0,n).every(([i,j],k)=>i===c.I[k][0]&&j===c.I[k][1]));
      assert(z.I[n][0]>B);
      for(let j=0;j<n;j++)for(let i=0;i<j;i++)assert(ori(R,i,j,n)<0n);
      Q=R;tailTests++;
    }
    let z=inspect(Q,A,B,d,r);
    assert(z.C.max===K-1&&z.rot===b);saturated++;
  }
 }
 row.push({A,B,M:cap,Dmax,counts:cnt,checked:cap,saturated});
}
return {row,fixtures,joins,prefixAdditions:additions,tailTests};
}
console.log(JSON.stringify(replay()));