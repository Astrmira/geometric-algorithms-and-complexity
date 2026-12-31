'use strict';const assert=require('assert/strict'),H=require('crypto').createHash('sha256');
function alt(a,b,c,d){if(new Set([a,b,c,d]).size<4)return false;if(a>b)[a,b]=[b,a];return (a<c&&c<b)!==(a<d&&d<b);}
function cycles(R){let seen=new Set,F=[];for(let a=0;a<R.length;a++)for(let b of R[a])if(!seen.has(a+','+b)){let u=a,v=b,L=[];do{let key=u+','+v;assert(!seen.has(key));seen.add(key);L.push(u);let j=R[v].indexOf(u);assert(j>=0);[u,v]=[v,R[v][(j+R[v].length-1)%R[v].length]];}while(u!==a||v!==b);F.push(L);}assert.equal(R.length-R.reduce((s,x)=>s+x.length,0)/2+F.length,2);return F;}
function outer(F,n){return F.length===2*n&&F.every((a,j)=>a<2*n&&F[(j+1)%F.length]===(a<n?n+(a+n-1)%n:a-n));}
function addOp(R,op,n){let Fs=cycles(R),out=[];for(let F of Fs){if(outer(F,n))continue;for(let i=0;i<F.length;i++)if(F[i]===op.a){let js=op.b===null?[-1]:F.flatMap((v,j)=>v===op.b?[j]:[]);for(let j of js){let Q=R.map(r=>r.slice()),path=[op.a,...op.mid,...(op.b===null?[]:[op.b])];while(Q.length<=Math.max(...path))Q.push([]);let insert=(k,v)=>{let root=F[k],u=F[(k+F.length-1)%F.length],z=Q[root].indexOf(u);assert(z>=0);if(Q[root].includes(v))return false;Q[root].splice(z,0,v);return true;};if(!insert(i,path[1]))continue;if(j>=0&&!insert(j,path.at(-2)))continue;for(let l=1;l<path.length-(j>=0?1:0);l++){let v=path[l];assert(!Q[v].length);Q[v]=[path[l-1],...(l+1<path.length?[path[l+1]]:[])];}let F2=cycles(Q);assert(F2.some(f=>outer(f,n)));out.push(Q);}}}return out;}
function banks(R,n){let N=2*n,K=(R.length-N)/2,E=[],W=R.slice(0,n).map(L=>L.filter(x=>x>=N).map(x=>x-N));for(let a=N;a<R.length;a++)for(let b of R[a])if(b>a&&((a-N)>>1)!==((b-N)>>1))E.push([a-N,b-N]);let rows=[],sub=Array.from({length:n},()=>[]),mask=[];
for(let r=0;r<1<<K;r++){let yes=h=>(r>>(h>>1)&1)===(h&1?0:1);if(!E.every(([a,b])=>yes(a)||yes(b)))continue;rows.push(r);let m=0;for(let i=0;i<n;i++)if(W[i].every(yes)){sub[i].push(r);m|=1<<i;}mask.push(m);}
if(!rows.length||sub.some(L=>!L.length))return null;
let H=Array.from({length:n},()=>Array(n).fill(false)),force=sub.map(L=>new Set(Array.from({length:2*K},(_,h)=>h).filter(h=>L.every(r=>(r>>(h>>1)&1)===(h&1?0:1)))));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)H[a][b]=H[b][a]=R[a].includes(b)||!sub[a].some(r=>sub[b].includes(r));
let req=force;return{K,W,E,rows,sub,H,force,mask};}

const A=assert;
let seed=943273;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
function rim(n){let R=Array.from({length:2*n},()=>[]);for(let i=0;i<n;i++){R[i]=[n+i,n+(i+n-1)%n];R[n+i]=[(i+1)%n,i];}return R;}
let T={stocks:0,originalPaid:0,ports:0,wrappedPaid:0,originalDirect:0,transOne:0,transBoth:0,retainedDirect:0,relations:0,forwardRows:0,reverseRows:0,fullRotations:0,rejected:0,maxPorts:0,allOldSelected:0,zeroPrivate:0},hh=require('crypto').createHash('sha256');
function wrap(R,n,S){let N=2*n,P=R.map(L=>L.slice()),pm=new Map;for(let v of S){let p=P.length;P.push([],[]);pm.set(v,[p,p+1]);}
let q=v=>pm.has(v)?pm.get(v)[1]:v;let isRim=(a,b)=>a<n&&b>=n&&b<N||b<n&&a>=n&&a<N;
for(let a=0;a<R.length;a++){if(a>=n&&a<N)continue;let X=R[a].map(b=>isRim(a,b)?b:q(b));if(!S.has(a))P[a]=X;else{let[p,g]=pm.get(a),j=R[a].indexOf(n+a),B=R[a].slice(j+1).concat(R[a].slice(0,j)),k=B.indexOf(n+(a+n-1)%n);assert.equal(k,B.length-1);P[a]=[n+a,p,n+(a+n-1)%n];P[p]=[g,a];P[g]=[p,...B.slice(0,-1).map(q)];}}
A(P.length>=R.length);assert(cycles(P).some(f=>outer(f,n)));return{P,pm};}
function unwrap(P,n,pm,K){let N=2*n,R=Array.from({length:N+2*K},()=>[]),newToOld=new Map;for(let[v,[p,q]]of pm)newToOld.set(q,v);
const mp=v=>newToOld.has(v)?newToOld.get(v):v;
for(let a=0;a<R.length;a++){if(!pm.has(a))R[a]=P[a].map(mp);else{let[p,q]=pm.get(a),L=P[q],j=L.indexOf(p),B=L.slice(j+1).concat(L.slice(0,j));assert.equal(P[a].length,3);assert.equal(P[p].length,2);R[a]=[n+a,...B.map(mp),n+(a+n-1)%n];}}assert(cycles(R).some(f=>outer(f,n)));return R;}
function pop(x){let c=0;while(x){c++;x&=x-1;}return c;}
function test(R,n,S){let BK=banks(R,n);A(BK);let {P,pm}=wrap(R,n,S),NB=banks(P,n);A(NB);A.deepEqual(BK.H,NB.H);A.equal(NB.K,BK.K+S.size);A.deepEqual(unwrap(P,n,pm,BK.K),R);T.fullRotations++;
let direct0=0;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(R[a].includes(b)){direct0++;let k=Number(S.has(a))+Number(S.has(b));if(k===0){T.retainedDirect++;A(P[a].includes(b));}else if(k===1){T.transOne++;let v=S.has(a)?a:b,w=v===a?b:a;A(P[w].includes(pm.get(v)[1]));}else{T.transBoth++;A(P[pm.get(a)[1]].includes(pm.get(b)[1]));}}
for(let v of S){let[p,q]=pm.get(v);A.deepEqual(NB.W[v],[p-2*n]);A.equal(P[p].length,2);A(!P[v].some(w=>w<n));}
let K=BK.K,maskOld=(1<<K)-1;for(let J=0;J<1<<n;J++){if(n>8&&pop(J)>2)continue;let independent=true;for(let i=0;i<n;i++)if(J>>i&1)for(let j=i+1;j<n;j++)if((J>>j&1)&&BK.H[i][j])independent=false;if(!independent)continue;
let t=BK.mask.findIndex(m=>(m&J)===J);A(t>=0);let r=BK.rows[t];for(let[v,[p,q]]of pm)if(J>>v&1)r|=1<<((p-2*n)>>1);let j=NB.rows.indexOf(r);A(j>=0&&(NB.mask[j]&J)===J);T.forwardRows++;
let z=NB.mask.findIndex(m=>(m&J)===J);A(z>=0);let rr=NB.rows[z]&maskOld,k=BK.rows.indexOf(rr);A(k>=0&&(BK.mask[k]&J)===J);T.reverseRows++;}
T.stocks++;T.ports+=S.size;T.originalPaid+=K;T.wrappedPaid+=NB.K;T.originalDirect+=direct0;T.relations+=n*(n-1)/2;T.maxPorts=Math.max(T.maxPorts,S.size);if(S.size===n)T.allOldSelected++;if(K===0)T.zeroPrivate++;hh.update(JSON.stringify({R,S:[...S],P}));}
for(let z=0;z<350;z++){let n=4+rnd(7),k=rnd(6),R=rim(n),N=2*n;for(let j=0;j<k;j++){let L=Array.from({length:R.length},(_,v)=>v).filter(v=>v<n||v>=N),a=L[rnd(L.length)],p=R.length,X=addOp(R,{a,b:null,mid:[p,p+1]},n);A(X.length);R=X[rnd(X.length)];A(banks(R,n));}
for(let j=0;j<5+3*(k+1);j++){let F=cycles(R).filter(f=>!outer(f,n));let L=[...new Set(F[rnd(F.length)].filter(v=>v<n||v>=N))];if(L.length<2)continue;let a=L[rnd(L.length)],b=L[rnd(L.length)];if(a===b||R[a].includes(b))continue;let X=addOp(R,{a,b,mid:[]},n);if(!X.length)continue;let P=X[rnd(X.length)];if(banks(P,n))R=P;else T.rejected++;}
let S=new Set(Array.from({length:n},(_,v)=>v).filter(v=>z%10===0||rnd(2)));test(R,n,S);}
console.log(JSON.stringify({...T,sha:hh.digest('hex')}));