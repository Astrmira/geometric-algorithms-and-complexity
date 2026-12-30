
'use strict';
const assert=require('node:assert/strict'),key=(a,b)=>a<b?a+','+b:b+','+a;
let mode=process.argv[2]||'A',stocks={A:[[2,1],[5,4],[6,4],[1,3],[3,4]],B:[[1,2],[5,4],[6,4],[2,3],[3,4]],C:[[1,3],[2,3],[6,5],[3,4],[4,5]],D:[[1,3],[2,3],[5,6],[3,4],[4,6]],P:[[1,2],[1,3],[6,5],[1,4],[4,6]]},F=stocks[mode];assert(F);let n=7,t=3,N=n+2*t,A=mode==='A'||mode==='P'?1:mode==='B'?2:3,B=mode==='A'||mode==='B'?4:mode==='C'?5:6,sizes=F,FS=new Set(F.map(e=>key(...e))),demand=(a,b)=>a!==b&&(!a||!b||FS.has(key(a,b))),M0=[F[0],F[2]];assert(M0.flat().length===new Set(M0.flat()).size);function atomAudit(n,N,comp,F,variant=0){
 const key=(a,b)=>a<b?a+','+b:b+','+a, assert=require('node:assert/strict'),mate=p=>n+((p-n)^1),C=Array.from({length:N},()=>[]),phys=new Set,oldA=Array.from({length:n},()=>[]);
 for(let[a,b]of comp){assert(a>=n||b>=n);C[a].push(b);C[b].push(a);phys.add(key(a,b));}
 for(let a=n;a<N;a+=2)phys.add(key(a,a+1));for(let[a,b]of F){oldA[a].push(b);oldA[b].push(a);}
 let seed=(Math.imul(variant+1,2654435761)+n*17+N)>>>0;function shuffle(A){A=A.slice();for(let i=A.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;let j=seed%(i+1);[A[i],A[j]]=[A[j],A[i]];}return A;}
 if(variant)for(let a=0;a<N;a++)C[a]=shuffle(C[a]);
 function closure(a){let pred=new Map,Q=[];for(let p of C[a]){assert(p>=n&&!pred.has(p));pred.set(p,null);Q.push(p);}for(let i=0;i<Q.length;i++){let p=Q[i];for(let v of C[mate(p)])if(v>=n&&!pred.has(v)){pred.set(v,p);Q.push(v);}}for(let p of Q)assert(!pred.has(mate(p)));return pred;}
 let B=Array.from({length:n},(_,i)=>closure(i));
 function path(a,b){let t=C[b].filter(p=>B[a].has(mate(p)));assert(t.length);let p=mate(variant?t[(variant+b)%t.length]:t[0]),Q=[];while(p!==null){Q.push(p);p=B[a].get(p);assert(p!==undefined);}Q.reverse();let R=[a,...Q.flatMap(x=>[x,mate(x)]),b];assert.equal(new Set(R).size,R.length);for(let i=0;i<R.length-1;i++)assert(phys.has(key(R[i],R[i+1]))&&(i===0||R[i]>=n));return R;}
 const T=Array(n).fill(null);for(let a=1;a<n;a++)T[a]=path(0,a);let pair=p=>Math.floor((p-n)/2),coord=R=>R.filter(p=>p>=n).map(pair),desc=new Map,treeEdges=new Set,treeVertices=new Set,branches=new Map,branchOf=new Map;
 for(let a=1;a<n;a++){let R=T[a],f=R[1];if(!branches.has(f))branches.set(f,[]);branches.get(f).push(a);branchOf.set(a,f);for(let i=0;i<R.length-1;i++){treeEdges.add(key(R[i],R[i+1]));treeVertices.add(R[i]);treeVertices.add(R[i+1]);}for(let k of new Set(coord(R))){if(!desc.has(k))desc.set(k,[]);desc.get(k).push(a);}}
 assert.equal(treeEdges.size+1,treeVertices.size);for(let V of desc.values()){assert.equal(V.length,V.at(-1)-V[0]+1);Audit.descendantIntervals++;}Audit.treeEdges+=treeEdges.size;Audit.rootBranches+=branches.size;
 let comps=[],seen=new Set;for(let a=1;a<n;a++)if(!seen.has(a)){let R=[a];seen.add(a);for(let i=0;i<R.length;i++)for(let v of oldA[R[i]])if(!seen.has(v)){R.push(v);seen.add(v);}R.sort((a,b)=>a-b);assert.equal(R.length,R.at(-1)-R[0]+1);comps.push(R);}
 let longs=[],single=[],numAtoms=0;
 for(let R of comps){if(R.length===1)continue;let A=[];if(R.length===2)A.push([R[0],R[1],R[0]]);else{let P=R.filter(a=>oldA[a].length>=2);if(P[0]>R[0])A.push([R[0],P[0],P[0]]);for(let i=0;i<P.length-1;i++){let[a,b]=P.slice(i,i+2),c=b-a===1?a:oldA[a].includes(a+1)?a:b;A.push([a,b,c]);}if(P.at(-1)<R.at(-1))A.push([P.at(-1),R.at(-1),P.at(-1)]);}numAtoms+=A.length;
  for(let i=0;i<A.length;){let[a,b,c]=A[i];if(b-a>=2){longs.push([a,b,c]);i++;}else{let j=i;while(j<A.length&&A[j][1]-A[j][0]===1)j++;for(let u=i;u<j;u+=2)single.push(A[u].slice(0,2));i=j;}}
 }
 let Lmarks=new Map,Mmarks=new Map,allLong=new Set,lastS=new Set;let potential=P=>Array.from(new Set(coord(P)));
 for(let[a,b,X]of longs){let Y=X===a?b:a,W=a+1+(variant%(b-a-1));assert(W!==X&&W!==Y&&oldA[W].length===1&&oldA[W][0]===X);let P=T[X].slice().reverse(),R=path(Y,X),S=T[W].slice().reverse(),hit=L=>L.findIndex(v=>P.includes(v)),ir=hit(R),is=hit(S);assert(ir>=1&&is>=1);let u=R[ir],v=S[is];assert(P.indexOf(u)<P.indexOf(v));if(u<n)assert.equal(u,X);else assert(B[Y].has(u)&&B[0].has(u));if(v<n)assert.equal(v,0);else assert(B[W].has(v)&&B[X].has(v));
  Audit.longClipChecks++;if(u<n)Audit.oldXHits++;if(v<n)Audit.oldZHits++;if(u>=n&&v>=n)Audit.bothInteriorHits++;
  let I=R.slice(0,ir),J=S.slice(0,is),Z=I.filter(v=>v>=n&&J.includes(v));assert(Z.length);let k=pair(Z[variant%Z.length]),p=n+2*k,q=p+1;if(!B[X].has(p))[p,q]=[q,p];assert(B[X].has(p)&&B[0].has(p)&&B[Y].has(q)&&B[W].has(q));assert(!P.includes(p)&&!P.includes(q)&&desc.has(k)&&desc.get(k).includes(W)&&!desc.get(k).includes(X));assert(desc.get(k).every(v=>(v-X)*(W-X)>0));assert(!Lmarks.has(k));Lmarks.set(k,{X,Y,W,a,b});allLong.add(k);Audit.longMarks++;
 }
 for(let[U,V]of single){let Q=path(U,V),K=potential(Q);for(let k of K){assert(!lastS.has(k));lastS.add(k);if(Lmarks.has(k)){let {X}=Lmarks.get(k);assert(X===U||X===V);assert(!potential(T[U]).includes(k)&&!potential(T[V]).includes(k));Audit.singleLongHits++;assert.fail('signed side confinement violated');}}let free=K.filter(k=>!allLong.has(k));assert(free.length);let k=free[variant%free.length];assert(!Mmarks.has(k));Mmarks.set(k,{U,V,Q});Audit.singleMarks++;}
 let marks=new Map([...Lmarks,...Mmarks]);assert.equal(marks.size,longs.length+single.length);let total=(N-n)/2;assert(marks.size+1<=total);Audit.priceChecks++;Audit.maxP=Math.max(Audit.maxP,marks.size);
 if(C[0].length===1){let k=pair(C[0][0]);assert(!marks.has(k));Audit.singletonChecks++;}
 // Check partial first-branch arrows and the equality-case obstruction on genuine stocks.
 let arrows=new Map,rootMark=new Map;
 for(let[f,R]of branches){let k=pair(f),mark=marks.get(k);if(!mark){Audit.unmarkedFirst++;continue;}let X=mark.X??(B[mark.U].has(f)?mark.U:mark.V);assert(B[X].has(f)&&!R.includes(X));let next=branchOf.get(X);assert(next!==f&&branches.has(next));for(let a of R)assert(oldA[a].includes(X));arrows.set(f,next);rootMark.set(f,{X,k,mark});Audit.markedFirst++;}
 assert(arrows.size<branches.size);Audit.unmarkedRootChecks++;
 for(let f of arrows.keys()){let j=f,L=new Set;while(arrows.has(j)){assert(!L.has(j));L.add(j);j=arrows.get(j);}Audit.arrowsAcyclic++;}
 Audit.stocks++;Audit.maxN=Math.max(Audit.maxN,n);Audit.maxPairs=Math.max(Audit.maxPairs,total);
}
let Audit={stocks:0,arrowsAcyclic:0,unmarkedRootChecks:0,treeEdges:0,rootBranches:0,descendantIntervals:0,longClipChecks:0,oldXHits:0,oldZHits:0,bothInteriorHits:0,longMarks:0,singleLongHits:0,singleMarks:0,priceChecks:0,singletonChecks:0,maxP:0,unmarkedFirst:0,markedFirst:0,twoCycles:0,twoCycleUnmarkedCrossings:0,maxN:0,maxPairs:0};
const forestStock=F;
const neg=(s,p)=>((s>>(p>>1))&1)===(p&1),pop=w=>{let z=0;while(w){w&=w-1;z++;}return z;},E=[];for(let p=0;p<2*t;p++)for(let q=p+1;q<2*t;q++)if((p>>1)!==(q>>1))E.push([p,q]);
const negMask=Array.from({length:2*t},(_,p)=>Array.from({length:1<<t},(_,s)=>neg(s,p)?1<<s:0).reduce((a,b)=>a|b,0));let W=[];for(let j=0;j<3**t;j++){let x=j,w=0,T=(1<<(1<<t))-1;for(let i=0;i<t;i++){let y=x%3;x=Math.floor(x/3);if(y){let p=2*i+y-1;w|=1<<p;T&=negMask[p];}}if(w)W.push({w,T,d:pop(w)});}
const oracle=process.argv[3]||'global',prune=process.argv[4]||'minimal',crypto=require('node:crypto'),digest=crypto.createHash('sha256');let cw=null;
const S={banks:0,caseBanks:0,nodes:0,capPrunes:0,tracePrunes:0,exactStocks:0,minimalStocks:0,distinct:0,oracleTests:0,oracleNodes:0,faceInsertions:0,successes:0,crossWitnesses:0,maxPath:0},seen=new Set;let witness=null;
function plane(edges){S.oracleTests++;let B=Array.from({length:n},(_,i)=>i),present=new Set(B),R=edges.slice(),A=[];while(true){let i=R.findIndex(([a,b])=>present.has(a)!==present.has(b));if(i<0)break;let[a,b]=R.splice(i,1)[0];if(!present.has(a))[a,b]=[b,a];present.add(b);A.push([a,b]);}if(!R.every(e=>e.every(a=>present.has(a))))return null;
 function newV(i,F){S.oracleNodes++;if(i===A.length)return oldE(F,R);let[a,b]=A[i];for(let j=0;j<F.length;j++){let L=F[j];for(let x=0;x<L.length;x++)if(L[x]===a){let Q=F.slice();Q[j]=L.slice(0,x).concat([a,b],L.slice(x));S.faceInsertions++;let P=newV(i+1,Q);if(P)return P;}}return null;}
 function places(F,a,b){let R=[];for(let j=0;j<F.length;j++){let L=F[j];for(let i=0;i<L.length;i++)if(L[i]===a)for(let z=0;z<L.length;z++)if(L[z]===b){let[u,v]=i<z?[i,z]:[z,i];if(v-u>=2&&L.length-v+u>=2)R.push([j,u,v]);}}return R;}
 function oldE(F,R){S.oracleNodes++;if(!R.length)return F;let i=-1,best=null;for(let j=0;j<R.length;j++){let P=places(F,...R[j]);if(!P.length)return null;if(!best||P.length<best.length){i=j;best=P;}}let Q=R.slice();Q.splice(i,1);for(let[j,u,v]of best){let L=F[j],A=F.slice();A.splice(j,1,L.slice(u,v+1),L.slice(v).concat(L.slice(0,u+1)));S.faceInsertions++;let P=oldE(A,Q);if(P)return P;}return null;}
 return newV(0,[B]);}

function crosscut(edges){
 S.oracleTests++;cw=null;let adj=Array(N).fill(0),all=(1<<(2*t))-1;for(let[a,b]of edges){if(b>=n)adj[a]|=1<<(b-n);if(a>=n)adj[b]|=1<<(a-n);}
 function linked(a,b,mask){let Q=[],pred=Array(2*t).fill(-2),K=adj[a]&mask;while(K){let p=K&-K;K^=p;let j=Math.log2(p);Q.push(j);pred[j]=-1;}for(let i=0;i<Q.length;i++){let j=Q[i];if(adj[b]>>j&1){let L=[b];while(j>=0){L.push(n+j);j=pred[j];}L.push(a);return L.reverse();}let A=adj[n+j]&mask;while(A){let p=A&-A;A^=p;let u=Math.log2(p);if(pred[u]===-2){pred[u]=j;Q.push(u);}}}return null;}
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){let seen=new Set;
  function dfs(u,M,L){S.oracleNodes++;if(adj[c]>>(u-n)&1){let P=linked(b,d,all^M);if(P){cw=[L.concat(c),P];return true;}}let code=(u-n)*(1<<(2*t))+M;if(seen.has(code))return false;seen.add(code);let K=adj[u]&~M;while(K){let p=K&-K;K^=p;S.faceInsertions++;let v=n+Math.log2(p);if(dfs(v,M|p,L.concat(v)))return true;}return false;}
  let K=adj[a];while(K){let p=K&-K;K^=p;let v=n+Math.log2(p);if(dfs(v,p,[a,v])){let[P,Q]=cw;assert.equal(new Set(P.concat(Q)).size,P.length+Q.length);let X=new Set(edges.map(([x,y])=>key(x,y)));for(let L of cw)for(let i=0;i<L.length-1;i++)assert(X.has(key(L[i],L[i+1]))&&(i===0||L[i]>=n));return false;}}
 }
 return true;
}

for(let sub=0;sub<1<<E.length;sub++){
 let bank=(1<<(1<<t))-1,D=[];for(let i=0;i<E.length;i++)if(sub>>i&1){let[p,q]=E[i];bank&=negMask[p]|negMask[q];D.push(E[i]);}if(pop(bank)<3)continue;S.banks++;
 let O=W.map(x=>({...x,T:x.T&bank})).filter(x=>x.T);
 for(let [j,v]of M0){S.caseBanks++;let opts=Array.from({length:n},(_,a)=>O.filter(x=>a!==j&&a!==v||((x.w>>(a===j?0:1))&1)));
  let I=[j,v,0,...[A,B].filter(x=>x!==j&&x!==v),...Array.from({length:n-1},(_,i)=>i+1).filter(x=>x!==A&&x!==B&&x!==v&&x!==j)],min=Array(n+1).fill(0);assert.equal(new Set(I).size,n);for(let i=n-1;i>=0;i--)min[i]=min[i+1]+Math.min(...opts[I[i]].map(x=>x.d));
  let chosen=Array(n);function rec(i,d){S.nodes++;if(i===n){S.exactStocks++;
   if(prune==='minimal')for(let a=0;a<n;a++)for(let p=0;p<2*t;p++)if(chosen[a].w>>p&1){let w=chosen[a].w^(1<<p),T=bank;for(let q=0;q<2*t;q++)if(w>>q&1)T&=negMask[q];if(!chosen.some((x,b)=>demand(a,b)&&(x.T&T)))return;}
   S.minimalStocks++;let W=chosen.map(x=>x.w),id=sub+','+W.join(',');if(seen.has(id))return;seen.add(id);S.distinct++;let edges=[];for(let k=0;k<t;k++)edges.push([n+2*k,n+2*k+1]);for(let[p,q]of D)edges.push([n+p,n+q]);for(let a=0;a<n;a++)for(let p=0;p<2*t;p++)if(W[a]>>p&1)edges.push([a,n+p]);let F=oracle==='crosscut'?crosscut(edges):plane(edges);if(F){if(oracle!=='crosscut')for(let v=0;v<16;v++)atomAudit(n,N,edges.filter(([a,b])=>a<n||b<n||((a-n)^1)!==b-n),forestStock,v);if(!witness)witness={sub,D,W,edges,F};S.successes++;}else if(oracle==='crosscut'){S.crossWitnesses++;S.maxPath=Math.max(S.maxPath,...cw.map(L=>L.length));digest.update(JSON.stringify([sub,W,cw])+'\n');}return;}
   let a=I[i];for(let x of opts[a]){if(d+x.d+min[i+1]>n+2*t-2){S.capPrunes++;continue;}let ok=true;for(let h=0;h<i;h++){let b=I[h];if(!!(x.T&chosen[b].T)===demand(a,b)){ok=false;break;}}if(!ok){S.tracePrunes++;continue;}chosen[a]=x;rec(i+1,d+x.d);}
  }rec(0,0);
 }
}
console.log(JSON.stringify({mode,oracle,prune,sizes,S,witness,complete:true,Audit,witnessSHA256:digest.digest('hex')}));
