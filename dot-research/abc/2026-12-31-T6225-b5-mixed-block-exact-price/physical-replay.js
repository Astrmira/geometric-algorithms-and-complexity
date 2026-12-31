'use strict';const assert=require('assert/strict'),H=require('crypto').createHash('sha256');
function alt(a,b,c,d){if(new Set([a,b,c,d]).size<4)return false;if(a>b)[a,b]=[b,a];return (a<c&&c<b)!==(a<d&&d<b);}
function cycles(R){let seen=new Set,F=[];for(let a=0;a<R.length;a++)for(let b of R[a])if(!seen.has(a+','+b)){let u=a,v=b,L=[];do{let key=u+','+v;assert(!seen.has(key));seen.add(key);L.push(u);let j=R[v].indexOf(u);assert(j>=0);[u,v]=[v,R[v][(j+R[v].length-1)%R[v].length]];}while(u!==a||v!==b);F.push(L);}assert.equal(R.length-R.reduce((s,x)=>s+x.length,0)/2+F.length,2);return F;}
function outer(F,n){return F.length===2*n&&F.every((a,j)=>a<2*n&&F[(j+1)%F.length]===(a<n?n+(a+n-1)%n:a-n));}
function addOp(R,op,n){let Fs=cycles(R),out=[];for(let F of Fs){if(outer(F,n))continue;for(let i=0;i<F.length;i++)if(F[i]===op.a){let js=op.b===null?[-1]:F.flatMap((v,j)=>v===op.b?[j]:[]);for(let j of js){let Q=R.map(r=>r.slice()),path=[op.a,...op.mid,...(op.b===null?[]:[op.b])];while(Q.length<=Math.max(...path))Q.push([]);let insert=(k,v)=>{let root=F[k],u=F[(k+F.length-1)%F.length],z=Q[root].indexOf(u);assert(z>=0);if(Q[root].includes(v))return false;Q[root].splice(z,0,v);return true;};if(!insert(i,path[1]))continue;if(j>=0&&!insert(j,path.at(-2)))continue;for(let l=1;l<path.length-(j>=0?1:0);l++){let v=path[l];assert(!Q[v].length);Q[v]=[path[l-1],...(l+1<path.length?[path[l+1]]:[])];}let F2=cycles(Q);assert(F2.some(f=>outer(f,n)));out.push(Q);}}}return out;}

function pop(m){let q=0;while(m){m&=m-1;q++;}return q;}
function pcost(B,S){if(B.kind==='K')return Math.max(0,B.V.length-1-Math.min(2,B.V.filter(v=>S.has(v)).length));let E=B.R.filter(([a,b])=>!S.has(a)&&!S.has(b)),V=B.V.filter(v=>!S.has(v)),min=1e6,T=[];for(let m=0;m<1<<V.length;m++)if(pop(m)<min){let F=new Set(V.filter((_,i)=>m>>i&1));if(E.every(([a,b])=>F.has(a)||F.has(b))){min=F.size;T=[...F];}}return {val:B.M.length+min,T};}
const cost=(C,S)=>C.kind==='K'?pcost(C,S):pcost(C,S).val;
function getBlocks(order,stock){let inv=new Map(order.map((v,i)=>[v,i]));return stock.map(C=>{let V=C.V.map(v=>inv.get(v)).sort((a,b)=>a-b),E=C.E.map(L=>L.map(v=>inv.get(v))),squares=(C.squares||[]).map(L=>L.map(v=>inv.get(v))),M=[],rm=new Set,edges=new Map;
for(let i=0;i<squares.length;i++){let L=squares[i];for(let j=0;j<4;j++){let a=L[j],b=L[(j+1)%4],key=Math.min(a,b)+','+Math.max(a,b);assert(!edges.has(key));edges.set(key,i);}}
let keys=E.map(([a,b])=>Math.min(a,b)+','+Math.max(a,b));
if(C.kind!=='K')for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(alt(...E[i],...E[j])){let s=edges.get(keys[i]);assert(s!==undefined&&s===edges.get(keys[j]));assert(!M.some(x=>x.s===s));M.push({s,C:squares[s],diag:[E[i],E[j]]});}
for(let {s}of M)for(let [e,j]of edges)if(j===s)rm.add(e);let R=E.filter((_,i)=>!rm.has(keys[i]));return{kind:C.kind,V,E,M,R};});}

function triDP(V,E,costs){let m=V.length,idx=new Map(V.map((v,i)=>[v,i])),R=E.map(L=>L.map(v=>idx.get(v))),key=(a,b)=>Math.min(a,b)+','+Math.max(a,b),real=new Set(R.map(L=>key(...L))),G=R.slice(),Gk=new Set(real);
for(let a=0;a<m;a++){let b=(a+1)%m,k=key(a,b);if(!Gk.has(k)){G.push([a,b]);Gk.add(k);}}
for(let a=0;a<m;a++)for(let b=a+2;b<m;b++){let k=key(a,b);if(!Gk.has(k)&&!G.some(([u,v])=>alt(a,b,u,v))){Gk.add(k);G.push([a,b]);}}
if(m>=3)assert.equal(Gk.size,2*m-3);
function f(a,b){let W=Array(4).fill(1e9);if(b===a+1){for(let x=0;x<2;x++)for(let y=0;y<2;y++)if(x||y||!real.has(key(a,b)))W[2*x+y]=0;return W;}let Cs=[];for(let c=a+1;c<b;c++)if(Gk.has(key(a,c))&&Gk.has(key(c,b)))Cs.push(c);assert.equal(Cs.length,1);let c=Cs[0],A=f(a,c),B=f(c,b);for(let x=0;x<2;x++)for(let y=0;y<2;y++)if(x||y||!real.has(key(a,b)))for(let z=0;z<2;z++)W[2*x+y]=Math.min(W[2*x+y],A[2*x+z]+B[2*z+y]+costs[c][z]);return W;}
if(m===1)return Math.min(...costs[0]);let A=f(0,m-1),b=1e9;for(let x=0;x<2;x++)for(let y=0;y<2;y++)b=Math.min(b,A[2*x+y]+costs[0][x]+costs[m-1][y]);return b;}
function fastBlock(C,ch,A,v,bit){if(C.kind==='K'){let D=[1e9,1e9,1e9];D[bit]=0;for(let i=0;i<ch.length;i++){let F=[1e9,1e9,1e9];for(let k=0;k<3;k++)for(let s=0;s<2;s++)F[Math.min(2,k+s)]=Math.min(F[Math.min(2,k+s)],D[k]+A[i][s].z);D=F;}return Math.min(...D.map((x,k)=>x+Math.max(0,C.V.length-1-k)));}
let W=C.V.map(w=>{if(w===v)return bit?[1e6,0]:[0,1];let j=ch.indexOf(w);return[A[j][0].z,Math.min(A[j][1].z,A[j][0].z+1)];});return C.M.length+triDP(C.V,C.R,W);}

function opt(n,B,T){let I=Array.from({length:n},()=>[]);for(let i=0;i<B.length;i++)for(let v of B[i].V)I[v].push(i);let seen=new Set,seenB=new Set;
function vdp(v,pa){assert(!seen.has(v));seen.add(v);let D=[{z:0,S:[]},{z:I[v].length>=2?1:1e6,S:[v]}];for(let i of I[v])if(i!==pa){assert(!seenB.has(i));seenB.add(i);let C=B[i],ch=C.V.filter(w=>w!==v),A=ch.map(w=>vdp(w,i));let Y=[];for(let bit=0;bit<2;bit++){let best=null;for(let m=0;m<1<<ch.length;m++){let X=new Set(bit?[v]:[]),z=0,S=[];for(let j=0;j<ch.length;j++){let x=m>>j&1;if(x)X.add(ch[j]);z+=A[j][x].z;S.push(...A[j][x].S);}z+=cost(C,X);if(!best||z<best.z)best={z,S};}assert.equal(fastBlock(C,ch,A,v,bit),best.z);T.fastDP++;Y.push(best);}D=D.map((a,j)=>({z:a.z+Y[j].z,S:a.S.concat(Y[j].S)}));}return D;}
let S=[],z=0;for(let v=0;v<n;v++)if(!seen.has(v)){let A=vdp(v,-1),a=A[0].z<=A[1].z?A[0]:A[1];S.push(...a.S);z+=a.z;}
assert.equal(seenB.size,B.length);let F=new Set(S),value=X=>X.size+B.reduce((s,C)=>s+cost(C,X),0);assert.equal(value(F),z);let cuts=I.flatMap((L,v)=>L.length>=2?[v]:[]);if(cuts.length<=13){let b=1e6;for(let m=0;m<1<<cuts.length;m++){let X=new Set(cuts.filter((_,i)=>m>>i&1));b=Math.min(b,value(X));}assert.equal(z,b);T.brute++;}
return{S:F,z,I};}
function rim(n){let R=Array.from({length:2*n},()=>[]);for(let i=0;i<n;i++){R[i]=[n+i,n+(i+n-1)%n];R[n+i]=[(i+1)%n,i];}return R;}
function clique(n,F,mode){ // n>=3; m=2 uses sparse module (same local price).
let R=rim(n),N=2*n,next=N,ops=[],S=[],snap=[],ports=new Map,pair=()=>{let p=next;next+=2;return[p,p+1]},edge=(a,b)=>ops.push({a,b,mid:[]});
for(let i=0;i<n;i++)if(F.has(i)){let [p,q]=pair();ports.set(i,[p,q]);ops.push({a:i,b:null,mid:[p,q]});S.push({v:q,sel:true});}else S.push({v:i,sel:false});
if(!F.size){let [p,q]=pair();ops.push({a:0,b:null,mid:[p,q]});S[0]={v:q,sel:true};}
snap.push({i:ops.length,X:S.map(z=>z.v)});
while(S.length>3){let k=S.filter(z=>z.sel).length,J=[];for(let j=0;j<S.length-1;j++){let a=S[j],b=S[j+1];if(!a.sel&&!b.sel)continue;if(k===2&&a.sel&&b.sel)continue;J.push(j);}assert(J.length);let j=J[mode%J.length],[a,b]=S.slice(j,j+2),[p,q]=pair();ops.push({a:a.v,b:b.v,mid:[p]});edge(a.v,b.v);ops.push({a:p,b:null,mid:[q]});S.splice(j,2,{v:q,sel:true});snap.push({i:ops.length,X:S.map(z=>z.v)});}
for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){let a=S[i],b=S[j];if(!a.sel&&!b.sel)ops.push({a:a.v,b:b.v,mid:pair()});else edge(a.v,b.v);}
function dfs(A,i){let h=snap.find(x=>x.i===i);if(h&&!cycles(A).some(f=>!outer(f,n)&&h.X.every(z=>f.includes(z))))return null;if(i===ops.length)return A;for(let B of addOp(A,ops[i],n)){let z=dfs(B,i+1);if(z)return z;}return null;}
R=dfs(R,0);assert(R);return{R,ports};}
function sparse(C,F){let n=C.V.length,V=C.V,idx=new Map(V.map((v,i)=>[v,i])),V0=V.map((_,i)=>i),Fc=new Set([...F].map(v=>idx.get(v))),c0=C.kind==='K'?{R:C.E,M:[],V}:C,Res=pcost({...c0,kind:'R'},F),T=Res.T.map(v=>idx.get(v)),K=[...Fc,...T],N=2*n,R=Array.from({length:N+2*K.length+2*c0.M.length},()=>[]),px=new Map(K.map((v,i)=>[v,[N+2*i,N+2*i+1]])),term=v=>px.has(v)?px.get(v)[1]:v,ports=Array.from({length:n},()=>[]);
for(let [aa,bb] of c0.R){let a=idx.get(aa),b=idx.get(bb);ports[a].push({dir:(b-a+n)%n,v:term(b)});ports[b].push({dir:(a-b+n)%n,v:term(a)});}
for(let i=0;i<c0.M.length;i++){let {C,diag}=c0.M[i];C=C.map(v=>idx.get(v));diag=diag.map(L=>L.map(v=>idx.get(v)));let p=N+2*(K.length+i),q=p+1,A=[C[0],C[2]],B=[C[1],C[3]],L=C.slice().sort((a,b)=>a-b);function cyclic(A){if((L.indexOf(A[1])-L.indexOf(A[0])+4)%4!==1)A.reverse();assert.equal((L.indexOf(A[1])-L.indexOf(A[0])+4)%4,1);}cyclic(A);cyclic(B);R[p]=[q,...A.map(term)];R[q]=[p,...B.map(term)];for(let a of [...A,...B]){let d=diag.find(z=>z.includes(a));assert(d);let b=d.find(v=>v!==a);ports[a].push({dir:(b-a+n)%n,v:A.includes(a)?p:q});}}
for(let i=0;i<n;i++){let Z=ports[i].sort((a,b)=>a.dir-b.dir);assert.equal(new Set(Z.map(z=>z.dir)).size,Z.length);if(px.has(i)){let [p,q]=px.get(i);R[i]=[n+i,p,n+(i+n-1)%n];R[p]=[q,i];R[q]=[p,...Z.map(z=>z.v)];}else R[i]=[n+i,...Z.map(z=>z.v),n+(i+n-1)%n];R[n+i]=[(i+1)%n,i];}
assert(cycles(R).some(f=>outer(f,n)));return{R,ports:new Map([...px].filter(([i])=>Fc.has(i)))};}
let T={physical:0,fastDP:0,maxN:0,maxB:0,cliqueB:0,noncrossB:0,crossB:0,crossed:0,shared2:0,paid:0,darts:0,relations:0,rows:0,fullRelations:0,brute:0,ports:0,maxInc:0,mixed:0},hh=require('crypto').createHash('sha256');
function run(order,stock,mode){let n=order.length,B=getBlocks(order,stock),{S,z,I}=opt(n,B,T),N=2*n,R=rim(n),pairs=new Map,next=N,fans=Array.from({length:n},()=>[]);let edgeList=[];for(let i=0;i<B.length;i++)for(let e of B[i].E)edgeList.push({i,e});for(let a of edgeList)for(let b of edgeList)if(a.i!==b.i)assert(!alt(...a.e,...b.e));
function pair(){let p=next;next+=2;R.push([],[]);return[p,p+1];}for(let v of S){let[p,q]=pair();pairs.set(v,[p,q]);R[v]=[n+v,p,n+(v+n-1)%n];R[p]=[q,v];}
// Local rotations are glued in the genuine angular block-sector order at a shared root.
for(let C of B){let m=C.V.length,F=new Set(C.V.filter(v=>S.has(v))),Fo=new Set(C.V.flatMap((v,i)=>F.has(v)?[i]:[])),Z=C.kind==='K'&&m>=3?clique(m,Fo,mode):sparse(C,F),A=Z.R,L=2*m,map=new Map;for(let i=0;i<m;i++)map.set(i,C.V[i]);for(let [i,[p,q]]of Z.ports){let [a,b]=pairs.get(C.V[i]);map.set(p,a);map.set(q,b);}
for(let p=L;p<A.length;p+=2)if(!map.has(p)){let[u,v]=pair();map.set(p,u);map.set(p+1,v);}
for(let p=L;p<A.length;p++)if(![...Z.ports.values()].flat().includes(p)){let u=map.get(p);R[u]=A[p].map(x=>{assert(map.has(x));return map.get(x);});}
for(let i=0;i<m;i++){let v=C.V[i],a=F.has(v)?Z.ports.get(i)[1]:i,anchor=F.has(v)?Z.ports.get(i)[0]:m+i,ar=A[a],j=ar.indexOf(anchor),L0=[];assert(j>=0);for(let k=1;k<ar.length;k++){let w=ar[(j+k)%ar.length];if(!F.has(v)&&w===m+(i+m-1)%m)break;assert(map.has(w));L0.push(map.get(w));}let d=C.V.filter(w=>w!==v).map(w=>(w-v+n)%n);fans[v].push({lo:Math.min(...d),hi:Math.max(...d),L:L0});}
if(C.kind==='K')T.cliqueB++;else if(C.M.length){T.crossB++;T.crossed+=C.M.length;for(let i=0;i<C.M.length;i++)for(let j=0;j<i;j++)if(C.M[i].C.filter(x=>C.M[j].C.includes(x)).length===2)T.shared2++;}else T.noncrossB++;}
for(let v=0;v<n;v++){let X=fans[v].sort((a,b)=>a.lo-b.lo);for(let i=1;i<X.length;i++)assert(X[i-1].hi<X[i].lo);let L=X.flatMap(z=>z.L);if(S.has(v)){let[p,q]=pairs.get(v);R[q]=[p,...L];}else R[v]=[n+v,...L,n+(v+n-1)%n];}
assert.equal((R.length-N)/2,z);assert(cycles(R).some(f=>outer(f,n)));let K=z,words=R.slice(0,n).map(L=>L.filter(v=>v>=N).map(v=>v-N)),A=Array.from({length:2*K},()=>[]);for(let i=N;i<R.length;i++)for(let j of R[i])if(j>i&&((i-N)>>1)!==((j-N)>>1)){A[(i-N)^1].push(j-N);A[(j-N)^1].push(i-N);}
let H0=Array.from({length:n},()=>new Set),check=(i,j)=>H0[i].has(j);for(let {e:[a,b]}of edgeList){H0[a].add(b);H0[b].add(a);}
let C=words.map(L=>{let U=new Set(L),X=[...U];for(let i=0;i<X.length;i++)for(let w of A[X[i]])if(!U.has(w)){U.add(w);X.push(w);}assert(X.every(w=>!U.has(w^1)));return U;});
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){assert.equal(words[i].some(w=>C[j].has(w^1)),check(i,j));T.relations++;}
if(K<=14){let row=words.map(()=>[]);for(let m=0;m<1<<K;m++){let yes=h=>(m>>(h>>1)&1)===(h&1?0:1);if(A.some((L,a)=>yes(a)&&L.some(b=>!yes(b))))continue;T.rows++;for(let i=0;i<n;i++)if(words[i].every(yes))row[i].push(m);}for(let i=0;i<n;i++){assert(row[i].length);for(let j=i+1;j<n;j++){assert.equal(!row[i].some(m=>row[j].includes(m)),check(i,j));T.fullRelations++;}}}
T.physical++;T.maxN=Math.max(T.maxN,n);T.maxB=Math.max(T.maxB,B.length);T.maxInc=Math.max(T.maxInc,...I.map(x=>x.length));T.paid+=K;T.darts+=R.reduce((s,L)=>s+L.length,0);T.ports+=S.size;if(new Set(B.map(C=>C.kind==='K'?'K':C.M.length?'cross':'plane')).size>=2)T.mixed++;hh.update(JSON.stringify({B,S:[...S],R}));}
let seed=783715;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
function template(kind,m){let V=Array.from({length:m},(_,i)=>i),E=[],squares=[];if(kind==='K'){for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)E.push([i,j]);}
else if(kind==='P'){for(let i=0;i<m;i++)E.push([i,(i+1)%m]);for(let i=2;i<m-1;i++)if(rnd(2))E.push([0,i]);}
else if(kind==='X'){V=[0,1,2,3];squares=[[0,2,1,3]];E=squares[0].map((a,i)=>[a,squares[0][(i+1)%4]]);}
else{assert(kind==='Y');V=[0,1,3,2,5,4];squares=[[0,1,2,3],[0,2,4,5]];for(let L of squares)for(let i=0;i<4;i++)E.push([L[i],L[(i+1)%4]]);}
return{V,E,squares,kind};}
function stock(kinds,mode){let n=0,order=[],B=[];for(let j=0;j<kinds.length;j++){let [kind,m]=kinds[j],C=template(kind,m),root=n?(mode===0?0:mode===1?rnd(n):rnd(5)?rnd(n):null):null;let a=mode===0?0:rnd(C.V.length),L=C.V.slice(a).concat(C.V.slice(0,a)),map=new Map;
for(let i=0;i<L.length;i++)map.set(L[i],i===0&&root!==null?root:n++);let V=L.map(v=>map.get(v)),p=root===null?order.length:order.indexOf(root)+rnd(2);order.splice(p,0,...V.filter(v=>v!==root));B.push({V,E:C.E.map(L=>L.map(v=>map.get(v))),squares:C.squares.map(L=>L.map(v=>map.get(v))),kind:C.kind});}while(order.length<3)order.push(n++);run(order,B,mode);}
let types=[['K',2],['K',3],['K',5],['P',5],['P',7],['X',4],['Y',6]];for(let a of types)for(let b of types)for(let mode=0;mode<2;mode++)stock([a,b],mode);
for(let i=0;i<72;i++)stock(Array.from({length:3+rnd(7)},()=>types[rnd(types.length)]),i%3);
for(let i=3;i<=7;i++)stock(Array.from({length:i},(_,j)=>j%2?['Y',6]:['K',5]),0);
console.log(JSON.stringify({...T,sha:hh.digest('hex')}));