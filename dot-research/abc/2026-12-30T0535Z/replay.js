'use strict';
// Exact arithmetic; run Node on this file.
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t;}return a||1n;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,abs=a=>[a[0]<0n?-a[0]:a[0],a[1]];
const eq=(a,b)=>cmp(a,b)===0,Z=Q(0),ONE=Q(1),HALF=Q(1,2),minQ=(a,b)=>cmp(a,b)<=0?a:b;
function assert(x,msg){if(!x)throw Error(msg);}
function solve(A,B){let n=A.length,M=A.map((a,i)=>a.concat(B[i])),b=B[0].length;
 for(let j=0;j<n;j++){let k=j;while(k<n&&eq(M[k][j],Z))k++;assert(k<n,'singular');[M[k],M[j]]=[M[j],M[k]];
 let p=M[j][j];for(let i=j;i<n+b;i++)M[j][i]=div(M[j][i],p);
 for(let r=0;r<n;r++)if(r!==j&&!eq(M[r][j],Z)){p=M[r][j];for(let i=j;i<n+b;i++)M[r][i]=sub(M[r][i],mul(p,M[j][i]));}}
 return M.map(a=>a.slice(n));}
function psdRank(G){let A=G.map(r=>r.slice()),n=G.length,rank=0;
 for(let i=0;i<n;i++){let p=A[i][i];assert(cmp(p,Z)>=0,'not PSD');if(eq(p,Z)){for(let j=i+1;j<n;j++)assert(eq(A[i][j],Z),'zero diag nonzero row');continue;}rank++;
 for(let j=i+1;j<n;j++)for(let k=j;k<n;k++)A[j][k]=A[k][j]=sub(A[j][k],div(mul(A[i][j],A[i][k]),p));}return rank;}

const P=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]],neg=a=>Q(-a[0],a[1]),maxQ=(a,b)=>cmp(a,b)>=0?a:b;
const tr=A=>A[0].map((_,j)=>A.map(r=>r[j]));
function rank(A){let M=A.map(r=>r.slice()),n=M.length,m=M[0].length,r=0;for(let j=0;j<m&&r<n;j++){let k=r;while(k<n&&eq(M[k][j],Z))k++;if(k===n)continue;[M[k],M[r]]=[M[r],M[k]];let p=M[r][j];for(let c=j;c<m;c++)M[r][c]=div(M[r][c],p);for(let i=r+1;i<n;i++)if(!eq(M[i][j],Z)){let v=M[i][j];for(let c=j;c<m;c++)M[i][c]=sub(M[i][c],mul(v,M[r][c]));}r++;}return r;}
function I(a,b,x){return Q(a.reduce((s,i)=>b.reduce((t,j)=>t+Math.abs(x[i]-x[j]),s),0),4);}
function classify(x){
 let best=null,bestPair=null,partitionChecks=0;
 for(let a of P)for(let b0 of P){let b=b0.map(z=>z.map(i=>i+4)),IA=I(...a,x),IB=I(...b,x),
 C=[I(a[0],b[0],x),I(a[0],b[1],x),I(a[1],b[0],x),I(a[1],b[1],x)],
 g=sub(minQ(add(C[0],C[3]),add(C[1],C[2])),add(IA,IB));
 if(best===null||cmp(g,best)>0){best=g;bestPair={a,b,IA,IB,C};}partitionChecks++;}
 let sorted=x.slice().sort((a,b)=>a-b),sum=0,lam=0;
 for(let j=0;j<7;j++){let l=sorted[j+1]-sorted[j],a=x.slice(0,4).filter(v=>v<=sorted[j]).length,b=x.slice(4).filter(v=>v<=sorted[j]).length;
 sum+=(a-b)**2*l;lam+=((a%2)+(b%2))*l;}
 let AA=[[x[0],x[1]],[x[2],x[3]]],BB=[[x[4],x[5]],[x[6],x[7]]],ol=AA.flatMap(a=>BB.map(b=>Math.max(0,Math.min(a[1],b[1])-Math.max(a[0],b[0]))));
 assert(ol.filter(t=>t>0).length<=3,'overlap forest');
 let z=Infinity;for(let mask=0;mask<16;mask++){let cur=ol.reduce((s,v,i)=>s+((mask>>i)&1?1:-1)*v,0);z=Math.min(z,Math.abs(cur));}
 let formula=Q(sum-lam-2*z,8);assert(eq(formula,best),'CDF formula mismatch');
 return {best,bestPair,partitionChecks};}
function tangent(x,p){
 const {a,b,IA,IB,C}=p;
 const lower=neg(div(minQ(add(C[0],C[3]),add(C[1],C[2])),Q(2))),upper=neg(div(add(IA,IB),Q(2))),S=div(add(lower,upper),Q(2));
 let z13=mul(S,div(C[0],add(C[0],C[3]))),z24=mul(S,div(C[3],add(C[0],C[3]))),
     z14=mul(S,div(C[1],add(C[1],C[2]))),z23=mul(S,div(C[2],add(C[1],C[2])));
 let al=[Z,sub(z23,z13),z13,z14];assert(eq(add(al[1],al[3]),z24),'additive');
 let target=div(add(add(S,div(IB,Q(2))),neg(div(IA,Q(2)))),Q(2)),shift=div(sub(target,add(al[0],al[1])),Q(2));
 al=al.map((v,i)=>i<2?add(v,shift):sub(v,shift));
 let pairs=a.concat(b),E=Array.from({length:8},()=>Array(8).fill(Z)),F=Array.from({length:5},()=>Array(8).fill(Z));
 for(let l=0;l<4;l++){let [i,j]=pairs[l];E[i][j]=E[j][i]=mul(Q(4),al[l]);F[0][i]=F[0][j]=ONE;F[l+1][i]=ONE;F[l+1][j]=Q(-1);}
 for(let l=0;l<4;l++)for(let m=l+1;m<4;m++){
  let target=add(al[l],al[m]),avg=I(pairs[l],pairs[m],x),inside=(l<2)===(m<2);
  for(let i of pairs[l])for(let j of pairs[m]){
   let lo=neg(Q(Math.abs(x[i]-x[j]),2)),v=inside?add(lo,sub(target,neg(div(avg,Q(2))))):mul(Q(Math.abs(x[i]-x[j])),div(target,avg));
   assert(inside?cmp(v,lo)<0:cmp(v,lo)>0&&cmp(v,neg(lo))<0,'strict derivative margin');
   E[i][j]=E[j][i]=v;}
 }
 let basis=[...pairs[0],pairs[1][0],pairs[2][0],pairs[3][0]],FB=F.map(r=>basis.map(i=>r[i])),EB=basis.map(i=>basis.map(j=>E[i][j])),HB=solve(tr(FB),EB);
 const dot=(a,b)=>a.reduce((s,v,k)=>add(s,mul(v,b[k])),Z),Ft=tr(F),HBt=tr(HB);
 let rhs=basis.map((i,k)=>Array.from({length:8},(_,j)=>sub(mul(Q(2),E[i][j]),dot(HBt[k],Ft[j]))));
 let H=solve(tr(FB),rhs),Ht=tr(H);
 for(let i=0;i<8;i++)for(let j=0;j<8;j++)assert(eq(add(dot(Ft[i],Ht[j]),dot(Ht[i],Ft[j])),mul(Q(2),E[i][j])),'tangent reconstruction');
 let e=Q(1,1000*(1+Math.max(...x))**2);
 for(let step=0;step<120;step++){
  let U=F.map((a,i)=>a.map((v,j)=>add(v,mul(e,H[i][j])))),Ut=tr(U),norms=Ut.map(v=>dot(v,v)),rs=x.map(v=>add(ONE,mul(e,Q(v))));
  let ok=true;
  for(let i=0;i<8;i++)for(let j=0;j<8;j++)if(i!==j){
   let d=dot(Ut[i],Ut[j]),p=div(rs[i],mul(Q(2),rs[j])),s=cmp(d,Z)<=0?-1:cmp(mul(d,d),mul(mul(p,p),mul(norms[i],norms[j]))),
   want=((i<4)!==(j<4))&&cmp(rs[i],rs[j])<0;
   if(s===0||(s>0)!==want)ok=false;
  }
  if(ok){assert(rank(U)===5,'actual rank');return {e:e.join('/'),steps:step,signs:56,identity:64};}e=div(e,Q(2));
 }throw Error('no small strict sample');
}
function six(x){
 let e=Q(1,1000*(1+Math.max(...x))**2),rs=x.map(v=>add(ONE,mul(e,Q(v)))),R=div(rs.reduce(maxQ),rs.reduce(minQ)),t=sub(ONE,div(R,Q(2))),tau=div(ONE,add(ONE,mul(Q(3),t)));
 let G=rs.map((_,i)=>rs.map((_,j)=>i===j?ONE:(i<4)!==(j<4)?HALF:i<4?t:Math.floor(i/2)===Math.floor(j/2)?sub(mul(Q(2),tau),ONE):tau));
 assert(psdRank(G)===6,'six rank');
 for(let i=0;i<8;i++)for(let j=0;j<8;j++)if(i!==j){let s=cmp(G[i][j],div(rs[i],mul(Q(2),rs[j]))),want=((i<4)!==(j<4))&&cmp(rs[i],rs[j])<0;assert(s!==0&&(s>0)===want,'six sign');}
 return {e:e.join('/'),signs:56};}
function run(){let cases=[];
 for(let mask=0;mask<256;mask++){let count=0;for(let i=0;i<8;i++)count+=(mask>>i)&1;if(count!==4)continue;
  for(let trial=0;trial<15;trial++){
   let gaps=Array.from({length:7},(_,i)=>trial===0?1:trial<=7?(trial-1===i?10:1):1+((mask*17+trial*31+i*i*13+i*7+trial*i*3)%11)),v=0,AA=[],BB=[];
   for(let i=0;i<8;i++){((mask>>i)&1?AA:BB).push(v);if(i<7)v+=gaps[i];}
   let x=AA.concat(BB),r=classify(x),s=cmp(r.best,Z),cert=s>0?tangent(x,r.bestPair):six(x);
   cases.push({mask,trial,x,gap:r.best.join('/'),sign:s,cert,partitionChecks:r.partitionChecks});
  }}
 return {cases,stats:{cases:cases.length,positive:cases.filter(x=>x.sign>0).length,negative:cases.filter(x=>x.sign<0).length,equal:cases.filter(x=>x.sign===0).length,partitionChecks:cases.reduce((s,x)=>s+x.partitionChecks,0),identityChecks:cases.reduce((s,x)=>s+(x.cert.identity||0),0),literalSigns:cases.reduce((s,x)=>s+x.cert.signs,0),maxHalvings:Math.max(...cases.map(x=>x.cert.steps||0))}};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));

