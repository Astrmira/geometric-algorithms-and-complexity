const BANK=require("./bank.json");
function pop(x){let s=0;while(x){s+=x&1;x>>>=1;}return s}
function perms(n){let R=[];function f(S,U){if(S.length===n){R.push(S);return}for(let i=0;i<n;i++)if(!(U>>i&1))f([...S,i],U|1<<i)}f([],0);return R}
function uf(n){let p=Array.from({length:n},(_,i)=>i);function f(x){while(p[x]!==x)x=p[x];return x}return(x,y)=>{x=f(x);y=f(y);if(x===y)return false;p[x]=y;return true}}
function activeForest(rows,c){const r=rows.length;for(let a=0;a<r;a++)for(let b=0;b<c;b++)if(rows[a]>>b&1){let z=uf(r+c),s=0;for(let i=0;i<r;i++)if(i!==a&&(rows[i]>>b&1))for(let j=0;j<c;j++)if(j!==b&&(rows[a]>>j&1)&&(rows[i]>>j&1)){s++;if(!z(i,r+j))return false}if(!s)return false;}return true}
function transpose(rows,c){return Array.from({length:c},(_,j)=>rows.reduce((s,x,i)=>s+((x>>j&1)<<i),0))}
function canon(rows,c,P){let best=null;for(const A of (rows.length===c?[rows,transpose(rows,c)]:[rows]))for(const C of P){let R=A.map(x=>C.reduce((z,j,i)=>z+((x>>j&1)<<i),0)).sort((a,b)=>a-b);let key=R.join(",");if(best===null||key<best)best=key}return best;}
function rects(rows,c){let V=[],r=rows.length;for(let a=0;a<r;a++)for(let b=0;b<c;b++)if(rows[a]>>b&1)V.push(a*c+b);let id=new Map(V.map((x,i)=>[x,i])),R=[];for(let a=0;a<r;a++)for(let b=a+1;b<r;b++){let z=rows[a]&rows[b];for(let i=0;i<c;i++)if(z>>i&1)for(let j=i+1;j<c;j++)if(z>>j&1)R.push([a*c+i,a*c+j,b*c+i,b*c+j].map(x=>id.get(x)));}return{V,R}}
function path(n,R,cycle=false){let adj=Array.from({length:n},()=>new Set()),nodes=0;function add(x,y,C){if(adj[x].has(y))return true;if(adj[x].size>=2||adj[y].size>=2)return false;let st=[x],seen=new Set([x]);while(st.length){let v=st.pop();for(let w of adj[v])if(!seen.has(w)){seen.add(w);st.push(w)}}if(seen.has(y)&&!(cycle&&seen.size===n))return false;adj[x].add(y);adj[y].add(x);C.push([x,y]);return true}function go(i){nodes++;if(i===R.length)return true;let[a,b,c,d]=R[i];for(let P of [[[a,b],[c,d]],[[a,c],[b,d]],[[a,d],[b,c]]]){let C=[];if(add(P[0][0],P[0][1],C)&&add(P[1][0],P[1][1],C)&&go(i+1))return true;for(let[x,y]of C){adj[x].delete(y);adj[y].delete(x)}}return false}return{yes:go(0),nodes}}
let classCounts={},generated=0,passed=0,countCanonical=0,targets=[];
for(let c=2;c<=5;c++)for(let r=2;r<=c;r++){
 const avail=[];for(let mask=1;mask<(1<<c);mask++)if(pop(mask)>=2)avail.push(mask);const P=perms(c);
 function go(start,rows,N){if(rows.length===r){
  generated++;if(N>12||N<4)return;for(let j=0;j<c;j++)if(rows.reduce((s,x)=>s+(x>>j&1),0)<2)return;
  if(!activeForest(rows,c))return;passed++;let k=canon(rows,c,P);if(k!==rows.join(","))return;
  countCanonical++;let H=rects(rows,c),res=path(N,H.R);classCounts[N]??=[0,0];classCounts[N][res.yes?0:1]++;if(!res.yes)targets.push({n:N,r,c,rows:rows.slice(),...H,nodes:res.nodes,cyc:path(N,H.R,true).yes});return;
 }
 for(let i=start;i<avail.length;i++){let x=avail[i],z=N+pop(x);if(z+2*(r-rows.length-1)>12)continue;go(i,[...rows,x],z);}
 }
 go(0,[],0);
}

const assert=(x,m)=>{if(!x)throw Error(m)};
function det(mat){let M=mat.map(r=>r.slice()),n=M.length,sgn=1n,p=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&M[j][i]===0n)j++;if(j===n)return 0n;if(i!==j){let t=M[i];M[i]=M[j];M[j]=t;sgn=-sgn}let q=M[i][i];for(let a=i+1;a<n;a++)for(let b=i+1;b<n;b++){let num=M[a][b]*q-M[a][i]*M[i][b];assert(num%p===0n,"Bareiss exact");M[a][b]=num/p;}for(let a=i+1;a<n;a++)M[a][i]=0n;p=q;}return sgn*M[n-1][n-1]}
function comb(n,k){let R=[];function go(a,S){if(S.length===k){R.push(S);return}for(let i=a;i<=n-k+S.length;i++)go(i+1,[...S,i])}go(0,[]);return R}
const ss=r=>r.reduce((s,x)=>s+x*x,0n);

const byKey=new Map(targets.map(t=>[t.rows.join(","),t]));
let reports=[],covered=new Set();
for(const w of BANK.witnesses){
 const k=w.rows.join(","),tar=byKey.get(k);assert(tar&&tar.n===w.n&&tar.r===w.r&&tar.c===w.c&&!covered.has(k),"exact census target");covered.add(k);
 const n=w.n,rows=w.bank.map(r=>r.map(BigInt));assert(rows.length===n,"bank n");
 assert(w.permutation.length===n&&new Set(w.permutation).size===n&&w.permutation.every(x=>Number.isInteger(x)&&x>=0&&x<n),"permutation");
 let [P,...pole]=w.pole.map(BigInt);assert(P>0n&&ss(pole)===P*P,"pole on sphere");
 for(const [D,...x] of rows)assert(D>0n&&ss(x)===D*D,"unit sphere stock");
 let basisChecks=0,zeroBasis=0,sphereChecks=0,delaunayChecks=0,poleChecks=0,spatialBasisChecks=0,zeroSpatial=0;
 for(let T of comb(n,5)){if(det(T.map(i=>rows[i]))===0n)zeroBasis++;basisChecks++}
 let v=pole.map((x,i)=>x-(i===3?P:0n)),S=ss(v);
 let r3=rows.map(([D,...x])=>{let den=S||1n,Y;if(S){let a=x.reduce((s,e,i)=>s+e*v[i],0n);Y=x.map((e,i)=>S*e-2n*a*v[i]);}else Y=x;let W0=D*den-Y[3];assert(W0>0n,"finite positive stereographic denominator");return [W0,...Y.slice(0,3)]});
 for(let [i,j]of comb(n,2))assert(r3[i].slice(1).some((a,k)=>a*r3[j][0]!==r3[j][k+1]*r3[i][0]),"distinct actual sites");
 for(let T of comb(n,4)){if(det(T.map(i=>r3[i]))===0n)zeroSpatial++;spatialBasisChecks++}
 let lift=r3.map(([D,...x])=>[D*D,...x.map(t=>D*t),ss(x)]);
 for(const T of tar.R.map(T=>T.map(x=>w.permutation[x]))){
  const other=Array.from({length:n},(_,i)=>i).find(i=>!T.includes(i));let d0=det([...T,other].map(i=>rows[i])),dp=det([...T.map(i=>rows[i]),[P,...pole]]);
  assert(d0*dp>0n,"pole outside selected cap");poleChecks++;
  const a=det(T.map(i=>r3[i]));assert(a!==0n,"Delaunay affine independence");
  for(let j=0;j<n;j++)if(!T.includes(j)){let d=det([...T,j].map(i=>rows[i]));assert(d*d0>0n,"strict inscribed face");sphereChecks++;let q=det([...T,j].map(i=>lift[i]));assert(q*a>0n,"strict true ordinary Delaunay sphere");delaunayChecks++}
 }
 reports.push({n,rows:w.rows,marks:tar.R.length,basisChecks,zeroBasis,spatialBasisChecks,zeroSpatial,poleChecks,sphereChecks,delaunayChecks});
}
const remaining=targets.filter(t=>t.n>=11&&!covered.has(t.rows.join(","))).map(t=>({n:t.n,r:t.r,c:t.c,rows:t.rows,marks:t.R.length}));
assert(classCounts[11][0]===9&&classCounts[11][1]===2&&remaining.every(t=>t.n===12),"all 11 active classes");
console.log(JSON.stringify({generated,passed,countCanonical,classCounts,negativeTargets:targets.map(t=>({n:t.n,r:t.r,c:t.c,rows:t.rows,marks:t.R.length,cyc:t.cyc})),reports,remaining},null,2));
