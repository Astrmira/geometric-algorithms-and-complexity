
"use strict";
function ck(x,m=""){if(!x)throw Error(m)}
function det(A){let a=A.map(r=>r.map(BigInt)),n=a.length,s=1n,p0=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&!a[j][i])j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];s=-s}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/p0;for(let j=i+1;j<n;j++)a[j][i]=0n;p0=p}return s*a[n-1][n-1]}
function comb(A,k){let out=[];function rec(i,b){if(b.length===k){out.push(b.slice());return}for(let j=i;j<=A.length-k+b.length;j++){b.push(A[j]);rec(j+1,b);b.pop()}}rec(0,[]);return out}
function range(n){return Array.from({length:n},(_,i)=>i)}
function sign(z){return z<0n?-1:z>0n?1:0}
function key(a){return a.join(",")}
function parity(x){return x%2?-1:1}

function facetCatalog(H,d){let n=H.length,all=range(n),B=comb(all,d+1),C=new Map(),ct=0;for(let I of B){let s=sign(det(I.map(i=>H[i])));ck(s!==0,"not GP");C.set(key(I),s);ct++}let F=[],tests=0;for(let I of comb(all,d)){let sg=0,good=true;for(let j of all)if(!I.includes(j)){let J=I.concat(j).sort((a,b)=>a-b),z=C.get(key(J))*parity(I.filter(x=>x>j).length);tests++;if(sg&&sg!==z)good=false;else sg=z}if(good)F.push(I)}return {F,ct,tests}}

function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
function sub(a,b){return a.map((x,i)=>x-b[i])}
function neg(a){return a.map(x=>-x)}
function abs(x){return x<0n?-x:x}
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function norm(a){let g=a.reduce((s,x)=>gcd(s,x),0n);return a.map(x=>x/g)}
function perp(r){return [r[1],-r[0]]}
function det2(a,b){return a[0]*b[1]-a[1]*b[0]}
function lin(W,c){return W[0].map((x,i)=>c[0]*x+c[1]*W[1][i])}

function cr(a,b,c){return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])}
function hull(P){let ids=range(P.length).sort((i,j)=>P[i][0]<P[j][0]?-1:P[i][0]>P[j][0]?1:P[i][1]<P[j][1]?-1:1);let low=[],up=[];for(let i of ids){while(low.length>1&&cr(P[low.at(-2)],P[low.at(-1)],P[i])<=0n)low.pop();low.push(i)}for(let i of ids.slice().reverse()){while(up.length>1&&cr(P[up.at(-2)],P[up.at(-1)],P[i])<=0n)up.pop();up.push(i)}return low.slice(0,-1).concat(up.slice(0,-1))}
function hhalf(a){return a[1]>0n||a[1]===0n&&a[0]>=0n?0:1}
function polar(a,b){let h=hhalf(a)-hhalf(b);if(h)return h;let c=det2(a,b);return c>0n?-1:c<0n?1:0}
function uniq(A){let M=new Map;for(let a of A){let b=norm(a);M.set(key(b),b)}return [...M.values()].sort(polar)}
function maxIds(P,a){let H=P.map(p=>dot(p,a)),m=H.reduce((s,x)=>x>s?x:s,H[0]);return range(P.length).filter(i=>H[i]===m)}
function fan(P){for(let I of comb(range(P.length),3))ck(cr(...I.map(i=>P[i]))!==0n,"no3");let V=hull(P),N=V.map((i,j)=>{let a=P[i],b=P[V[(j+1)%V.length]];return norm([b[1]-a[1],a[0]-b[0]])}),R=V.map((i,j)=>norm([N[j][0]+N[(j+V.length-1)%V.length][0],N[j][1]+N[(j+V.length-1)%V.length][1]]));for(let j of range(V.length))ck(maxIds(P,R[j]).length===1&&maxIds(P,R[j])[0]===V[j]);return {V,N,R}}
function cutCandidates(A){let S=uniq(A);return S.map((v,i)=>{let w=S[(i+1)%S.length],z=[v[0]+w[0],v[1]+w[1]];ck(z.some(x=>x!==0n),"cut gap");return norm(z)})}
function inArc(a,b,x){if(polar(a,b)<0)return polar(a,x)<0&&polar(x,b)<0;return polar(a,x)<0||polar(x,b)<0}
function box(P,G){let C=cutCandidates(G[0].N.concat(G[1].N,G[0].R,G[1].R)),answer=null;for(let a of C)for(let b of C){if(polar(a,b)===0)continue;let c0=G[0].R.filter(v=>inArc(a,b,v)).length,c1=G[1].R.filter(v=>!inArc(a,b,v)).length;if(c0<Math.floor(G[0].V.length/2)||G[0].V.length-c0<Math.floor(G[0].V.length/2)||c1<Math.floor(G[1].V.length/2))continue;let boxes=[0,1].map(j=>{let g=G[j],ca=maxIds(P[j],a),cb=maxIds(P[j],b);let r=range(P[j].length).filter(k=>!g.V.includes(k));for(let i of range(g.V.length)){let k=g.V[i],inside=inArc(a,b,g.R[i]);if((j===0?inside:!inside)&&!ca.includes(k)&&!cb.includes(k))r.push(k)}return r.sort((a,b)=>a-b)});if(!answer||Math.min(boxes[0].length,boxes[1].length)>Math.min(answer.boxes[0].length,answer.boxes[1].length))answer={a:a.map(String),b:b.map(String),boxes}}
ck(answer!==null);return answer}
function testQuad(P,q=1000n){P=P.map(G=>G.map(x=>x.map(BigInt)));let G=P.map(fan),allN=G.flatMap(g=>g.N);ck(uniq(allN).length===allN.length,"distinct fan rays");let candidate=0,roots=new Map(),F=[],cnt={tuples:0,rankCases:0,strictComparisons:0};let macro=[[0n,0n],[1n,0n],[1n,1n],[0n,1n]],H=[],start=[];for(let i=0;i<4;i++){start.push(H.length);for(let p of P[i])H.push([q,q*macro[i][0],q*macro[i][1],...p])}
for(let a of range(P[0].length))for(let b of range(P[1].length))for(let c of range(P[2].length))for(let d of range(P[3].length)){let idx=[a,b,c,d],r=[1n,-1n,1n,-1n],z=[0n,0n];for(let i=0;i<4;i++)for(let j=0;j<2;j++)z[j]+=r[i]*P[i][idx[i]][j];ck(z.some(x=>x!==0n),"no zero combo");cnt.tuples++;let dirs=[perp(z),neg(perp(z))].filter(w=>idx.every((k,i)=>maxIds(P[i],w).includes(k)));if(dirs.length)candidate++;
let K=idx.map((x,i)=>x+start[i]),sg=0,good=true;for(let j of range(H.length))if(!K.includes(j)){let v=sign(det(K.concat(j).map(i=>H[i])));cnt.strictComparisons++;if(!v||sg&&sg!==v)good=false;else sg=v}if(good){ck(dirs.length>0,"candidate necessary");F.push(idx);cnt.rankCases++;for(let w of dirs)roots.set(key(norm(w)),norm(w).map(String))}}
let B=box(P,G);ck(F.every(I=>!B.boxes.every((S,i)=>S.includes(I[i]))),"selected product excludes all strict");
for(let a of [0,1])ck(B.boxes[a].length>=Math.floor(P[a].length/2)-2);
return {P:P.map(g=>g.map(r=>r.map(String))),q:String(q),hull:G.map(g=>g.V),breakpoints:allN.length,candidate,roots:[...roots.values()],facetCount:F.length,facets:F,box:B,cnt}}
let seed=330102;function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
function gen(){let R=[];for(let j=0;j<100;j++){let P=range(4).map(i=>range(9).map(k=>[(rnd()%1009)-504+(i%2?100:0),(rnd()%1009)-504]));try{let r=testQuad(P);if(r.facetCount>0){R.push(r);if(R.length===3)break}}catch(e){}}return R}

const P=JSON.parse(require("fs").readFileSync(process.argv[2]||"banks.json","utf8"));console.log(JSON.stringify(P.map(x=>testQuad(x)),null,2));
