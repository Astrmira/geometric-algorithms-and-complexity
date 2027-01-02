
"use strict";
const R={attempts:0,valid:0,noqual:0,branched:0,originalUnits:0,equalMacros:0,normalizedMerges:0,mergeUp:0,mergeDown:0,mergeZero:0,finalMacros:0,chainMacros:0,endpointBridges:0,zeroBridges:0,directContacts:0,nonlocalContacts:0,internalUnselected:0,paddingContact:0,dependency:0,inward:0,outward:0,bothLow:0,bothHigh:0,criticalShift:0,forced:0,longChain:0,maxMerge:0};
function ck(x,msg="assert"){if(!x)throw Error(msg)}
function eq(a,b){return a.every((x,i)=>x===b[i])}
function le(a,b){return a.every((x,i)=>x<=b[i])}
function V(a,p){return a.every((x,i)=>x>=0&&x<=p&&(!i||a[i-1]>=x))}
function W(a,p){return [p,...a.slice(0,-1).map(x=>x+1)]}
function A(a,p,j){return W(a,p).slice(0,j).concat(a.slice(j))}
function tr(a,p){return Array.from({length:p},(_,i)=>a.filter(x=>x>=i+1).length)}
function ideals(p,q){let Z=[];function rec(a,m){if(a.length===q){Z.push(a);return}for(let x=0;x<=m;x++)rec(a.concat(x),x)}rec([],p);return Z}
function diff(X,Y){ck(le(Y,X)&&!eq(X,Y));let z=[];for(let j=0;j<X.length;j++)for(let u=Y[j]+1;u<=X[j];u++)z.push([u,j+1]);return z}
function checkPath(P,coord,M=new Map()){let prev=0,n=0;for(let i=0;i+1<P.length;i++){let ds=diff(P[i],P[i+1]);if(M.has(i))ds=ds.filter(x=>x[1]===M.get(i));ck(ds.length);let z=ds.map(x=>x[coord]);ck(Math.min(...z)>=prev,"rank strip");prev=Math.max(...z);n+=z.length}return n}
function ranks(P,M){let first=diff(P[0],P[1]),last=diff(P.at(-2),P.at(-1));if(M.has(0))first=first.filter(x=>x[1]===M.get(0));if(M.has(P.length-2))last=last.filter(x=>x[1]===M.get(P.length-2));return [Math.min(...first.map(x=>x[0])),Math.max(...last.map(x=>x[0]))]}
function checkWindow(w,p,holes,physical){let {P,M,D,hi,lo}=w;ck(P.length===hi-lo+1&&eq(P[0],A(D,p,hi))&&eq(P.at(-1),A(D,p,lo)));ck(P.every(x=>!holes.has(x.join())&&V(x,p)));let [a,b]=ranks(P,M);if(hi>0)ck(a>=D[hi-1]+1);if(lo>0)ck(b<=D[lo-1]+1);if(physical)physical.turn(P,false);else checkPath(P,0,M)}

let seed=9287352;function rnd(n){ck(n>0);seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*n/4294967296)}
function hybridCup(D,p){let q=D.length,E=tr(D,p),Q=[];for(let j=p;j>=0;j--)Q.push(tr(A(E,q,j),q));return Q}
function set(D,j,x){let Z=D.slice();Z[j-1]=x;return Z}




function inc(E,v){return E.flatMap(e=>e.u===v?[{v:e.v,j:e.j}]:e.v===v?[{v:e.u,j:e.j}]:[]).sort((a,b)=>a.j-b.j)}
function qualifying(D,E){return D.some((X,i)=>{let I=inc(E,i);return I.some((a,k)=>I.slice(k+1).some(b=>{let e=D[a.v][a.j-1],f=D[b.v][b.j-1],s=X[a.j-1],t=X[b.j-1];return e<s&&f>t&&(b.j>a.j+1||e>t&&f<s)}))})}
function info(D,E,a,b){let V0=[...new Set(E.flatMap(e=>[e.u,e.v]))],lo=D[V0[0]].slice(),hi=lo.slice();for(let j=a;j<=b;j++){lo[j-1]=Math.min(...V0.map(v=>D[v][j-1]));hi[j-1]=Math.max(...V0.map(v=>D[v][j-1]));ck(lo[j-1]<hi[j-1])}
ck(V0.length===E.length+1&&E.length===b-a+1);let vl=V0.find(v=>eq(D[v],lo)),vh=V0.find(v=>eq(D[v],hi));return {a,b,E,V:V0,L:lo,H:hi,vl,vh}}
function merges(D,E){let U=E.map(e=>info(D,[e],e.j,e.j)).sort((x,y)=>x.a-y.a);let change=true;while(change){change=false;for(let i=0;i+1<U.length;i++){let A=U[i],B=U[i+1];if(A.b+1!==B.a)continue;let x=A.V.find(v=>B.V.includes(v));if(x===undefined)continue;let X=D[x];if(X[A.b-1]===A.L[A.b-1]&&X[B.a-1]===B.H[B.a-1]){ck(x===A.vl&&x===B.vh);let U0=info(D,A.E.concat(B.E),A.a,B.b);ck(U0.vl!==undefined&&U0.vh!==undefined);U.splice(i,2,U0);change=true;break}}}return U}
function equalLink(D,A,B){let x=A.V.find(v=>B.V.includes(v));if(A.b+1!==B.a||x===undefined)return false;let X=D[x];return X[A.b-1]===A.H[A.b-1]&&X[B.a-1]===B.L[B.a-1]&&B.H[B.a-1]===A.L[A.b-1]+1}
function shape(D,M){
let C=M.C;for(let n of C){ck(n.vl!==undefined&&n.vh!==undefined);for(let j=n.a+1;j<=n.b;j++)ck(n.H[j-1]===n.L[j-2]+1);n.states=[];for(let i=n.a-1;i<=n.b;i++){let v=n.V.find(v=>D[v].every((x,k)=>x===(k+1>=n.a&&k+1<=i?n.H[k]:n.L[k])));ck(v!==undefined);n.states.push(v)}}
function arm(A){ck(A.vl!==undefined&&A.vh!==undefined);for(let j=A.a+1;j<=A.b;j++)ck(A.H[j-1]<=A.L[j-2]+1);for(let j=A.a;j<=A.b+1;j++)if(j===A.a||j===A.b+1||A.H[j-1]<=A.L[j-2])ck(A.V.some(v=>D[v].every((x,k)=>x===(k+1>=j&&k+1<=A.b?A.H[k]:A.L[k]))))}
function w(A,C){return A.V.filter(v=>C.V.includes(v))}
if(M.lo){arm(M.lo);let v=w(M.lo,C[0]);ck(v.length===1&&v[0]===M.lo.vl&&v[0]!==C[0].vl);}
if(M.hi){arm(M.hi);let v=w(M.hi,C.at(-1));ck(v.length===1&&v[0]===M.hi.vh&&v[0]!==C.at(-1).vh)}
ck(M.B.length===C.length-1);
for(let i=0;i<M.B.length;i++){let A=C[i],B=C[i+1],E=M.B[i];if(E){arm(E);let v=w(E,A),z=w(E,B);ck(v.length===1&&z.length===1&&v[0]===E.vh&&z[0]===E.vl&&v[0]!==A.vh&&z[0]!==B.vl&&E.a===A.b+1&&E.b===B.a-1)}else{let v=w(A,B);ck(v.length===1&&v[0]!==A.vh&&v[0]!==B.vl&&(v[0]===A.vl||v[0]===B.vh)&&A.b+1===B.a)}}
return M
}
function macro(D,E,U){let out=[];for(let i=0;i<U.length;){let j=i;while(j+1<U.length&&equalLink(D,U[j],U[j+1]))j++;let O=U.slice(i,j+1),A=O[0],B=O.at(-1),M={a:A.a,b:B.b,units:O,E:O.flatMap(x=>x.E),V:[...new Set(O.flatMap(x=>x.V))],C:[],B:[],lo:null,hi:null};if(i<j){let links=O.slice(0,-1).map(x=>x.b),z=links[0],first=z,cores=[];for(let k=1;k<=links.length;k++)if(k===links.length||links[k]!==links[k-1]+1){cores.push([z,links[k-1]+1]);z=links[k]}let get=(a,b)=>a>b?null:info(D,M.E.filter(e=>e.j>=a&&e.j<=b),a,b);M.C=cores.map(([a,b])=>get(a,b));for(let k=1;k<M.C.length;k++)M.B.push(get(M.C[k-1].b+1,M.C[k].a-1));M.lo=get(M.a,M.C[0].a-1);M.hi=get(M.C.at(-1).b+1,M.b);shape(D,M)}out.push(M);i=j+1}return out}
function critLow(M){return !M.C.length?M.units[0].vl:M.hi?M.hi.vl:M.C.at(-1).vl}
function critHigh(M){return !M.C.length?M.units[0].vh:M.lo?M.lo.vh:M.C[0].vh}
function merge(D,A,B,mode){let M={a:A.a,b:B.b,E:A.E.concat(B.E),units:A.units.concat(B.units),V:[...new Set(A.V.concat(B.V))],C:[],B:[],lo:null,hi:null};
if(!A.C.length){ck(B.C.length&&!B.lo);M.C=B.C;M.B=B.B;M.lo=A.units[0];M.hi=B.hi}
else if(!B.C.length){ck(!A.hi);M.C=A.C;M.B=A.B;M.lo=A.lo;M.hi=B.units[0]}
else{ck(!A.hi||!B.lo);M.C=A.C.concat(B.C);M.B=A.B.concat([A.hi||B.lo||null],B.B);M.lo=A.lo;M.hi=B.hi}
return shape(D,M)}
function normalize(D,M){let change=true,z=0;while(change){change=false;for(let i=0;i+1<M.length;i++){let A=M[i],B=M[i+1];if(A.b+1!==B.a)continue;let X=A.V.find(v=>B.V.includes(v));if(X===undefined)continue;
let C=A.C.at(-1),E=B.C[0],canUp=C&&!A.hi&&C.V.includes(X)&&X!==C.vh&&X===B.units[0].vh,canDown=E&&!B.lo&&E.V.includes(X)&&X!==E.vl&&X===A.units.at(-1).vl,zero=C&&E&&!A.hi&&!B.lo&&X===C.vl&&X===E.vh;
if(canUp||canDown||zero){M.splice(i,2,merge(D,A,B,canUp?"up":canDown?"down":"zero"));R.normalizedMerges++;R[canUp?"mergeUp":canDown?"mergeDown":"mergeZero"]++;z++;change=true;break}}}R.maxMerge=Math.max(R.maxMerge,z);return M}
function test(D,E,p,q,forced=false){if(!D.every(x=>V(x,p-1)))return;R.valid++;if(qualifying(D,E))return;R.noqual++;if(forced)R.forced++;if(D.some((x,i)=>inc(E,i).length>=3))R.branched++;let O=merges(D,E);R.originalUnits+=O.length;let M=macro(D,E,O);R.equalMacros+=M.filter(m=>m.C.length).length;M=normalize(D,M);R.finalMacros+=M.length;R.chainMacros+=M.filter(m=>m.C.length>1).length;R.endpointBridges+=M.reduce((s,m)=>s+m.B.filter((e,i)=>e?e.vh===m.C[i].vl||e.vl===m.C[i+1].vh:true).length,0);R.zeroBridges+=M.reduce((s,m)=>s+m.B.filter(x=>!x).length,0);if(M.some(m=>m.C.length>=3))R.longChain++;
function internal(M,X){return M.C.some(c=>c.V.includes(X)&&X!==c.vl&&X!==c.vh)}
for(let i=0;i+1<M.length;i++){let A=M[i],B=M[i+1];if(A.b+1!==B.a)continue;let X=A.V.find(v=>B.V.includes(v));if(X===undefined)continue;let direct=A.units.at(-1).V.includes(X)&&B.units[0].V.includes(X);R[direct?"directContacts":"nonlocalContacts"]++;if(internal(A,X)||internal(B,X)){R.internalUnselected++;continue}
let xb=D[X][A.b-1],xc=D[X][B.a-1],e=info(D,A.E.filter(e=>e.j===A.b),A.b,A.b),f=info(D,B.E.filter(e=>e.j===B.a),B.a,B.a),low=xb===e.L[A.b-1],high=xc===f.H[B.a-1];
if(low&&high){R.outward++;ck(!(X===critLow(A)&&X===critHigh(B)),"unmerged outward "+JSON.stringify({D,E,A,B,X}));R.paddingContact++}
else if(low&&!high){R.bothLow++;if(X===critLow(A)){R.dependency++;if(!direct)R.criticalShift++}else R.paddingContact++}
else if(!low&&high){R.bothHigh++;if(X===critHigh(B)){R.dependency++;if(!direct)R.criticalShift++}else R.paddingContact++}
else{R.inward++;let aa=inc(A.E,X).some(e=>D[e.v][e.j-1]<D[X][e.j-1]),bb=inc(B.E,X).some(e=>D[e.v][e.j-1]>D[X][e.j-1]);if(aa&&bb){ck(direct&&f.H[B.a-1]>e.L[A.b-1]+1)}else R.paddingContact++}
}
}
function sample(p,q){let h=2+rnd(q-2),a=1+rnd(q-h),J=Array.from({length:h},(_,i)=>a+i),D=[Array.from({length:q-1},()=>rnd(p)).sort((a,b)=>b-a).concat(0)],E=[];for(let i=h-1;i>0;i--){let j=rnd(i+1);[J[i],J[j]]=[J[j],J[i]]}for(let j of J){let a=rnd(D.length),V0=[];for(let h=0;h<p;h++)if(h!==D[a][j-1]){let G=set(D[a],j,h);if(V(G,p-1))V0.push(G)}if(!V0.length)return;E.push({u:a,v:D.length,j});D.push(V0[rnd(V0.length)])}test(D,E,p,q)}
function force(D0,steps,p){let D=[D0],E=[];for(let [u,j,x] of steps){E.push({u,v:D.length,j});D.push(set(D[u],j,x))}test(D,E,p,D0.length,true)}
force([3,3,3,0],[[0,3,2],[1,2,2],[0,1,4]],5);
force([3,3,2,2,0],[[0,2,2],[1,1,2],[2,4,1],[3,3,1]],4);
force([3,2,2,2,0],[[0,1,2],[0,2,3],[2,3,3],[0,4,1]],4);
force([4,4,3,2,1,0],[[0,2,3],[1,1,3],[2,3,2],[3,5,2],[3,4,1]],5);
force([4,3,3,0],[[0,3,2],[1,2,2],[0,1,3]],5);
for(let p=3;p<=11;p++)for(let q=3;q<=14;q++)for(let k=0;k<1500;k++){R.attempts++;sample(p,q)}
console.log(JSON.stringify(R,null,2));
