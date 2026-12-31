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

let LOCAL=new Map;
function rim(d){let R=Array.from({length:2*d},()=>[]);for(let i=0;i<d;i++){R[i]=[d+i,d+(i+d-1)%d];R[d+i]=[(i+1)%d,i];}return R;}
function solveOps(d,ops,snap){let states=0;function dfs(Q,i){states++;let h=snap.find(x=>x.i===i);if(h&&!cycles(Q).some(f=>!outer(f,d)&&h.X.every(z=>f.includes(z))))return null;if(i===ops.length)return Q;for(let X of addOp(Q,ops[i],d)){let v=dfs(X,i+1);if(v)return v;}return null;}let Q=dfs(rim(d),0);assert(Q,'no op rotation '+JSON.stringify({d,ops,snap}));return Q;}
function local(d,sel,pre){let key=JSON.stringify([d,sel,pre]);if(LOCAL.has(key))return LOCAL.get(key);let N=2*d,k=sel.length,b=pre.length,m=d-b,ops=[],snap=[],next=N,pair=()=>{let p=next;next+=2;return[p,p+1]},edge=(a,b)=>ops.push({a,b,mid:[]});assert(d>=2);let G=pre.map(L=>({a:L[0],b:L[1],v:null,sel:false}));for(let {a,b}of G)assert((a-b+d)%d===1||(b-a+d)%d===1);let reps=Array.from({length:d},(_,i)=>i).filter(i=>!G.some(g=>g.b===i));let get=i=>G.find(g=>g.a===i),S=[];
assert.equal(reps.length,m);
if(m<=2){if(m===2){let [i,j]=reps,A=get(i)?[i,get(i).b]:[i],B=get(j)?[j,get(j).b]:[j];if(sel.includes(i)){for(let z of B)edge(i,z);}else if(sel.includes(j)){for(let z of A)edge(j,z);}else{let [p,q]=pair();ops.push({a:i,b:j,mid:[p,q]});if(A.length>1)edge(A[1],p);if(B.length>1)edge(B[1],q);}}}
else if(!k&&!b){let P=[];for(let i=0;i<d-1;i++)P.push(...pair());ops.push({a:0,b:d-1,mid:P});for(let i=1;i<d-1;i++){edge(i,P[2*i-1]);edge(i,P[2*i]);}}
else{
for(let i of reps){let g=get(i);if(g){let [p,q]=pair();ops.push({a:g.a,b:g.b,mid:[p]});ops.push({a:p,b:null,mid:[q]});S.push({v:q,sel:true});}else S.push({v:i,sel:sel.includes(i)});}
snap.push({i:ops.length,X:S.map(z=>z.v)});
while(S.length>3){let k=S.filter(z=>z.sel).length,J=[];for(let j=0;j<S.length-1;j++){let a=S[j],b=S[j+1];if(!a.sel&&!b.sel)continue;if(k===2&&a.sel&&b.sel)continue;J.push(j);}assert(J.length);let j=J[0],[a,b]=S.slice(j,j+2),[p,q]=pair();ops.push({a:a.v,b:b.v,mid:[p]});edge(a.v,b.v);ops.push({a:p,b:null,mid:[q]});S.splice(j,2,{v:q,sel:true});snap.push({i:ops.length,X:S.map(z=>z.v)});}
for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){let a=S[i],b=S[j];if(!a.sel&&!b.sel)ops.push({a:a.v,b:b.v,mid:pair()});else edge(a.v,b.v);}
}
let Q=solveOps(d,ops,snap);assert.equal((Q.length-N)/2,Math.max(0,d-b-1-k,d-3));LOCAL.set(key,Q);return Q;}
function triangle(a,b,c){let n=3,N=6,ops=[{a,b:c,mid:[6,7]},{a:b,b:6,mid:[]},{a,b,mid:[8,9]}],Q=solveOps(n,ops,[]);let gap=(a+1)%3===c?a:c;assert((gap+1)%3===(gap===a?c:a));let F=cycles(Q).find(f=>!outer(f,n)&&f.includes(7)&&f.includes(n+gap));assert(F);let j=F.indexOf(7),pred=F[(j+F.length-1)%F.length];return{Q,pred};}
function actual(G,O,M,F,T){let n=O.length,N=2*n,pos=new Int32Array(n);O.forEach((e,i)=>pos[e]=i);let selected=O.filter(e=>F.has(e)),I=new Map(selected.map((e,j)=>[e,j])),R=Array.from({length:N+2*selected.length},()=>[]),bundles=Array.from({length:n},()=>[]),D=Array.from({length:n},()=>new Set()),Apex=G.R.map(()=>[]),Pre=G.R.map(()=>[]),qInfo=new Map;
function append(k){let s=R.length;for(let i=0;i<k;i++)R.push([]);return s;}
function bundle(root,L,W,special){if(!W.length)return;let off=L.filter(z=>z!==root).map(z=>(z-root+n)%n);bundles[root].push({a:Math.min(...off),b:Math.max(...off),W,special});}
function ext(Q,d,i){let L=Q[i],j=L.indexOf(d+i),C=L.slice(j+1).concat(L.slice(0,j));assert.equal(C.pop(),d+(i+d-1)%d);return C;}
for(let C of M){let L=C.E.map(e=>pos[e]),S=L.slice().sort((a,b)=>a-b);if(C.type===4){let p=append(2),q=p+1,A=[L[0],L[2]],B=[L[1],L[3]];for(let V of [A,B]){if((S.indexOf(V[1])-S.indexOf(V[0])+4)%4!==1)V.reverse();assert((S.indexOf(V[1])-S.indexOf(V[0])+4)%4===1);}R[p]=[q,...A];R[q]=[p,...B];for(let i=0;i<4;i++)bundle(L[i],L,[i%2?q:p],true);for(let v of C.V)Pre[v].push(C.E.filter(e=>G.E[e].includes(v)));}
else{let u=append(4),a=S.indexOf(pos[C.a]),b=S.indexOf(pos[C.b]),c=S.indexOf(pos[C.c]),{Q,pred}=triangle(a,b,c),map=z=>z<3?S[z]:u+z-6;
for(let i=0;i<3;i++)bundle(S[i],S,ext(Q,3,i).map(map),true);for(let i=6;i<Q.length;i++)R[map(i)]=Q[i].map(map);Apex[C.v].push({...C,q:u+1});qInfo.set(u+1,map(pred));for(let v of C.V)if(v!==C.v)Pre[v].push(C.E.filter(e=>G.E[e].includes(v)));}
}
let used=G.R.map(()=>0);
for(let v=0;v<G.R.length;v++){let orig=G.E.flatMap((e,j)=>e.includes(v)?[pos[j]]:[]).sort((a,b)=>a-b),d=orig.length;for(let a of orig)for(let b of orig)if(a!==b)D[a].add(b);if(d<2)continue;
let a=Apex[v].length,b=Pre[v].length,A=orig.filter(i=>!Apex[v].some(C=>O[i]===C.b)),AP=new Map(Apex[v].map(C=>[pos[C.a],C.q])),Fsel=A.flatMap((i,j)=>F.has(O[i])?[j]:[]),sel=A.flatMap((i,j)=>F.has(O[i])||AP.has(i)?[j]:[]),pre=Pre[v].map(L=>L.map(e=>A.indexOf(pos[e])).sort((a,b)=>a-b));T.maxA=Math.max(T.maxA,a);T.maxB=Math.max(T.maxB,b);
assert(sel.length===a+Fsel.length&&A.length===d-a);used[v]=a;
if(A.length<=1){assert(!Fsel.length&&A.length===1);continue;}
let Q=local(A.length,sel,pre),u=append(Q.length-2*A.length),map=z=>z<A.length?(AP.has(A[z])?AP.get(A[z]):F.has(O[A[z]])?N+2*I.get(O[A[z]])+1:A[z]):u+z-2*A.length;
for(let i=0;i<A.length;i++){let root=A[i],W=ext(Q,A.length,i).map(map);if(AP.has(root)){let q=AP.get(root),pred=qInfo.get(q),j=R[q].indexOf(pred);assert(j>=0);R[q].splice(j,0,...W);}else bundle(root,orig,W,false);}
for(let i=2*A.length;i<Q.length;i++)R[map(i)]=Q[i].map(map);used[v]+=(Q.length-2*A.length)/2;assert.equal(used[v],a+Math.max(0,d-2*a-b-Fsel.length-1,d-a-3));}
for(let i=0;i<n;i++){let A=bundles[i].sort((a,b)=>a.a-b.a);for(let j=1;j<A.length;j++){assert(A[j-1].b<=A[j].a,'bad sectors '+JSON.stringify({root:i,A}));if(A[j-1].b===A[j].a)T.touch++;}let L=A.flatMap(z=>z.W);if(!F.has(O[i]))R[i]=[n+i,...L,n+(i+n-1)%n];else{let p=N+2*I.get(O[i]),q=p+1;R[i]=[n+i,p,n+(i+n-1)%n];R[p]=[q,i];R[q]=[p,...L];}R[n+i]=[(i+1)%n,i];}
assert(cycles(R).some(f=>outer(f,n)));for(let r of R)assert.equal(new Set(r).size,r.length);let K=(R.length-N)/2;assert.equal(K,M.length+used.reduce((s,x)=>s+x,0)+F.size);
let W=R.slice(0,n).map(L=>L.filter(z=>z>=N).map(z=>z-N)),E=Array.from({length:2*K},()=>[]);for(let a=N;a<R.length;a++)for(let b of R[a])if(b>a&&(a-N>>1)!==(b-N>>1)){E[(a-N)^1].push(b-N);E[(b-N)^1].push(a-N);}let tr=W.map(L=>{let S=new Set(L),Q=[...S];for(let j=0;j<Q.length;j++)for(let z of E[Q[j]])if(!S.has(z)){S.add(z);Q.push(z);}assert(Q.every(z=>!S.has(z^1)));return S;});for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){assert.equal(W[i].some(z=>tr[j].has(z^1)),D[i].has(j));T.relations++;}
if(K<=15){let tr=W.map(()=>[]);for(let z=0;z<1<<K;z++){let yes=h=>(z>>(h>>1)&1)===(h&1?0:1);if(E.some((L,a)=>yes(a)&&L.some(b=>!yes(b))))continue;T.rows++;for(let i=0;i<n;i++)if(W[i].every(yes))tr[i].push(z);}for(let i=0;i<n;i++){assert(tr[i].length);for(let j=i+1;j<n;j++){assert.equal(!tr[i].some(z=>tr[j].includes(z)),D[i].has(j));T.fullRelations++;}}}
T.stocks++;T.maxEdges=Math.max(T.maxEdges,n);T.paid+=K;T.darts+=R.reduce((s,L)=>s+L.length,0);T.tri+=M.filter(C=>C.type===3).length;T.sq+=M.filter(C=>C.type===4).length;T.selected+=F.size;H.update(JSON.stringify({E:G.E,O,M,F:[...F],R}));return K;}
let T={stocks:0,maxEdges:0,paid:0,darts:0,relations:0,rows:0,fullRelations:0,selected:0,starPairs:0,crossings:0,tri:0,sq:0,maxA:0,maxB:0,touch:0,brute:0,small:[]};
function test(B,record=false){let G=B.G,O=B.order(),M=marked(B,O,T),A=G.R.map((r,v)=>M.filter(C=>C.type===3&&C.v===v).length),Bv=G.R.map((r,v)=>M.filter(C=>C.V.includes(v)&&(C.type===4||C.v!==v)).length),cap=G.R.map((r,v)=>Math.max(0,r.length-2*A[v]-Bv[v]-1-Math.max(0,r.length-A[v]-3))),u=G.R.map((r,v)=>A[v]+Math.max(0,r.length-2*A[v]-Bv[v]-1,r.length-A[v]-3)),ban=new Set(M.flatMap(C=>C.E)),q=capMatch(G,B.blocks,cap,ban);if(G.E.length<=18){assert.equal(q.score,brute(G,cap,ban));T.brute++;}let K=actual(G,O,M,new Set(q.E),T);assert.equal(K,M.length+u.reduce((s,x)=>s+x,0)-q.score);if(record)T.small.push({E:G.E,O,M:M.map(C=>[C.type,C.E,C.v??null]),K});}
for(let r=2;r<=7;r++)for(let k=0;k<r;k++){let B=build();B.add(0,3,0);for(let i=1;i<r;i++)B.add(0,3,i<=k?1:0);test(B,r<=3);}
for(let z=1;z<=5;z++){let B=build();B.add(0,1);for(let i=0;i<z;i++){let C=B.add(0,3,1);B.add(C.V[2],4,1);B.add(C.V[2],1);let D=B.add(0,3,2);B.add(D.V[1],1);}test(B,z<=2);}
let seed=372415;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}for(let i=0;i<150;i++){let B=build();B.add(0,1);let steps=3+rand(20),maxD=4+rand(8);for(let j=0;j<steps;j++){let V=B.G.R.flatMap((r,v)=>!B.closed.has(v)&&r.length<maxD?[v]:[]),v=V[rand(V.length)];if(B.G.R[v].length<=maxD-2&&rand(3)!==0){let z=rand(7);if(z<=2){let D=B.add(v,3,z);if(z===2)B.add(D.V[1],1);}else if(z<=4)B.add(v,4,z-3);else B.add(v,5+rand(5));}else B.add(v,1);}test(B);}
console.log(JSON.stringify({T,localTypes:LOCAL.size,sha:H.digest('hex')}));