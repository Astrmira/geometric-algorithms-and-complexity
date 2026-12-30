
'use strict';
const assert=require('node:assert/strict');
const S={stocks:0,feasibleOrders:0,forbiddenOrders:0,expectedTwo:0,expectedNotTwo:0,bank3Candidates:0,bank4Candidates:0,actualCandidates:0,earlyDemandChecks:0,attachmentNodes:0,faceNodes:0,planarPositive:0,positive3State:0,positive4State:0,actualDarts:0,contiguous3:0,split3:0,split4:0,constructSegments:0,constructDemands:0,bankStocks:0,bankStates:0,bankTracePairs:0,bankCommonColors:0};
const key=(a,b)=>a<b?a+','+b:b+','+a;
function criterion(C){let n=C.length,runs=[0,0,0],sizes=[0,0,0],cross=false;for(let i=0;i<n;i++){sizes[C[i]]++;if(C[i]!==C[(i+n-1)%n])runs[C[i]]++;}
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)if(C[a]===C[c]&&C[b]===C[d]&&C[a]!==C[b])cross=true;
 let feasible=!cross&&runs.every(x=>x<=2),j=runs.indexOf(2);if(feasible)assert(runs.filter(x=>x===2).length<=1);
 return{feasible,two:feasible&&(j<0?sizes.includes(1):sizes[j]===2),sizes,runs,j};
}
function perm(A){if(!A.length)return[[]];return A.flatMap((a,i)=>perm(A.filter((_,j)=>j!==i)).map(L=>[a,...L]));}
function allCandidates(C){
 let n=C.length,L=[],add=(stateWords,comp,kind)=>{let E=comp.slice();for(let a=0;a<n;a++)for(let p of stateWords[C[a]])E.push([a,n+p]);L.push({E,kind});};
 for(let p of perm([0,1,2])){let words=p.map(s=>s===0?[0,2]:s===1?[1]:[3]);add(words,[[n,n+2]],3);}
 for(let s0=0;s0<4;s0++)for(let P of perm([0,1,2,3].filter(x=>x!==s0))){
  let W=P.map(x=>[x&1,2+(x>>1&1)]);
  add(W,[],4);
  for(let i=0;i<3;i++){let x=P[i],z=x^s0;if(z===1||z===2){let U=W.map(L=>L.slice());U[i]=[z===1?U[i][1]:U[i][0]];add(U,[],4);}}
 }
 let unique=new Map;for(let X of L){let k=X.E.map(e=>key(...e)).sort().join(';');if(!unique.has(k))unique.set(k,X);}return [...unique.values()];
}
function projection(n,t,E,C,construct=false){
 let G=Array.from({length:n+2*t},()=>[]),mate=a=>n+((a-n)^1);
 for(let[a,b]of E){if(b>=n)G[a].push(mate(b));if(a>=n)G[b].push(mate(a));}
 let H=new Set;for(let a=0;a<n;a++){let Q=[a],V=new Set(Q);for(let u of Q)for(let v of G[u])if(!V.has(v)){V.add(v);Q.push(v);}for(let[x,y]of E){if(x<n&&V.has(y))H.add(key(a,x));if(y<n&&V.has(x))H.add(key(a,y));}}
 for(let a=0;a<n;a++)for(let b=a;b<n;b++){assert.equal(H.has(key(a,b)),C[a]!==C[b],JSON.stringify({C,n,t,E,a,b}));if(construct)S.constructDemands++;else S.earlyDemandChecks++;}
}

function bankCheck(n,t,E,C,kind=null){
 let W=Array.from({length:n},()=>[]),D=[];for(let[a,b]of E){if(a<n)W[a].push(b);else if(b<n)W[b].push(a);else D.push([a,b]);}
 let neg=(s,p)=>((s>>((p-n)>>1))&1)===((p-n)&1),B=[];
 for(let s=0;s<1<<t;s++)if(D.every(([a,b])=>neg(s,a)||neg(s,b)))B.push(s);if(kind!==null)assert.equal(B.length,kind);assert(B.length);
 let T=W.map(A=>B.reduce((z,s,i)=>z|(A.every(p=>neg(s,p))?1<<i:0),0));assert(T.every(x=>x!==0));
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){assert.equal((T[a]&T[b])===0,C[a]!==C[b]);S.bankTracePairs++;}
 for(let c of new Set(C)){let m=(1<<B.length)-1;for(let a=0;a<n;a++)if(C[a]===c)m&=T[a];assert(m);S.bankCommonColors++;}
 S.bankStocks++;S.bankStates+=B.length;
}

function diskOracle(n,E){
 let rim=Array.from({length:n},(_,i)=>i).flatMap(a=>[a,n+4+a]),F=[rim],actual=null;
 function insert(rem,F){
  S.faceNodes++;if(!rem.length){actual=F;return true;}
  let best=-1,opts=null;
  for(let i=0;i<rem.length;i++){let[a,b]=rem[i],L=[];
   for(let f=0;f<F.length;f++){let A=F[f].map((v,j)=>v===a?j:-1).filter(j=>j>=0),B=F[f].map((v,j)=>v===b?j:-1).filter(j=>j>=0);
    for(let x of A)for(let y of B)L.push([f,Math.min(x,y),Math.max(x,y)]);}
   if(!L.length)return false;if(opts===null||L.length<opts.length){opts=L;best=i;}
  }
  let N=rem.filter((_,i)=>i!==best);for(let[f,a,b]of opts){let L=F[f],A=L.slice(a,b+1),B=L.slice(b).concat(L.slice(0,a+1));assert(A.length>=3&&B.length>=3);let R=F.slice();R.splice(f,1,A,B);if(insert(N,R))return true;}return false;
 }
 function attach(mask,rem,F){
  S.attachmentNodes++;if(mask===3)return insert(rem,F);
  let inMask=a=>a<n||(mask>>((a-n)>>1)&1);
  for(let j=0;j<2;j++)if(!(mask>>j&1))for(let i=0;i<rem.length;i++){
   let [a,b]=rem[i];if(a>=n&&((a-n)>>1)===j)[a,b]=[b,a];
   if(!(b>=n&&((b-n)>>1)===j&&inMask(a)))continue;
   let mate=n+((b-n)^1);for(let f=0;f<F.length;f++)for(let k=0;k<F[f].length;k++)if(F[f][k]===a){
    let R=F.slice();R[f]=R[f].slice(0,k).concat([a,b,mate,b],R[f].slice(k));
    if(attach(mask|(1<<j),rem.filter((_,i0)=>i0!==i),R))return true;
   }
  }
  return false;
 }
 if(!attach(0,E,F))return false;
 let FF=actual.concat([rim.slice().reverse()]),N=2*n+4,EE=new Set(rim.map((a,i)=>key(a,rim[(i+1)%rim.length])));EE.add(key(n,n+1));EE.add(key(n+2,n+3));E.forEach(e=>EE.add(key(...e)));
 let D=new Set,R=Array.from({length:N},()=>new Map);
 for(let L of FF)for(let i=0;i<L.length;i++){let a=L[i],b=L[(i+1)%L.length],c=L[(i+2)%L.length];assert(EE.has(key(a,b)));assert(!D.has(a+','+b));D.add(a+','+b);assert(!R[b].has(a));R[b].set(a,c);}
 assert.equal(D.size,EE.size*2);assert.equal(N-EE.size+FF.length,2);for(let M of R){let a=[...M.keys()][0],v=a,k=0;do{assert(++k<=M.size);v=M.get(v);assert(v!==undefined);}while(v!==a);assert.equal(k,M.size);}S.actualDarts+=D.size;return true;
}
for(let n=3;n<=8;n++){let C=[0];function rec(){if(C.length===n){if(new Set(C).size!==3)return;let K=criterion(C);
  // All feasible orders; a deterministic bounded sample of all-budget-forbidden orders too.
  if(!K.feasible&&S.forbiddenOrders>=120)return;S.stocks++;if(K.feasible)S.feasibleOrders++;else S.forbiddenOrders++;
  if(K.two)S.expectedTwo++;else S.expectedNotTwo++;
  let ok=false;for(let {E,kind}of allCandidates(C)){S.actualCandidates++;S.bank3Candidates+=+(kind===3);S.bank4Candidates+=+(kind===4);projection(n,2,E,C);bankCheck(n,2,E,C,kind);
   if(diskOracle(n,E)){ok=true;S.planarPositive++;S.positive3State+=+(kind===3);S.positive4State+=+(kind===4);break;}}
  assert.equal(ok,K.two,JSON.stringify({C,K}));return;}
 for(let a=0;a<=Math.min(2,Math.max(...C)+1);a++){C.push(a);rec();C.pop();}}rec();}
function orient(a,b,c){return(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);}
function on(a,b,c){return orient(a,b,c)===0&&Math.min(a[0],b[0])<=c[0]&&c[0]<=Math.max(a[0],b[0])&&Math.min(a[1],b[1])<=c[1]&&c[1]<=Math.max(a[1],b[1]);}
function inter(P,e,f){let[a,b]=e.map(v=>P[v]),[c,d]=f.map(v=>P[v]);let x=orient(a,b,c),y=orient(a,b,d),z=orient(c,d,a),w=orient(c,d,b);return x*y<0&&z*w<0||on(a,b,c)||on(a,b,d)||on(c,d,a)||on(c,d,b);}
function geometry(P,E){for(let i=0;i<E.length;i++)for(let j=0;j<i;j++){let[a,b]=E[i],[c,d]=E[j];if(a===c||a===d||b===c||b===d){let u=[a,b].find(v=>v===c||v===d),v=a===u?b:a,w=c===u?d:c;assert(!on(P[u],P[v],P[w])&&!on(P[u],P[w],P[v]));}else assert(!inter(P,E[i],E[j]),JSON.stringify({P,e:E[i],f:E[j]}));S.constructSegments++;}}
for(let a=1;a<=5;a++)for(let b=1;b<=5;b++)for(let c=1;c<=5;c++){
 let C=[],P=[],E=[],M=[],n=a+b+c;for(let i=0;i<a;i++){C.push(0);P.push([2*i-a+1,10]);}for(let i=0;i<b;i++){C.push(1);P.push([10,b-1-2*i]);}for(let i=0;i<c;i++){C.push(2);P.push([c-1-2*i,-10]);}
 P.push([0,3],[0,6],[3,0],[6,0],[0,-3],[0,-6]);M.push([n,n+1],[n+2,n+3],[n+4,n+5]);E.push([n,n+2],[n+2,n+4],[n+4,n]);
 for(let i=0;i<n;i++)E.push([i,n+2*C[i]+1]);geometry(P,M.concat(E));projection(n,3,E,C,true);bankCheck(n,3,E,C);S.contiguous3++;
}
for(let a=1;a<=5;a++)for(let b=1;b<=5;b++)for(let c=1;c<=5;c++){
 // A split into a first-run leaves and c second-run leaves, B b leaves, C singleton.
 let C=[],P=[],E=[],M=[],n=a+b+c+1;for(let i=0;i<a;i++){C.push(0);P.push([-10,2*i-a]);}for(let i=0;i<b;i++){C.push(1);P.push([2*i-b+1,10]);}for(let i=0;i<c;i++){C.push(0);P.push([10,c-2*i-2]);}C.push(2);P.push([0,-10]);
 P.push([-6,-1],[-3,-1],[0,6],[0,3],[6,-1],[3,-1]);M.push([n,n+1],[n+2,n+3],[n+4,n+5]);E.push([n+3,n+1],[n+3,n+5],[n-1,n+1],[n-1,n+3],[n-1,n+5]);
 for(let i=0;i<n-1;i++)E.push([i,i<a?n:i<a+b?n+2:n+4]);geometry(P,M.concat(E));projection(n,3,E,C,true);bankCheck(n,3,E,C);S.split3++;
}
for(let a=1;a<=4;a++)for(let b=1;b<=4;b++)for(let c=1;c<=4;c++)for(let d=1;d<=4;d++){
 // Diamond A representative on left/right; expand each long run into a real paid proxy if needed.
 let C=[],P=[],E=[],M=[],n=a+b+c+d,t=2+(a>1)+(c>1);for(let i=0;i<a;i++){C.push(0);P.push([-12,2*i-a+1]);}for(let i=0;i<b;i++){C.push(1);P.push([2*i-b+1,10]);}for(let i=0;i<c;i++){C.push(0);P.push([12,c-1-2*i]);}for(let i=0;i<d;i++){C.push(2);P.push([d-1-2*i,-10]);}
 P.push([0,-2],[0,-5],[0,2],[0,5]);M.push([n,n+1],[n+2,n+3]);E.push([n,n+2]);
 let next=n+4;function Agroup(start,len,left){if(len===1){E.push([start,n],[start,n+2]);return;}let x=left?-8:8,y=left?-10:10;let v=next++,m=next++;P.push([x,0],[y,0]);M.push([v,m]);E.push([v,n],[v,n+2]);for(let j=0;j<len;j++)E.push([start+j,m]);}
 Agroup(0,a,true);Agroup(a+b,c,false);for(let i=a;i<a+b;i++)E.push([i,n+3]);for(let i=a+b+c;i<n;i++)E.push([i,n+1]);assert.equal(P.length,n+2*t);geometry(P,M.concat(E));projection(n,t,E,C,true);bankCheck(n,t,E,C);S.split4++;
}
console.log(JSON.stringify(S));
