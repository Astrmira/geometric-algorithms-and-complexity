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

let T={stocks:0,partialBicliques:0,activeMulti:0,ordinary:0,fullSquare:0,maxStars:0,physical:[],rows:0,relations:0};
function classify(B){let E=B.G.E,n=E.length;if(n>15)return;let D=E.map((e,i)=>E.reduce((m,f,j)=>i!==j&&e.some(v=>f.includes(v))?m|(1<<j):m,0)),stars=B.G.R.map((r,v)=>E.reduce((m,e,i)=>e.includes(v)?m|(1<<i):m,0)),M=B.blocks.filter(b=>b.E.length===4).map(b=>({b,mask:b.E.reduce((m,e)=>m|(1<<e),0)})),full=(1<<n)-1,common=Array(1<<n).fill(full);T.stocks++;
for(let P=1;P<=full;P++){let bit=P&-P,i=31-Math.clz32(bit);common[P]=common[P^bit]&D[i];for(let Q=common[P];Q;Q=(Q-1)&common[P]){if(P>=Q)continue;T.partialBicliques++;let A=stars.flatMap((s,v)=>(s&P)&&(s&Q)?[v]:[]);if(A.length<2)continue;T.activeMulti++;T.maxStars=Math.max(T.maxStars,A.length);if(A.length===4){let C=M.find(c=>c.b.V.every(v=>A.includes(v)));assert(C);assert.equal((P|Q)&C.mask,C.mask);for(let v of A){assert.equal((P|Q)&stars[v]&~C.mask,0);assert((P&stars[v])&&(Q&stars[v]));}T.fullSquare++;}else{assert.equal(A.length,2);let e=E.findIndex(x=>x.includes(A[0])&&x.includes(A[1]));assert(e>=0);let b=1<<e;assert((P|Q)&b);let sign=P&b?P:Q;for(let v of A)assert.equal(stars[v]&sign,b);T.ordinary++;}}}
}
function physical(n,ops,k,want,extra){let R=Array.from({length:2*n},()=>[]);for(let i=0;i<n;i++){R[i]=[n+i,n+(i+n-1)%n];R[n+i]=[(i+1)%n,i];}
function dfs(Q,i){if(i===ops.length)return Q;for(let X of addOp(Q,ops[i],n)){let r=dfs(X,i+1);if(r)return r;}return null;}
let Q=dfs(R,0);assert(Q);assert.equal(Q.length,2*n+2*k);assert(cycles(Q).some(f=>outer(f,n)));let W=Q.slice(0,n).map(A=>A.filter(z=>z>=2*n).map(z=>z-2*n)),C=[];for(let a=2*n;a<Q.length;a++)for(let b of Q[a])if(b>a&&(a-2*n>>1)!==(b-2*n>>1))C.push([a-2*n,b-2*n]);let rows=[],trace=W.map(()=>[]);for(let z=0;z<1<<k;z++){let yes=h=>(z>>(h>>1)&1)===(h&1?0:1);if(C.some(([a,b])=>!yes(a)&&!yes(b)))continue;rows.push(z);T.rows++;for(let i=0;i<n;i++)if(W[i].every(yes))trace[i].push(z);}for(let i=0;i<n;i++){assert(trace[i].length);for(let j=i+1;j<n;j++){assert.equal(!trace[i].some(z=>trace[j].includes(z)),want(i,j));T.relations++;}}
if(extra)extra(rows,trace);T.physical.push({R:Q,rows,trace,C});H.update(JSON.stringify({Q,rows,trace,C}));}
physical(4,[{a:0,b:1,mid:[8,9]},{a:2,b:9,mid:[10]},{a:10,b:3,mid:[11]},{a:11,b:8,mid:[]}],2,(i,j)=>(j-i)%2===1,(rows,tr)=>{assert.deepEqual(rows,[0,3]);assert.deepEqual(tr,[[3],[0],[3],[0]]);});
physical(4,[{a:0,b:3,mid:[8,9]},{a:1,b:8,mid:[]},{a:2,b:9,mid:[]}],1,(i,j)=>(i<2)!==(j<2),(rows,tr)=>{assert.deepEqual(rows,[0,1]);assert.deepEqual(tr,[[1],[1],[0],[0]]);});
for(let r=1;r<=3;r++){let B=build();for(let i=0;i<r;i++)B.add(0,4,i%2===0);classify(B);}
for(let l=4;l<=8;l++){let B=build(),C=B.add(0,l);B.add(0,1);B.add(C.V[2],1);classify(B);B.add(0,4);classify(B);}
let seed=973151;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}for(let i=0;i<140;i++){let B=build(),steps=2+rand(7);for(let j=0;j<steps;j++){let v=rand(B.G.R.length),l=rand(3)===0?4+rand(3):1;if(B.G.E.length+l>15)break;B.add(v,l);}if(B.G.E.length)classify(B);}
console.log(JSON.stringify({T,sha:H.digest('hex')}));