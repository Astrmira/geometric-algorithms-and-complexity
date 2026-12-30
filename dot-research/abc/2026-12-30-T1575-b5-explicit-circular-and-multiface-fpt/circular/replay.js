
'use strict';
const assert=require('node:assert/strict');
let seed=0x31a0bd27;function rn(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}function sh(a){for(let i=a.length-1;i>0;i--){let j=rn(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
const key=(a,b)=>a<b?a+','+b:b+','+a,eq=(a,b)=>a.size===b.size&&[...a].every(v=>b.has(v));
function perms(L,cb){let A=L.slice();function rec(i){if(i===A.length){return cb(A.slice());}for(let j=i;j<A.length;j++){[A[i],A[j]]=[A[j],A[i]];let stop=rec(i+1);[A[i],A[j]]=[A[j],A[i]];if(stop)return true;}return false;}return rec(0);}
const stats={stocks:0,rawComps:0,prunedComps:0,removedPairs:0,closureChecks:0,closedSets:0,slotClosure:0,selfStocks:0,diskPositive:0,wheelPositive:0,originalWheelPositive:0,rotationLeavesDisk:0,rotationLeavesWheel:0,rawOutsideOnly:0,hostBags:0,hostEdges:0,repeatedStocks:0,identityDarts:0,identityNoncrossChecks:0,slotDuplicateComparisons:0};
function projection(n,t,E,ids=null){let old=ids||Array.from({length:n},(_,i)=>i),oldN=Math.max(...old)+1,N=n+2*t,G=Array.from({length:N},()=>[]),mate=x=>n+((x-n)^1);for(let[a,b]of E){if(b>=n)G[a].push(mate(b));if(a>=n)G[b].push(mate(a));}
 let conflict=new Set,reach=[];
 for(let a=0;a<oldN;a++){let Q=old.map((v,i)=>v===a?i:-1).filter(i=>i>=0),S=new Set(Q);for(let u of Q)for(let v of G[u])if(!S.has(v)){S.add(v);Q.push(v);}reach.push(S);for(let[x,y]of E){if(S.has(x)&&y<n)conflict.add(key(a,old[y]));if(S.has(y)&&x<n)conflict.add(key(a,old[x]));}}
 return{conflict,reach,G,old,oldN,N};}
function closedControl(P){let{old,oldN,N,G,reach}=P;assert(N<=15);for(let a=0;a<oldN;a++){let src=0;for(let i=0;i<old.length;i++)if(old[i]===a)src|=1<<i;let ans=(1<<N)-1;for(let m=0;m<1<<N;m++)if((m&src)===src){let good=true;for(let i=0;i<N&&good;i++)if(m>>i&1)for(let j of G[i])if(!(m>>j&1)){good=false;break;}if(good){stats.closedSets++;ans&=m;}}assert.equal(ans,[...reach[a]].reduce((m,i)=>m|1<<i,0));stats.closureChecks++;}}
function prune(n,t,E,threshold){let N=n+2*t,adj=Array.from({length:N},()=>[]),seen=new Set,V=[];for(let a=n;a<N;a+=2){adj[a].push(a+1);adj[a+1].push(a);}for(let[a,b]of E)if(a>=n&&b>=n){adj[a].push(b);adj[b].push(a);}
 for(let a=n;a<N;a++)if(!seen.has(a)){let Q=[a],S=new Set(Q);seen.add(a);for(let u of Q)for(let w of adj[u])if(!seen.has(w)){seen.add(w);S.add(w);Q.push(w);}let L=new Set;for(let[x,y]of E){if(x<n&&S.has(y))L.add(x);if(y<n&&S.has(x))L.add(y);}if(L.size>=threshold)V.push(...Q);}
 V.sort((a,b)=>a-b);let map=new Map(Array.from({length:n},(_,i)=>[i,i]));V.forEach((v,j)=>map.set(v,n+j));return{t:V.length/2,E:E.filter(e=>e.every(v=>map.has(v))).map(e=>e.map(v=>map.get(v)))};}
function graph(n,t,comp,wheel){let N=n+2*t+n+(wheel?1:0),dummy=Array.from({length:n},(_,i)=>n+2*t+i),rim=[];for(let i=0;i<n;i++)rim.push(i,dummy[i]);let q=wheel?N-1:null,edges=new Set,adj=Array.from({length:N},()=>[]);function add(a,b){let k=key(a,b);assert(!edges.has(k));edges.add(k);adj[a].push(b);adj[b].push(a);}
 for(let i=0;i<rim.length;i++){add(rim[i],rim[(i+1)%rim.length]);if(wheel)add(q,rim[i]);}for(let j=0;j<t;j++)add(n+2*j,n+2*j+1);for(let[a,b]of comp)add(a,b);return{N,n,t,dummy,rim,q,edges,adj};}
function sphere(R,E){let darts=new Set,F=0,sum=0;for(let a=0;a<R.length;a++){assert(new Set(R[a]).size===R[a].length);sum+=R[a].length;for(let b of R[a])assert(E.has(key(a,b))&&R[b].includes(a));}assert.equal(sum,E.size*2);
 for(let a=0;a<R.length;a++)for(let b of R[a])if(!darts.has(a+','+b)){let u=a,v=b;F++;do{assert(!darts.has(u+','+v));darts.add(u+','+v);let L=R[v],i=L.indexOf(u);[u,v]=[v,L[(i+L.length-1)%L.length]];}while(u!==a||v!==b);}
 return R.length-E.size+F===2;}
function embed(n,t,E,wheel){let B=prune(n,t,E,1);t=B.t;E=B.E;let G=graph(n,t,E,wheel),R=G.adj.map(()=>[]),q=G.q;for(let i=0;i<n;i++){let d=G.dummy[i],next=(i+1)%n;R[d]=wheel?[next,i,q]:[next,i];}
 if(wheel)R[q]=G.rim.slice().reverse();let vars=Array.from({length:n+t*2},(_,i)=>i);
 // Exhaustively enumerate physical comparison rotations while fixing the rim/wheel orientation.
 function rec(k){if(k===vars.length){if(wheel)stats.rotationLeavesWheel++;else stats.rotationLeavesDisk++;return sphere(R,G.edges);}
  let a=vars[k];if(a<n){let next=G.dummy[a],prev=G.dummy[(a+n-1)%n],L=G.adj[a].filter(v=>v!==next&&v!==prev&&v!==q);return perms(L,P=>{if(!wheel){R[a]=[next,...P,prev];return rec(k+1);}for(let i=0;i<=P.length;i++)for(let j=i;j<=P.length;j++){R[a]=[next,...P.slice(0,i),prev,...P.slice(i,j),q,...P.slice(j)];if(rec(k+1))return true;}return false;});}
  let L=G.adj[a];assert(L.length>0);return perms(L.slice(1),P=>{R[a]=[L[0],...P];return rec(k+1);});
 }
 return rec(0);}
function hostWidth(n,t,H,K){let N=n+2*t+n+1,q=N-1,R=[];for(let i=0;i<n;i++)R.push(i,n+2*t+i);let B=new Set([...K,q,...Array.from({length:2*t},(_,i)=>n+i)]),bags=R.map((a,i)=>new Set([...B,R[0],a,R[(i+1)%R.length]]));let E=[];for(let i=0;i<R.length;i++){E.push([R[i],R[(i+1)%R.length]],[q,R[i]]);}for(let i=n;i<n+2*t;i++){for(let a=0;a<n;a++)E.push([a,i]);for(let j=i+1;j<n+2*t;j++)E.push([i,j]);}E.push(...H);assert(E.every(e=>bags.some(B=>e.every(a=>B.has(a)))));for(let a=0;a<N;a++){let L=bags.map((B,i)=>B.has(a)?i:-1).filter(i=>i>=0);assert(L.length&&L.at(-1)-L[0]+1===L.length);}assert(Math.max(...bags.map(B=>B.size))-1<=2*t+K.size+3);stats.hostBags+=bags.length;stats.hostEdges+=E.length;}

const ctr={oracleFaceNodes:0,oracleNetworks:0,oraclePlane:0,corePatterns:0,coreRotations:0,corePlane:0,types:0,compatiblePairs:0,scanStates:0,scanTransitions:0,tests:0,k0:0,feasible0:0,feasible1:0,no1:0,returnedGraphs:0,coreT2Checks:0,largeCircle:0};
const bitCount=m=>{let n=0;while(m){m&=m-1;n++;}return n;};
function makePairs(n){let L=[],M=new Map;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){M.set(key(a,b),1<<L.length);L.push([a,b]);}return{L,M};}
function exactMask(P,M){let m=0;for(let e of P.conflict){let[a,b]=e.split(',').map(Number);if(a===b)return -1;m|=M.get(e);}return m;}
function diskOracle(n,t,comp){
 assert(t<=1);let rim=[];for(let i=0;i<n;i++)rim.push(i,n+2*t+i);let F=[rim],E=comp.slice();
 if(t){let j=E.findIndex(e=>e.some(a=>a>=n)&&e.some(a=>a<n));if(j>=0){let[a,p]=E.splice(j,1)[0];if(a>=n)[a,p]=[p,a];let k=rim.indexOf(a),q=n+((p-n)^1);F=[rim.slice(0,k+1).concat([p,q,p,a],rim.slice(k+1))];}else E=E.filter(e=>e.every(a=>a<n));}
 // Insert every remaining selected comparison into an actual current inner face at specified occurrences.
 E.sort((a,b)=>+(a.some(v=>v>=n))-+(b.some(v=>v>=n)));
 function rec(i,F){ctr.oracleFaceNodes++;if(i===E.length)return true;let[a,b]=E[i];for(let f=0;f<F.length;f++){let L=F[f],A=L.map((v,k)=>v===a?k:-1).filter(k=>k>=0),B=L.map((v,k)=>v===b?k:-1).filter(k=>k>=0);for(let x of A)for(let y of B){let p=Math.min(x,y),q=Math.max(x,y);let C=L.slice(p,q+1),D=L.slice(q).concat(L.slice(0,p+1)),G=F.slice();G.splice(f,1,C,D);if(rec(i+1,G))return true;}}return false;}
 return rec(0,F);
}
function planeTable(n){let {L,M}=makePairs(n),T=[new Map,new Map];for(let d=0;d<1<<L.length;d++){let E=L.filter((_,i)=>d>>i&1);if(diskOracle(n,0,E))T[0].set(d,[d]);}
 for(let code=0;code<3**n;code++){let x=code,A=[];for(let a=0;a<n;a++){let v=x%3;x=Math.floor(x/3);if(v)A.push([a,n+v-1]);}let latent=exactMask(projection(n,1,A),M);assert(latent>=0);let rem=((1<<L.length)-1)^latent;
  for(let d=rem;;d=(d-1)&rem){let E=A.concat(L.filter((_,i)=>d>>i&1));ctr.oracleNetworks++;if(diskOracle(n,1,E)){ctr.oraclePlane++;let H=latent|d;if(!T[1].has(H))T[1].set(H,[]);let S=T[1].get(H);if(!S.some(m=>(m&d)===m)){for(let i=S.length-1;i>=0;i--)if((S[i]&d)===d)S.splice(i,1);S.push(d);}}if(!d)break;}
 }return{T,L,M};}
function faces(R,E){let darts=new Set,F=[];for(let a=0;a<R.length;a++)for(let b of R[a])if(!darts.has(a+','+b)){let u=a,v=b,L=[];do{assert(!darts.has(u+','+v));darts.add(u+','+v);L.push(u);let Q=R[v],i=Q.indexOf(u);assert(i>=0);[u,v]=[v,Q[(i+Q.length-1)%Q.length]];}while(u!==a||v!==b);F.push(L);}return F;}
const crosses=(a,b,c,d)=>{if(a>b)[a,b]=[b,a];if(c>d)[c,d]=[d,c];return a<c&&c<b&&b<d||c<a&&a<d&&d<b;};
function coreRun(n,H,D,K,t,only=null){
 if(!H.size)return {E:[],price:0};let order=Array.from({length:n},(_,i)=>i),start=order.findIndex(a=>K.has(a));assert(start>=0);order=order.slice(start).concat(order.slice(0,start));let roots=order.filter(a=>K.has(a)),k=roots.length,idx=new Map(roots.map((v,i)=>[v,i])),N0=k+2*t,rim=[],gaps=[],out=[];
 let N=N0;for(let i=0;i<k;i++){rim.push(i);let d=N++;rim.push(d);if(k===1){d=N++;rim.push(d);}gaps.push([d,(i+1)%k]);}
 let gap=-1;for(let a of order){if(K.has(a))gap=idx.get(a);else out.push({a,g:gap});}
 let rimSet=new Set(rim),cand=[];for(let a=0;a<k;a++){for(let b=a+1;b<k;b++)if(D.has(key(roots[a],roots[b])))cand.push([a,b]);for(let b=k;b<N0;b++)cand.push([a,b]);}
 for(let a=k;a<N0;a++)for(let b=a+1;b<N0;b++)if(((a-k)>>1)!==((b-k)>>1))cand.push([a,b]);
 assert(cand.length<25);
 function pattern(C){let hid=C.filter(v=>v>=k&&v<N0),direct=C.filter(v=>v<k),A=new Set(hid.map(v=>k+((v-k)^1))),Q=[...A];for(let v of Q)for(let u of reachAdj[v])if(!A.has(u)){A.add(u);Q.push(u);}return{hid,direct,reach:A};}
 let reachAdj=[];
 const latent=(A,B)=>B.hid.some(v=>A.reach.has(v));
 for(let m=0;m<1<<cand.length;m++){
  let comp=cand.filter((_,i)=>m>>i&1);if(only&&!only(comp))continue;ctr.corePatterns++;
  reachAdj=Array.from({length:N0},()=>[]);let coreFan=Array.from({length:N},()=>[]);
  for(let[a,b]of comp){coreFan[a].push(b);coreFan[b].push(a);if(a>=k&&b>=k){reachAdj[a].push(k+((b-k)^1));reachAdj[b].push(k+((a-k)^1));}}
  let KP=roots.map((_,i)=>pattern(coreFan[i]));if(KP.some(A=>latent(A,A)))continue;let legal=true;for(let a=0;a<k;a++)for(let b=a+1;b<k;b++)if((KP[a].direct.includes(b)||latent(KP[a],KP[b]))!==H.has(key(roots[a],roots[b])))legal=false;if(!legal)continue;
  let adj=coreFan.map(L=>L.slice()),E=new Set(comp.map(e=>key(...e)));function add(a,b){assert(!E.has(key(a,b)));E.add(key(a,b));adj[a].push(b);adj[b].push(a);}for(let i=0;i<rim.length;i++)add(rim[i],rim[(i+1)%rim.length]);for(let j=0;j<t;j++)add(k+2*j,k+2*j+1);
  let seen=new Set([0]),Q=[0];for(let u of Q)for(let v of adj[u])if(!seen.has(v)){seen.add(v);Q.push(v);}if(seen.size!==N)continue;
  let R=adj.map(()=>[]),vars=Array.from({length:N},(_,i)=>i),result=null;
  function rotation(i){if(i===N){ctr.coreRotations++;let FF=faces(R,E);if(N-E.size+FF.length!==2)return false;ctr.corePlane++;let GF=[];for(let [a,b]of gaps){let hit=[];for(let f=0;f<FF.length;f++)for(let u=0;u<FF[f].length;u++)if(FF[f][u]===a&&FF[f][(u+1)%FF[f].length]===b)hit.push([f,u]);assert.equal(hit.length,1);GF.push(hit[0]);}
    let types=[],perGap=Array.from({length:k},()=>[]);
    for(let g=0;g<k;g++){if(!out.some(v=>v.g===g))continue;let[f,u]=GF[g],L=FF[f],occ=Array.from({length:N0},(_,v)=>L.map((x,i)=>x===v?i:-1).filter(i=>i>=0)),C=[],slots=[];
     function build(v){if(v===N0){let P=pattern(C);if(latent(P,P))return;let type={g,f,u,P,slots:slots.slice(),neighbors:C.slice(),id:types.length};types.push(type);perGap[g].push(type);ctr.types++;return;}build(v+1);for(let s of occ[v]){C.push(v);slots.push(s);build(v+1);C.pop();slots.pop();}}
     build(0);
    }
    let cm=new Map;function compatible(A,B){let key=A.id+','+B.id;if(cm.has(key))return cm.get(key);ctr.compatiblePairs++;let ok=true;if(latent(A.P,B.P)||latent(B.P,A.P))ok=false;else if(A.f===B.f){let p=3*A.u+1,q=3*B.u+(A.g===B.g?2:1);for(let a of A.slots)for(let b of B.slots)if(crosses(p,3*a,q,3*b))ok=false;}cm.set(key,ok);return ok;}
    let S=new Map([[0n,null]]),layers=[];
    for(let {a,g}of out){let options=perGap[g].filter(T=>roots.every((v,i)=>{let direct=T.P.direct.includes(i);return(!direct||D.has(key(a,v)))&&(direct||latent(T.P,KP[i]))===H.has(key(a,v));}));
     let U=new Map;for(let [mask]of S)for(let T of options){ctr.scanTransitions++;let ok=true;for(let A of types)if(mask>>BigInt(A.id)&1n&&!compatible(A,T)){ok=false;break;}if(!ok)continue;let next=mask|1n<<BigInt(T.id);if(!U.has(next))U.set(next,{mask,T});}ctr.scanStates+=U.size;if(!U.size)return false;layers.push(U);S=U;
    }
    let M=[...S.keys()][0],chosen=[];for(let i=layers.length-1;i>=0;i--){let p=layers[i].get(M);chosen[i]=p.T;M=p.mask;}
    let physical=v=>v<k?roots[v]:n+v-k,W=comp.map(e=>e.map(physical));for(let i=0;i<out.length;i++)for(let v of chosen[i].neighbors)W.push([out[i].a,physical(v)]);
    let P=projection(n,t,W);assert(eq(P.conflict,H),JSON.stringify({H:[...H],W,P:[...P.conflict]}));ctr.returnedGraphs++;assert(t<=1?diskOracle(n,t,W):embed(n,t,W,false));result={E:W,price:t};return true;
   }
   let a=vars[i],L=adj[a];if(rimSet.has(a)){let q=rim.indexOf(a),next=rim[(q+1)%rim.length],prev=rim[(q+rim.length-1)%rim.length],fan=L.filter(v=>v!==next&&v!==prev);return perms(fan,P=>{R[a]=[next,...P,prev];return rotation(i+1);});}
   assert(L.length);return perms(L.slice(1),P=>{R[a]=[L[0],...P];return rotation(i+1);});
  }
  if(rotation(0))return result;
 }
 return null;
}
function chooseCover(n,H){let best=null;for(let m=0;m<1<<n;m++){let L=Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1);if(best&&L.length>=best.length)continue;if([...H].every(e=>{let[a,b]=e.split(',').map(Number);return L.includes(a)||L.includes(b);}))best=L;}return new Set(best);}
for(let n=2;n<=4;n++){let{T,L,M}=planeTable(n);for(let h=0;h<1<<L.length;h++){let H=new Set(L.filter((_,i)=>h>>i&1).map(e=>key(...e))),K=chooseCover(n,H);if(K.size===0){ctr.k0++;continue;}
 for(let d=h;;d=(d-1)&h){let D=new Set(L.filter((_,i)=>d>>i&1).map(e=>key(...e)));ctr.tests++;let y0=(T[0].get(h)||[]).some(m=>(m&d)===m),y1=y0||(T[1].get(h)||[]).some(m=>(m&d)===m),x0=coreRun(n,H,D,K,0);
 assert.equal(!!x0,y0,JSON.stringify({n,h,d,K:[...K],t:0}));if(x0)ctr.feasible0++;else{let x1=coreRun(n,H,D,K,1);assert.equal(!!x1,y1,JSON.stringify({n,h,d,K:[...K],t:1}));if(x1)ctr.feasible1++;else ctr.no1++;}if(!d)break;}
 }}
// Fixed t=2 core patterns on a few known star/circular H stocks, larger actual boundary word.
for(let n=5;n<=10;n++){let H=new Set(Array.from({length:n-2},(_,i)=>[key(0,i+2),key(1,i+2)]).flat()),K=new Set([0,1]),D=new Set;let x=coreRun(n,H,D,K,1);assert(x);ctr.largeCircle++;}
for(let n=4;n<=5;n++){let A=[0,2],B=Array.from({length:n},(_,i)=>i).filter(i=>!A.includes(i)),H=new Set(A.flatMap(a=>B.map(b=>key(a,b)))),K=new Set(A),D=new Set;assert(!coreRun(n,H,D,K,1));let x=coreRun(n,H,D,K,2);assert(x);ctr.coreT2Checks++;}
console.log(JSON.stringify(ctr));
