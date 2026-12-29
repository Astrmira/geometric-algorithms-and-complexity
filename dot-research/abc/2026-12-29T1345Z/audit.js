// Run: node audit.js input.json
const fs=require('fs');
function sphereCatalog(P){
const n=P.length, all=(1<<n)-1, norm=p=>p.reduce((a,x)=>a+x*x,0n), choose=(n,k)=>{let A=[];function f(i,a){if(a.length===k){A.push(a.slice());return}for(let j=i;j<=n-(k-a.length);j++){a.push(j);f(j+1,a);a.pop()}}f(0,[]);return A}, bit=a=>a.reduce((m,i)=>m|(1<<i),0),pc=m=>{let r=0;while(m){m&=m-1;r++}return r},det3=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]); P=P.map(x=>x.map(BigInt));
const norms=P.map(norm), tr=new Set(),pa=new Set(), hull=new Set(), stats={orient:0,pow:0,zeroD:0,zeroP:0};
for(const Q of choose(n,4)){
 let [i,j,k,l]=Q, U=Q.slice(1).map(q=>P[q].map((x,t)=>x-P[i][t])), rhs=Q.slice(1).map(q=>norms[q]-norms[i]), D=det3(...U);stats.orient++;if(!D){stats.zeroD++;continue}
 let C=[0,1,2].map(t=>det3(...U.map((u,j)=>u.map((x,s)=>s===t?rhs[j]:x)))), neg=0, M=bit(Q);
 for(let q=0;q<n;q++)if(!(M&(1<<q))){const power=(norms[q]-norms[i])*D-C.reduce((a,x,t)=>a+x*(P[q][t]-P[i][t]),0n);stats.pow++;if(!power)stats.zeroP++;else if(power*D<0n)neg|=1<<q;}
 for(let x=M; ; x=(x-1)&M){let r=pc(neg|x);if(r===3)tr.add(neg|x);if(r===2)pa.add(neg|x);if(!x)break;}
}
for (const Q of choose(n,3)){let [i,j,k]=Q,U=P[j].map((x,t)=>x-P[i][t]),V=P[k].map((x,t)=>x-P[i][t]),s=0,ok=true;for(let l=0;l<n;l++)if(!Q.includes(l)){let D=det3(U,V,P[l].map((x,t)=>x-P[i][t]));if(!D){ok=false;break;}let z=D>0n?1:-1;if(s&&s!==z){ok=false;break} s=z}if(ok)Q.forEach(i=>hull.add(i));}
let triples=[...tr].sort((a,b)=>a-b),pairs=[...pa].sort((a,b)=>a-b),safe=[],h=[0,0,0,0,0];let H=bit([...hull]);for(let Q of choose(n,5)){let M=bit(Q);if(!triples.some(t=>(M&t)===t)){safe.push(M);h[pc(M&H)]++}}
return {stats,pairs,triples,safe,h,hull:[...hull].sort((a,b)=>a-b)};
}
function build(k){const D=BigInt(100*k),H=[[1,0,-1],[1,1,10],[-2,1,-1],[-1,-2,-1]].map(p=>p.map(x=>BigInt(x)*D)),Z=Array.from({length:k},(_,i)=>BigInt(2*i-k+1)),P=H.concat(Z.map(z=>[0n,0n,z])),C=[[2,9],[100,100],[-50,110],[-100,0],[100,-100]],E=[[0,2],[0,1],[1,2],[2,3],[3,0]],R=[];for(let i=0;i<k;i++)for(let e=0;e<5;e++)R.push({T:[...E[e],4+i],c:[BigInt(C[e][0])*D,BigInt(C[e][1])*D,Z[i]]});R.push({T:[1,3,k+3],c:[-7n*D,-6n*D,7n*D]});return {P,R,D}}
function auditWitness(P,R){const norm=(p,c)=>p.reduce((a,x,i)=>a+(x-c[i])**2n,0n),M=[];let tests=0,min=null;for(const {T,c} of R){let a=null,b=null;for(let i=0;i<P.length;i++){let d=norm(P[i],c);if(T.includes(i)){if(a===null||d>a)a=d;}else{if(b===null||d<b)b=d;}}if(a>=b)throw Error("nonpositive gap");let g=b-a;if(min===null||g<min)min=g;let r2sum=b+a;for(let i=0;i<P.length;i++){let inside=2n*norm(P[i],c)<r2sum;if(inside!==T.includes(i))throw Error("radius test");tests++}M.push(T.reduce((x,i)=>x|(1<<i),0));}return {tests,minGap:min.toString(),targetCount:R.length,targetMasks:M}}
function barycentricCheck(P,D){let n=P.length;for(let i=4;i<n;i++){const z=P[i][2],L1=8n*(D+z),L2=2n*(11n*D-(D+z)),L3=11n*D+3n*(D+z),L0=55n*D-9n*(D+z),L=[L0,L1,L2,L3],den=88n*D;if(L.some(x=>x<=0n)||L.reduce((a,x)=>a+x,0n)!==den)throw Error("bad weight");for(let j=0;j<3;j++){if(L.reduce((a,x,h)=>a+x*P[h][j],0n)!==den*P[i][j])throw Error("bad reconstruction")}}return n-4}

function sectors(P,x){P=P.map(p=>p.map(BigInt));let H=P.slice(0,4),det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),diff=(a,b)=>a.map((u,i)=>u-b[i]),orient=(A)=>det(diff(A[1],A[0]),diff(A[2],A[0]),diff(A[3],A[0])),D=orient(H);if(!D)throw Error("non-tetra");const bary=p=>H.map((_,i)=>orient(H.map((h,j)=>i===j?p:h))*(D>0n?1n:-1n));let b=bary(P[x]),sector=new Map();for(let j=4;j<P.length;j++)if(j!==x){let a=bary(P[j]);if(a.some(v=>v<=0n)||b.some(v=>v<=0n))throw Error("not strictly inside");let r=0;for(let i=1;i<4;i++)if(a[i]*b[r]<a[r]*b[i])r=i;if(a.some((v,i)=>i!==r&&v*b[r]===a[r]*b[i]))throw Error("boundary equality");sector.set(j,r)}return sector;}
const cfg=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const pc=m=>{let p=0;for(;m;m&=m-1)p++;return p};
function verifySector(P,C,x){
  const S=sectors(P,x),pairs=new Set(C.pairs),tri=new Set(C.triples),counts=[0,0,0,0];let tests=0;
  if(C.hull.join()!=="0,1,2,3")throw Error("unexpected hull");
  if(C.triples.filter(t=>pc(t&15)===2&&(t&(1<<x))).length!==6)throw Error("full row missing");
  for(let [y,i] of S){counts[i]++;if(pairs.has((1<<y)|(1<<i)))throw Error("opposite pair present");tests++;
    const edges=C.triples.filter(t=>pc(t&15)===2&&(t&(1<<y)));
    if(edges.length>5)throw Error("second full row");
    if(edges.length===5){const candidates=[0,1,2,3].filter(j=>j!==i).map(j=>(1<<y)|(1<<i)|(1<<j));if(candidates.every(t=>tri.has(t)))throw Error("omission not opposite");tests++;}
    for(let [z,j] of S)if(y!==z){tests++;if(tri.has((1<<y)|(1<<z)|(1<<i)))throw Error("opposite triple present");
      if(i!==j){tests++;if(pairs.has((1<<y)|(1<<z)))throw Error("cross-sector pair present");
        for(let [w] of S)if(w!==y&&w!==z){tests++;if(tri.has((1<<y)|(1<<z)|(1<<w)))throw Error("cross-sector triple present");}}
    }
  }
  let safeForm=0,firstSafe=null,H=15;
  // Test the constructive proof's exact sufficient forms for every safe-five.
  for(let T of C.safe){if(T&(1<<x))continue;let hull=T&H;if(!hull){safeForm++;firstSafe??=T;}
    else if(pc(hull)===1){let i=Math.log2(hull),inS=[...S].filter(([y,j])=>j===i&&(T&(1<<y))).length;if(inS>=3){safeForm++;firstSafe??=T;}}}
  if(P.length===16&&!safeForm)throw Error("safe-five constructive form missing");
  return {counts,tests,safeForm,firstSafe};
}
const result={axis:[],generic:[],clones:[]};
for(let k of cfg.axisK){let {P,R,D}=build(k);const a=auditWitness(P,R);result.axis.push({k,targetCount:a.targetCount,tests:a.tests,minGap:a.minGap,barycentric:barycentricCheck(P,D)});}
for(let item of cfg.generic){const {k,seed,P,targets,centers}=item,C=sphereCatalog(P),R=centers.map(({T,c})=>({T,c:c.map(BigInt)})),a=auditWitness(P.map(p=>p.map(BigInt)),R),actual=C.triples.filter(t=>pc(t&15)===2).sort((a,b)=>a-b);
  if(C.stats.zeroD||C.stats.zeroP||actual.join()!==targets.join()||actual.length!==5*k+1)throw Error("generic true catalogue mismatch");
  const clique=actual.filter(t=>{let ids=[];for(let i=0;i<P.length;i++)if(t&(1<<i))ids.push(i);return [[0,1],[0,2],[1,2]].every(([i,j])=>C.pairs.includes((1<<ids[i])|(1<<ids[j])))});
  let x=Array.from({length:k},(_,i)=>4+i).find(i=>actual.filter(t=>t&(1<<i)).length===6);result.generic.push({k,seed,stats:C.stats,pairs:C.pairs.length,triples:C.triples.length,twoHull:actual.length,clique:clique.length,witnessTests:a.tests,minWitnessGap:a.minGap,sector:verifySector(P,C,x)});
}
for(let item of cfg.clones){const {key,P,x}=item,C=sphereCatalog(P);if(C.stats.zeroD||C.stats.zeroP)throw Error("degenerate clone");result.clones.push({key,stats:C.stats,pairs:C.pairs.length,triples:C.triples.length,safe:C.safe.length,sector:verifySector(P,C,x)});}
console.log(JSON.stringify(result,null,2));
