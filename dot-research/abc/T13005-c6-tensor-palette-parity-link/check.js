
// Exact combinatorial controls for the C6 four-row tensor palette obstruction.
function assert(ok,msg){if(!ok)throw Error(msg)}
function perms(a){if(!a.length)return [[]];return a.flatMap(j=>perms(a.filter(k=>k!==j)).map(p=>[j,...p]))}
function parity(p){let t=0;for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++)t^=+(p[i]>p[j]);return t}
function pc(x){let z=0;while(x){z+=x&1;x>>>=1}return z}
const S=perms([0,1,2,3]),E=S.filter(p=>!parity(p)),O=S.filter(parity)
let fiberCases={all:0,big:0,mixedThree:0,uniformThree:0,powerBounds:0}
const S3=perms([0,1,2]);for(let m=0;m<64;m++){let P=S3.filter((_,i)=>m>>i&1),s=P.length;
 let marg=[0,1,2].map(i=>new Set(P.map(p=>p[i])).size);fiberCases.all++;
 if(s>=4){assert(s**7>2*(3*3**7-6),"big power");fiberCases.big++;fiberCases.powerBounds++}
 if(s===3){let mixed=new Set(P.map(parity)).size>1;if(mixed){assert(marg.filter(k=>k<=2).length>=2,"mixed support");assert(3**7>2*(3*(2*2**7)-6),"mixed power");fiberCases.mixedThree++;fiberCases.powerBounds++}
 else{assert(marg.every(k=>k===3),"A3 marg");fiberCases.uniformThree++}}
}
const edge=(x,y)=>x<y?x+":"+y:y+":"+x
const id=(p,q)=>3*p+q
let G=new Set(),tri=new Set();
for(const p of S3){const v=[0,1,2].map(i=>id(i,p[i]));tri.add(v.sort((a,b)=>a-b).join(":"));for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)G.add(edge(v[i],v[j]))}
for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)assert(G.has(edge(i,j))===(Math.floor(i/3)!==Math.floor(j/3)&&i%3!==j%3),"K3xK3")
let t=0;for(let a=0;a<9;a++)for(let b=a+1;b<9;b++)for(let c=b+1;c<9;c++)if(G.has(edge(a,b))&&G.has(edge(a,c))&&G.has(edge(b,c)))t++
assert(t===6&&G.size===18,"full graph count")
const planarFaces=2-9+18,perimeterMin=3*t+4*(planarFaces-t);assert(perimeterMin>2*G.size,"Euler obstruction")
let transK44=new Set();const A=[[0,1,2,3],[0,1,3,2]],B=[[0,1,2,3],[0,3,2,1]] // root row0, fixed other row1 or2
let U=new Set(),V=new Set();for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let c=0;c<2;c++)for(let d=0;d<2;d++){
 const cols=[A[a],A[b],B[c],B[d]],u=cols.map(p=>p[1]).join(""),v=cols.map(p=>p[2]).join("");U.add(u);V.add(v);transK44.add(edge(u,v))
}
assert(U.size===4&&V.size===4&&transK44.size===16&&Array.from(U).every(u=>!V.has(u)),"K44")
function diff(a,b){return a.map((_,i)=>a.indexOf(b[i]))}
const M=E.map(e=>O.reduce((m,o,j)=>{const r=diff(e,o),s=r.map((v,i)=>v===i?-1:i).filter(i=>i>=0);return s.length===2&&String(s)!=="0,1"&&String(s)!=="2,3"?m|1<<j:m},0))
assert(M.every(x=>pc(x)===4),"forbidden degree")
let best=0,attain=0,eligible=0,overlap=[0,0,0];
for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){const c=pc(M[i]&M[j]);assert(c<=2,"overlap");overlap[c]++}
for(let a=1;a<4096;a++){let N=0;for(let i=0;i<12;i++)if(a>>i&1)N|=M[i];if(N===4095)continue;eligible++;const b=12-pc(N),s=pc(a)+b;if(s>best){best=s;attain=0}if(s===best)attain++}
assert(best===9,"mixed bound")
const mul=[[0,0,0,0],[0,1,2,3],[0,2,3,1],[0,3,1,2]], affine=new Set();
for(let a=1;a<=3;a++)for(let b=0;b<=3;b++)affine.add([0,1,2,3].map(x=>mul[a][x]^b).join(""))
assert(affine.size===12&&E.every(p=>affine.has(p.join(""))),"A4=AGL(1,4)")
function dig(x,n){return Array.from({length:n},(_,j)=>(x>>(2*j))&3)}
function pack(a){return a.reduce((x,v,j)=>x|(v<<(2*j)),0)}
function scale(a,k){return a.map(x=>mul[k][x])}
let ag=[];
for(let n=1;n<=4;n++){const N=4**n,H=new Set();for(let i=0;i<N;i++)for(let d=1;d<N;d++){
 const A=dig(i,n),D=dig(d,n),L=[0,1,2,3].map(t=>pack(A.map((a,k)=>a^mul[t][D[k]]))).sort((a,b)=>a-b);H.add(L.join(":"))
}
 const pairs=new Map(),rootLinks=Array.from({length:N},()=>new Set());let siteCounts=Array(N).fill(0)
 for(const e of H){const v=e.split(":").map(Number);assert(v.length===4&&new Set(v).size===4,"line");for(let i=0;i<4;i++){siteCounts[v[i]]++;for(let j=0;j<4;j++)if(i!==j){assert(!rootLinks[v[i]].has(v[j]),"root triangle overlap");rootLinks[v[i]].add(v[j]);if(i<j)pairs.set(edge(v[i],v[j]),(pairs.get(edge(v[i],v[j]))||0)+1)}}}
 assert(H.size===N*(N-1)/12&&pairs.size===N*(N-1)/2&&Array.from(pairs.values()).every(x=>x===1),"pair design");
 assert(rootLinks.every(x=>x.size===N-1)&&siteCounts.every(x=>x===(N-1)/3),"root triples");ag.push({n,N,lines:H.size,pairs:pairs.size,rootNeighbors:siteCounts[0]*3})
}
let C=[1n],hj=[];for(let n=1;n<=100;n++){let B=Array(C.length+3).fill(0n);for(let i=0;i<C.length;i++)for(let j=0;j<4;j++)B[i+j]+=C[i];C=B;let a=C.reduce((x,y)=>x>y?x:y),tot=4n**BigInt(n);assert(C.reduce((x,y)=>x+y,0n)===tot,"count");assert(a===C[Math.floor(1.5*n)],"central max");if([1,2,3,4,8,16,32,64,100].includes(n))hj.push({n,total:String(tot),independentLayer:String(a)})}
console.log(JSON.stringify({fiberCases,fullPermutationLink:{vertices:9,edges:G.size,triangles:t,facesIfPlanar:planarFaces,perimeterMin,actualPerimeter:2*G.size},mixedTransposition:{vertices:U.size+V.size,edges:transK44.size},mixedPaletteBipartite:{forbiddenPairOverlapHistogram:overlap,eligible,maximum:best,maximizing:attain},ag,hj},null,2))
