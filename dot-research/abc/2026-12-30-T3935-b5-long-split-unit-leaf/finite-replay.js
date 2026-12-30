'use strict';const assert=require('assert/strict');const t=4,n=8,N=n+2*t,C=[0,0,1,0,2,2,3,3],M=(1<<16)-1,rows=16,idx=Array.from({length:n},(_,i)=>i),ord=[0,2,4,6,1,3,5,7];
const S={rawBanks:0,rawFlexibleDefinable:0,orbitRawSum:0,bankOrbits:0,flexibleOrbits:0,knownBankOrbits:0,traceWords:0,contactNodes:0,traceReject:0,contactReject:0,fullContacts:0,hiddenCovers:0,planarStocks:0,regionTests:0,faceNodes:0,faceInsertions:0,crosscutTests:0,crosscutNodes:0,crosscutSteps:0,crosscutExcluded:0,crosscutUnresolved:0,crosscutDigest:null,positive:[]};
function perms(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(b=>[x,...b]));}let transforms=[];for(let p of perms([0,1,2,3]))for(let flip=0;flip<16;flip++)transforms.push(Array.from({length:16},(_,r)=>1<<(p.reduce((s,i,j)=>s|((r>>i&1)<<j),0)^flip)));assert.equal(transforms.length,384);assert.equal(new Set(transforms.map(T=>T.join(','))).size,384);assert(transforms.every(T=>new Set(T).size===16));
let lit=Array.from({length:8},(_,i)=>{let s=0;for(let r=0;r<16;r++)if((r>>(i>>1)&1)===(i&1))s|=1<<r;return s;}),clauses=[];for(let a=0;a<8;a++)for(let b=a+1;b<8;b++)if((a>>1)!==(b>>1)){let forbidden=lit[a^1]&lit[b^1];clauses.push({a,b,f:forbidden});}
let seen=new Uint8Array(65536),banks=[];for(let B=1;B<=M;B++){S.rawBanks++;if(lit.some(x=>!(B&x)))continue;let x=clauses.filter(c=>!(B&c.f)).reduce((s,c)=>s|c.f,0);if((M^x)===B)S.rawFlexibleDefinable++;}for(let B=1;B<=M;B++){if(seen[B])continue;S.bankOrbits++;for(let T of transforms){let A=0;for(let r=0;r<16;r++)if(B>>r&1)A|=T[r];seen[A]=1;}if(lit.some(x=>!(B&x)))continue;S.flexibleOrbits++;let available=clauses.filter(c=>!(B&c.f)),union=available.reduce((s,c)=>s|c.f,0);if((M^union)!==B)continue;S.knownBankOrbits++;let orbit=new Set;for(let T of transforms){let A=0;for(let r=0;r<16;r++)if(B>>r&1)A|=T[r];orbit.add(A);}S.orbitRawSum+=orbit.size;banks.push({B,available});}
assert.equal(S.rawFlexibleDefinable,S.orbitRawSum);let pc=x=>{let k=0;while(x){x&=x-1;k++;}return k;};let allow=Array.from({length:1<<n},()=>new Uint8Array(1<<n));
function gapOK(a,b){let P=idx.filter(i=>a>>i&1);if(P.length<2)return true;for(let i=0;i<P.length;i++){let x=P[i],y=P[(i+1)%P.length],G=0;for(let v=x;;v=(v+1)%n){G|=1<<v;if(v===y)break;}if((b&~G)===0)return true;}return false;}
for(let a=0;a<1<<n;a++)for(let b=0;b<1<<n;b++)allow[a][b]=Number(gapOK(a,b)&&gapOK(b,a));
let allW=[];for(let w=1;w<256;w++){if(Array.from({length:4},(_,i)=>(w>>(2*i)&3)===3).some(Boolean))continue;let m=M;for(let a=0;a<8;a++)if(w>>a&1)m&=lit[a];allW.push({w,m});}
function covers(B,available){let missing=M^B,ans=[],seen=new Set;
 function rec(covered,chosen,mask){if(covered===missing){if(seen.has(mask))return;seen.add(mask);for(let i=0;i<chosen.length;i++){let c=0;for(let j=0;j<chosen.length;j++)if(i!==j)c|=available[chosen[j]].f;if(c===missing)return;}ans.push(chosen.map(i=>[n+available[i].a,n+available[i].b]));return;}
  // select one missing assignment with minimum available covering clauses
  let best=null;for(let r=0;r<16;r++)if((missing&~covered)>>r&1){let L=available.flatMap((c,i)=>c.f>>r&1&&!(mask>>i&1)?[i]:[]);if(!L.length)return;if(!best||L.length<best.length)best=L;}for(let i of best)rec(covered|available[i].f,chosen.concat(i),mask|(1<<i));}
 rec(0,[],0);return ans;}
function planeLocal(B,E){
 S.regionTests++;const edgeKey=(a,b)=>a<b?a+','+b:b+','+a,bound=new Set(B.map((a,i)=>edgeKey(a,B[(i+1)%B.length]))),pending=E.filter(([a,b])=>!bound.has(edgeKey(a,b)));
 let seen=new Set(B),rest=pending.slice(),order=[];while(true){let i=rest.findIndex(([a,b])=>seen.has(a)!==seen.has(b));if(i<0)break;let [a,b]=rest.splice(i,1)[0];if(!seen.has(a))[a,b]=[b,a];seen.add(b);order.push([a,b]);}
 if(!rest.every(([a,b])=>seen.has(a)&&seen.has(b)))return false; // Every pivot stock connects to its local region boundary.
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


let records=[],crossWitness=null,digest=require('node:crypto').createHash('sha256');
function crosscutOracle(edges){
 S.crosscutTests++;crossWitness=null;let adj=Array(N).fill(0);for(let[a,b]of edges){if(b>=n)adj[a]|=1<<(b-n);if(a>=n)adj[b]|=1<<(a-n);}
 const all=(1<<(2*t))-1;
 function linked(a,b,mask){
  let Q=[],pred=Array(2*t).fill(-2),A=adj[a]&mask;while(A){let p=A&-A;A^=p;let j=Math.log2(p);Q.push(j);pred[j]=-1;}
  for(let h=0;h<Q.length;h++){let j=Q[h];if(adj[b]>>j&1){let L=[b];while(j>=0){L.push(n+j);j=pred[j];}L.push(a);return L.reverse();}
   let K=adj[n+j]&mask;while(K){let p=K&-K;K^=p;let z=Math.log2(p);if(pred[z]===-2){pred[z]=j;Q.push(z);}}
  }return null;
 }
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){
  const visited=new Set;
  function dfs(u,M,L){S.crosscutNodes++;
   if((adj[c]>>(u-n))&1){let Q=linked(b,d,all^M);if(Q){crossWitness=[L.concat(c),Q];return true;}}
   let K=(u-n)*(1<<(2*t))+M;if(visited.has(K))return false;visited.add(K);
   let P=adj[u]&~M;while(P){let p=P&-P;P^=p;S.crosscutSteps++;let v=n+Math.log2(p);if(dfs(v,M|p,L.concat(v)))return true;}return false;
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
for(let {B,available}of banks){
 let words=allW.map(x=>({...x,tr:x.m&B})).filter(x=>x.tr&&!allW.some(y=>y.w!==x.w&&(x.w&y.w)===y.w&&(y.m&B)===x.tr));S.traceWords+=words.length;
 let mask=Array(8).fill(0),cp=Array(4).fill(0),common=Array(4).fill(B),chosen=Array(n).fill(null),HC=null,ord0=ord;
 function go(i){S.contactNodes++;if(i===n){S.fullContacts++;if(!HC)HC=covers(B,available);let E=[];for(let k=0;k<4;k++)E.push([n+2*k,n+2*k+1]);for(let r=0;r<n;r++)for(let a=0;a<8;a++)if(chosen[r].w>>a&1)E.push([r,n+a]);
  for(let H of HC){S.hiddenCovers++;let P=planeLocal(idx,E.concat(H)),Q=crosscutOracle(E.concat(H));if(!Q){S.crosscutExcluded++;let record={B,words:chosen.map(x=>x.w),H,crossWitness};digest.update(JSON.stringify(record));records.push(record);assert(!P);}else S.crosscutUnresolved++;if(P){S.planarStocks++;S.positive.push({B,oldWords:chosen.map(x=>x.w),hidden:H});return true;}}return false;}
  let v=ord0[i],c=C[v],bit=1<<v;for(let w of words){let tr=common[c]&w.tr;if(!tr){S.traceReject++;continue;}let okay=true;for(let j=0;j<i;j++){let u=ord0[j];if(C[u]!==c&&(w.tr&chosen[u].tr)){okay=false;break;}}if(!okay){S.traceReject++;continue;}
   let change=[];for(let a=0;a<8;a++)if(w.w>>a&1){mask[a]|=bit;cp[a>>1]|=bit;change.push(a);}
   for(let a of change)if(!allow[mask[a]][mask[a^1]])okay=false;for(let a of change)for(let b=0;b<4;b++)if(b!==(a>>1)&&!allow[cp[a>>1]][cp[b]])okay=false;
   if(okay){let prev=common[c];common[c]=tr;chosen[v]=w;if(go(i+1))return true;common[c]=prev;chosen[v]=null;}else S.contactReject++;
   for(let a of change){mask[a]^=bit;cp[a>>1]^=bit;}}
  return false;}
 if(go(0))break;
}
S.crosscutDigest=digest.digest('hex');console.log(JSON.stringify(S));console.log(JSON.stringify(records));