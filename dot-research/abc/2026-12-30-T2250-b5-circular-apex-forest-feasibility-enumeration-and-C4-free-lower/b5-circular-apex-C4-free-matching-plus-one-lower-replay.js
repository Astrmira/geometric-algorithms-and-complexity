
'use strict';
const assert=require('node:assert/strict'),key=(a,b)=>a<b?a+','+b:b+','+a;
const S={raw:0,c4free:0,forests:0,bankCases:0,wordNodes:0,exactStocks:0,forestExactStocks:0,arrowCycles:0,cycle2:0,cycle3plus:0,unitEntailments:0,apexDirectContacts:0,cycleEdges:0,sunStocks:0,maxCycle:0,sunProjectionChecks:0,thetaOrders:0,thetaPlanar:0,triangleSunOrders:0,triangleSunPlanar:0,faceNodes:0,faceInsertions:0};
function maxMatching(m,E){let best=[];function rec(V,R){if(!V.length){if(R.length>best.length)best=R;return;}let[a,...L]=V;rec(L,R);for(let b of L)if(E.has(key(a,b)))rec(L.filter(x=>x!==b),R.concat([[a,b]]));}rec(Array.from({length:m},(_,i)=>i+1),[]);return best;}
function c4free(m,E){let e=(a,b)=>E.has(key(a,b));for(let a=1;a<=m;a++)for(let b=a+1;b<=m;b++)for(let c=b+1;c<=m;c++)for(let d=c+1;d<=m;d++)if(e(a,b)&&e(b,c)&&e(c,d)&&e(d,a)||e(a,b)&&e(b,d)&&e(d,c)&&e(c,a)||e(a,c)&&e(c,b)&&e(b,d)&&e(d,a))return false;return true;}
function isForest(m,E){let P=Array.from({length:m+1},(_,i)=>i),find=a=>{while(a!==P[a])a=P[a];return a;};for(let[a,b]of E){let x=find(a),y=find(b);if(x===y)return false;P[y]=x;}return true;}
function audit(m,E,M,W,D,forces,entails){
 let r=M.length,n=m+1,design=M.flat(),arrow=[],es=new Set;for(let p=0;p<2*r;p++)es.add(key(n+p,n+(p^1)));for(let[a,b]of D)es.add(key(n+a,n+b));for(let a=0;a<n;a++)for(let p of W[a])es.add(key(a,n+p));
 function edge(a,b){return E.has(key(a,b));}
 for(let j=0;j<r;j++){
  let p=[2*j,2*j+1].find(p=>!forces(0,p^1));assert(p!==undefined);let U=design[p],q=W[U].find(q=>(q>>1)!==j&&forces(0,q^1));assert(q!==undefined);let k=q>>1,V=design[q^1];assert(edge(U,V));assert(es.has(key(U,n+q)));arrow.push({k,U,V,p,q});
 }
 let Q=[],seen=new Map,u=0;while(!seen.has(u)){seen.set(u,Q.length);Q.push(u);u=arrow[u].k;}let C=Q.slice(seen.get(u));assert(C.length>=2);S.arrowCycles++;S.cycle2+=+(C.length===2);S.cycle3plus+=+(C.length>=3);S.maxCycle=Math.max(S.maxCycle,C.length);
 let poly=[];
 for(let j=0;j<C.length;j++){let x=C[j],prev=C[(j+C.length-1)%C.length],a=arrow[x],b=arrow[prev],U=a.U,h=a.p,V=design[h^1],P=b.U;assert.equal(b.V,U);assert.equal(b.q,h^1);assert(forces(0,h));assert(W[P].includes(h^1)&&W[U].includes(h)&&W[V].includes(h^1));
  let A=W[0].filter(p=>entails(p,h));assert(A.length);for(let p of A){let R=design[p];assert(forces(R,h));assert(R!==V&&R!==P);if(R!==U){assert(edge(R,V)&&edge(V,U)&&edge(U,P)&&edge(P,R));throw Error('forest/C4-free contradiction not filtered');}assert.equal(p,h);S.unitEntailments++;}
  assert(W[0].includes(h));S.apexDirectContacts++;poly.push(P,n+(h^1),n+h);
 }
 assert.equal(new Set(poly).size,poly.length);for(let i=0;i<poly.length;i++){assert(es.has(key(poly[i],poly[(i+1)%poly.length])));S.cycleEdges++;}
 return {r,n,W,D,M,poly,edges:[...es].map(k=>k.split(',').map(Number))};
}
function enumerate(m,F,E){
 let M=maxMatching(m,E),r=M.length;if(!r)return;let n=m+1,design=M.flat(),req=Array(n).fill(-1);design.forEach((a,p)=>req[a]=p);
 let D0=[];for(let a=0;a<2*r;a++)for(let b=a+1;b<2*r;b++)if((a>>1)!==(b>>1))D0.push([a,b]);
 let nm=Array.from({length:2*r},(_,p)=>Array.from({length:1<<r},(_,s)=>((s>>(p>>1))&1)===(p&1)?1<<s:0).reduce((a,b)=>a|b,0)),all=(1<<(1<<r))-1,options=[];
 for(let j=1;j<3**r;j++){let x=j,W=[],T=all;for(let i=0;i<r;i++){let y=x%3;x=Math.floor(x/3);if(y){let p=2*i+y-1;W.push(p);T&=nm[p];}}options.push({W,T});}
 let demand=(a,b)=>a!==b&&(!a||!b||E.has(key(a,b))),forest=isForest(m,F);
 for(let mask=0;mask<1<<D0.length;mask++){
  S.bankCases++;let D=D0.filter((e,i)=>mask>>i&1),B=all;for(let[a,b]of D)B&=nm[a]|nm[b];let L=options.map(x=>({W:x.W,T:x.T&B})).filter(x=>x.T),O=req.map(p=>L.filter(x=>p<0||x.W.includes(p)));if(O.some(A=>!A.length))continue;let I=Array.from({length:n},(_,a)=>a).sort((a,b)=>O[a].length-O[b].length),A=Array(n);
  function rec(i){S.wordNodes++;if(i===n){S.exactStocks++;S.forestExactStocks+=+forest;audit(m,E,M,A.map(x=>x.W),D,(a,p)=>(A[a].T&nm[p])===A[a].T,(p,h)=>(B&nm[p]&nm[h])===(B&nm[p]));return;}
   let a=I[i];for(let x of O[a]){let ok=true;for(let j=0;j<i;j++){let b=I[j];if(!!(x.T&A[b].T)===demand(a,b)){ok=false;break;}}if(ok){A[a]=x;rec(i+1);}}
  }rec(0);
 }
}
for(let m=1;m<=5;m++){let all=[];for(let a=1;a<=m;a++)for(let b=a+1;b<=m;b++)all.push([a,b]);for(let mask=0;mask<1<<all.length;mask++){S.raw++;let F=all.filter((e,i)=>mask>>i&1),E=new Set(F.map(e=>key(...e)));if(!c4free(m,E))continue;S.c4free++;S.forests+=+isForest(m,F);enumerate(m,F,E);}}
let controls=[];
for(let r=2;r<=64;r++)if(r!==4){let M=Array.from({length:r},(_,j)=>[2*j+1,2*j+2]),F=M.slice(),W=Array.from({length:2*r+1},()=>[]);for(let j=0;j<r;j++){let next=(j+1)%r;F.push([M[j][0],M[next][0]]);W[0].push(2*j);W[M[j][0]]=[2*j,2*next+1];W[M[j][1]]=[2*j+1];}let E=new Set(F.map(e=>key(...e)));assert(c4free(2*r,E));assert.equal(maxMatching(Math.min(2*r,10),new Set(M.slice(0,Math.min(r,5)).map(e=>key(...e)))).length,Math.min(r,5));
 for(let a=0;a<W.length;a++)for(let b=a+1;b<W.length;b++){assert.equal(W[a].some(p=>W[b].includes(p^1)),!a||!b||E.has(key(a,b)));S.sunProjectionChecks++;}
 let z=audit(2*r,E,M,W,[],(a,p)=>W[a].includes(p),(p,h)=>p===h);S.sunStocks++;if(r<=3)controls.push(z);
}
// Full physical cofacial insertion oracles for the two- and three-cycle suns; all old orders.
function plane(B,edges){let seen=new Set(B),R=edges.slice(),A=[];while(true){let i=R.findIndex(([a,b])=>seen.has(a)!==seen.has(b));if(i<0)break;let[a,b]=R.splice(i,1)[0];if(!seen.has(a))[a,b]=[b,a];seen.add(b);A.push([a,b]);}assert(R.every(e=>e.every(a=>seen.has(a))));
 function newV(i,F){S.faceNodes++;if(i===A.length)return oldE(F,R);let[a,b]=A[i];for(let j=0;j<F.length;j++){let L=F[j];for(let x=0;x<L.length;x++)if(L[x]===a){let Q=F.slice();Q[j]=L.slice(0,x).concat([a,b],L.slice(x));S.faceInsertions++;if(newV(i+1,Q))return true;}}return false;}
 function places(F,a,b){let R=[];for(let j=0;j<F.length;j++){let L=F[j];for(let i=0;i<L.length;i++)if(L[i]===a)for(let z=0;z<L.length;z++)if(L[z]===b){let[u,v]=i<z?[i,z]:[z,i];if(v-u>=2&&L.length-v+u>=2)R.push([j,u,v]);}}return R;}
 function oldE(F,R){S.faceNodes++;if(!R.length)return true;let i=-1,best=null;for(let j=0;j<R.length;j++){let P=places(F,...R[j]);if(!P.length)return false;if(!best||P.length<best.length){i=j;best=P;}}let Q=R.slice();Q.splice(i,1);for(let[j,u,v]of best){let L=F[j],A=F.slice();A.splice(j,1,L.slice(u,v+1),L.slice(v).concat(L.slice(0,u+1)));S.faceInsertions++;if(oldE(A,Q))return true;}return false;}
 return newV(0,[B]);}
function perms(m,cb,P=[]){if(P.length===m){cb(P);return;}for(let i=1;i<=m;i++)if(!P.includes(i))perms(m,cb,P.concat(i));}
for(let Z of controls)perms(Z.n-1,P=>{let k=Z.r===2?'theta':'triangleSun';S[k+'Orders']++;S[k+'Planar']+=+plane([0,...P],Z.edges);});
assert(S.exactStocks&&S.forestExactStocks&&S.cycle3plus&&S.thetaPlanar===0&&S.triangleSunPlanar===0);console.log(JSON.stringify(S));
