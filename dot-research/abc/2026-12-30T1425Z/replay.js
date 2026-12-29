'use strict';
// Independent arithmetic replay. Run: node A1-volume-ellipsoid-query-batch-compression-replay.js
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

const mv=(A,v)=>A.map(row=>dot(row,v));
function mu(a,n){return div(mul(a,sub(Q(2*n-1),mul(Q(n*n),sq(a)))),add(ONE,mul(Q(n*(n-2)),sq(a))));}
function bracket(n){let l=Q(1,4*n),u=Q(1,2*n);for(let j=0;j<40;j++){let x=mul(HALF,add(l,u));if(cmp(mu(x,n),HALF)<0)l=x;else u=x;}return [l,u];}
function signRad(U,V,S){let su=cmp(U,Z),sv=cmp(V,Z);if(!su)return sv;if(!sv||su===sv)return su;let q=cmp(mul(sq(U),S),sq(V));return q===0?0:q>0?su:sv;}
let seed=789086;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
function test(){
 let stats={banks:0,positiveProjection:0,ownMarginConditions:0,quadraticChecks:0,allOwn:0,allOwnUnequal:0,rootNecessity:0,lengthRankChecks:0,strictPSD:0,perturbed:0},records=[];
 for(let n=2;n<=16;n++){let [lo,hi]=bracket(n),mid=mul(HALF,add(lo,hi)),E=ident(n),aaApprox=Number(mid[0])/Number(mid[1]);
  for(let k=0;k<30;k++){
   let a=Q(Math.round(1e5*aaApprox*(.8+(k%9)*.05)),100000),aa=sq(a),off=div(sub(mul(Q(n),aa),ONE),Q(n-1)),G=E.map((row,i)=>row.map((_,j)=>i===j?ONE:off)),
   gaxis=mul(Q(n),aa),gperp=div(mul(Q(n),sub(ONE,aa)),Q(n-1)),haxis=div(ONE,gaxis),hperp=div(ONE,gperp),delta=div(sub(haxis,hperp),Q(n)),H=E.map(row=>row.map(x=>add(mul(x,hperp),delta)));
   if(n<=7&&k%3===2){for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)G[i][j]=G[j][i]=add(G[i][j],mul(aa,Q(rnd(7)-3,100*n)));assert(psdRank(G)===n,'positive definite perturbed unit Gram');H=solve(G,E);stats.strictPSD++;stats.perturbed++;}
   let bb=E.map((_,i)=>Q(k%3===0?100:95+rnd(11))),A=mv(G,bb),S=dot(bb,A);
   assert(cmp(S,Z)>0,'axis norm');assert(eq(div(dot(bb,A),S),ONE),'actual dual decomposition sum');
   let norm=E.map((_,i)=>Q(k%4===0?100:100+rnd(5),100)),margin=bb.map((B,i)=>sub(div(mul(Q(2),B),H[i][i]),A[i])),
    own=margin.map((z,i)=>cmp(z,Z)>0&&cmp(mul(Q(4),sq(z)),mul(sq(norm[i]),S))>=0);
   if(own.every(Boolean)){stats.allOwn++;if(norm.some(x=>cmp(x,ONE)>0))stats.allOwnUnequal++;
    assert(A.some(x=>cmp(x,Z)>0&&cmp(sq(x),mul(sq(lo),S))>=0),'some normalized projection must exceed root lower bound');stats.rootNecessity++;
    assert(A.some((x,i)=>signRad(sub(sub(sq(norm[i]),ONE),mul(Q(2),lo)),mul(mul(Q(2),norm[i]),x),S)>=0),'max far response reaches threshold bracket');stats.lengthRankChecks++;}
   for(let i=0;i<n;i++){let B=bb[i],x=A[i];if(cmp(x,Z)<=0)continue;stats.positiveProjection++;
    if(cmp(margin[i],Z)<=0||cmp(mul(Q(4),sq(margin[i])),S)<0||cmp(mul(Q(4),sq(x)),S)>=0)continue;stats.ownMarginConditions++;
    let ab=div(mul(x,B),S),a2=div(sq(x),S),b2=div(sq(B),S);
    assert(cmp(ab,ONE)<0,'positive transverse inner product');
    assert(cmp(H[i][i],add(b2,div(sq(sub(ONE,ab)),sub(ONE,a2))))>=0,'literal dual-basis Cauchy bound');
    let U=add(sub(mul(HALF,b2),ab),HALF),V=add(sub(mul(x,b2),mul(Q(2),B)),x);
    assert(signRad(U,V,S)<=0,'individual upper-root quadratic');stats.quadraticChecks++;}
   stats.banks++;
   if(k===21&&n<=6)records.push({n,a:a.join('/'),axialNormSquared:S.join('/'),own:own.filter(Boolean).length,maxAXOverNormSquared:A.map(x=>div(sq(x),S).join('/'))});
  }}
 return {stats,records};
}
function exactMonotonic(){
 assert(cmp(div(mul(Q(3,4),sq(Q(1,4))),sub(ONE,sq(Q(1,4)))),Q(1,4))<0,'sqrt derivative less than half');
 let checks=0;
 for(let n=2;n<=64;n++){let [lo,hi]=bracket(n);for(let a of [lo,hi]){
  let beta=div(ONE,mul(Q(n),a)),Q0=add(sub(mul(add(a,HALF),sq(beta)),mul(mul(Q(2),add(ONE,mul(HALF,a))),beta)),add(a,HALF));
  assert((cmp(Q0,Z)>0)===(cmp(mu(a,n),HALF)<0),'at beta=1/(n a), root sign equivalence');checks++;
 }}
 return{checks};
}
function run(){return {geometry:test(),monotonic:exactMonotonic()};}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
