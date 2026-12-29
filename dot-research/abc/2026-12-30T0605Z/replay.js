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

function I2(a,b,x){return Q(a.reduce((s,i)=>b.reduce((t,j)=>t+Math.abs(x[i]-x[j])*Math.max(x[i],x[j]),s),0),8);}
function means(E,pairs,l,k){return div(pairs[l].reduce((s,i)=>pairs[k].reduce((t,j)=>add(t,E[i][j]),s),Z),Q(4));}
function meanCon(E,pairs,l,j){return div(pairs[l].reduce((s,i)=>add(s,sub(E[i][pairs[j][0]],E[i][pairs[j][1]])),Z),Q(4));}
function coefficient(E,pairs,match){
 let k=match===0?3:2,m=match===0?2:3;
 let b1=sub(means(E,pairs,0,1),means(E,pairs,1,k)),b2=sub(means(E,pairs,0,1),means(E,pairs,0,m));
 let z=mul(b1,b2);
 for(let j=0;j<4;j++)z=add(z,mul(sub(meanCon(E,pairs,0,j),meanCon(E,pairs,k,j)),sub(meanCon(E,pairs,1,j),meanCon(E,pairs,m,j))));
 return mul(Q(2),z);}
function secondOption(x,a,b){
 let ia=I(...a,x),ib=I(...b,x),S=add(ia,ib),
 c1=add(I(a[0],b[0],x),I(a[1],b[1],x)),c2=add(I(a[0],b[1],x),I(a[1],b[0],x));
 assert(cmp(minQ(c1,c2),S)===0,'must first-order equality');
 if(cmp(c1,c2)>0){b=[b[1],b[0]];[c1,c2]=[c2,c1];}
 let dual=eq(c1,c2),pairs=a.concat(b),E=Array.from({length:8},()=>Array(8).fill(Z)),vars=[];
 for(let l=0;l<4;l++)for(let m=l+1;m<4;m++){
  let saturate=dual||(l===0&&m===1)||(l===2&&m===3)||(l===0&&m===2)||(l===1&&m===3);
  for(let i of pairs[l])for(let j of pairs[m]){
   let lo=neg(Q(Math.abs(x[i]-x[j]),2));
   if(saturate)E[i][j]=E[j][i]=lo;
   else vars.push({i,j,lo,hi:neg(lo)});
  }}
 let t1=sub(add(I2(...a,x),I2(...b,x)),add(I2(a[0],b[0],x),I2(a[1],b[1],x)));
 let t2=sub(add(I2(...a,x),I2(...b,x)),add(I2(a[0],b[1],x),I2(a[1],b[0],x)));
 if(dual){let B1=coefficient(E,pairs,0),B2=coefficient(E,pairs,1),gap=minQ(sub(t1,B1),sub(t2,B2));return {pairs,E,dual,t1,t2,B1,B2,gap};}
 const B0=coefficient(E,pairs,0);
 for(let v of vars){E[v.i][v.j]=E[v.j][v.i]=ONE;v.cost=sub(coefficient(E,pairs,0),B0);E[v.i][v.j]=E[v.j][v.i]=Z;}
 let remain=sub(neg(mul(Q(2),S)),vars.reduce((s,v)=>add(s,v.lo),Z)),sorted=vars.slice().sort((a,b)=>cmp(a.cost,b.cost));
 for(let v of sorted){let delta=minQ(remain,sub(v.hi,v.lo));v.value=add(v.lo,delta);remain=sub(remain,delta);E[v.i][v.j]=E[v.j][v.i]=v.value;}assert(eq(remain,Z),'sum fill');
 let B1=coefficient(E,pairs,0);
 let linear=vars.reduce((z,v)=>add(z,mul(v.cost,v.value)),B0);assert(eq(B1,linear),'affinity');
 return {pairs,E,dual,vars,t1,t2,B1,gap:sub(t1,B1),S};
}
function secondClassify(x){
 let first=classify(x);assert(eq(first.best,Z),'first equality only');
 let options=[];
 for(let a of P)for(let b0 of P){let b=b0.map(z=>z.map(i=>i+4)),IA=I(...a,x),IB=I(...b,x),g=sub(minQ(add(I(a[0],b[0],x),I(a[1],b[1],x)),add(I(a[0],b[1],x),I(a[1],b[0],x))),add(IA,IB));
  if(eq(g,Z))options.push(secondOption(x,a,b));}
 let best=options.reduce((a,b)=>cmp(a.gap,b.gap)>=0?a:b);
 return {best,options};
}
function run2(){
 let cases=[];
 for(let mask=0;mask<256;mask++){let count=0;for(let i=0;i<8;i++)count+=(mask>>i)&1;if(count!==4)continue;
 for(let trial=0;trial<15;trial++){
  let gaps=Array.from({length:7},(_,i)=>trial===0?1:trial<=7?(trial-1===i?10:1):1+((mask*17+trial*31+i*i*13+i*7+trial*i*3)%11)),v=0,AA=[],BB=[];
  for(let i=0;i<8;i++){((mask>>i)&1?AA:BB).push(v);if(i<7)v+=gaps[i];}let x=AA.concat(BB),r=classify(x);
  if(!eq(r.best,Z))continue;
  let s=secondClassify(x),z=cmp(s.best.gap,Z);cases.push({mask,trial,x,sign:z,gap:s.best.gap.join('/'),dual:s.best.dual,options:s.options.map(o=>({gap:o.gap.join('/'),dual:o.dual,pairs:o.pairs,B1:o.B1.join('/'),t1:o.t1.join('/'),B2:o.B2?.join('/'),t2:o.t2.join('/')}))});
 }}
 return {cases,stats:{cases:cases.length,positive:cases.filter(x=>x.sign>0).length,negative:cases.filter(x=>x.sign<0).length,equal:cases.filter(x=>x.sign===0).length,options:cases.reduce((s,x)=>s+x.options.length,0),dualOptions:cases.reduce((s,x)=>s+x.options.filter(y=>y.dual).length,0)}};
}

function tangentSolve(F,E){
 const basis=[0,...[]]; // Find five independent columns by exact rank; no dependence on pair ordering.
 let I=[];for(let i=0;i<8;i++){let J=I.concat(i);if(rank(F.map(r=>J.map(j=>r[j])))>I.length)I=J;if(I.length===5)break;}
 assert(I.length===5,'base rank');
 const FB=F.map(r=>I.map(i=>r[i])),EB=I.map(i=>I.map(j=>E[i][j])),HB=solve(tr(FB),EB),HBt=tr(HB),Ft=tr(F);
 const dot=(a,b)=>a.reduce((s,v,k)=>add(s,mul(v,b[k])),Z);
 const rhs=I.map((i,k)=>Array.from({length:8},(_,j)=>sub(mul(Q(2),E[i][j]),dot(HBt[k],Ft[j]))));
 const H=solve(tr(FB),rhs),Ht=tr(H);
 for(let i=0;i<8;i++)for(let j=0;j<8;j++)assert(eq(add(dot(Ft[i],Ht[j]),dot(Ht[i],Ft[j])),mul(Q(2),E[i][j])),'tangent identity');
 return H;
}
function additive(z13,z14,z23,z24,want12){
 let a=[Z,sub(z23,z13),z13,z14];assert(eq(add(a[1],a[3]),z24),'additive cross');
 let shift=div(sub(want12,add(a[0],a[1])),Q(2));return a.map((v,i)=>i<2?add(v,shift):sub(v,shift));}
function secondWitness(x,o){
 let {pairs,E,dual}=o;E=E.map(r=>r.slice());let blend=0;
 if(!dual){let hiSum=o.vars.reduce((s,v)=>add(s,v.hi),Z),ratio=div(neg(mul(Q(2),o.S)),hiSum);assert(cmp(ratio,Q(-1))>0&&cmp(ratio,ONE)<0,'strict interior ratio');
  let lambda=HALF;
  for(;;){for(let v of o.vars){let y=add(mul(sub(ONE,lambda),v.value),mul(lambda,mul(ratio,v.hi)));E[v.i][v.j]=E[v.j][v.i]=y;assert(cmp(y,v.lo)>0&&cmp(y,v.hi)<0,'interior derivative');}
   if(cmp(coefficient(E,pairs,0),o.t1)<0)break;lambda=div(lambda,Q(2));blend++;assert(blend<120,'interior blend');}
 }
 let al=additive(means(E,pairs,0,2),means(E,pairs,0,3),means(E,pairs,1,2),means(E,pairs,1,3),means(E,pairs,0,1));
 assert(eq(add(al[2],al[3]),means(E,pairs,2,3)),'inside al consistency');
 let F=Array.from({length:5},()=>Array(8).fill(Z));
 for(let l=0;l<4;l++){let [i,j]=pairs[l];E[i][j]=E[j][i]=mul(Q(4),al[l]);F[0][i]=F[0][j]=ONE;F[l+1][i]=ONE;F[l+1][j]=Q(-1);}
 const H=tangentSolve(F,E),dot=(a,b)=>a.reduce((s,v,k)=>add(s,mul(v,b[k])),Z),Ht=tr(H);
 const Ym=pairs.map(p=>H.map(r=>div(add(r[p[0]],r[p[1]]),Q(2))));
 const YG=Ym.map(a=>Ym.map(b=>div(dot(a,b),Q(2))));
 const B1=sub(add(YG[0][1],YG[2][3]),add(YG[0][2],YG[1][3])),B2=sub(add(YG[0][1],YG[2][3]),add(YG[0][3],YG[1][2]));
 assert(eq(B1,coefficient(E,pairs,0)),'independent B1');
 if(dual)assert(eq(B2,coefficient(E,pairs,1)),'independent B2');
 const T=(l,m)=>sub(I2(pairs[l],pairs[m],x),YG[l][m]);
 let U=add(T(0,1),T(2,3)),L1=add(T(0,2),T(1,3)),L2=add(T(0,3),T(1,2)),L=dual?maxQ(L1,L2):L1;
 assert(cmp(U,L)>0,'strict second-order');
 let S2=div(add(U,L),Q(2)),z13=add(T(0,2),div(sub(S2,L1),Q(2))),z24=sub(S2,z13),
 z14=dual?add(T(0,3),div(sub(S2,L2),Q(2))):div(S2,Q(2)),z23=sub(S2,z14);
 let want12=div(add(sub(S2,T(2,3)),T(0,1)),Q(2)),beta=additive(z13,z14,z23,z24,want12);
 let E2=Array.from({length:8},()=>Array(8).fill(Z));
 for(let l=0;l<4;l++){let [i,j]=pairs[l];E2[i][j]=E2[j][i]=mul(Q(2),add(YG[l][l],mul(Q(2),beta[l])));}
 for(let l=0;l<4;l++)for(let m=l+1;m<4;m++){
  let t=add(YG[l][m],add(beta[l],beta[m])),bound=I2(pairs[l],pairs[m],x),inside=(l<2)===(m<2),sat=inside||dual||(l===0&&m===2)||(l===1&&m===3);
  if(sat)assert(inside?cmp(t,bound)<0:cmp(t,bound)>0,'second mean strict');
  for(let i of pairs[l])for(let j of pairs[m]){
   let v=sat?add(Q(Math.abs(x[i]-x[j])*Math.max(x[i],x[j]),2),sub(t,bound)):t;E2[i][j]=E2[j][i]=v;
  }}
 let E2t=E2.map((r,i)=>r.map((v,j)=>sub(v,div(dot(Ht[i],Ht[j]),Q(2))))),J=tangentSolve(F,E2t),Jt=tr(J),Ft=tr(F);
 for(let i=0;i<8;i++)for(let j=0;j<8;j++)assert(eq(add(add(dot(Ft[i],Jt[j]),dot(Jt[i],Ft[j])),dot(Ht[i],Ht[j])),mul(Q(2),E2[i][j])),'second identity');
 let e=Q(1,100000*(1+Math.max(...x))**3);
 for(let step=0;step<120;step++){
  let U=F.map((a,i)=>a.map((v,j)=>add(v,add(mul(e,H[i][j]),mul(mul(e,e),J[i][j]))))),Ut=tr(U),norms=Ut.map(v=>dot(v,v)),rs=x.map(v=>add(ONE,mul(e,Q(v))));
  let ok=true;for(let i=0;i<8;i++)for(let j=0;j<8;j++)if(i!==j){
   let d=dot(Ut[i],Ut[j]),p=div(rs[i],mul(Q(2),rs[j])),s=cmp(d,Z)<=0?-1:cmp(mul(d,d),mul(mul(p,p),mul(norms[i],norms[j]))),
   want=((i<4)!==(j<4))&&cmp(rs[i],rs[j])<0;
   if(s===0||(s>0)!==want)ok=false;
  }
  if(ok){assert(rank(U)===5,'actual second-order rank');return {e:e.join('/'),steps:step,blend,signs:56,identities:128,B1:B1.join('/'),B2:B2.join('/')};}e=div(e,Q(2));
 }throw Error('no strict second-order sample');
}

function thirdProbe(delta){
 let x=[0,3,5,6,2,4,7,8],o=secondClassify(x).best,p=o.pairs,E=o.E.map(r=>r.slice());
 let al=additive(means(E,p,0,2),means(E,p,0,3),means(E,p,1,2),means(E,p,1,3),means(E,p,0,1));
 let F=Array.from({length:5},()=>Array(8).fill(Z));
 for(let l=0;l<4;l++){let [i,j]=p[l];E[i][j]=E[j][i]=mul(Q(4),al[l]);F[0][i]=F[0][j]=ONE;F[l+1][i]=ONE;F[l+1][j]=Q(-1);}
 const H=tangentSolve(F,E),dot=(a,b)=>a.reduce((s,v,k)=>add(s,mul(v,b[k])),Z),Ht=tr(H),Ym=p.map(pp=>H.map(r=>div(add(r[pp[0]],r[pp[1]]),Q(2)))),V=Ym.map(a=>Ym.map(b=>div(dot(a,b),Q(2))));
 const T=(l,m)=>sub(I2(p[l],p[m],x),V[l][m]);
 let S2=add(T(0,1),T(2,3));assert(eq(S2,add(T(0,2),T(1,3))),'second equality');
 let E2=Array.from({length:8},()=>Array(8).fill(Z)),free=null,deltaIndex=0,existing=Z;
 for(let l=0;l<4;l++)for(let m=l+1;m<4;m++){
  let sat=(l<2)===(m<2)||(l===0&&m===2)||(l===1&&m===3);
  for(let i of p[l])for(let j of p[m]){
   let base=Q(Math.abs(x[i]-x[j])*Math.max(x[i],x[j]),2);
   if(sat)E2[i][j]=E2[j][i]=base;
   else if(eq(E[i][j],neg(Q(Math.abs(x[i]-x[j]),2)))){let v=add(base,Q(delta[deltaIndex++]||0));E2[i][j]=E2[j][i]=v;existing=add(existing,v);}
   else {assert(free===null,'unique free');free=[i,j];}
  }}
 assert(deltaIndex===7&&free,'free count');
 let fv=sub(mul(Q(4),add(S2,add(V[0][3],V[1][2]))),existing);E2[free[0]][free[1]]=E2[free[1]][free[0]]=fv;
 let U=(l,m)=>sub(means(E2,p,l,m),V[l][m]);
 let be=additive(U(0,2),U(0,3),U(1,2),U(1,3),U(0,1));assert(eq(add(be[2],be[3]),U(2,3)),'second inside');
 for(let l=0;l<4;l++){let [i,j]=p[l];E2[i][j]=E2[j][i]=mul(Q(2),add(V[l][l],mul(Q(2),be[l])));}
 let E2t=E2.map((r,i)=>r.map((v,j)=>sub(v,div(dot(Ht[i],Ht[j]),Q(2))))),J=tangentSolve(F,E2t),Zm=p.map(pp=>J.map(r=>div(add(r[pp[0]],r[pp[1]]),Q(2)))),diff=(a,b)=>a.map((v,i)=>sub(v,b[i]));
 let B3=div(add(dot(diff(Ym[0],Ym[3]),diff(Zm[1],Zm[2])),dot(diff(Zm[0],Zm[3]),diff(Ym[1],Ym[2]))),Q(2));
 const I3=(a,b)=>neg(Q(a.reduce((s,i)=>b.reduce((t,j)=>t+Math.abs(x[i]-x[j])*Math.max(x[i],x[j])**2,s),0),8));
 let T3=sub(add(I3(p[0],p[1]),I3(p[2],p[3])),add(I3(p[0],p[2]),I3(p[1],p[3])));
 return {delta,B3:B3.join('/'),T3:T3.join('/'),gap:sub(T3,B3).join('/')};
}

function runThird(){
 let x=[0,3,5,6,2,4,7,8],a=classify(x);assert(eq(a.best,Z),'first-order equality');
 let s=secondClassify(x);assert(s.options.length===4&&eq(s.best.gap,Z),'second-order equality');
 const sorted=s.options.map(o=>o.gap).sort(cmp);for(let i=0;i<4;i++)assert(eq(sorted[i],[Q(-9,4),Q(-2),Q(-3,4),Z][i]),'partition exact margin');
 let o=s.best;assert(!o.dual&&eq(o.B1,Q(-1))&&eq(o.t1,Q(-1)),'binding exact equality');
 let free=o.vars.find(v=>cmp(v.value,v.lo)>0);assert(free.i===1&&free.j===6&&cmp(free.value,free.hi)<0,'unique interior');
 for(let v of o.vars)if(v!==free)assert(eq(v.value,v.lo)&&cmp(v.cost,free.cost)>0,'strict cost gaps');
 let b=Q(159,8),coeff=[Q(1),Q(3,4),Q(3,4),Q(1,2),Q(1),Q(3,2),Q(1,2)];
 const probes=[[],...Array.from({length:7},(_,i)=>Array.from({length:7},(_,j)=>i===j?1:0)),[2,3,1,4,5,6,7],[11,0,0,5,2,0,3]];
 let records=probes.map(delta=>{let y=thirdProbe(delta),z=delta.reduce((a,v,i)=>add(a,mul(Q(v),coeff[i])),b);assert(y.B3===z.join('/')&&y.T3==='13/1','third coefficient');return y;});
 let scales=[];
 for(let j of [3,4,5,6,9,12,18,24,36,60]){
  let e=Q(1,10n**BigInt(j)),rs=x.map(v=>add(ONE,mul(e,Q(v)))),R=div(rs.reduce(maxQ),rs.reduce(minQ)),t=sub(ONE,div(R,Q(2))),tau=div(ONE,add(ONE,mul(Q(3),t)));
  let G=rs.map((_,i)=>rs.map((_,j)=>i===j?ONE:(i<4)!==(j<4)?HALF:i<4?t:Math.floor(i/2)===Math.floor(j/2)?sub(mul(Q(2),tau),ONE):tau));
  assert(psdRank(G)===6,'rank 6');
  for(let i=0;i<8;i++)for(let j=0;j<8;j++)if(i!==j){let s=cmp(G[i][j],div(rs[i],mul(Q(2),rs[j]))),want=((i<4)!==(j<4))&&cmp(rs[i],rs[j])<0;assert(s!==0&&(s>0)===want,'strict sign');}
  scales.push({e:e.join('/'),rank:6,signs:56});}
 return {x,partitionMargins:s.options.map(o=>({pairs:o.pairs,gap:o.gap.join('/')})),allocation:o.vars.map(v=>({i:v.i,j:v.j,lo:v.lo.join('/'),hi:v.hi.join('/'),cost:v.cost.join('/'),value:v.value.join('/')})),records,scales,stats:{thirdProbes:records.length,tangentIdentityChecks:records.length*128,rankChecks:scales.length,literalSigns:scales.length*56}};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(runThird(),null,2));

