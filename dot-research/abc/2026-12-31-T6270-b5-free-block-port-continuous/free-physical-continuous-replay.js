'use strict';const A=require('assert/strict'),crypto=require('crypto'),HH=crypto.createHash('sha256');
let T={stocks:0,maxN:0,maxBlocks:0,paid:0,darts:0,blockGlues:0,innerFaceGlues:0,nonCommonFace:0,relations:0,rows:0,fullRelations:0,requestWitness:0,continuousVectors:0,thresholdLayers:0,comparisons:0,maxMagnitude:0,selected:0},seed=761839;
function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
function cycles(R){let seen=new Set,F=[];for(let a=0;a<R.length;a++)for(let b of R[a])if(!seen.has(a+','+b)){let u=a,v=b,L=[];do{let key=u+','+v;A(!seen.has(key));seen.add(key);L.push([u,v]);let j=R[v].indexOf(u);A(j>=0);[u,v]=[v,R[v][(j+R[v].length-1)%R[v].length]];}while(u!==a||v!==b);F.push(L);}A.equal(R.filter(L=>L.length).length-R.reduce((s,x)=>s+x.length,0)/2+F.length,2);return F;}
function tile(m){ // K4 via physical subdivision of the four cross edges of plane tetrahedron.
if(m===2)return{R:[[2],[3],[3,0],[2,1]],K:1,word:[[0],[1]]};
let H=[[1,3,2],[2,3,0],[0,3,1],[0,1,2]],cross=[[0,2],[0,3],[1,2],[1,3]],R=Array.from({length:m+4},()=>[]),word=[];
for(let h=0;h<4;h++)for(let k of H[h]){let j=cross.findIndex(L=>L.includes(h)&&L.includes(k));if(j<0)R[m+h].push(m+k);else if(j<m)R[m+h].push(j);}
for(let i=0;i<m;i++){let L=cross[i];R[i]=L.map(h=>m+h);word.push(L);}A(cycles(R).length>0);if(m===4)A(!cycles(R).some(F=>new Set(F.map(([a])=>a).filter(a=>a<m)).size===m));return{R,K:2,word};}
function stock(sizes,mode){let n=0,B=[];for(let j=0;j<sizes.length;j++){let v=j?mode===0?0:mode===1?B.at(-1).at(-1):rand(n):null,C=v===null?[]:[v];while(C.length<sizes[j])C.push(n++);B.push(C);}let I=Array.from({length:n},()=>[]);for(let i=0;i<B.length;i++)for(let v of B[i])I[v].push(i);let S=new Set(I.flatMap((L,v)=>L.length>=2&&(mode===0||rand(2))?[v]:[])),R=Array.from({length:n},()=>[]),N=n,gate=new Map,priv=[],anchor=null,H=Array.from({length:n},()=>Array(n).fill(false));function pair(){let p=R.length;R.push([],[]);return[p,p+1];}
for(let v of S)gate.set(v,pair());
for(let j=0;j<B.length;j++){let C=B[j],m=C.length,L=tile(m),map=new Map;for(let i=0;i<m;i++)map.set(i,S.has(C[i])?gate.get(C[i])[1]:C[i]);let ix=[];for(let i=0;i<L.K;i++){let p=pair();map.set(m+2*i,p[0]);map.set(m+2*i+1,p[1]);ix.push((p[0]-N)>>1);}priv.push({C,ix,word:L.word});
for(let a=0;a<m;a++)for(let b=a+1;b<m;b++)H[C[a]][C[b]]=H[C[b]][C[a]]=true;
let shared=j?map.get(0):null;if(j){let Fs=cycles(R),outer=Fs.find(F=>F.some(([a,b])=>a===anchor[0]&&b===anchor[1]));A(outer);if(!outer.some(([a,b])=>a===shared||b===shared))T.innerFaceGlues++;T.blockGlues++;}
for(let i=0;i<L.R.length;i++){let v=map.get(i),fan=L.R[i].map(w=>map.get(w));if(v===shared){let p=rand(R[v].length);R[v].splice(p,0,...fan);}else{A.equal(R[v].length,0);R[v]=fan;}}
if(!j)anchor=[map.get(m),map.get(m+1)];cycles(R);}
for(let[v,[p,q]]of gate){A.equal(R[v].length,0);A.equal(R[p].length,0);R[v]=[p];R[p]=[v,q];R[q].splice(rand(R[q].length+1),0,p);}
let F=cycles(R),K=(R.length-n)/2;if(!F.some(f=>new Set(f.map(([a])=>a).filter(a=>a<n)).size===n))T.nonCommonFace++;
let E=[],W=R.slice(0,n).map(L=>L.map(h=>{A(h>=N);return h-N;})),tr=Array.from({length:2*K},()=>[]);for(let a=N;a<R.length;a++)for(let b of R[a])if(b>a&&((a-N)>>1)!==((b-N)>>1)){E.push([a-N,b-N]);tr[(a-N)^1].push(b-N);tr[(b-N)^1].push(a-N);}
let closure=L=>{let U=new Set(L),X=[...U];for(let j=0;j<X.length;j++)for(let w of tr[X[j]])if(!U.has(w)){U.add(w);X.push(w);}A(X.every(h=>!U.has(h^1)));return U;};
let C=W.map(closure);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A.equal(W[i].some(h=>C[j].has(h^1)),H[i][j]);T.relations++;}
function row(J){let X=Array(K).fill(0),U=new Set(J);for(let[v,[p,q]]of gate)X[(p-N)>>1]=U.has(v)?1:0;for(let {C,ix,word}of priv){let L=C.flatMap((v,i)=>U.has(v)?[i]:[]);A(L.length<=1);if(L.length)for(let h of word[L[0]])X[ix[h>>1]]=h&1?0:1;}
let yes=h=>X[h>>1]===(h&1?0:1);A(E.every(L=>L.some(yes)));for(let v of J)A(W[v].every(yes));T.requestWitness++;}
row([]);for(let i=0;i<n;i++){row([i]);for(let j=i+1;j<n;j++)if(!H[i][j])row([i,j]);}
if(K<=12){let tr0=W.map(()=>[]);for(let r=0;r<1<<K;r++){let yes=h=>(r>>(h>>1)&1)===(h&1?0:1);if(!E.every(L=>L.some(yes)))continue;T.rows++;for(let v=0;v<n;v++)if(W[v].every(yes))tr0[v].push(r);}for(let i=0;i<n;i++){A(tr0[i].length);for(let j=i+1;j<n;j++){A.equal(!tr0[i].some(m=>tr0[j].includes(m)),H[i][j]);T.fullRelations++;}}}
// Direct finite-layer continuous extension from Boolean closure, with mixed positive magnitudes.
for(let r=0;r<20;r++){let pos=[],V=Array(n).fill(0).map(()=>0-rand(5));for(let j=0;j<n;j++){let v=rand(n);if(rand(3)===0&&!pos.some(w=>w===v||H[w][v]))pos.push(v);}
for(let v of pos)V[v]=1+rand(4);for(let v of pos)for(let w=0;w<n;w++)if(H[v][w])V[w]=Math.min(V[w],-V[v]);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(H[a][b])A(V[a]+V[b]<=0);
let z=Array(2*K).fill(0),old=Array(n).fill(0),max=Math.max(...V.map(Math.abs));for(let l=1;l<=max;l++){let J=V.flatMap((v,i)=>v>=l?[i]:[]),U=closure(J.flatMap(v=>W[v])),h=Array.from({length:2*K},(_,j)=>U.has(j)?-1:U.has(j^1)?1:0),y=V.map(v=>v>=l?1:v<=-l?-1:0);for(let j=0;j<K;j++)A.equal(h[2*j]+h[2*j+1],0);for(let[a,b]of E)A(h[a]+h[b]<=0);for(let v=0;v<n;v++){A(W[v].every(a=>y[v]+h[a]<=0));old[v]+=y[v];}h.forEach((a,j)=>z[j]+=a);T.thresholdLayers++;}
A.deepEqual(old,V);A(z.every(h=>Math.abs(h)<=max));for(let[a,b]of E)A(z[a]+z[b]<=0);for(let v=0;v<n;v++)A(W[v].every(a=>V[v]+z[a]<=0));T.continuousVectors++;T.maxMagnitude=Math.max(T.maxMagnitude,max);}
T.stocks++;T.maxN=Math.max(T.maxN,n);T.maxBlocks=Math.max(T.maxBlocks,B.length);T.paid+=K;T.darts+=R.reduce((a,b)=>a+b.length,0);T.comparisons+=E.length;T.selected+=S.size;HH.update(JSON.stringify({B,S:[...S],R}));}
for(let r=1;r<=8;r++)for(let m=0;m<3;m++)stock(Array(r).fill(4),m);
for(let j=0;j<90;j++)stock(Array.from({length:1+rand(8)},()=>2+rand(3)),j%3);
console.log(JSON.stringify({...T,sha:HH.digest('hex')}));