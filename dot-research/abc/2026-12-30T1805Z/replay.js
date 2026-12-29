'use strict';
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

const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z);
const scale=(a,s)=>a.map(x=>mul(x,s)),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),plus=(a,b)=>a.map((x,i)=>add(x,b[i]));
const ident=r=>Array.from({length:r},(_,i)=>Array.from({length:r},(_,j)=>Q(i===j?1:0)));
const sq=x=>mul(x,x);

const TWO=Q(2),THREE=Q(3),FOUR=Q(4),neg=a=>Q(-a[0],a[1]),txt=x=>x[0].toString()+'/'+x[1].toString();
function circle(t){const den=add(ONE,sq(t));return [div(sub(ONE,sq(t)),den),div(mul(TWO,t),den)];}
function rotate(p,t){const [c,s]=circle(t),[x,y,z]=p;return [sub(mul(c,x),mul(s,y)),add(mul(s,x),mul(c,y)),z];}
function gp(n,t){let v=[ONE,Z,Z],a=[];for(let i=0;i<n;i++){a.push(v);v=rotate(v,t);}return a;}
function graph(V,r,g){
 const n=V.length;let min=Q(1000000000),A=V.map((v,i)=>V.map((w,j)=>{
  assert(eq(dot(v,v),ONE),'unit');let gap=sub(dot(v,w),div(r[j],mul(TWO,r[i])));min=minQ(min,abs(gap));
  assert(cmp(abs(gap),g)>=0,'margin');
  let p=v.map(x=>div(x,r[i])),q=w.map(x=>div(x,r[j]));
  assert((cmp(dot(minus(p,q),minus(p,q)),dot(q,q))<0)===(cmp(gap,Z)>0),'original source geometry');return cmp(gap,Z)>0?1:0;
 }));return {A,min};
}
function brute(A){
 let n=A.length,full=(1<<n)-1,row=A.map(r=>r.reduce((a,v,i)=>a|(v<<i),0)),min=n;
 for(let m=1;m<=full;m++){let k=0,mask=0;for(let i=0;i<n;i++)if(m&(1<<i)){k++;mask|=row[i];}if(mask===full&&k<min)min=k;}return min;
}
function cert(V,r,A,g){
 let n=V.length,left=Array.from({length:n},(_,i)=>i),deleted=[],root=[];
 let dom=0,chains=0,nontrans=0,residualPairs=0,maxResidual=0;
 const delthr=mul(FOUR,sq(g)),dist=(i,j)=>dot(minus(V[i],V[j]),minus(V[i],V[j]));
 while(true){
  let pair=null;
  outer:for(let i of left)for(let j of left)if(i!==j&&cmp(r[i],r[j])>=0&&cmp(dist(i,j),delthr)<0){pair=[i,j];break outer;}
  if(!pair)break;let [i,j]=pair;
  for(let k=0;k<n;k++){assert(A[i][k]>=A[j][k]&&A[k][i]<=A[k][j],'literal row/column dominance');dom+=2;}
  deleted.push([j,i]);left=left.filter(k=>k!==j);
 }
 let live=left.slice(),selected=[],records=[];
 for(let i of live)for(let j of live)if(i!==j){
  assert(cmp(dist(i,j),delthr)>=0,'separation');if(A[i][j])assert(cmp(r[i],r[j])>0,'downward service');
 }
 while(left.length){
  let P=left.reduce((i,j)=>cmp(r[i],r[j])>=0?i:j);
  assert(left.every(i=>i===P||!A[i][P]),'largest required');
  selected.push(P);
  let gone=left.filter(i=>A[P][i]),next=left.filter(i=>!A[P][i]);
  for(let B of gone)if(B!==P){
   let rem=next.filter(S=>A[B][S]);maxResidual=Math.max(maxResidual,rem.length);
   for(let i=0;i<rem.length;i++)for(let j=i+1;j<rem.length;j++){
    assert(A[rem[i]][rem[j]]||A[rem[j]][rem[i]],'residual chain literal pair');
    assert(cmp(dot(V[rem[i]],V[rem[j]]),sub(HALF,g))>0,'residual cap dot');
    residualPairs++;
   }
   for(let S of rem){assert(cmp(dot(minus(V[B],V[P]),V[S]),mul(TWO,g))>0,'literal strict cap projection');nontrans++;}
   chains++;
  }
  records.push([P,gone,next]);left=next;
 }
 assert(A.every((row,j)=>selected.some(i=>A[i][j])),'original lifted primal');
 assert(A.every((row,i)=>selected.reduce((s,j)=>s+A[i][j],0)<=1),'original integer dual');
 return {selected,deleted,records,dom,chains,nontrans,residualPairs,maxResidual};
}
function run(){
 const g=Q(405,1000),F=x=>sub(add(mul(Q(6),sq(x)),mul(Q(5),x)),THREE);
 assert(cmp(F(Q(4040714834,10000000000)),Z)<0&&cmp(F(Q(4040714835,10000000000)),Z)>0,'rho prime bracket');
 assert(cmp(F(g),Z)>0&&cmp(sub(ONE,mul(TWO,g)),mul(FOUR,sq(g)))<0,'margin root / no both');
 let stats={banks:0,angularAndDistanceChecks:0,dominanceRowColumnChecks:0,removedCandidateChecks:0,nontransitiveChains:0,bruteChecks:0,cloneBanks:0,residualComparablePairs:0,maxResidual:0},examples={};
 const base=gp(6,Q(57735,100000)),rs=[1n,1000n,1000000n,1000000000n,1000000000000n,1000000000000000n].map(v=>Q(v));
 function test(V,r,clone=false){
  const {A,min}=graph(V,r,g),c=cert(V,r,A,g),opt=brute(A);assert(opt===c.selected.length,'brute and prml dual');
  stats.banks++;stats.angularAndDistanceChecks+=V.length*V.length;stats.dominanceRowColumnChecks+=c.dom;stats.removedCandidateChecks+=c.chains;stats.nontransitiveChains+=c.nontrans;stats.bruteChecks++;stats.residualComparablePairs+=c.residualPairs;stats.maxResidual=Math.max(stats.maxResidual,c.maxResidual);
  if(clone)stats.cloneBanks++;
  return {A,min:txt(min),cert:c};
 }
 function perms(a,fn,i=0){if(i===a.length){fn(a.slice());return;}for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];perms(a,fn,i+1);[a[i],a[j]]=[a[j],a[i]];}}
 let k=0;
 perms([0,1,2,3,4,5],p=>{
   let r=p.map(i=>rs[i]);test(base,r);
   if((k++%12)===0){
    let V=[],R=[];for(let i=0;i<6;i++){V.push(base[i]);R.push(r[i]);if((i+k)%2===0){V.push(rotate(base[i],Q(1,100000)));R.push(mul(r[i],Q(101,100)));}}
    let a=test(V,R,true);if(!examples.clone)examples.clone={V:V.map(v=>v.map(txt)),r:R.map(txt),...a};
   }
 });
 for(let mask=1;mask<64;mask++){let ids=[0,1,2,3,4,5].filter(i=>mask&(1<<i));test(ids.map(i=>base[i]),ids.map(i=>rs[5-i]));}
 let p3=gp(3,Q(7,12)),r3=[Q(1000000),Q(1000),ONE],a=test(p3,r3);
 assert(a.cert.nontrans>0,'nontransitive chain control');examples.chain={V:p3.map(v=>v.map(txt)),r:r3.map(txt),...a};
 // Strict residual chain of TWO uncovered targets, illustrating the
 // stronger lemma rather than singleton residual sparsity.
 {
   const [b,a]=circle(Q(17,60)),[z,h]=circle(Q(15,56)),V=[[neg(a),Z,b],[a,Z,b],[z,h,Z],[z,neg(h),Z]],r=[Q(1000000000),Q(1000000),Q(1000),ONE];
   let ex=test(V,r);assert(ex.cert.maxResidual===2&&ex.cert.residualPairs>=1&&JSON.stringify(ex.cert.selected)==='[0,2]','literal non-singleton chain');
   examples.residualChain={V:V.map(v=>v.map(txt)),r:r.map(txt),...ex};
 }
 // Independent seven-station lower-margin directed gap with mandatory top.
 {
  const [z,h]=circle(Q(7071,10000)),ts=[Z,Q(1732051,1000000),Q(-1732051,1000000)];
  let B=ts.map(t=>{let [c,s]=circle(t);return [mul(h,c),mul(h,s),z];});
  const V=[[Z,Z,ONE],...B,...B.map(v=>v.map(neg))],r=[Q(1000000),Q(1000),Q(1000),Q(1000),ONE,ONE,ONE],glo=Q(332,1000);
  const {A,min}=graph(V,r,glo);
  assert(A[0].join('')==='1111000','mandatory top row');
  const wanted=[[1,1,1,1,0,0,0],[0,1,0,0,0,1,1],[0,0,1,0,1,0,1],[0,0,0,1,1,1,0],[0,0,0,0,1,0,0],[0,0,0,0,0,1,0],[0,0,0,0,0,0,1]];
  assert(JSON.stringify(A)===JSON.stringify(wanted)&&brute(A)===3,'literal seven-site matrix and integer price');
  const x=[ONE,HALF,HALF,HALF,Z,Z,Z],y=[ONE,Z,Z,Z,HALF,HALF,HALF];
  for(let i=0;i<7;i++){assert(cmp(dot(A.map(r=>Q(r[i])),x),ONE)>=0,'hard primal');assert(cmp(dot(A[i].map(v=>Q(v)),y),ONE)<=0,'hard dual');}
  examples.gap={V:V.map(v=>v.map(txt)),r:r.map(txt),minMargin:txt(min),certMargin:txt(glo),A,integer:3,fractional:'5/2',gap:'6/5'};
 }
 return {stats,examples,rhoPrimeBracket:['4040714834/10000000000','4040714835/10000000000'],hardChecks:{orderedComparisons:49,originalDistance:49,subsetMasks:127,primalDualRows:14}};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
