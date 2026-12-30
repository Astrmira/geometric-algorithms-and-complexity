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

function* comb(n,k,a=[],lo=0){if(k===0){yield a;return}for(let i=lo;i<=n-k;i++)yield*comb(n,k-1,[...a,i],i+1)}
const bsg=x=>x>0n?1:x<0n?-1:0;
function det(A){if(A.length===1)return A[0][0];let s=0n;for(let j=0;j<A.length;j++){if(A[0][j])s+=(j%2?-1n:1n)*A[0][j]*det(A.slice(1).map(r=>r.filter((_,k)=>j!==k)))}return s}
const subI=(p,q)=>p.map((x,i)=>x-q[i]),sqI=p=>p.reduce((s,x)=>s+x*x,0n);
function d4(P,I){let a=P[I[0]];return det(I.slice(1).map(i=>subI(P[i],a)))}
function d5(P,I){let a=P[I[0]];return det(I.slice(1).map(i=>{let z=subI(P[i],a);return [...z,sqI(z)]}))}
const mask=I=>I.slice().sort((a,b)=>a-b).join(',');
function normKey(I){let J=I.slice().sort((a,b)=>a-b),inversions=0;for(let i=0;i<I.length;i++)for(let j=i+1;j<I.length;j++)if(I[i]>I[j])inversions++;return [mask(J),inversions%2?-1:1]}
function cacheSign(P,k,fn){let d=new Map();for(let I of comb(P.length,k)){let s=bsg(fn(P,I));if(!s)throw Error('general position determinant zero '+I);d.set(mask(I),s)}
return {d,get(I){let [key,m]=normKey(I);return m*d.get(key)}}}
function gen(m,M,gamma,I,salt){
  let {P,loc}=stock(m,M,gamma,I),groups=[I.map(i=>loc['A'+i]),Array.from({length:m},(_,i)=>loc['B'+(i+1)]),Array.from({length:m},(_,i)=>loc['C'+(i+1)])],
  q=BigInt(4*(M+m)), radius=exp(q,30*m), e=exp(q,-40*m), alpha=exp(q,-200*m), grid=q**BigInt(500*m);
  let hash=BigInt(salt),rand=()=>{hash=(hash*6364136223846793005n+1442695040888963407n)&((1n<<64n)-1n);return (hash>>32n)%201n-100n};
  let out=P.map((p,i)=>p.slice());
  for(let k=0;k<3;k++){
    let normal=k===2?2:1,tan=k===2?1:2,origin=k===0?gamma:Z;
    for(let i of groups[k]){
      let u=add(P[i][0],mul(e,R(rand()))),v=add(P[i][tan],mul(e,R(rand()))),
      rho=add(mul(u,u),mul(v,v)),R2=mul(radius,radius),rr=mul(R(4),R2),den=add(rr,rho),
      X=div(mul(rr,u),den),Y=div(mul(rr,v),den),N=div(mul(mul(T,radius),rho),den);
      if(i===groups[k][0]){
        X=mul(sub(O,alpha),X);Y=mul(sub(O,alpha),Y);
        N=add(mul(sub(O,alpha),N),mul(alpha,radius));
      }
      out[i][0]=X;out[i][tan]=Y;out[i][normal]=add(origin,N);
    }
  }
  const rounded=out.map(p=>p.map(x=>x[0]*grid/x[1]+rand()));
  let closeness=0;
  for(let i=0;i<P.length;i++)for(let j=0;j<3;j++){
    let err=sub(R(rounded[i][j],grid),P[i][j]);if(sg(err)<0)err=neg(err);
    if(cmp(err,exp(q,-20*m))>=0)throw Error('too far');closeness++
  }
  return {P:rounded,groups,loc,grid,closeness}
}
function validate(m,M,gamma,I,salt){
  let {P,groups,loc,grid,closeness}=gen(m,M,gamma,I,salt),n=P.length,
    A=cacheSign(P,4,d4),B=cacheSign(P,5,d5),aff=I=>A.get(I),lift=I=>B.get(I);
  function hull(G){let fs=[];for(let c of comb(G.length,3)){let J=c.map(k=>G[k]),rest=G.filter(k=>!J.includes(k)),ss=rest.map(k=>aff([...J,k]));if(ss.every(x=>x===ss[0]))fs.push(J)}
    return fs}
  function dt(G){let ts=[],checks=0;for(let c of comb(G.length,4)){
    let J=c.map(k=>G[k]),s=aff(J),ok=true;
    for(let k of G)if(!J.includes(k)){checks++;if(lift([...J,k])*s<0){ok=false;break}}
    if(ok)ts.push(J)
  }return {ts,checks}}
  function subsetEdges(ts){let es=new Set();for(let J of ts)for(let c of comb(J.length,2))es.add(mask(c.map(k=>J[k])));return es}
  let groupResults=[],allGroupEdges=new Set();
  for(let G of groups){
    if(G.length<4){let cnt=0;for(let c of comb(G.length,2)){allGroupEdges.add(mask(c.map(k=>G[k])));cnt++}groupResults.push({g:G.length,facets:0,tets:0,pairs:cnt,checks:0});continue}
    let fs=hull(G),{ts,checks}=dt(G),apex=G[0];
    let wanted=fs.filter(F=>!F.includes(apex)).map(F=>mask([apex,...F])).sort(),got=ts.map(mask).sort();
    if(JSON.stringify(wanted)!==JSON.stringify(got))throw Error('star failed '+JSON.stringify({G,wanted,got}));
    let es=subsetEdges(ts);for(let e of es)allGroupEdges.add(e);if(es.size>=4*G.length)throw Error('edge bound');
    groupResults.push({g:G.length,facets:fs.length,tets:ts.length,pairs:es.size,checks});
  }
  let {ts,checks}=dt(Array.from({length:n},(_,i)=>i)),E=subsetEdges(ts),T3=new Set();
  for(let J of ts)for(let c of comb(4,3))T3.add(mask(c.map(k=>J[k])));
  let mixed=0,mixedExclusions=0,impure=0,fullIntra=0;
  for(let e of E){let J=e.split(',').map(Number);if(groups.some(G=>J.every(k=>G.includes(k)))){if(!allGroupEdges.has(e))throw Error('intra edge outside subgroup');fullIntra++}}
  for(let t of T3){
    let J=t.split(',').map(Number);if(groups.every(G=>J.some(k=>G.includes(k)))){
      mixed++;let ai=groups[0].findIndex(k=>J.includes(k)),bj=groups[1].findIndex(k=>J.includes(k)),ck=groups[2].findIndex(k=>J.includes(k));
      if(ai>0&&ai<groups[0].length-1&&bj>0&&bj<groups[1].length-1&&ck>0)throw Error('mixed exclusion failed');
    }else impure++;
  }
  for(let ai=1;ai<groups[0].length-1;ai++)for(let bj=1;bj<m-1;bj++)for(let ck=1;ck<m;ck++){
    mixedExclusions++;if(T3.has(mask([groups[0][ai],groups[1][bj],groups[2][ck]])))throw Error('missing exact exclusion')
  }
  let targets=[];for(let j=1;j<=m;j++)for(let k=1;k<=m;k++)if(I.includes(j-k))targets.push([loc['A'+(j-k)],loc['B'+j],loc['C'+k]]);
  let pairTests=0,circuitTests=0,strictTargets=0;
  for(let S of targets)if(T3.has(mask(S)))strictTargets++;
  for(let [i,j] of comb(targets.length,2)){
    let U=targets[i],V=targets[j],union=[...new Set([...U,...V])].sort((a,b)=>a-b);pairTests++;
    for(let f of comb(union.length,5)){
      let J=f.map(k=>union[k]),signs=J.map((_,k)=>(k%2?-1:1)*aff(J.filter((_,i)=>i!==k)));
      let req=J.map(k=>U.includes(k)?V.includes(k)?0:1:-1);circuitTests++;
      if([1,-1].some(s=>req.every((r,k)=>!r||r===s*signs[k])))throw Error('ordinary almost-disjointness fails '+JSON.stringify({U,V,J,signs,req}));
    }
  }
  return {m,M,gamma:gamma.map(String),I,salt,n,closeness,affines:A.d.size,spheres:B.d.size,groupResults,fullTets:ts.length,fullChecks:checks,fullEdges:E.size,fullIntra,fullTriangles:T3.size,mixed,impure,mixedExclusions,targets:targets.length,strictTargets,pairTests,circuitTests,scale:String(grid),integerPoints:P.map(p=>p.map(String))}
}
const CEN=m=>Array.from({length:m},(_,z)=>z-Math.floor(m/2));
let params=typeof process!=='undefined'&&process.argv[2]?JSON.parse(process.argv[2]):[[4,4,1],[5,5,2],[6,6,3]];
let results=[];for(let [m,M,salt] of params){let r=validate(m,M,R(26,15),CEN(m),salt);results.push(r)}
console.log(JSON.stringify(results,null,2));
