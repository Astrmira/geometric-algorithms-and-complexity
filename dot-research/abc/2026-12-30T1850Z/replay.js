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

const TWO=Q(2),neg=a=>Q(-a[0],a[1]),maxQ=(a,b)=>cmp(a,b)>=0?a:b,txt=x=>x[0].toString()+'/'+x[1].toString();
function iadd(a,b){return [add(a[0],b[0]),add(a[1],b[1])];}
function isub(a,b){return [sub(a[0],b[1]),sub(a[1],b[0])];}
function imul(a,b){let c=[mul(a[0],b[0]),mul(a[0],b[1]),mul(a[1],b[0]),mul(a[1],b[1])];return [c.reduce(minQ),c.reduce(maxQ)];}
function boundary(){let elo=Q(3043792304,10000000000),ehi=Q(3043792305,10000000000),F=e=>sub(mul(sq(sub(ONE,e)),sub(Q(4),sq(sub(ONE,e)))),sq(add(ONE,e)));
 assert(cmp(F(elo),Z)>0&&cmp(F(ehi),Z)<0,'root bracket');
 const u=e=>sub(add(HALF,e),mul(HALF,sq(e))),U=[u(elo),u(ehi)],T=[[ONE,ONE],U];
 for(let j=2;j<=9;j++)T.push(isub(imul(imul([TWO,TWO],U),T[j-1]),T[j-2]));
 for(let j=4;j<=9;j++)assert(cmp(T[j][1],ONE)<0,'cycle period');
 assert(cmp(T[9][0],U[1])>0,'near wrap');
 // round bracket bounds outwards to readable decimal rational 1e-7
 const floor=(x,d)=>{let n=x[0]*d,den=x[1],q=n/den;if(n<0n&&n%den!==0n)q--;return Q(q,d);};
 const ceil=(x,d)=>neg(floor(neg(x),d));
 let shown=T.map(t=>[txt(floor(t[0],10000000n)),txt(ceil(t[1],10000000n))]);return {u:U.map(txt),T:shown};
}

const FOUR=Q(4),THREE=Q(3);
function circle(t){let d=add(ONE,sq(t));return [div(sub(ONE,sq(t)),d),div(mul(TWO,t),d)];}
function rotate(v,t){let[c,s]=circle(t),[x,y,z]=v;return [sub(mul(c,x),mul(s,y)),add(mul(s,x),mul(c,y)),z];}
function tilt(v,t){let[c,s]=circle(t),[x,y,z]=v;return [sub(mul(c,x),mul(s,z)),y,add(mul(s,x),mul(c,z))];}
function d2(v,r,w,s){let a=minus(scale(v,r),scale(w,s));return dot(a,a);}
function graph(V,r,e){
 let A=V.map((v,i)=>V.map((w,j)=>{
  assert(eq(dot(v,v),ONE),'literal unit');
  let d=d2(v,r[i],w,r[j]),yes=cmp(d,mul(sq(sub(ONE,e)),sq(r[i])))<=0;
  if(!yes)assert(cmp(d,mul(sq(add(ONE,e)),sq(r[i])))>=0,'relative margin');
  let p=scale(v,div(ONE,r[i])),q=scale(w,div(ONE,r[j])),dd=dot(minus(p,q),minus(p,q));
  assert(eq(div(dd,dot(q,q)),div(d,sq(r[i]))),'original target-relative distance identity');
  return yes?1:0;
 }));return A;
}
function brute(A){
 let n=A.length,full=(1<<n)-1,row=A.map(r=>r.reduce((a,v,i)=>a|(v<<i),0)),min=n;
 for(let m=1;m<=full;m++){let k=0,mask=0;for(let i=0;i<n;i++)if(m&(1<<i)){k++;mask|=row[i];}if(mask===full&&k<min)min=k;}return min;
}
function greedy(A,r,verify=false){
 let n=A.length,left=Array.from({length:n},(_,i)=>i),sel=[],chains=0;
 while(left.length){let P=left.reduce((i,j)=>cmp(r[i],r[j])>=0?i:j);
  if(verify)for(let B of left)if(A[P][B])for(let S of left)if(A[B][S]){assert(A[P][S],'max-radius chain transitivity');chains++;}
  sel.push(P);left=left.filter(j=>!A[P][j]);
 }
 if(verify){assert(A.every((row,j)=>sel.some(i=>A[i][j])),'greedy original primal');assert(A.every((row,i)=>sel.reduce((s,j)=>s+A[i][j],0)<=1),'greedy original dual');}
 return {sel,chains};
}
function run(){
 let bcert=boundary(),stats={banks:0,relativeAndOriginalComparisons:0,chainChecks:0,bruteChecks:0,geometricChainBoundChecks:0},examples={};
 const e=Q(3044,10000);
 const go=(V,r)=>{
  let A=graph(V,r,e),{sel,chains}=greedy(A,r,true);assert(brute(A)===sel.length,'greedy optimum');stats.banks++;stats.relativeAndOriginalComparisons+=V.length*V.length;stats.chainChecks+=chains;stats.bruteChecks++;
 };
 let V=[],r=[];
 for(let i=0;i<2;i++)for(let j=0;j<4;j++){
  let v=rotate([Q(i===0?1:-1),Z,Z],Q(j,1000));V.push(v);r.push(Q(j%2===0?1:2,j%2===0?1:5));
 } // each close cluster has radii 1 and .4, hence real one-way pairs
 for(let mask=1;mask<256;mask++){let ids=V.map((_,i)=>i).filter(i=>mask&(1<<i));go(ids.map(i=>V[i]),ids.map(i=>r[i]));}
 V=[];r=[];
 for(let i=0;i<4;i++)for(let j=0;j<2;j++){let v=[ONE,Z,Z];for(let k=0;k<i;k++)v=[neg(v[1]),v[0],v[2]];V.push(rotate(v,Q(j,1000)));r.push(Q(1000+j,1000));}
 for(let mask=1;mask<256;mask++){let ids=V.map((_,i)=>i).filter(i=>mask&(1<<i));go(ids.map(i=>V[i]),ids.map(i=>r[i]));}
 // Verify exact analytic chain distance bound on literal triples with
 // independently chosen positive edges (not presupposing a full valid bank).
 let seed=87321,rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};
 for(let k=0;k<8000;k++){
   let ep=Q(rand(31)+5,100),a=sub(ONE,ep),alpha=sub(ONE,sq(a)),P=[ONE,Z,Z],
       B=tilt(rotate(P,Q(rand(23)-11,20)),Q(rand(13)-6,40)),
       S=tilt(rotate(B,Q(rand(23)-11,20)),Q(rand(13)-6,40)),
       t=Q(rand(16)+5,20),s=Q(rand(16)+5,20);
   if(cmp(d2(P,ONE,B,t),sq(a))<=0&&cmp(d2(B,t,S,s),mul(sq(a),sq(t)))<=0){
    const bd=add(sub(ONE,sq(alpha)),mul(TWO,mul(s,sub(ONE,alpha))));assert(cmp(d2(P,ONE,S,s),bd)<=0,'literal chain upper');stats.geometricChainBoundChecks++;
   }
 }
 // Below the strict threshold, all radii distinct and the greedy order forced.
 {
  let rotation=Q(370959,1000000),P=[ONE,Z,Z],B=rotate(P,rotation),S=rotate(B,rotation),V=[P,B,S],r=[ONE,Q(9999999,10000000),Q(9999998,10000000)],g=Q(3043,10000),A=graph(V,r,g);
  assert(JSON.stringify(A)==='[[1,1,0],[1,1,1],[0,1,1]]','actual relative path');let {sel}=greedy(A,r);
  assert(sel.length===2&&brute(A)===1,'unique largest greedy failure');
  examples.greedyFailure={V:V.map(v=>v.map(txt)),r:r.map(txt),epsilon:txt(g),A,greedy:sel,integer:1,fractional:1};
 }
 // Literal relative-margin C8 lower gap close to the rigorous upper threshold.
 {
  const [z,h]=circle(Q(656717,1000000)),[c,s]=circle(Q(207107,500000)),V=[];
  for(let i=0;i<4;i++){let a=[ONE,Z],d=[c,s];for(let k=0;k<i;k++){a=[neg(a[1]),a[0]];d=[neg(d[1]),d[0]];}for(let v of[a,d])V.push([mul(h,v[0]),mul(h,v[1]),z]);}
  let r=Array(8).fill(ONE),g=Q(2975,10000),A=graph(V,r,g);
  for(let i=0;i<8;i++)for(let j=0;j<8;j++)assert(A[i][j]===((i===j||Math.abs(i-j)===1||Math.abs(i-j)===7)?1:0),'literal C8');
  assert(brute(A)===3&&A.every(row=>row.reduce((s,v)=>s+v,0)===3),'C8 primal and fractional dual');
  examples.C8={V:V.map(v=>v.map(txt)),r:r.map(txt),epsilon:txt(g),integer:3,fractional:'8/3',gap:'9/8'};
 }
 return {stats,boundary:bcert,examples,extraChecks:{greedyFailureComparisons:9,C8Comparisons:64}};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
