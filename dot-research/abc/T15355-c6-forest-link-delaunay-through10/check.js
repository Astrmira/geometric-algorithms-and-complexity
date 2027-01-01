const BANK=require("./bank.json");
function has(mask,m,a,b){return(mask>>>(a*m+b))&1}
function bad(mask,m,a,b){const par=Array.from({length:2*m},(_,i)=>i);function f(x){while(par[x]!==x)x=par[x];return x;}for(let c=0;c<m;c++)if(c!==a&&has(mask,m,c,b))for(let d=0;d<m;d++)if(d!==b&&has(mask,m,a,d)&&has(mask,m,c,d)){let x=f(c),y=f(m+d);if(x===y)return true;par[x]=y;}return false;}
function rects(mask,m){const R=[],V=[];for(let a=0;a<m;a++)for(let b=0;b<m;b++)if(has(mask,m,a,b))V.push(a*m+b);const id=new Map(V.map((v,i)=>[v,i]));for(let a=0;a<m;a++)for(let c=a+1;c<m;c++)for(let b=0;b<m;b++)for(let d=b+1;d<m;d++)if(has(mask,m,a,b)&&has(mask,m,a,d)&&has(mask,m,c,b)&&has(mask,m,c,d))R.push([a*m+b,a*m+d,c*m+b,c*m+d].map(x=>id.get(x)));return{V,R};}
function cyc(n,R){const adj=Array.from({length:n},()=>new Set());let nodes=0;
function add(x,y,changed){if(adj[x].has(y))return true;if(adj[x].size>=2||adj[y].size>=2)return false;
 // Any cycle formed must include every vertex.
 let st=[x],seen=new Set([x]);while(st.length){let v=st.pop();for(let w of adj[v])if(!seen.has(w)){seen.add(w);st.push(w)}}
 if(seen.has(y)&&seen.size!==n)return false;
 adj[x].add(y);adj[y].add(x);changed.push([x,y]);return true;
}
function go(i){nodes++;if(i===R.length)return true;let[a,b,c,d]=R[i];for(let P of [[[a,b],[c,d]],[[a,c],[b,d]],[[a,d],[b,c]]]){let changed=[];let ok=add(P[0][0],P[0][1],changed)&&add(P[1][0],P[1][1],changed);if(ok&&go(i+1))return true;for(let [x,y]of changed){adj[x].delete(y);adj[y].delete(x)}}return false;}
const yes=go(0);return{yes,nodes,adj:yes?adj.map(s=>[...s]):null}}

function pathWitness(n,R){const adj=Array.from({length:n},()=>new Set());let nodes=0;function add(x,y,C){if(adj[x].has(y))return true;if(adj[x].size>=2||adj[y].size>=2)return false;let st=[x],S=new Set([x]);while(st.length){let v=st.pop();for(let w of adj[v])if(!S.has(w)){S.add(w);st.push(w)}}if(S.has(y))return false;adj[x].add(y);adj[y].add(x);C.push([x,y]);return true}function go(i){nodes++;if(i===R.length)return true;let[a,b,c,d]=R[i];for(let P of [[[a,b],[c,d]],[[a,c],[b,d]],[[a,d],[b,c]]]){let C=[];if(add(P[0][0],P[0][1],C)&&add(P[1][0],P[1][1],C)&&go(i+1))return true;for(let [x,y]of C){adj[x].delete(y);adj[y].delete(x)}}return false}
const yes=go(0);if(!yes)return{yes,nodes};let order=[],seen=new Set();for(let v=0;v<n;v++)if(!seen.has(v)&&adj[v].size<=1){let x=v;while(x!==undefined&&!seen.has(x)){seen.add(x);order.push(x);x=[...adj[x]].find(w=>!seen.has(w));}}if(order.length!==n)throw Error("path covers labels");const rank=Array(n);order.forEach((v,i)=>rank[v]=i);for(const T of R){let a=T.map(v=>rank[v]).sort((x,y)=>x-y);if(a[1]!==a[0]+1||a[3]!==a[2]+1)throw Error("invalid path witness")}return{yes,nodes,order}}
function perms(n){let R=[];function f(S,U){if(S.length===n){R.push(S);return}for(let i=0;i<n;i++)if(!(U>>i&1))f([...S,i],U|1<<i)}f([],0);return R}
const P=perms(4);
function canon(mask){let best=1<<16;for(let trans=0;trans<2;trans++)for(const C of P){let rows=[];for(let a=0;a<4;a++){let r=0;for(let j=0;j<4;j++)if(trans?has(mask,4,C[j],a):has(mask,4,a,C[j]))r|=1<<j;rows.push(r)}rows.sort((a,b)=>b-a);let x=0;for(let a=0;a<4;a++)x|=rows[a]<<(4*a);if(x<best)best=x}return best}

function assert(x,m){if(!x)throw Error(m)}
function key(T){return T.reduce((m,x)=>m|1<<x,0)}
function active(H){let V=[...new Set(H.flat())].sort((a,b)=>a-b),ix=new Map(V.map((x,i)=>[x,i]));return{V,R:H.map(T=>T.map(x=>ix.get(x)))}}
function isomorphic(H,G,n){let S=new Set(G.map(key)),p=Array(n),used=0;function go(i){if(i===n)return H.every(T=>S.has(key(T.map(x=>p[x]))));for(let j=0;j<n;j++)if(!(used>>j&1)){p[i]=j;used|=1<<j;let ok=true;for(const T of H)if(Math.max(...T)<=i&&!S.has(key(T.map(x=>p[x])))){ok=false;break}if(ok&&go(i+1))return true;used&=~(1<<j)}return false}return H.length===G.length&&go(0)}
const W=BANK.witnesses;const WT=W.map(w=>({...w,H:rects(w.mask,4).R}));
let seen=new Set(),classByN={},targets=[],pathNodes=0;
for(let mask=0;mask<(1<<16);mask++){
 let {V,R}=rects(mask,4),n=V.length;if(!(R.length&&n<=10))continue;let ok=true;for(let a=0;a<4&&ok;a++)for(let b=0;b<4;b++)if(has(mask,4,a,b)&&bad(mask,4,a,b)){ok=false;break}if(!ok)continue;
 let c=canon(mask);if(seen.has(c))continue;seen.add(c);let s=rects(c,4),res=pathWitness(s.V.length,s.R);pathNodes+=res.nodes;classByN[n]??=[0,0];classByN[n][res.yes?0:1]++;
 if(!res.yes){let H=active(s.R),w=WT.find(w=>w.n===H.V.length&&isomorphic(H.R,w.H,w.n));assert(w,"uncovered nonpath active target");assert(!cyc(n,s.R).yes,"cyclic no-go for nonpath class");targets.push({n,mask:c,marks:s.R.length,active:H.V.length,witness:w.mask});}
}
// Independent cyclic permutation no-go for K3,3 minus one edge:
let t8=WT[0].H,count8=0,yes8=0;
for(const tail of perms7()){
 const order=[0,...tail],a=Array(8).fill(0);order.forEach((v,i)=>a[v]=i);
 const e=(v,w)=>{let d=Math.abs(a[v]-a[w]);return d===1||d===7;};
 if(t8.every(([a,b,c,d])=>e(a,b)&&e(c,d)||e(a,c)&&e(b,d)||e(a,d)&&e(b,c)))yes8++;
 count8++;
}
function perms7(){let R=[];function go(S,U){if(S.length===7){R.push(S);return}for(let v=1;v<=7;v++)if(!(U>>v&1))go([...S,v],U|1<<v)}go([],0);return R}
assert(yes8===0,"independent cyclic no-go");
// Fraction-free exact determinants and sphere-to-Delaunay chart:
function det(mat){let M=mat.map(r=>r.slice()),n=M.length,sgn=1n,p=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&M[j][i]===0n)j++;if(j===n)return 0n;if(i!==j){let t=M[i];M[i]=M[j];M[j]=t;sgn=-sgn}let q=M[i][i];for(let a=i+1;a<n;a++)for(let b=i+1;b<n;b++){let num=M[a][b]*q-M[a][i]*M[i][b];assert(num%p===0n,"Bareiss exact");M[a][b]=num/p;}for(let a=i+1;a<n;a++)M[a][i]=0n;p=q;}return sgn*M[n-1][n-1]}
function comb(n,k){let R=[];function go(a,S){if(S.length===k){R.push(S);return}for(let i=a;i<=n-k+S.length;i++)go(i+1,[...S,i])}go(0,[]);return R}
const ss=r=>r.reduce((s,x)=>s+x*x,0n);
let reports=[];
for(const w of WT){
 let rows=BANK.banks[w.bank].map(r=>r.map(BigInt)),n=rows.length;assert(n===w.n,"bank n");let [P,...pole]=w.pole.map(BigInt);assert(P>0n&&ss(pole)===P*P,"pole on sphere");
 for(const [D,...x] of rows)assert(D>0n&&ss(x)===D*D,"unit sphere stock");
 let facetCount=0,basisChecks=0,sphereChecks=0,delaunayChecks=0,poleChecks=0;
 for(let T of comb(n,5)){assert(det(T.map(i=>rows[i]))!==0n,"affine GP");basisChecks++}
 for(let T of comb(n,4)){let s=0,ok=true;for(let j=0;j<n;j++)if(!T.includes(j)){let v=det([...T,j].map(i=>rows[i])),t=v>0n?1:-1; if(s&&s!==t)ok=false;s=t;}facetCount+=Number(ok)}
 assert(facetCount===n*(n-3)/2,"neighborly facet count");
 let v=pole.map((x,i)=>x-(i===3?P:0n)),S=ss(v);
 let r3=rows.map(([D,...x])=>{let den=S||1n,Y;if(S){let a=x.reduce((s,e,i)=>s+e*v[i],0n);Y=x.map((e,i)=>S*e-2n*a*v[i]);}else Y=x;let W0=D*den-Y[3];assert(W0>0n,"finite positive stereographic denominator");return [W0,...Y.slice(0,3)]});
 let lift=r3.map(([D,...x])=>[D*D,...x.map(t=>D*t),ss(x)]);
 for(const T of w.H.map(T=>T.map(x=>w.permutation[x]))){
  const other=Array.from({length:n},(_,i)=>i).find(i=>!T.includes(i));let d0=det([...T,other].map(i=>rows[i])),dp=det([...T.map(i=>rows[i]),[P,...pole]]);
  assert(d0*dp>0n,"pole outside selected cap");poleChecks++;
  const a=det(T.map(i=>r3[i]));assert(a!==0n,"Delaunay affine independence");
  for(let j=0;j<n;j++)if(!T.includes(j)){let d=det([...T,j].map(i=>rows[i]));assert(d*d0>0n,"strict inscribed face");sphereChecks++;let q=det([...T,j].map(i=>lift[i]));assert(q*a>0n,"strict true ordinary Delaunay sphere");delaunayChecks++}
 }
 reports.push({mask:w.mask,n,bank:w.bank,marks:w.H.length,facetCount,basisChecks,poleChecks,sphereChecks,delaunayChecks});
}
console.log(JSON.stringify({classByN,pathNodes,targets,independentCyclicPermutationChecks:count8,independentCyclicWitnesses:yes8,reports},null,2));
