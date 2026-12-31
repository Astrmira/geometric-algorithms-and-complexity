const Z=BigInt,abs=x=>x<0n?-x:x,sg=x=>x>0n?1:x<0n?-1:0,dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det=(a,b,c)=>dot(cross(a,b),c),add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),scale=(a,t)=>a.map(x=>x*t);let checks=0;function ck(x,m){checks++;if(!x)throw Error(m)}
const Ccache=new Map;function comb(n,k){let key=n+","+k;if(Ccache.has(key))return Ccache.get(key);let out=[];function rec(a,j){if(a.length===k){out.push(a);return}for(let i=j;i<=n-k+a.length;i++)rec([...a,i],i+1)}rec([],0);Ccache.set(key,out);return out}
function permutations(n,cb){let A=[];function rec(mask){if(A.length===n){cb(A);return}for(let i=0;i<n;i++)if(!(mask>>i&1)){A.push(i);rec(mask|1<<i);A.pop()}}rec(0)}
function pat(a){return a.map(x=>a.filter(y=>y<x).length+1).join("")}
function avoids(p){return comb(p.length,4).every(I=>!["2413","3142"].includes(pat(I.map(i=>p[i]))))}
function inversion(p){return p.map((x,i)=>p.map((y,j)=>i<j?x>y:j<i?y>x:false))}
function hasP4(G){for(let I of comb(G.length,4)){let d=I.map(i=>I.filter(j=>G[i][j]).length).sort((a,b)=>a-b);if(d.join()==="1,1,2,2")return true}return false}
function split(p){for(let k=1;k<p.length;k++){let a=p.slice(0,k),b=p.slice(k);if(Math.max(...a)<Math.min(...b))return {k,hi:false};if(Math.min(...a)>Math.max(...b))return {k,hi:true}}return null}
function separable(p){if(p.length<2)return true;let q=split(p);return q!==null&&separable(p.slice(0,q.k))&&separable(p.slice(q.k))}
function build(p){if(p.length===1)return [[0n,0n,0n]];let q=split(p);if(!q)throw Error("not separable");let A=build(p.slice(0,q.k)),B=build(p.slice(q.k));
 function shift(U,hi){let mm=U.reduce((s,r)=>hi?(r[2]<s?r[2]:s):(r[2]>s?r[2]:s),U[0][2]),g=(hi?1n:-1n)-mm;let x0=U[0][0],y0=U[0][1];return U.map(([x,y,a])=>[x-x0,y-y0+g*(x-x0),a+g])}
 A=shift(A,q.hi);B=shift(B,!q.hi);
 let R=1n+A.reduce((s,v)=>s+abs(v[0])+2n*abs(v[1]),0n)+B.reduce((s,v)=>s+abs(v[0])+2n*abs(v[1]),0n);
 B=B.map(([x,y,a])=>[x+R,y,a]);return [...A,...B]}
function physical(p,render=false){
 let P=build(p),V=[[0n,1n,0n],...P.map(([x,y,a])=>[x,y,1n])],L=[[0n,0n,1n],...P.map(([x,y,a])=>[-a,1n,a*x-y])],Q=V.map((v,i)=>cross(v,L[i])),n=V.length;
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let [x,y,a]=P[i],[u,v,b]=P[j];ck(u>x,"x order");ck(sg(b-a)===Math.sign(p[j]-p[i]),"slope ranks");let lo=a<b?a:b,hi=a>b?a:b;ck(lo*(u-x)<v-y&&(v-y)<hi*(u-x),"strict secant between slopes")}
 for(let [i,j,k] of comb(P.length,3))ck(sg(det(V[i+1],V[j+1],V[k+1]))===Math.sign(p[k]-p[i]),"exact outer-comparison chirotope");
 let min=null,D=1n,Sep=[];
 for(let i=0;i<n;i++){ck(dot(L[i],V[i])===0n,"own annihilation");for(let j=i+1;j<n;j++){let a=sg(dot(L[i],V[j])),b=sg(dot(L[j],V[i]));ck(a&&a===b,"real strict reciprocal");let h=scale(cross(V[i],V[j]),Z(a)),d=abs(dot(h,Q[i])),e=abs(dot(h,Q[j]));for(let [u,v] of [[d,abs(dot(h,L[i]))],[e,abs(dot(h,L[j]))]]){let t=1n+(2n*v+u-1n)/u;if(D<t)D=t}Sep.push({i,j,h})}}
 if(!render)return null;
 let A=V.map((v,i)=>[-1n,0n,1n,2n].map(t=>add(add(scale(v,D*D*t),scale(Q[i],D*t*t)),scale(L[i],t*t*t)))),vol=A.map(P=>det(P[0],P[2],P[3]));ck(vol.every(x=>x!==0n),"full rational tetrahedra");
 for(let {i,j,h} of Sep)for(let k of [0,2,3])for(let g of [dot(h,A[i][k]),-dot(h,A[j][k])]){ck(g>0n,"actual physical star pair");if(min===null||g<min)min=g}
 return {p:p.slice(),P:P.map(x=>x.map(String)),V:V.map(x=>x.map(String)),L:L.map(x=>x.map(String)),D:String(D),vol:vol.map(String),minGap:String(min),A:A.map(x=>x.map(y=>y.map(String)))}
}
let counts=[],banks=[];
for(let n=1;n<=8;n++){let sep=0,tot=0;permutations(n,p=>{tot++;let a=avoids(p),g=!hasP4(inversion(p)),s=separable(p);ck(a===g&&g===s,"pattern/cograph/decomposition equivalent");if(s){sep++;if(n<=6){let q=physical(p,n>=5&&sep%53===1);if(q)banks.push(q)}}});counts.push({n,total:tot,separable:sep})}
let seed=83751;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
function randomSep(n){if(n===1)return [0];let k=1+rnd()%(n-1),a=randomSep(k),b=randomSep(n-k),hi=!!(rnd()%2);return hi?[...a.map(x=>x+n-k),...b]:[...a,...b.map(x=>x+k)]}
for(let n of [8,12,16,24,32,64]){let p=randomSep(n);ck(separable(p)&&avoids(p),"large separable");banks.push(physical(p,true))}
function switchG(G,mask){return G.map((r,i)=>r.map((x,j)=>i!==j&&(x!==!!(((mask>>i)^(mask>>j))&1))))}
function graph(n,edges){let G=Array.from({length:n},()=>Array(n).fill(false));for(let [i,j] of edges)G[i][j]=G[j][i]=true;return G}
function gkey(G){let best=null;permutations(G.length,p=>{let k=comb(G.length,2).map(([i,j])=>Number(G[p[i]][p[j]])).join("");if(best===null||k<best)best=k});return best}
let cogem=graph(5,[[0,1],[1,2],[2,3]]),C5=graph(5,[[0,1],[1,2],[2,3],[3,4],[4,0]]),bull=graph(5,[[0,1],[1,2],[2,3],[1,4],[2,4]]),gem=graph(5,[[0,1],[1,2],[2,3],[4,0],[4,1],[4,2],[4,3]]),classNames=new Map([[gkey(cogem),"cogem"],[gkey(C5),"C5"],[gkey(bull),"bull"],[gkey(gem),"gem"]]),switches=[];
for(let mask=0;mask<16;mask++){let G=switchG(cogem,mask);ck(hasP4(G),"no switch of cogem is cograph");let name=classNames.get(gkey(G));ck(!!name,"known switching class");switches.push({mask,name})}
let graphCounts=[];for(let n=1;n<=5;n++){let pairs=comb(n,2),yes=0;for(let mask=0;mask<2**pairs.length;mask++){let G=graph(n,pairs.filter((_,i)=>mask>>i&1)),c=false;for(let w=0;w<2**(n-1);w++)if(!hasP4(switchG(G,w))){c=true;break}let root=G[0].reduce((a,x,i)=>x?a|(1<<i):a,0),H=switchG(G,root);ck(c===!hasP4(H),"switch-cograph iff anchor-isolated cograph");if(c)yes++}graphCounts.push({n,total:2**pairs.length,yes})}
console.log(JSON.stringify({counts,banks,switches,graphCounts,checks}));