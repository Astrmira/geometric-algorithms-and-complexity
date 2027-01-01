
"use strict";
function assert(x,msg="assert"){if(!x)throw Error(msg)}
const B=x=>BigInt(x),abs=x=>x<0n?-x:x,sig=x=>x>0n?1:x<0n?-1:0;
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
function comb(n,k){let S=[];function go(i,a){if(a.length===k){S.push(a.slice());return}for(let j=i;j<=n-k+a.length;j++){a.push(j);go(j+1,a);a.pop()}}go(0,[]);return S}
function det(M){if(!M.length)return 1n;let A=M.map(x=>x.slice()),n=A.length,sign=1n,old=1n;for(let k=0;k<n-1;k++){let p=k;while(p<n&&A[p][k]===0n)p++;if(p===n)return 0n;if(p!==k){[A[p],A[k]]=[A[k],A[p]];sign=-sign}let z=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let t=A[i][j]*z-A[i][k]*A[k][j];assert(t%old===0n);A[i][j]=t/old}for(let i=k+1;i<n;i++)A[i][k]=0n;old=z}return sign*A[n-1][n-1]}
function kerRows(A){return A.map((_,i)=>(i%2?-1n:1n)*det(A.filter((_,j)=>j!==i)))}
function support(A){let n=A[0].length;return Array.from({length:n},(_,j)=>(j%2?-1n:1n)*det(A.map(r=>r.filter((_,k)=>k!==j))))}
function key(a){return a.join(",")}
function Pset(n,m){let parts=[];function go(A,blocks){if(!A.length){parts.push(blocks.slice());return}for(let I of comb(A.length-1,m-1)){let S=[A[0],...I.map(i=>A[i+1])];blocks.push(S);go(A.filter(a=>!S.includes(a)),blocks);blocks.pop()}}go(Array.from({length:n},(_,i)=>i),[]);return parts}

function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function prim(v){let g=v.reduce((s,x)=>gcd(s,x),0n);assert(g>0n);return v.map(x=>x/g)}
function cross(a,b){return a[0]*b[1]-a[1]*b[0]}
function kbig(v){return v.map(String).join(",")}


function parse(s,n){
 let rows=[];
 for(let line of s.trim().split(/\r?\n/)){
  let colon=line.indexOf(":");if(colon<0)continue;let id=+line.slice(0,colon),tokens=line.slice(colon+1).match(/-?\d+(?:\/\d+)?/g);assert(tokens&&tokens.length===4*n,"source format");
  let Q=[];for(let i=0;i<n;i++){let fs=tokens.slice(4*i,4*i+4).map(t=>t.split("/").map(BigInt)).map(a=>a.length===1?[a[0],1n]:a);
   let d=fs.reduce((s,f)=>s*f[1]/gcd(s,f[1]),1n),r=prim([d,...fs.map(f=>f[0]*(d/f[1]))]);assert(r[0]**2n===dot(r.slice(1),r.slice(1)));Q.push(r);}
  rows.push({id,Q});
 }return rows
}
function facets(P){let n=P.length,F=[];
 for(let I of comb(n,4)){let c=support(I.map(i=>P[i])),O=P.filter((_,i)=>!I.includes(i)).map(p=>dot(c,p));assert(O.every(x=>x!==0n));if(O.every(x=>x>0n)||O.every(x=>x<0n))F.push(I);}
 assert(F.length===n*(n-3)/2);assert(comb(n,2).every(e=>F.some(I=>e.every(i=>I.includes(i)))));return F
}
function relative(F,A,B){let k=A.length,a=new Map(A.map((x,i)=>[x,i])),b=new Map(B.map((x,i)=>[x,i])),G=[];
 for(let I of F){let X=I.filter(x=>a.has(x)),Y=I.filter(x=>b.has(x));if(X.length===2)G.push([(1<<a.get(X[0]))|(1<<a.get(X[1])),(1<<b.get(Y[0]))|(1<<b.get(Y[1]))]);}
 let best=0,counts=0;for(let X=1;X<(1<<k);X++){let p=pop(X);if(p<best)continue;let forb=G.filter(([z,_])=>(X&z)===z).map(([_,w])=>w);
   for(let Y=1;Y<(1<<k);Y++){let q=pop(Y),s=Math.min(p,q);if(s<best)continue;if(forb.every(w=>(Y&w)!==w)){if(s>best){best=s;counts=0;}counts++;}}
 }return {best,counts,m22:G.length}
}
function pop(x){let c=0;while(x){x&=x-1;c++;}return c}


function cutCover(F,A,B){let k=A.length,a=new Map(A.map((x,i)=>[x,i])),b=new Map(B.map((x,i)=>[x,i])),E=[];
 for(let I of F){let X=I.filter(x=>a.has(x)),Y=I.filter(x=>b.has(x));if(X.length===2)E.push([a.get(X[0]),a.get(X[1]),b.get(Y[0]),b.get(Y[1])]);}
 for(let mask=0;mask<(1<<(k-1));mask++){let G=Array(k).fill(0);for(let [i,j,u,v] of E)if(((mask>>i)&1)===((mask>>j)&1)){G[u]|=1<<v;G[v]|=1<<u;}
  let col=Array(k).fill(-1),ok=true;for(let i=0;i<k&&ok;i++)if(col[i]<0){col[i]=0;let Q=[i];for(let r=0;r<Q.length&&ok;r++)for(let j=0;j<k;j++)if((G[Q[r]]>>j)&1){if(col[j]<0){col[j]=1-col[Q[r]];Q.push(j)}else if(col[j]===col[Q[r]]){ok=false;break}}}
  if(ok)return {mask,col};
 }return null;
}
function blockers(P){let blocks=[];for(let I of comb(P.length,6)){let c=kerRows(I.map(i=>P[i]));assert(c.every(x=>x!==0n));let a=0,b=0;for(let i=0;i<I.length;i++)if(c[i]>0n)a|=1<<I[i];else b|=1<<I[i];blocks.push([a,b]);}return blocks;}
function analyze(s,n){
 let C=parse(s,n),valid=0,totalPartitions=0,balancedTypes=[],min=n,minWitness=null,dist={},balancedRelative={},separated=0,sepDist={},sepMin=n,sepWitness=null,failedCutCover=0,cutWitness=null;
 for(let {id,Q} of C){let F=facets(Q),blocks=blockers(Q),universal=0;for(let [a,b] of comb(n,2)){let L=new Set(F.filter(I=>I.includes(a)&&I.includes(b)).flat().filter(x=>x!==a&&x!==b));if(L.size===n-2)universal++;}
   let count=0,bestBal=null,part=null;
   for(let I of comb(n-1,n/2-1)){let A=[0,...I.map(i=>i+1)],B0=Array.from({length:n},(_,i)=>i).filter(i=>!A.includes(i)),r=relative(F,A,B0);totalPartitions++;
    if(r.best<min){min=r.best;minWitness={id,A,r}}
    dist[r.best]=(dist[r.best]||0)+1;let mask=A.reduce((s,a)=>s|(1<<a),0),sep=!blocks.some(([a,b])=>((mask&a)===a&&(mask&b)===0)||((mask&b)===b&&(mask&a)===0));if(sep){let cc=cutCover(F,A,B0);if(!cc){failedCutCover++;if(!cutWitness)cutWitness={id,A,r,F,Q:Q.map(x=>x.map(String))};}separated++;sepDist[r.best]=(sepDist[r.best]||0)+1;if(r.best<sepMin){sepMin=r.best;sepWitness={id,A,r};}}
    if(r.m22===F.length){count++;valid++;balancedRelative[r.best]=(balancedRelative[r.best]||0)+1;if(bestBal===null||r.best<bestBal){bestBal=r.best;part={A,r};}}
   }
   if(count)balancedTypes.push({id,count,universal,bestBal,part});
 }
 return {n,types:C.length,totalPartitions,valid,balancedTypes,min,minWitness,dist,balancedRelative,separated,sepDist,sepMin,sepWitness,failedCutCover,cutWitness};
}

function simpleCyclic(){let n=10,Q=Array.from({length:n},(_,i)=>[1n,BigInt(i),BigInt(i)**2n,BigInt(i)**3n,BigInt(i)**4n]),F=facets(Q),A=[0,1,2,5,6],B=[3,4,7,8,9];
 let mask=A.reduce((s,a)=>s|(1<<a),0);
 assert(Q.every((_,i)=>{let t=2n*BigInt(i),p=-(t-5n)*(t-9n)*(t-13n);return (p>0n)===A.includes(i)}));assert(!blockers(Q).some(([a,b])=>((mask&a)===a&&(mask&b)===0)||((mask&b)===b&&(mask&a)===0)));let r=relative(F,A,B);assert(r.best===3&&r.m22===15&&!cutCover(F,A,B));
 return {A,B,r,cutCover:false,facets:F.filter(I=>I.filter(i=>A.includes(i)).length===2)};
}
if(typeof module!=="undefined"&&require.main===module){
 let fs=require("fs"),crypto=require("crypto"),R=[];
 for(let i=0;i<2;i++){let n=[8,10][i],expected=["c070b77d60422feb085008756c1a780e945932f9","edd23e79293c9fede2fa52a2e6d144c7900769bb"][i],raw=fs.readFileSync(process.argv[2+i]),sha=crypto.createHash("sha1").update("blob "+String(raw.length)+"\0").update(raw).digest("hex");assert(sha===expected,"source Git blob SHA");R.push(analyze(raw.toString("utf8"),n));}
 console.log(JSON.stringify({catalog:R,simple:simpleCyclic()}));
}
