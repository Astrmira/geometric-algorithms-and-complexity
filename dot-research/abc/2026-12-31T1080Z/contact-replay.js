// Exact BigInt rational strict/weak nearest-contact sphere interval classifier.
// Run node replay.js > results.json or with a JSON config array argument.
const qg=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a};
const R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b}let g=qg(a,b);return [a/g,b/g]};
const add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);
const neg=a=>[-a[0],a[1]];const sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]);const div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
const sg=a=>a[0]>0n?1:a[0]<0n?-1:0, cmp=(a,b)=>sg(sub(a,b));
const Z=R(0),O=R(1),T=R(2);
const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z);
const diff=(a,b)=>a.map((x,i)=>sub(x,b[i])), sq=a=>dot(a,a);
const exp=(q,k)=>k<0?R(1n,q**BigInt(-k)):R(q**BigInt(k));
const fmt=a=>a[0]+'/'+a[1];
function stock(m,M,gamma,I){
  let q=BigInt(4*(M+m)),delta=exp(q,-4*m),D=mul(delta,delta);
  let P=[],loc={};
  function put(k,A){loc[k]=P.length;P.push(A)}
  for(let i of I)put('A'+i,[Z,gamma,mul(delta,exp(q,2*i))]);
  for(let j=1;j<=m;j++)put('B'+j,[R(-M-j,M),Z,mul(D,exp(q,2*j-1))]);
  for(let k=1;k<=m;k++){
    let b=mul(delta,exp(q,2*k)),dn=add(O,b);
    put('C'+k,[div(R(M+k,M),dn),div(mul(gamma,b),dn),Z])
  }
  return {P,loc}
}
function classify(P,I,strict){
  const A=P[I[0]], row=I.slice(1).map(i=>diff(P[i],A).map(x=>mul(T,x)));
  const rhs=I.slice(1).map(i=>sub(sq(P[i]),sq(A)));
  let u,v,w,det;
  for(let z=0;z<3;z++){
    u=(z+1)%3;v=(z+2)%3;w=z;
    det=sub(mul(row[0][u],row[1][v]),mul(row[0][v],row[1][u]));
    if(sg(det))break
  }
  if(!sg(det))throw Error('collinear contacts');
  // Particular solution with w=0 and null direction w=1.
  let X=[Z,Z,Z],V=[Z,Z,Z];
  X[u]=div(sub(mul(rhs[0],row[1][v]),mul(row[0][v],rhs[1])),det);
  X[v]=div(sub(mul(row[0][u],rhs[1]),mul(rhs[0],row[1][u])),det);
  V[w]=O;
  V[u]=div(sub(mul(row[0][v],row[1][w]),mul(row[0][w],row[1][v])),det);
  V[v]=div(sub(mul(row[0][w],row[1][u]),mul(row[0][u],row[1][w])),det);
  for(let z=0;z<2;z++)if(cmp(dot(row[z],X),rhs[z])||sg(dot(row[z],V)))throw Error('bad affine solution')
  let L=null,U=null,li=-1,ui=-1,checks=0;
  for(let i=0;i<P.length;i++)if(!I.includes(i)){
    let a=diff(P[i],A).map(x=>mul(T,x)), b=sub(sub(sq(P[i]),sq(A)),dot(a,X)), c=dot(a,V);
    checks++;if(!sg(c)){if(sg(b)<0||(strict&&sg(b)===0))return {ok:false,checks,reason:'constant',i};continue}
    let t=div(b,c);
    if(sg(c)>0&&(!U||cmp(t,U)<0)){U=t;ui=i}
    if(sg(c)<0&&(!L||cmp(t,L)>0)){L=t;li=i}
  }
  let ok=!L||!U||cmp(L,U)<0||(!strict&&cmp(L,U)===0);
  // If strict feasible, explicitly select a center and verify every comparison.
  let verification=0;
  if(ok&&strict){
    let t=L&&U?div(add(L,U),T):L?add(L,O):U?sub(U,O):Z;
    let C=X.map((x,z)=>add(x,mul(V[z],t))),dist=sq(diff(A,C));
    for(let i=0;i<P.length;i++){
      let c=cmp(sq(diff(P[i],C)),dist);
      if(c!==(I.includes(i)?0:1))throw Error('bad actual center');
      verification++
    }
  }
  return {ok,checks,verification,reason:ok?'feasible':'interval',li,ui}
}
const CEN=m=>Array.from({length:m},(_,z)=>z-Math.floor(m/2));
const FULL=m=>Array.from({length:2*m-1},(_,z)=>z+1-m);
const defaultConfigs=[
  ...[3,4,5,6,8,10,12].flatMap(m=>[m,10*m].map(M=>({m,M,gamma:[26,15],I:CEN(m)}))),
  ...[5,7,10].map(m=>({m,M:m,gamma:[1,1],I:FULL(m)})),
  ...[5,7,10].map(m=>({m,M:m,gamma:[2,1],I:FULL(m).filter(i=>i%2===0)}))
];
const cfg=typeof process!=='undefined'&&process.argv[2]?JSON.parse(process.argv[2]):defaultConfigs;
let records=[];
for(let {m,M,gamma,I} of cfg){
  let {P,loc}=stock(m,M,R(...gamma),I),S={m,M,gamma,I,n:P.length,candidates:0,excludedInterior:0,weak:0,strict:0,comparisons:0,physicalChecks:0,strictTargets:[],weakOnly:[]};
  for(let j=1;j<=m;j++)for(let k=1;k<=m;k++)if(I.includes(j-k)){
    let i=j-k,J=[loc['A'+i],loc['B'+j],loc['C'+k]],weak=classify(P,J,false),strict=classify(P,J,true);
    S.candidates++;S.comparisons+=weak.checks+strict.checks;S.physicalChecks+=strict.verification||0;
    if(weak.ok)S.weak++;if(strict.ok){if(!weak.ok)throw Error('strict not weak');S.strict++;S.strictTargets.push([i,j,k])}
    if(weak.ok&&!strict.ok)S.weakOnly.push([i,j,k]);
    if(i!==I[0]&&i!==I.at(-1)&&j>1&&j<m&&k>1){S.excludedInterior++;if(weak.ok||strict.ok)throw Error('counterexample to bound')}
  }
  if(S.weak>5*m)throw Error('linear bound failure');
  records.push(S)
}
const total=records.reduce((s,r)=>{for(let k of ['n','candidates','excludedInterior','weak','strict','comparisons','physicalChecks'])s[k]=(s[k]||0)+r[k];return s},{stocks:records.length});
console.log(JSON.stringify({total,records},null,2));
