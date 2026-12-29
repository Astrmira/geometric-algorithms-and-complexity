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

const TWO=Q(2),FOUR=Q(4),neg=a=>Q(-a[0],a[1]),txt=x=>x[0].toString()+'/'+x[1].toString();
function circle(t){let d=add(ONE,sq(t));return [div(sub(ONE,sq(t)),d),div(mul(TWO,t),d)];}
function run(){
 let [b,a]=circle(Q(2970426,10000000)),[z,h]=circle(Q(3863074,10000000)),
     V=[[neg(a),Z,b],[a,Z,b],[z,h,Z],[z,neg(h),Z],[a,Z,neg(b)]],
     r=[Q(1000000000000n),Q(1000000),ONE,ONE,Q(1,1000000)],g=Q(4039,10000),margin=ONE,minSep=Q(4),checks=0;
 let A=V.map((v,i)=>V.map((w,j)=>{
  assert(eq(dot(v,v),ONE),'unit');let q=sub(dot(v,w),div(r[j],mul(TWO,r[i])));
  margin=minQ(margin,abs(q));assert(cmp(abs(q),g)>0,'strict margin');
  if(i!==j){let diff=minus(v,w),d2=dot(diff,diff);minSep=minQ(minSep,d2);assert(cmp(d2,mul(FOUR,sq(g)))>0,'no dominance');}
  let pi=v.map(x=>div(x,r[i])),pj=w.map(x=>div(x,r[j]));
  assert((cmp(dot(minus(pi,pj),minus(pi,pj)),dot(pj,pj))<0)===(cmp(q,Z)>0),'original squared geometry');checks++;return cmp(q,Z)>0?1:0;
 }));
 assert(JSON.stringify(A)==='[[1,1,0,0,0],[0,1,1,1,0],[0,0,1,0,1],[0,0,0,1,1],[0,0,0,0,1]]','literal coverage table');
 let left=[0,1,2,3,4],greedy=[];
 while(left.length){let p=left.reduce((i,j)=>cmp(r[i],r[j])>=0?i:j);greedy.push(p);left=left.filter(i=>!A[p][i]);}
 assert(JSON.stringify(greedy)==='[0,2,3]','literal greedy');
 let best=5;for(let m=1;m<32;m++){let k=0;for(let i=0;i<5;i++)if(m&(1<<i))k++;if(k<best&&[0,1,2,3,4].every(j=>A.some((row,i)=>row[j]&&(m&(1<<i)))))best=k;}
 assert(best===3,'literal optimum');let x=[ONE,HALF,HALF,HALF,Z],y=[ONE,Z,HALF,HALF,HALF];
 for(let i=0;i<5;i++){assert(cmp(dot(A.map(row=>Q(row[i])),x),ONE)>=0,'primal');assert(cmp(dot(A[i].map(v=>Q(v)),y),ONE)<=0,'dual');}
 return {V:V.map(v=>v.map(txt)),r:r.map(txt),gamma:txt(g),minMargin:txt(margin),minSquaredSeparation:txt(minSep),A,greedy,integer:best,fractional:'5/2',gap:'6/5',checks:{orderedMargins:checks,originalDistance:checks,nonselfSeparation:20,subsetMasks:31,primalDual:10}};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
