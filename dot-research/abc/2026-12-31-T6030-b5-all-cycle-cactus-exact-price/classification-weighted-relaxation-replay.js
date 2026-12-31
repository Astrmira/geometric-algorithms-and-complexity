'use strict';const assert=require('assert/strict'),H=require('crypto').createHash('sha256');
function alt(a,b,c,d){if(new Set([a,b,c,d]).size<4)return false;if(a>b)[a,b]=[b,a];return (a<c&&c<b)!==(a<d&&d<b);}
function cycles(R){let seen=new Set,F=[];for(let a=0;a<R.length;a++)for(let b of R[a])if(!seen.has(a+','+b)){let u=a,v=b,L=[];do{let key=u+','+v;assert(!seen.has(key));seen.add(key);L.push(u);let j=R[v].indexOf(u);assert(j>=0);[u,v]=[v,R[v][(j+R[v].length-1)%R[v].length]];}while(u!==a||v!==b);F.push(L);}assert.equal(R.length-R.reduce((s,x)=>s+x.length,0)/2+F.length,2);return F;}
function outer(F,n){return F.length===2*n&&F.every((a,j)=>a<2*n&&F[(j+1)%F.length]===(a<n?n+(a+n-1)%n:a-n));}
function addOp(R,op,n){let Fs=cycles(R),out=[];for(let F of Fs){if(outer(F,n))continue;for(let i=0;i<F.length;i++)if(F[i]===op.a){let js=op.b===null?[-1]:F.flatMap((v,j)=>v===op.b?[j]:[]);for(let j of js){let Q=R.map(r=>r.slice()),path=[op.a,...op.mid,...(op.b===null?[]:[op.b])];while(Q.length<=Math.max(...path))Q.push([]);let insert=(k,v)=>{let root=F[k],u=F[(k+F.length-1)%F.length],z=Q[root].indexOf(u);assert(z>=0);if(Q[root].includes(v))return false;Q[root].splice(z,0,v);return true;};if(!insert(i,path[1]))continue;if(j>=0&&!insert(j,path.at(-2)))continue;for(let l=1;l<path.length-(j>=0?1:0);l++){let v=path[l];assert(!Q[v].length);Q[v]=[path[l-1],...(l+1<path.length?[path[l+1]]:[])];}let F2=cycles(Q);assert(F2.some(f=>outer(f,n)));out.push(Q);}}}return out;}



function build(){let G={R:[[]],E:[]},blocks=[],children=[[]],closed=new Set;
function edge(a,b){let e=G.E.length;G.E.push([a,b]);G.R[a].push(b);G.R[b].push(a);return e;}
function add(v,len,mode=0){assert(!closed.has(v));assert(len===1||len>=3);assert(!mode||(len===3||len===4));
let W=Array.from({length:len===1?1:len-1},()=>{let u=G.R.length;G.R.push([]);children.push([]);return u;});let V=[v,...W],E=[];
if(len===1)E.push(edge(v,W[0]));else for(let i=0;i<len;i++)E.push(edge(V[i],V[(i+1)%len]));
if(len===4&&mode===1){closed.add(V[1]);closed.add(V[3]);}
if(len===3&&mode===1)closed.add(V[1]);
if(len===3&&mode===2)closed.add(V[2]);
let B={V,E,mode};children[v].push(blocks.length);blocks.push(B);return B;}
function order(){function v(u){return children[u].flatMap(i=>b(blocks[i]));}
function b(B){let {V,E,mode}=B;if(E.length===1)return[E[0],...v(V[1])];
if(E.length===4&&mode===1){assert(children[V[1]].length===0&&children[V[3]].length===0);return[E[0],E[2],...v(V[2]),E[1],E[3]];}
if(E.length===3&&mode===1){assert(children[V[1]].length===0);return[E[1],...v(V[2]),E[2],E[0]];}
if(E.length===3&&mode===2){assert(children[V[2]].length===0);return[E[0],E[1],...v(V[1]),E[2]];}
let A=[];for(let i=0;i<E.length;i++){A.push(E[i]);if(i+1<E.length)A.push(...v(V[i+1]));}return A;}let O=v(0);assert.equal(new Set(O).size,G.E.length);return O;}
return{G,blocks,closed,add,order};}
function marked(B,O,T){let G=B.G,pos=new Int32Array(O.length);O.forEach((e,i)=>pos[e]=i);let M=[];
for(let C of B.blocks){if(C.E.length===4){let L=C.E.map(e=>pos[e]),cross=alt(L[3],L[0],L[1],L[2])||alt(L[0],L[1],L[2],L[3]);assert.equal(cross,C.mode===1);if(cross)M.push({...C,type:4});}
if(C.E.length===3){let L=C.E.map(e=>pos[e]),A=[];for(let v of C.V){let [a,b]=C.E.filter(e=>G.E[e].includes(v)),c=C.E.find(e=>e!==a&&e!==b),Z=G.E.flatMap((e,i)=>e.includes(v)&&!C.E.includes(i)?[i]:[]);if(!Z.length)continue;let B1=Z.map(z=>alt(pos[a],pos[c],pos[b],pos[z])),B2=Z.map(z=>alt(pos[b],pos[c],pos[a],pos[z]));assert(B1.every(z=>z===B1[0])&&B2.every(z=>z===B2[0]));assert(!(B1[0]&&B2[0]));if(B1[0]||B2[0]){let gapLeg=B1[0]?a:b,other=gapLeg===a?b:a;A.push({v,a:gapLeg,b:other,c});}}
assert(A.length<=1);if(A.length){let z=A[0];assert.equal(z.v,C.mode===1?C.V[0]:C.V[1]);let B0=G.E[z.a].find(v=>v!==z.v);assert.equal(G.R[B0].length,2);M.push({...C,...z,type:3});}else assert.equal(C.mode,0);}
}
let D=[];for(let v=0;v<G.R.length;v++){let I=G.E.flatMap((e,j)=>e.includes(v)?[j]:[]);for(let i=0;i<I.length;i++)for(let j=i+1;j<I.length;j++)D.push([I[i],I[j],v]);}
for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++)if(D[i][2]!==D[j][2]){T.starPairs++;let a=D[i],b=D[j];if(alt(pos[a[0]],pos[a[1]],pos[b[0]],pos[b[1]])){let C=M.find(C=>C.type===4&&[...a.slice(0,2),...b.slice(0,2)].every(e=>C.E.includes(e))||C.type===3&&((a[2]===C.v&&b.slice(0,2).includes(C.a)&&b.slice(0,2).includes(C.c))||(b[2]===C.v&&a.slice(0,2).includes(C.a)&&a.slice(0,2).includes(C.c))));assert(C);T.crossings++;}}
return M;}
function capMatch(G,blocks,cap,banned){let B=Array.from({length:G.R.length},()=>[]);for(let i=0;i<blocks.length;i++)for(let v of blocks[i].V)B[v].push(i);let memo=new Map;
function Vdp(v,parent,used){let key=v+','+parent+','+used;if(memo.has(key))return memo.get(key);let child=B[v].filter(b=>b!==parent),best={score:-Infinity,E:[]};function rec(i,busy,E,score){if(i===child.length){if(score>best.score)best={score,E:E.slice()};return;}for(let x of Bdp(child[i],v)){if(busy+x.usedV>cap[v])continue;rec(i+1,busy+x.usedV,E.concat(x.E),score+x.score);}}rec(0,used,[],0);memo.set(key,best);return best;}
function Bdp(i,v){let block=blocks[i],out=Array.from({length:cap[v]+1},(_,k)=>({score:-Infinity,E:[],usedV:k})),L=block.E;for(let z=0;z<1<<L.length;z++){let used=new Map,M=[],ok=true;for(let j=0;j<L.length;j++)if(z>>j&1){if(banned.has(L[j])){ok=false;break;}let[a,b]=G.E[L[j]];for(let x of[a,b]){used.set(x,(used.get(x)||0)+1);if(used.get(x)>cap[x])ok=false;}if(!ok)break;M.push(L[j]);}if(!ok)continue;let score=M.length,E=M;for(let x of block.V)if(x!==v){let q=Vdp(x,i,used.get(x)||0);score+=q.score;E=E.concat(q.E);}let k=used.get(v)||0;if(score>out[k].score)out[k]={score,E,usedV:k};}return out.filter(x=>x.score>-Infinity);}
let r=Vdp(0,-1,0);assert.equal(r.score,r.E.length);let D=Array(G.R.length).fill(0);for(let e of r.E)for(let v of G.E[e])assert(++D[v]<=cap[v]);return r;}
function brute(G,cap,banned){let best=0,D=Array(G.R.length).fill(0);function f(i,c){if(c+G.E.length-i<=best)return;if(i===G.E.length){if(c>best)best=c;return;}let[a,b]=G.E[i];if(!banned.has(i)&&D[a]<cap[a]&&D[b]<cap[b]){D[a]++;D[b]++;f(i+1,c+1);D[a]--;D[b]--;}f(i+1,c);}f(0,0);return best;}


let T={stocks:0,bicliques:0,multi:0,ordinary:0,tri:0,square:0,maxActive:0,ports:[],relaxed:[],complete:0,capped:0,below:0};
function bit(x){return 1<<x;}function pc(x){let r=0;while(x){x&=x-1n;r++;}return r;}
function classify(B){let G=B.G,E=G.E,n=E.length;if(n>15)return;let D=E.map((e,i)=>E.reduce((m,f,j)=>i!==j&&e.some(v=>f.includes(v))?m|bit(j):m,0)),stars=G.R.map((r,v)=>E.reduce((m,e,i)=>e.includes(v)?m|bit(i):m,0)),full=(1<<n)-1,common=Array(1<<n).fill(full);T.stocks++;
for(let P=1;P<=full;P++){let b=P&-P,i=31-Math.clz32(b);common[P]=common[P^b]&D[i];for(let Q=common[P];Q;Q=(Q-1)&common[P]){if(P>=Q)continue;T.bicliques++;let A=stars.flatMap((s,v)=>(s&P)&&(s&Q)?[v]:[]);if(A.length<2)continue;T.multi++;T.maxActive=Math.max(T.maxActive,A.length);
if(A.length===2){let e=E.findIndex(x=>x.includes(A[0])&&x.includes(A[1]));assert(e>=0);let b=bit(e);assert((P|Q)&b);let sign=P&b?P:Q;for(let v of A)assert.equal(stars[v]&sign,b);T.ordinary++;}
else if(A.length===3){let C=B.blocks.find(C=>C.E.length===3&&C.V.every(v=>A.includes(v)));assert(C);let mask=C.E.reduce((m,e)=>m|bit(e),0);assert.equal((P|Q)&mask,mask);let p=P&mask,q=Q&mask;if(pc(BigInt(p))!==2)[p,q]=[q,p];assert.equal(pc(BigInt(p)),2);assert.equal(pc(BigInt(q)),1);let a=C.E.filter(e=>p&bit(e)),v=E[a[0]].find(v=>E[a[1]].includes(v));let pos=P&p?P:Q,neg=P&p?Q:P;assert.equal(pos,p);assert(neg&stars[v]&~mask);for(let w of A)if(w!==v)assert.equal((P|Q)&stars[w]&~mask,0);T.tri++;}
else{assert.equal(A.length,4);let C=B.blocks.find(C=>C.E.length===4&&C.V.every(v=>A.includes(v)));assert(C);let mask=C.E.reduce((m,e)=>m|bit(e),0);assert.equal((P|Q)&mask,mask);for(let v of A){assert.equal((P|Q)&stars[v]&~mask,0);assert(P&stars[v]&&Q&stars[v]);}T.square++;}}}
}
function weighted(B,maxNodes=300000){let G=B.G,O=B.order(),M=marked(B,O,{starPairs:0,crossings:0}),A=G.R.map((r,v)=>M.filter(C=>C.type===3&&C.v===v).length),Bv=G.R.map((r,v)=>M.filter(C=>C.V.includes(v)&&(C.type===4||C.v!==v)).length),cap=G.R.map((r,v)=>Math.max(0,r.length-2*A[v]-Bv[v]-1-Math.max(0,r.length-A[v]-3))),u=G.R.map((r,v)=>A[v]+Math.max(0,r.length-2*A[v]-Bv[v]-1,r.length-A[v]-3)),ban=new Set(M.flatMap(C=>C.E)),price=M.length+u.reduce((s,x)=>s+x,0)-brute(G,cap,ban),n=O.length,E=O.map(e=>G.E[e]),D=E.map((e,i)=>E.reduce((m,f,j)=>i!==j&&e.some(v=>f.includes(v))?m|bit(j):m,0)),pairs=[];
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(D[i]>>j&1)pairs.push([i,j]);let Req=pairs.map(e=>[e]);for(let i=0;i<pairs.length;i++)for(let j=i+1;j<pairs.length;j++){let[a,b]=pairs[i],[c,d]=pairs[j];if(alt(a,b,c,d))Req.push([pairs[i],pairs[j]]);}
if(!Req.length){assert.equal(price,0);return;}
let C=[],full=(1<<n)-1,common=Array(1<<n).fill(full);function interval(P,Q){for(let i=0;i<n;i++)if(Q>>i&1){let s=0;for(let j=1;j<n;j++){let z=(i+j)%n;if(!(D[i]>>z&1))continue;let yes=P>>z&1;if(yes){if(s===2)return false;s=1;}else if(s===1)s=2;}}return true;}
function cost(p,q){let L=[];for(let i=0;i<n;i++)if(p>>i&1)L.push(1);else if(q>>i&1)L.push(0);let t=L.filter((z,i)=>z!==L[(i+1)%L.length]).length;return t>=4?2:1;}
for(let p=1;p<=full;p++){let b=p&-p,i=31-Math.clz32(b);common[p]=common[p^b]&D[i];for(let q=common[p];q;q=(q-1)&common[p]){if(p>=q||!interval(p,q)||!interval(q,p))continue;let opp=(a,b)=>!!((p>>a&1)&&(q>>b&1)||(q>>a&1)&&(p>>b&1)),cov=0n;Req.forEach((L,k)=>{if(L.every(([a,b])=>opp(a,b)))cov|=1n<<BigInt(k);});C.push({p,q,cov,w:cost(p,q)});}}
let U=(1n<<BigInt(Req.length))-1n,compat=C.map(a=>C.map(b=>!((a.p&b.p)&&(a.p&b.q)&&(a.q&b.p)&&(a.q&b.q)))),byQ=Req.map((_,k)=>C.flatMap((c,i)=>c.cov>>BigInt(k)&1n?[i]:[]));let nodes=0;
function solve(k){let stack=[];function f(U,k,avail){if(++nodes>maxNodes)throw Error('cap');if(!U)return stack.slice();if(!k)return null;let goal=pc(U),max=0;for(let i of avail)max=Math.max(max,2*pc(C[i].cov&U)/C[i].w);if(max*k<2*goal)return null;let best=null;for(let q=0;q<Req.length;q++)if(U>>BigInt(q)&1n){let X=byQ[q].filter(i=>avail.has(i)&&C[i].w<=k);if(!X.length)return null;if(!best||X.length<best.length)best=X;}best.sort((a,b)=>pc(C[b].cov&U)/C[b].w-pc(C[a].cov&U)/C[a].w);let tried=new Set;for(let i of best){stack.push(i);let V=new Set([...avail].filter(j=>j!==i&&!tried.has(j)&&compat[i][j]&&(C[j].cov&(U&~C[i].cov))));let z=f(U&~C[i].cov,k-C[i].w,V);stack.pop();if(z)return z;tried.add(i);}return null;}return f(U,k,new Set(C.map((_,i)=>i)));}
let outcome={E:G.E,O,M:M.map(z=>[z.type,z.E,z.v??null]),price,req:Req.length,coords:C.length,weight2:C.filter(c=>c.w===2).length};try{let bad=solve(price-1);outcome.below=!!bad;if(bad){T.below++;outcome.bad=bad.map(i=>[C[i].p,C[i].q,C[i].w]);}else{let z=solve(price);assert(z,'relax cannot attain actual upper');outcome.answer=z.map(i=>[C[i].p,C[i].q,C[i].w]);T.complete++;}}catch(e){if(e.message!=='cap')throw e;outcome.capped=true;T.capped++;}outcome.nodes=nodes;T.relaxed.push(outcome);}
for(let k=0;k<=3;k++){let B=build();B.add(0,3);for(let i=1;i<=k;i++)B.add(0,3,i%2);classify(B);if(B.G.E.length<=9)weighted(B);}
for(let mode of [0,1,2]){let B=build();B.add(0,1);let C=B.add(0,3,mode);if(mode===2)B.add(C.V[1],1);B.add(C.V[mode===1?2:mode===2?1:2],1);classify(B);weighted(B);}
for(let i=0;i<4;i++){let B=build();B.add(0,1);B.add(0,4,i%2);let C=B.add(0,3,i<2?0:1);classify(B);weighted(B);}
let seed=465137;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}for(let i=0;i<100;i++){let B=build();B.add(0,1);let steps=2+rand(6);for(let j=0;j<steps;j++){let V=B.G.R.flatMap((r,v)=>!B.closed.has(v)?[v]:[]),v=V[rand(V.length)],z=rand(6),len=z<=2?3:z===3?4:1,mode=z<=2?z:z===3?rand(2):0;if(B.G.E.length+len+(mode===2?1:0)>12)break;let C=B.add(v,len,mode);if(mode===2)B.add(C.V[1],1);}classify(B);if(i<35&&B.G.E.length<=9)weighted(B);}
console.log(JSON.stringify(T));