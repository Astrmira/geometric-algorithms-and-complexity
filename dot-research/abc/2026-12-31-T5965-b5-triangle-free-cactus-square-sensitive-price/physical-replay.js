'use strict';const assert=require('assert/strict'),H=require('crypto').createHash('sha256');
function alt(a,b,c,d){if(new Set([a,b,c,d]).size<4)return false;if(a>b)[a,b]=[b,a];return (a<c&&c<b)!==(a<d&&d<b);}
function cycles(R){let seen=new Set,F=[];for(let a=0;a<R.length;a++)for(let b of R[a])if(!seen.has(a+','+b)){let u=a,v=b,L=[];do{let key=u+','+v;assert(!seen.has(key));seen.add(key);L.push(u);let j=R[v].indexOf(u);assert(j>=0);[u,v]=[v,R[v][(j+R[v].length-1)%R[v].length]];}while(u!==a||v!==b);F.push(L);}assert.equal(R.length-R.reduce((s,x)=>s+x.length,0)/2+F.length,2);return F;}
function outer(F,n){return F.length===2*n&&F.every((a,j)=>a<2*n&&F[(j+1)%F.length]===(a<n?n+(a+n-1)%n:a-n));}
function addOp(R,op,n){let Fs=cycles(R),out=[];for(let F of Fs){if(outer(F,n))continue;for(let i=0;i<F.length;i++)if(F[i]===op.a){let js=op.b===null?[-1]:F.flatMap((v,j)=>v===op.b?[j]:[]);for(let j of js){let Q=R.map(r=>r.slice()),path=[op.a,...op.mid,...(op.b===null?[]:[op.b])];while(Q.length<=Math.max(...path))Q.push([]);let insert=(k,v)=>{let root=F[k],u=F[(k+F.length-1)%F.length],z=Q[root].indexOf(u);assert(z>=0);if(Q[root].includes(v))return false;Q[root].splice(z,0,v);return true;};if(!insert(i,path[1]))continue;if(j>=0&&!insert(j,path.at(-2)))continue;for(let l=1;l<path.length-(j>=0?1:0);l++){let v=path[l];assert(!Q[v].length);Q[v]=[path[l-1],...(l+1<path.length?[path[l+1]]:[])];}let F2=cycles(Q);assert(F2.some(f=>outer(f,n)));out.push(Q);}}}return out;}


function build(){let G={R:[[]],E:[]},blocks=[],children=[[]],closed=new Set;
function edge(a,b){let e=G.E.length;G.E.push([a,b]);G.R[a].push(b);G.R[b].push(a);return e;}
function add(v,len,cross=false){assert(!closed.has(v));assert(len===1||len>=4);assert(!cross||len===4);
let W=Array.from({length:len===1?1:len-1},()=>{let u=G.R.length;G.R.push([]);children.push([]);return u;});let V=[v,...W],E=[];
if(len===1)E.push(edge(v,W[0]));else for(let i=0;i<len;i++)E.push(edge(V[i],V[(i+1)%len]));if(cross){closed.add(W[0]);closed.add(W[2]);}
let B={V,E,cross};children[v].push(blocks.length);blocks.push(B);return B;}
function order(){function v(u){return children[u].flatMap(i=>b(blocks[i]));}function b(B){let {V,E,cross}=B;if(E.length===1)return[E[0],...v(V[1])];if(cross){assert(V[1]&&V[3]&&children[V[1]].length===0&&children[V[3]].length===0);return[E[0],E[2],...v(V[2]),E[1],E[3]];}let A=[];for(let i=0;i<E.length;i++){A.push(E[i]);if(i+1<E.length)A.push(...v(V[i+1]));}return A;}let O=v(0);assert.equal(new Set(O).size,G.E.length);return O;}
return{G,blocks,closed,add,order};}
function checkOrder(G,O,M,T){let m=G.E.length,pos=new Int32Array(m);O.forEach((e,i)=>pos[e]=i);let I=G.R.map(()=>[]);G.E.forEach(([a,b],i)=>{I[a].push(i);I[b].push(i);});let D=[];for(let v=0;v<I.length;v++)for(let i=0;i<I[v].length;i++)for(let j=i+1;j<I[v].length;j++)D.push([I[v][i],I[v][j],v]);
for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++)if(D[i][2]!==D[j][2]){T.starPairs++;if(alt(pos[D[i][0]],pos[D[i][1]],pos[D[j][0]],pos[D[j][1]])){assert(M.some(B=>[...D[i].slice(0,2),...D[j].slice(0,2)].every(e=>B.E.includes(e))));assert.equal(G.R[D[i][2]].length,2);assert.equal(G.R[D[j][2]].length,2);T.crossings++;}}}
function capMatch(G,blocks,cap,banned){let B=Array.from({length:G.R.length},()=>[]);for(let i=0;i<blocks.length;i++)for(let v of blocks[i].V)B[v].push(i);let memo=new Map;
function Vdp(v,parent,used){let key=v+','+parent+','+used;if(memo.has(key))return memo.get(key);let child=B[v].filter(b=>b!==parent),best={score:-Infinity,E:[]};function rec(i,busy,E,score){if(i===child.length){if(score>best.score)best={score,E:E.slice()};return;}for(let x of Bdp(child[i],v)){if(busy+x.usedV>cap[v])continue;rec(i+1,busy+x.usedV,E.concat(x.E),score+x.score);}}rec(0,used,[],0);memo.set(key,best);return best;}
function Bdp(i,v){let block=blocks[i],out=Array.from({length:cap[v]+1},(_,k)=>({score:-Infinity,E:[],usedV:k})),L=block.E;for(let z=0;z<1<<L.length;z++){let used=new Map,M=[],ok=true;for(let j=0;j<L.length;j++)if(z>>j&1){if(banned.has(L[j])){ok=false;break;}let[a,b]=G.E[L[j]];for(let x of[a,b]){used.set(x,(used.get(x)||0)+1);if(used.get(x)>cap[x])ok=false;}if(!ok)break;M.push(L[j]);}if(!ok)continue;let score=M.length,E=M;for(let x of block.V)if(x!==v){let q=Vdp(x,i,used.get(x)||0);score+=q.score;E=E.concat(q.E);}let k=used.get(v)||0;if(score>out[k].score)out[k]={score,E,usedV:k};}return out.filter(x=>x.score>-Infinity);}
let r=Vdp(0,-1,0);assert.equal(r.score,r.E.length);let D=Array(G.R.length).fill(0);for(let e of r.E)for(let v of G.E[e])assert(++D[v]<=cap[v]);return r;}
function brute(G,cap,banned){let best=0,D=Array(G.R.length).fill(0);function f(i,c){if(c+G.E.length-i<=best)return;if(i===G.E.length){if(c>best)best=c;return;}let[a,b]=G.E[i];if(!banned.has(i)&&D[a]<cap[a]&&D[b]<cap[b]){D[a]++;D[b]++;f(i+1,c+1);D[a]--;D[b]--;}f(i+1,c);}f(0,0);return best;}
let LOCAL=new Map;
function localStar(d,sel,pre){let k=sel.length,x=pre.length,key=JSON.stringify([d,sel,pre]);if(LOCAL.has(key))return LOCAL.get(key);let N=2*d,c=Math.min(2,d-1);assert(k<=Math.max(0,c-x));
let R=Array.from({length:N},()=>[]);for(let i=0;i<d;i++){R[i]=[d+i,d+(i+d-1)%d];R[d+i]=[(i+1)%d,i];}
let ops=[],edge=(a,b)=>ops.push({a,b,mid:[]}),next=N,pair=()=>{let p=next;next+=2;return[p,p+1]};
if(d===2&&x===1){}
else if(d===2&&k===1)edge(0,1);
else if(d===3&&k===2){edge(0,1);edge(1,2);edge(0,2);}
else if(d===3&&x===1&&k===1){for(let f of pre[0])edge(sel[0],f);}
else{
let groups=pre.map(A=>({e:A[0],f:A[1],sel:false}));for(let {e,f}of groups){assert.equal(sel.includes(e)||sel.includes(f),false);assert((e-f+d)%d===1||(f-e+d)%d===1);}
function assign(i){if(i===k)return true;let e=sel[i];for(let f of [(e+1)%d,(e+d-1)%d])if(!sel.includes(f)&&!groups.some(G=>G.e===f||G.f===f)){groups.push({e,f,sel:true});if(assign(i+1))return true;groups.pop();}return false;}assert(assign(0));
let L=Array.from({length:d},(_,i)=>i).filter(i=>!groups.some(G=>G.f===i)),G=new Map(groups.map(G=>[G.e,G]));let end=groups.filter(G=>G.sel).map(G=>G.e).concat(groups.filter(G=>!G.sel).map(G=>G.e));let s=end.length?end[0]:0,t=end.length>=2?end[1]:L.find(z=>z!==s);assert(s!==t&&L.length>=2);
let a=L.indexOf(s),cyc=L.slice(a).concat(L.slice(0,a)),j=cyc.indexOf(t),A=cyc.slice(1,j),B=cyc.slice(j+1).reverse(),order=[s,...A,...B,t],P=[];
for(let i=0;i<order.length-1;i++)P.push(...pair());ops.push({a:s,b:t,mid:P});
for(let i=1;i<order.length-1;i++){let e=order[i],h1=P[2*i-1],h2=P[2*i],g=G.get(e);if(g){assert(!g.sel);let [p,q]=pair();ops.push({a:e,b:h1,mid:[p,q]});edge(q,h2);edge(g.f,p);}else{edge(e,h1);edge(e,h2);}}
for(let e of [s,t]){let g=G.get(e);if(g){let h=e===s?P[0]:P.at(-1);if(g.sel)edge(e,g.f);edge(g.f,h);}}
}
function dfs(Q,i){if(i===ops.length)return Q;for(let X of addOp(Q,ops[i],d)){let v=dfs(X,i+1);if(v)return v;}return null;}
let Q=dfs(R,0);assert(Q,'no local star '+key);assert.equal((Q.length-N)/2,d-1-Math.min(c,x)-k);LOCAL.set(key,Q);return Q;}
function actualPrice(G,O,M,F,T){let n=O.length,N=2*n,pos=new Int32Array(n);O.forEach((e,i)=>pos[e]=i);let selected=O.filter(e=>F.has(e)),I=new Map(selected.map((e,j)=>[e,j])),R=Array.from({length:N+2*(selected.length+M.length)},()=>[]),bundles=Array.from({length:n},()=>[]),next=R.length,D=Array.from({length:n},()=>new Set());let term=i=>F.has(O[i])?N+2*I.get(O[i])+1:i;
let membership=Array.from({length:G.R.length},()=>[]);
for(let g=0;g<M.length;g++){let B=M[g],p=N+2*(selected.length+g),q=p+1,L=B.E.map(e=>pos[e]),A=[L[0],L[2]],C=[L[1],L[3]],S=[...L].sort((a,b)=>a-b);function order(A){if((S.indexOf(A[1])-S.indexOf(A[0])+4)%4!==1)A.reverse();assert((S.indexOf(A[1])-S.indexOf(A[0])+4)%4===1);return A;}order(A);order(C);R[p]=[q,...A];R[q]=[p,...C];for(let i=0;i<4;i++){let root=L[i],off=L.filter(z=>z!==root).map(z=>(z-root+n)%n);bundles[root].push({a:Math.min(...off),b:Math.max(...off),C:[i%2?q:p],square:true});}
for(let v of B.V)membership[v].push(B.E.filter(e=>G.E[e].includes(v)));
}
for(let v=0;v<G.R.length;v++){let A=G.E.flatMap((e,j)=>e.includes(v)?[pos[j]]:[]).sort((a,b)=>a-b),d=A.length;for(let a of A)for(let b of A)if(a!==b)D[a].add(b);if(d<2)continue;let sel=A.flatMap((i,j)=>F.has(O[i])?[j]:[]),pre=membership[v].map(L=>L.map(e=>A.indexOf(pos[e])).sort((a,b)=>a-b)),Q=localStar(d,sel,pre),map=z=>z<d?term(A[z]):next+z-2*d;
T.maxPre=Math.max(T.maxPre,pre.length);
for(let i=0;i<d;i++){let root=A[i],L=Q[i],j=L.indexOf(d+i),C=L.slice(j+1).concat(L.slice(0,j));assert.equal(C.pop(),d+(i+d-1)%d);if(!C.length)continue;let off=A.filter(z=>z!==root).map(z=>(z-root+n)%n);bundles[root].push({a:Math.min(...off),b:Math.max(...off),C:C.map(map)});}
for(let i=2*d;i<Q.length;i++)R.push(Q[i].map(map));next+=Q.length-2*d;}
for(let i=0;i<n;i++){let A=bundles[i].sort((a,b)=>a.a-b.a);for(let j=1;j<A.length;j++){assert(A[j-1].b<=A[j].a);if(A[j-1].b===A[j].a){assert(A[j-1].square||A[j].square);T.touch++;}}let L=A.flatMap(x=>x.C);if(!F.has(O[i]))R[i]=[n+i,...L,n+(i+n-1)%n];else{let p=N+2*I.get(O[i]),q=p+1;R[i]=[n+i,p,n+(i+n-1)%n];R[p]=[q,i];R[q]=[p,...L];}R[n+i]=[(i+1)%n,i];}
assert(cycles(R).some(f=>outer(f,n)));for(let r of R)assert.equal(new Set(r).size,r.length);let K=(R.length-N)/2,base=G.R.reduce((s,r,v)=>s+Math.max(0,r.length-1-Math.min(2,membership[v].length)),0);assert.equal(K,M.length+base-F.size);
let W=Array.from({length:n},(_,i)=>R[i].filter(z=>z>=N).map(z=>z-N)),edges=Array.from({length:2*K},()=>[]);for(let a=N;a<R.length;a++)for(let b of R[a])if(b>a&&(a-N>>1)!==(b-N>>1)){edges[(a-N)^1].push(b-N);edges[(b-N)^1].push(a-N);}
let tr=W.map(L=>{let S=new Set(L),Q=[...S];for(let j=0;j<Q.length;j++)for(let x of edges[Q[j]])if(!S.has(x)){S.add(x);Q.push(x);}assert(Q.every(x=>!S.has(x^1)));return S;});
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){assert.equal(W[i].some(x=>tr[j].has(x^1)),D[i].has(j));T.relations++;}
if(K<=16){let tr=Array.from({length:n},()=>[]);for(let z=0;z<1<<K;z++){let yes=x=>(z>>(x>>1)&1)===(x&1?0:1);if(edges.some((L,a)=>yes(a)&&L.some(b=>!yes(b))))continue;T.rows++;for(let i=0;i<n;i++)if(W[i].every(yes))tr[i].push(z);}for(let i=0;i<n;i++){assert(tr[i].length);for(let j=i+1;j<n;j++){assert.equal(!tr[i].some(z=>tr[j].includes(z)),D[i].has(j));T.fullRelations++;}}}
T.positive++;T.paid+=K;T.darts+=R.reduce((s,r)=>s+r.length,0);T.maxEdges=Math.max(T.maxEdges,n);T.squares+=M.length;T.selected+=F.size;H.update(JSON.stringify({E:G.E,O,M:M.map(B=>B.E),F:[...F],R}));return K;}
let T={positive:0,paid:0,darts:0,rows:0,relations:0,fullRelations:0,maxEdges:0,selected:0,brute:0,starPairs:0,crossings:0,squares:0,maxPre:0,touch:0,small:[]};
function test(B,record=false){let G=B.G,O=B.order(),M=B.blocks.filter(b=>b.cross),banned=new Set(M.flatMap(b=>b.E)),X=G.R.map((r,v)=>M.filter(b=>b.V.includes(v)).length),cap=G.R.map((r,v)=>Math.max(0,Math.min(2,r.length-1)-X[v]));checkOrder(G,O,M,T);let q=capMatch(G,B.blocks,cap,banned);if(G.E.length<=18){assert.equal(q.score,brute(G,cap,banned));T.brute++;}let K=actualPrice(G,O,M,new Set(q.E),T);if(record)T.small.push({E:G.E,O,M:M.map(B=>B.E),cost:K});}
for(let cross of [false,true]){let B=build();B.add(0,4,cross);test(B,true);for(let n=1;n<=8;n++){let B=build();for(let i=0;i<n;i++)B.add(0,4,cross);test(B,n<=3);}}
for(let z=1;z<=6;z++){let B=build();for(let i=0;i<z;i++){let C=B.add(0,4,true);B.add(C.V[2],1);B.add(C.V[2],1);}for(let i=0;i<z;i++)B.add(0,1);test(B,z<=2);}
let seed=779451;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}for(let i=0;i<180;i++){let B=build(),steps=3+rand(20),maxD=4+rand(8);for(let j=0;j<steps;j++){let V=B.G.R.flatMap((r,v)=>!B.closed.has(v)&&r.length<maxD?[v]:[]),v=V[rand(V.length)];if(B.G.R[v].length<=maxD-2&&rand(3)!==0){let z=rand(4);B.add(v,z<=1?4:5+rand(5),z===1);}else B.add(v,1);}test(B);}
console.log(JSON.stringify({T,localTypes:LOCAL.size,sha:H.digest('hex')}));