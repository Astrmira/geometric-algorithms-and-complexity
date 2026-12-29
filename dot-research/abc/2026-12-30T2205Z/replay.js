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
function circle(t){let den=add(ONE,sq(t));return [div(sub(ONE,sq(t)),den),div(mul(TWO,t),den)];}
function graph(V,r,g){
 return V.map((v,i)=>V.map((w,j)=>{
  assert(eq(dot(v,v),ONE),'unit');let gap=sub(dot(v,w),div(r[j],mul(TWO,r[i])));
  assert(cmp(abs(gap),g)>=0,'angular margin');let p=scale(v,div(ONE,r[i])),q=scale(w,div(ONE,r[j]));
  assert((cmp(dot(minus(p,q),minus(p,q)),dot(q,q))<0)===(cmp(gap,Z)>0),'original service');
  if(i!==j){let d=minus(v,w);assert(cmp(dot(d,d),mul(FOUR,sq(g)))>=0,'dominance-reduced');}
  return cmp(gap,Z)>0?1:0;
 }));
}
function blocks(A,r,P,B){
 let R=A[B].flatMap((v,i)=>v&&!A[P][i]?[i]:[]).sort((i,j)=>-cmp(r[i],r[j])||i-j),N=(i,j)=>!A[i][j]&&!A[j][i];
 assert(R.every(i=>R.filter(j=>i!==j&&N(i,j)).length<=1),'neither matching');
 let parts=[];
 for(let i=0;i<R.length;i++){if(i+1<R.length&&N(R[i],R[i+1])){parts.push([R[i],R[i+1]]);i++;}else parts.push([R[i]]);}
 for(let a=0;a<parts.length;a++)for(let b=a+1;b<parts.length;b++)for(let i of parts[a])for(let j of parts[b])assert(A[i][j]&&!A[j][i]&&cmp(r[i],r[j])>0,'complete cross blocks downward');
 assert(R.every(j=>parts[0]?.some(i=>A[i][j])),'top covers all residual B targets');
 return parts;
}
function run(){
 const g=Q(394,1000),[b,a]=circle(Q(2999,10000)),[z,h]=circle(Q(3909,10000)),
 V=[[neg(a),b,Z,Z],[a,b,Z,Z],[z,Z,h,Z],[z,Z,neg(h),Z],[z,Z,Z,h],[z,Z,Z,neg(h)]],
 r=[Q(1000000000000n),Q(1000000),Q(1000),Q(1000),ONE,ONE],A=graph(V,r,g);
 const expected=blocks(A,r,0,1);assert(JSON.stringify(expected)==='[[2,3],[4,5]]','two actual same-radius pair blocks');
 let count=0,compare=0;
 for(let mask=1;mask<16;mask++){let ids=[0,1,...[2,3,4,5].filter((_,i)=>mask&(1<<i))],W=ids.map(i=>V[i]),s=ids.map(i=>r[i]),M=graph(W,s,g);blocks(M,s,0,1);count++;compare+=W.length**2;}
 const [bb,aa]=circle(Q(2970426,10000000)),[zz,hh]=circle(Q(3863074,10000000)),
 W=[[neg(aa),Z,bb],[aa,Z,bb],[zz,hh,Z],[zz,neg(hh),Z],[aa,Z,neg(bb)]],
 s=[Q(1000000000000n),Q(1000000),ONE,ONE,Q(1,1000000)],M=graph(W,s,Q(4039,10000));
 assert(JSON.stringify(blocks(M,s,0,1))==='[[2,3]]','actual top pair residual with external');
 assert(M[2][4]&&M[3][4]&&!M[1][4]&&!M[0][4],'B fails both-top common external descendant');
 return {stats:{inducedBanks:count,angularOriginalComparisons:compare+25},twoBlocks:{V:V.map(v=>v.map(txt)),r:r.map(txt),gamma:txt(g),A,blocks:expected},external:{V:W.map(v=>v.map(txt)),r:s.map(txt),A:M,blocks:[[2,3]]}};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
