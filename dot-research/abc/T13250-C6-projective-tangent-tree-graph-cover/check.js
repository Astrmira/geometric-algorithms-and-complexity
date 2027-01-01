"use strict";
function ck(x,msg=""){if(!x)throw Error(msg);}
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a}
function norm(a){let g=a.reduce(gcd,0n);return a.map(x=>x/g)}
function det(a){let A=a.map(r=>r.map(BigInt)),n=A.length,s=1n,b=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&!A[j][i])j++;if(j===n)return 0n;if(j!==i){[A[i],A[j]]=[A[j],A[i]];s=-s}let p=A[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)A[j][k]=(A[j][k]*p-A[j][i]*A[i][k])/b;for(let j=i+1;j<n;j++)A[j][i]=0n;b=p;}return s*A[n-1][n-1]}
function comb(n,k,fn,start=0,a=[]){if(!k){fn(a.slice());return}for(let i=start;i<=n-k;i++){a.push(i);comb(n,k-1,fn,i+1,a);a.pop()}}
function sub(a,I){return I.map(i=>a[i])}
const key=x=>x.slice().sort((a,b)=>a-b).join(",");
const edge=(a,b)=>a<b?a+","+b:b+","+a;
function allpairs(A){let e=[];comb(A.length,2,I=>e.push(edge(A[I[0]],A[I[1]])));return e}
function sphere(t){let s=t.reduce((a,b)=>a+b*b,0n);return norm([1n+s,...t.map(x=>2n*x),1n-s])}
function isSphere(p){return p[0]>0n&&p.slice(1).reduce((a,b)=>a+b*b,0n)===p[0]**2n}
function reflect(v){let s=v.reduce((a,b)=>a+b*b,0n);ck(s>0n,"reflection");return {s,M:v.map((a,i)=>v.map((b,j)=>(i===j?s:0n)-2n*a*b))}}
function rot(p,Q){return norm([Q.s*p[0],...Q.M.map(r=>r.reduce((s,x,i)=>s+x*p[i+1],0n))])}
function northTo(u){let v=u.slice(1).map((x,i)=>(i===3?u[0]:0n)-x);if(v.every(x=>x===0n))return {s:1n,M:Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>i===j?1n:0n))};let Q=reflect(v);ck(keyBig(rot([1n,0n,0n,0n,1n],Q))===keyBig(u),"center rotation");return Q}
function keyBig(a){return a.map(String).join(",")}
function inv(p){let b=p[0]+p[4];if(b<=0n)return null;return norm([b,p[1],p[2],p[3]])}
function shrink(t,L){let B=t[0]*L,A=t.slice(1),s=A.reduce((a,b)=>a+b*b,0n);return norm([B*B+s,...A.map(x=>2n*B*x),B*B-s])}
let seed=8192813;function rnd(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%m}
const stats={trees:0,nodes:0,leafStocks:0,sourceTrials:0,tangentOrientations:0,macroOrientations:0,normalTieChecks:0,scaleTrials:0,actualFacetSigns:0,actualFacets:0,localFacetPreservation:0,distinctTransversals:0,mixedRepeated:0,internalFacets:0,graphCoverChecks:0,sphereNorms:0,rows:[]};
function lowGP(A){let n=A.length,d=A[0].length-1,good=true;let k=Math.min(n,d+1);if(k===1)return true;comb(n,k,I=>{let valid=false;comb(d+1,k,J=>{if(valid)return;let v=det(I.map(i=>J.map(j=>A[i][j])));stats.tangentOrientations++;if(v)valid=true});if(!valid)good=false});return good}
function facets(P,d,track=true){if(P.length<=d){if(P.length===d)return [Array.from({length:d},(_,i)=>i)];return []}let F=[],ok=true;comb(P.length,d,I=>{let sg=0,good=true;for(let i=0;i<P.length;i++)if(!I.includes(i)){let v=det([...sub(P,I),P[i]]);if(track)stats.actualFacetSigns++;if(!v){ok=false;good=false;break}let s=v>0n?1:-1;if(sg&&sg!==s){good=false;break}sg=s;}if(good)F.push(I)});return ok?F:null}
function graphT(T){let F=facets(T,3,false);ck(F!==null,"tangent GP");let G=new Set;if(T.length<=4)allpairs(Array.from({length:T.length},(_,i)=>i)).forEach(e=>G.add(e));else for(let f of F)allpairs(f).forEach(e=>G.add(e));return G}
function normal(P,I){return P[I[0]].map((_,j)=>{let A=I.map(i=>P[i].filter((_,k)=>j!==k));return (j%2?-1n:1n)*det(A)})}
function tangentCoefficient(n,Q){return Array.from({length:3},(_,j)=>Q.M.reduce((s,r,i)=>s+n[i+1]*r[j],0n))}
function cmpT(x,y,a){return a.reduce((s,v,i)=>s+v*(x[i+1]*y[0]-y[i+1]*x[0]),0n)}
function GPmacro(P){let n=P.length,k=Math.min(5,n),good=true;comb(n,k,I=>{let v=false;comb(5,k,J=>{if(v)return;stats.macroOrientations++;if(det(I.map(i=>J.map(j=>P[i][j]))))v=true});if(!v)good=false});return good}
function macro(b){for(;;){let P=Array.from({length:b},()=>sphere(Array.from({length:3},()=>BigInt(rnd(17)-8))));if(GPmacro(P))return P}}
function make(shape){if(typeof shape==="number"){ck(shape===1);stats.leafStocks++;return {P:[[1n,0n,0n,0n,1n]],G:new Set,depth:0,B:0}}const C=shape.map(make),b=C.length;stats.nodes++;let U=macro(b),Q=U.map(northTo),normals=[];if(b>=4)comb(b,4,I=>normals.push([I,normal(U,I)]));let bank=[];for(let i=0;i<b;i++){let coeff=normals.filter(([I])=>I.includes(i)).map(([I,n])=>tangentCoefficient(n,Q[i]));let T;for(let rep=0;rep<1000;rep++){stats.sourceTrials++;let v=Array.from({length:4},()=>BigInt(rnd(17)-8));if(v.every(x=>x===0n))continue;let R=reflect(v);T=C[i].P.map(p=>inv(rot(p,R)));if(T.some(x=>!x)||!lowGP(T))continue;let okay=true;for(let a of coeff)comb(T.length,2,I=>{stats.normalTieChecks++;if(!cmpT(T[I[0]],T[I[1]],a))okay=false});if(okay){bank.push(T);break}}
ck(bank.length===i+1,"no generic pole")}
let sizes=C.map(c=>c.P.length),off=[0];for(let n of sizes)off.push(off[off.length-1]+n);let owner=[];for(let i=0;i<b;i++)for(let j=0;j<sizes[i];j++)owner.push(i);
let TG=bank.map(graphT),macroF=new Set((b>=5?facets(U,4,false):[]).map(key));let n=off[b],P=null,G=null,depth=1+Math.max(...C.map(c=>c.depth)),B=b*b+C.reduce((s,c)=>s+c.B,0),L=1n;
for(let trial=0;trial<18;trial++){L*=10n;stats.scaleTrials++;let parts=bank.map((T,i)=>T.map(t=>rot(shrink(t,L),Q[i])));P=parts.flat();for(let p of P){ck(isSphere(p),"sphere");stats.sphereNorms++}
if(!GPmacro(P)){P=null;continue}
let F=facets(P,4);if(!F){P=null;continue}
let tcount=new Map,rep=0,internal=0,good=true,transEdges=[];
for(let f of F){let I=[...new Set(f.map(j=>owner[j]))];if(I.length===1){let i=I[0],local=f.map(j=>j-off[i]);if(!allpairs(local).some(e=>C[i].G.has(e))){good=false;break}internal++}
else if(I.length===4){let z=key(I);if(b>=5&&!macroF.has(z)){good=false;break}let count=(tcount.get(z)||0)+1;tcount.set(z,count);if(count>(b===4?2:1)){good=false;break}transEdges.push(edge(f[0],f[1]));}
else {let hit=false;comb(f.length,2,J=>{let a=f[J[0]],bb=f[J[1]],i=owner[a];if(i===owner[bb]&&TG[i].has(edge(a-off[i],bb-off[i])))hit=true});if(!hit){good=false;break}rep++}}
if(!good){P=null;continue}
for(let i=0;i<b;i++){let old=facets(C[i].P,4,false).map(key).sort().join(";"),nw=facets(parts[i],4,false).map(key).sort().join(";");ck(old===nw,"projective preservation");stats.localFacetPreservation++}
G=new Set;for(let i=0;i<b;i++)for(let g of [TG[i],C[i].G])for(let e of g){let [x,y]=e.split(",").map(Number);G.add(edge(x+off[i],y+off[i]))}
transEdges.forEach(e=>G.add(e));if(n===4)G.add(edge(0,1));for(let f of F){stats.graphCoverChecks++;ck(allpairs(f).some(e=>G.has(e)),"missing graph cover")}
stats.actualFacets+=F.length;stats.distinctTransversals+=transEdges.length;stats.mixedRepeated+=rep;stats.internalFacets+=internal;break;
}
ck(P&&G,"scale fail");return {P,G,depth,B,branch:b,scale:String(L)}
}
const shapes=[[[1,1,1],[1,1,1,1],1,1,1],[[1,1,1,1,1],[1,1,1,1,1],1,1,1],[[[1,1,1],[1,1,1]],[[1,1,1,1],[1,1,1,1]],1,1],[[[1,1,1,1],[1,1,1,1,1]],[[1,1,1],[1,1,1,1]],[[1,1],[1,1,1]],1],[[[[1,1],[1,1]],[1,1,1]],[[1,1,1],[1,1,1,1]],[1,1,1],1,1],[[1,1,1,1,1,1],[[1,1,1,1],[1,1,1,1,1]],1,1,1],[[[1,1,1,1],[1,1,1,1,1]],[1,1,1,1,1],[1,1,[1,1,1]],1]];
for(let shape of shapes){let V=make(shape);stats.trees++;let N=V.P.length,bound=3*N*V.depth+V.B/2+N;ck(V.G.size<=bound,"edge budget");stats.rows.push({N,depth:V.depth,B:V.B,edges:V.G.size,bound,rootScale:V.scale})}
console.log(JSON.stringify(stats,null,2));
