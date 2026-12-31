'use strict';const assert=require('assert/strict'),crypto=require('crypto');const t=7,K=10,n=1<<t,pairs=[];let offs=[];for(let i=0;i<t;i++){offs.push(pairs.length);for(let j=i+1;j<t;j++)pairs.push([i,j]);}const pmIdx=new Map(pairs.map(([a,b],i)=>[a*t+b,i])),pmArray=Array(t*t).fill(-1);for(let i=0;i<pairs.length;i++)pmArray[pairs[i][0]*t+pairs[i][1]]=i;
function perms(A){return A.length<=1?[A.slice()]:A.flatMap((x,i)=>perms(A.slice(0,i).concat(A.slice(i+1))).map(P=>[x,...P]));}let Pm=perms(Array.from({length:t},(_,i)=>i)),seenP=new Uint8Array(1<<pairs.length);
function pop(x){let c=0;while(x){x&=x-1n;c++;}return c;}
let LC=Array.from({length:2*t},(_,a)=>{let b=0n;for(let r=0;r<n;r++)if((r>>(a>>1)&1)===(a&1))b|=1n<<BigInt(r);return b;}),WP=[];for(let a=0;a<2*t;a++)for(let b=a+1;b<2*t;b++)if((a>>1)!==(b>>1))WP.push([a,b]);
let independent={calls:0,states:0,hitCovers:0,cut:0,coreRounds:0,removed:0,failMemo:0,maxStates:0};
function cliquePack(B,rows){independent.calls++;let S=LC.map(x=>x&B),V=[];for(let a=0;a<2*t;a++)for(let b=a+1;b<2*t;b++)if((a>>1)!==(b>>1)){let x=S[a]&S[b];if(x&&x!==S[a]&&x!==S[b]&&pop(x)<=rows-K+1&&!V.includes(x))V.push(x);}if(V.length<K)return false;
let m=V.length,A=V.map((x,i)=>V.reduce((z,y,j)=>i!==j&&!(x&y)?z|1n<<BigInt(j):z,0n)),M=new Set,steps=0,I=[];
for(let r=0;r<n;r++)if(B>>BigInt(r)&1n){let z=V.reduce((s,x,i)=>(x>>BigInt(r)&1n)?s|1n<<BigInt(i):s,0n);if(z&&!I.includes(z))I.push(z);}
function idx(x){return(x&-x).toString(2).length-1;}
function rec(Q,k){steps++;independent.states++;if(k===0)return true;if(pop(Q)<k)return false;
let key=k+':'+Q.toString(16);if(M.has(key)){independent.failMemo++;return false;}
let changed=true;while(changed){changed=false;independent.coreRounds++;for(let X=Q;X;X&=X-1n){let i=idx(X);if(pop(Q&A[i])<k-1){Q&=~(1n<<BigInt(i));changed=true;independent.removed++;}}if(pop(Q)<k){M.add(key);return false;}}
if(k===1)return !!Q;
let U=Q,hit=0,pivot=0n;while(U&&hit<k){let best=0n,sz=0;for(let x of I){let z=x&U,d=pop(z);if(d>sz){sz=d;best=z;}}if(!best)throw Error('cover');if(!hit)pivot=best;hit++;U&=~best;independent.hitCovers++;}if(!U&&hit<k){independent.cut++;M.add(key);return false;}
let forced=0n,min=1e9;for(let X=pivot;X;X&=X-1n){let j=idx(X),d=pop(Q&A[j]);if(d<min){min=d;forced=1n<<BigInt(j);}}if(forced){let j=idx(forced);if(rec(Q&A[j],k-1))return true;}
for(let X=pivot&~forced;X;X&=X-1n){let j=idx(X);if(rec(Q&A[j],k-1))return true;}
if(rec(Q&~pivot,k))return true;M.add(key);return false;}
let found=rec((1n<<BigInt(m))-1n,K);independent.maxStates=Math.max(independent.maxStates,steps);return found;}
let T={forward:0,types:0,skipAntichain:0,skipWidth2:0,processedTypes:0,variants:0,closed:0,orbits:0,skipEmptyF:0,large:0,packed:0},cand=[],histW={},histRows={},histM={};
for(let m=0;m<1<<pairs.length;m++){
if(seenP[m]){T.forward++;continue;}let U=Array.from({length:t},(_,i)=>(((m>>>offs[i])&((1<<(t-i-1))-1))<<(i+1))|(1<<i));let ok=true;outer:for(let i=0;i<t;i++)for(let x=U[i];x;x&=x-1){let j=31-Math.clz32(x&-x);if((U[i]&U[j])!==U[j]){ok=false;break outer;}}if(!ok)continue;
T.forward++;T.types++;let E=pairs.filter((_,i)=>m>>i&1),auto=[];
if(m===0){T.skipAntichain++;seenP[m]=1;continue;}
for(let p of Pm){let x=0,ok=true;for(let[a,b]of E){let i=p[a],j=p[b];if(i>j){ok=false;break;}x|=1<<pmArray[i*t+j];}if(!ok)continue;seenP[x]=1;if(x===m)auto.push(p);}
let width=0;for(let S=1;S<1<<t;S++)if(E.every(([a,b])=>!(S>>a&1&&S>>b&1))){let z=0;for(let x=S;x;x&=x-1)z++;width=Math.max(width,z);}if(width<=2){T.skipWidth2++;continue;}T.processedTypes++;if(T.processedTypes%100===0)console.error(JSON.stringify({progress:T.processedTypes,calls:independent.calls,states:independent.states,maxStates:independent.maxStates}));
let D=Array.from({length:t},(_,j)=>U.reduce((s,u,i)=>u>>j&1?s|1<<i:s,0)),Q=pairs.filter(([a,b])=>!(D[a]&D[b])),ix=Array(t*t).fill(-1);for(let i=0;i<Q.length;i++)ix[Q[i][0]*t+Q[i][1]]=i;
let need=Q.map(([a,b])=>{let z=0;for(let i=0;i<t;i++)if(D[a]>>i&1)for(let j=0;j<t;j++)if(D[b]>>j&1){let q=ix[Math.min(i,j)*t+Math.max(i,j)];assert(q>=0);z|=1<<q;}return z;});
let amap=auto.filter(p=>p.some((x,i)=>x!==i)).map(p=>Q.map(([a,b])=>{let x=p[a],y=p[b],i=ix[Math.min(x,y)*t+Math.max(x,y)];assert(i>=0);return 1<<i;})),seenC=new Uint8Array(1<<Q.length);
let up=[];for(let r=0;r<n;r++)if(U.every((u,i)=>!(r>>i&1)||(r&u)===u)){let z=0;for(let i=0;i<Q.length;i++){let[a,b]=Q[i];if(r>>a&1&&r>>b&1)z|=1<<i;}up.push([r,z]);}
for(let c=0;c<1<<Q.length;c++){T.variants++;let ok=true;for(let x=c;x;x&=x-1){let i=31-Math.clz32(x&-x);if((c&need[i])!==need[i]){ok=false;break;}}if(!ok)continue;T.closed++;if(seenC[c])continue;T.orbits++;seenC[c]=1;for(let p of amap){let z=0;for(let x=c;x;x&=x-1)z|=p[31-Math.clz32(x&-x)];seenC[z]=1;}if(c===0){T.skipEmptyF++;continue;}
let rows=0,B=0n;for(let [r,z]of up)if(!(c&z)){rows++;B|=1n<<BigInt(r);}if(rows<K)continue;T.large++;
if(cliquePack(B,rows)){T.packed++;cand.push([m,c]);histW[width]=(histW[width]||0)+1;histRows[rows]=(histRows[rows]||0)+1;histM[m]=(histM[m]||0)+1;}
}

}
let result={t,K,...T,candidates:cand,histW,histRows,histM};let sha=crypto.createHash('sha256').update(JSON.stringify(result)).digest('hex');console.log(JSON.stringify({...result,sha,independent}));