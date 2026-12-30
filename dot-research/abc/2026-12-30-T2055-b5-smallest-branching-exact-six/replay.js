
'use strict';
const assert=require('node:assert/strict'),crypto=require('node:crypto'),digest=crypto.createHash('sha256');
let crossWitness=null,witnesses=0,maxWitnessVertices=0;
const mode=process.argv[2]||'star',oracle=process.argv[3]||'local',bankWords={star:[0,1,0,2,3,2,4,5,4],path1:[0,1,0,2,3,4,3,2,5],path2:[0,1,2,3,2,1,0,4,5]};
assert(bankWords[mode]&&['local','global','crosscut'].includes(oracle));const C=bankWords[mode],n=C.length,k=6,t=k-1,N=n+2*t;
const pop=x=>{x>>>=0;let z=0;while(x){x=(x&(x-1))>>>0;z++;}return z;};
const roots=Array.from({length:k},(_,c)=>C.flatMap((d,i)=>c===d?[i]:[]));
const S={orders:0,validOrders:0,comparisonMasks:0,banks:0,wordOptions:0,classOptions:0,nodes:0,capPrunes:0,crossPrunes:0,stocks:0,maxComparators:0,maxWords:0,maxClassOptions:0,regionTests:0,faceNodes:0,faceInsertions:0,failedLocal:0,surviving:0};
const bins=Array(32).fill(0),examples=[];

function planeLocal(B,E){
 S.regionTests++;const edgeKey=(a,b)=>a<b?a+','+b:b+','+a,bound=new Set(B.map((a,i)=>edgeKey(a,B[(i+1)%B.length]))),pending=E.filter(([a,b])=>!bound.has(edgeKey(a,b)));
 let seen=new Set(B),rest=pending.slice(),order=[];while(true){let i=rest.findIndex(([a,b])=>seen.has(a)!==seen.has(b));if(i<0)break;let [a,b]=rest.splice(i,1)[0];if(!seen.has(a))[a,b]=[b,a];seen.add(b);order.push([a,b]);}
 assert(rest.every(([a,b])=>seen.has(a)&&seen.has(b))); // Every pivot stock connects to its local region boundary.
 function addNew(i,F){S.faceNodes++;if(i===order.length)return addOld(F,rest);
  let[a,b]=order[i];for(let j=0;j<F.length;j++){let L=F[j];for(let x=0;x<L.length;x++)if(L[x]===a){let Q=F.slice();Q[j]=L.slice(0,x).concat([a,b],L.slice(x));S.faceInsertions++;if(addNew(i+1,Q))return true;}}return false;
 }
 function places(F,a,b){let R=[];for(let j=0;j<F.length;j++){let L=F[j];for(let i=0;i<L.length;i++)if(L[i]===a)for(let z=0;z<L.length;z++)if(L[z]===b){let [u,v]=i<z?[i,z]:[z,i];if(v-u<2||L.length-v+u<2)continue;R.push([j,u,v]);}}return R;}
 function addOld(F,R){S.faceNodes++;if(!R.length)return true;
  let best=null,i=-1;for(let u=0;u<R.length;u++){let P=places(F,...R[u]);if(!P.length)return false;if(!best||P.length<best.length){best=P;i=u;}}
  let A=R.slice();A.splice(i,1);for(let[j,u,v]of best){let L=F[j],Q=F.slice();Q.splice(j,1,L.slice(u,v+1),L.slice(v).concat(L.slice(0,u+1)));S.faceInsertions++;if(addOld(Q,A))return true;}return false;
 }
 return addNew(0,[B.slice()]);
}

function planeGlobal(P,edges){
 S.regionTests++;
 const key=(a,b)=>a<b?a+','+b:b+','+a,ed=new Map(edges.map(e=>[key(...e),e])),A=[],V=new Set(Array.from({length:n},(_,i)=>i));
 function take(a,b){let k=key(a,b);assert(ed.has(k));ed.delete(k);A.push([a,b]);}
 for(let i=0;i<t;i++)if(roots[P[i]].length===2){let[a,b]=roots[P[i]],h=n+2*i;take(a,h);take(h,b);}
 for(let i=0;i<t;i++)if(roots[P[i]].length===1)take(roots[P[i]][0],n+2*i);
 for(let i=0;i<t;i++)take(n+2*i,n+2*i+1);
 let R=[...ed.values()];
 function positions(F,a,b,unseen){let X=[];for(let j=0;j<F.length;j++){let L=F[j];for(let i=0;i<L.length;i++)if(L[i]===a){if(unseen)X.push([j,i,-1]);else for(let z=0;z<L.length;z++)if(L[z]===b){let[u,v]=i<z?[i,z]:[z,i];if(v-u>=2&&L.length-v+u>=2)X.push([j,u,v]);}}}return X;}
 function insert(F,P,a,b){let[j,u,v]=P,L=F[j],Q=F.slice();if(v<0)Q[j]=L.slice(0,u).concat([a,b],L.slice(u));else Q.splice(j,1,L.slice(u,v+1),L.slice(v).concat(L.slice(0,u+1)));S.faceInsertions++;return Q;}
 function fixed(i,F){S.faceNodes++;if(i===A.length)return remaining(F,R);let[a,b]=A[i],newV=!V.has(b);assert(V.has(a));if(newV)V.add(b);for(let P of positions(F,a,b,newV))if(fixed(i+1,insert(F,P,a,b))){if(newV)V.delete(b);return true;}if(newV)V.delete(b);return false;}
 function remaining(F,R){S.faceNodes++;if(!R.length)return true;let i=-1,best=null;for(let j=0;j<R.length;j++){let P=positions(F,...R[j],false);if(!P.length)return false;if(!best||P.length<best.length){i=j;best=P;}}
  let Q=R.slice(),[a,b]=Q.splice(i,1)[0];for(let P of best)if(remaining(insert(F,P,a,b),Q))return true;return false;}
 return fixed(0,[Array.from({length:n},(_,i)=>i)]);
}



function crosscutOracle(edges){
 S.regionTests++;crossWitness=null;let adj=Array(N).fill(0);for(let[a,b]of edges){if(b>=n)adj[a]|=1<<(b-n);if(a>=n)adj[b]|=1<<(a-n);}
 const all=(1<<(2*t))-1;
 function linked(a,b,mask){
  let Q=[],pred=Array(2*t).fill(-2),A=adj[a]&mask;while(A){let p=A&-A;A^=p;let j=Math.log2(p);Q.push(j);pred[j]=-1;}
  for(let h=0;h<Q.length;h++){let j=Q[h];if(adj[b]>>j&1){let L=[b];while(j>=0){L.push(n+j);j=pred[j];}L.push(a);return L.reverse();}
   let K=adj[n+j]&mask;while(K){let p=K&-K;K^=p;let z=Math.log2(p);if(pred[z]===-2){pred[z]=j;Q.push(z);}}
  }return null;
 }
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){
  const visited=new Set;
  function dfs(u,M,L){S.faceNodes++;
   if((adj[c]>>(u-n))&1){let Q=linked(b,d,all^M);if(Q){crossWitness=[L.concat(c),Q];return true;}}
   let K=(u-n)*(1<<(2*t))+M;if(visited.has(K))return false;visited.add(K);
   let P=adj[u]&~M;while(P){let p=P&-P;P^=p;S.faceInsertions++;let v=n+Math.log2(p);if(dfs(v,M|p,L.concat(v)))return true;}return false;
  }
  let R=adj[a];while(R){let p=R&-R;R^=p;let u=n+Math.log2(p);if(dfs(u,p,[a,u])){
   let [P,Q]=crossWitness;assert(P[0]===a&&P.at(-1)===c&&Q[0]===b&&Q.at(-1)===d);assert.equal(new Set(P.concat(Q)).size,P.length+Q.length);
   let key=(x,y)=>x<y?x+','+y:y+','+x,E=new Set(edges.map(e=>key(...e)));
   for(let L of [P,Q])for(let i=0;i<L.length-1;i++)assert(E.has(key(L[i],L[i+1]))&&(i===0||L[i]>=n));
   return false;
  }}
 }
 return true;
}
function testStock(P,sub,E,assign,F,reg){
 let X=Array.from({length:F.length},()=>[]),ed=[];
 for(let i=0;i<t;i++)ed.push([n+2*i,n+2*i+1]);
 for(let i=0;i<E.length;i++)if(sub>>i&1)ed.push(E[i].map(x=>n+x));
 for(let c=0;c<k;c++)for(let j=0;j<roots[c].length;j++){let a=roots[c][j],w=assign[c].W[j];for(let p=0;p<2*t;p++)if(w>>p&1)ed.push([a,n+p]);}
 for(let[a,b]of ed){let R=reg[a].filter(f=>reg[b].includes(f));assert(R.length>=1);if(R.length>1){assert(R.every(f=>F[f].some((x,i)=>(x===a&&F[f][(i+1)%F[f].length]===b)||(x===b&&F[f][(i+1)%F[f].length]===a))));continue;}X[R[0]].push([a,b]);}
 if(oracle==='crosscut'){if(!crosscutOracle(ed)){S.failedLocal++;witnesses++;maxWitnessVertices=Math.max(maxWitnessVertices,...crossWitness.map(L=>L.length));digest.update(JSON.stringify([P,sub,assign.map(x=>x.W),crossWitness])+'\n');return false;}}else if(oracle==='global'){if(!planeGlobal(P,ed)){S.failedLocal++;return false;}}else for(let i=0;i<F.length;i++)if(!planeLocal(F[i],X[i])){S.failedLocal++;return false;}
 S.surviving++;if(examples.length<1)examples.push({P,sub,E,assign:assign.map(x=>x.W),F,reg});return true;
}

function orders(P=[]){if(P.length===k){check(P);return;}for(let i=0;i<k;i++)if(!P.includes(i))orders([...P,i]);}
function check(P){
 S.orders++;let ix=Array(k);P.forEach((c,i)=>ix[c]=i);
 for(let i=0;i<t;i++){let c=P[i];if(roots[c].length===2){let [a,b]=roots[c],s=new Set(C.slice(a+1,b)),R=P.slice(i+1);if(R.some(c=>s.has(c))&&R.some(c=>!s.has(c)))return;}}
 S.validOrders++;
 // Physical split-spoke crosscuts: polygon faces containing old ports and split h poles.
 let F=[Array.from({length:n},(_,i)=>i)];
 for(let i=0;i<t;i++)if(roots[P[i]].length===2){let [a,b]=roots[P[i]],j=F.findIndex(L=>L.includes(a)&&L.includes(b));assert(j>=0);let L=F[j],u=L.indexOf(a),v=L.indexOf(b);if(u>v)[u,v]=[v,u];let h=n+2*i;F.splice(j,1,L.slice(u,v+1).concat(h),L.slice(v).concat(L.slice(0,u+1),h));}
 let reg=Array.from({length:N},()=>[]);for(let f=0;f<F.length;f++)for(let x of F[f])reg[x].push(f);
 for(let i=0;i<t;i++){let c=P[i],h=n+2*i,q=h+1;if(roots[c].length===1)reg[h]=reg[q]=reg[roots[c][0]];else{let [a,b]=roots[c],s=new Set(C.slice(a+1,b)),inside=s.has(P[i+1]);let v=reg[h].find(f=>F[f].some(x=>x<n&&C[x]!==c&&(x>a&&x<b)===inside));assert(v!==undefined);reg[q]=[v];}}
 let near=(a,b)=>reg[a].some(f=>reg[b].includes(f));
 let E=[];for(let i=0;i<t;i++)for(let j=i+1;j<t;j++)for(let parity=0;parity<2;parity++){let a=n+2*i+1,b=n+2*j+parity;if(near(a,b))E.push([a-n,b-n]);}
 S.maxComparators=Math.max(S.maxComparators,E.length);
 let bankMasks=Array.from({length:2*t},(_,p)=>Array.from({length:1<<t},(_,s)=>((s>>(p>>1))&1)===(p&1)?1<<s:0).reduce((a,b)=>a|b,0));
 let W=[];for(let a=0;a<n;a++){let i=ix[C[a]],L=[];for(let j=0;j<t;j++){let opts=[0];for(let b=0;b<2;b++){let p=2*j+b;if((j<i&&b===0)||(j===i&&b===1)||!near(a,n+p))continue;opts.push(1<<p);}if(j===i)opts=[1<<(2*j)];L.push(opts);}
  let Q=[0];for(let opts of L)Q=Q.flatMap(w=>opts.map(x=>w|x));Q=Q.filter(x=>x!==0);W.push(Q.map(w=>{let T=-1;for(let p=0;p<2*t;p++)if(w>>p&1)T&=bankMasks[p];return {w,T,d:pop(w)};}));}
 S.maxWords=Math.max(S.maxWords,...W.map(L=>L.length));
 let admiss=Array.from({length:k},(_,i)=>{let m=-1;for(let j=0;j<i;j++)m&=bankMasks[2*j+1];return m;});
 let masks=E.map(([a,b])=>bankMasks[a]|bankMasks[b]);let cache=Array(1<<E.length).fill(0);cache[0]=-1;
 for(let sub=0;sub<1<<E.length;sub++){S.comparisonMasks++;if(sub){let p=sub&-sub;cache[sub]=cache[sub^p]&masks[Math.log2(p)];}let B=cache[sub];if(pop(B)<k)continue;S.banks++;
  let opts=W.map((L,a)=>L.map(x=>({...x,T:x.T&B})).filter(x=>x.T&admiss[ix[C[a]]]));
  S.wordOptions+=opts.reduce((a,b)=>a+b.length,0);if(opts.some(L=>!L.length))continue;
  let O=roots.map((R,c)=>{let Z=[];if(R.length===1){for(let x of opts[R[0]])Z.push({W:[x.w],T:x.T,d:x.d});}
   else for(let x of opts[R[0]])for(let y of opts[R[1]])if(x.T&y.T&admiss[ix[c]])Z.push({W:[x.w,y.w],T:x.T|y.T,d:x.d+y.d});return Z;});
  if(O.some(L=>!L.length))continue;S.classOptions+=O.reduce((a,b)=>a+b.length,0);S.maxClassOptions=Math.max(S.maxClassOptions,...O.map(L=>L.length));
  let A=Array.from({length:k},(_,i)=>i).sort((a,b)=>O[a].length-O[b].length),assign=Array(k),min=Array(k+1).fill(0);for(let i=k-1;i>=0;i--)min[i]=min[i+1]+Math.min(...O[A[i]].map(x=>x.d));
  function rec(i,T,d){S.nodes++;if(i===k){S.stocks++;bins[d]++;testStock(P,sub,E,assign,F,reg);return;}
   let c=A[i];for(let x of O[c]){if(d+x.d+min[i+1]>n+2*t-2){S.capPrunes++;continue;}if(T&x.T){S.crossPrunes++;continue;}assign[c]=x;rec(i+1,T|x.T,d+x.d);}
  }
  rec(0,0,0);
 }
}
orders();assert(mode==='star'?S.surviving===0:S.surviving>0);if(oracle==='crosscut')assert(witnesses===S.failedLocal);console.log(JSON.stringify({mode,oracle,C,S,bins,examples,witnesses,maxWitnessVertices,witnessSHA256:digest.digest('hex')}));
