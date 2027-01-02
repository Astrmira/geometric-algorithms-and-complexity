"use strict";
const R={physicalBanks:0,patterns:0,excludedCrossCutCollision:0,markedHolePathChecks:0,markedPreimageChecks:0,rankOrdinary:0,hybrid:0,missing:0,physicalPatterns:0,physicalOrdinary:0,physicalHybrid:0,physicalMissing:0,capTurns:0,cupTurns:0,vertical:0,horizontal:0,maxPropagation:0,reverseChecks:0,branches:{},symbolicPaths:0,stripEdges:0,allCells:0};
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


let seed=298718739;function rnd(n){ck(n>0);seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*n/4294967296)}
function mix(L,H,lo,hi,on){return L.map((w,k)=>k+1>=lo&&k+1<=hi?on?H[k]:L[k]:on?w:H[k])}

function relabel(D,j,x,y){let X=D.slice();X[j-1]=x;X[j]=y;return X}
function trans(A,p){return A.slice().reverse().map(x=>p-x)}
function checkPath(path,cond,lo,hi,ph=null){let prev=0;ck(path.every(x=>V(x,hi.p)));let U=[];for(let k=0;k+1<path.length;k++){let ds=diff(path[k],path[k+1]);if(cond[k]!=null)ds=ds.filter(x=>x[1]===cond[k]);ck(ds.length);let aa=Math.min(...ds.map(x=>x[0])),bb=Math.max(...ds.map(x=>x[0]));ck(aa>=prev);if(!k)ck(aa>=lo);if(k+2===path.length)ck(bb<=hi.u);if(ph){let c=ph.rank(path[k],path[k+1]);ck(ds.some(x=>eq(x,c)));U.push(c)}prev=bb;R.stripEdges++;R.allCells+=ds.length;}
if(ph){R.capTurns+=ph.turn(path,false);for(let k=1;k<U.length;k++)ck(U[k-1][0]<=U[k][0]);}else R.symbolicPaths++;
let rev=path.slice().reverse().map(x=>trans(x,hi.p)),tcond=cond.slice().reverse().map(x=>x==null?null:path[0].length+1-x);let last=0;for(let k=0;k+1<rev.length;k++){let ds=diff(rev[k],rev[k+1]);if(tcond[k]!=null)ds=ds.filter(x=>x[1]===tcond[k]);ck(ds.length&&Math.min(...ds.map(x=>x[0]))>=last);last=Math.max(...ds.map(x=>x[0]));R.reverseChecks++}
}
function cup(A0,B0,p,ph,dead){let q=A0.length,E=tr(A0,p),F=tr(B0,p);ck(le(A0,B0)&&B0.every((x,k)=>x<=A0[k]+1));let P=[];for(let j=p;j>=0;j--)P.push(tr(W(E,q).slice(0,j).concat(F.slice(j)),q));ck(eq(P[0],W(A0,p))&&eq(P.at(-1),B0));ck(P.every(x=>!dead.has(x.join())));R.markedHolePathChecks+=P.length;R.cupTurns+=ph.turn(P,true)}
function trial(D,j,e,f,g,s,t,p,ph=null,mark=false){
let q=D.length,k=j+1,make=(x,y)=>relabel(D,j,x,y),RR=(x,y)=>A(make(x,y),p,k+1),PP=(x,y)=>A(make(x,y),p,j-1),KK=x=>A(make(x,s),p,k);
ck([make(e,s),make(f,s),make(f,t),make(g,t)].every(x=>V(x,p-1)));let dead=new Set([A(make(e,s),p,j),A(make(g,t),p,j),KK(f)].map(x=>x.join()));ck(dead.size===3);if(dead.has(KK(e).join())||dead.has(KK(g).join())){R.excludedCrossCutCollision++;return;}R.patterns++;if(ph)R.physicalPatterns++;
function cnt(z){R.branches[z]=(R.branches[z]||0)+1}
function ordinary(x,y,path,rows,name){cnt(name);let X=make(x,y);ck(eq(path[0],RR(x,y))&&eq(path.at(-1),PP(x,y))&&path.length===4);checkPath(path,rows,X[k]+1,{p,u:W(X,p)[j-1]},ph);R.rankOrdinary++;if(ph){R.physicalOrdinary++;let full=[W(X,p)];for(let r=q-1;r>=k+1;r--)full.push(A(X,p,r));ck(eq(full.at(-1),path[0]));full.push(...path.slice(1));for(let r=j-2;r>=0;r--)full.push(A(X,p,r));ck(full.length===q+1&&eq(full.at(-1),X));ck(full.every(x=>!dead.has(x.join())));R.markedHolePathChecks+=full.length;R.capTurns+=ph.turn(full,false);cup(X,X,p,ph,dead)}}
function hybrid(A0,B0,path,rows,name){cnt(name);ck(le(A0,B0)&&B0.every((x,i)=>x<=A0[i]+1));ck(eq(path[0],A(A0,p,k+1))&&eq(path.at(-1),A(B0,p,j-1)));checkPath(path,rows,A0[k]+1,{p,u:W(B0,p)[j-1]},ph);R.hybrid++;if(ph){R.physicalHybrid++;let full=[W(A0,p)];for(let r=q-1;r>=k+1;r--)full.push(A(A0,p,r));ck(eq(full.at(-1),path[0]));full.push(...path.slice(1));for(let r=j-2;r>=0;r--)full.push(A(B0,p,r));ck(full.length===q+1&&eq(full.at(-1),B0));ck(full.every(x=>!dead.has(x.join())));R.markedHolePathChecks+=full.length;R.capTurns+=ph.turn(full,false);cup(A0,B0,p,ph,dead)}}
const role=(a,b,top,bottom)=>{let ds=diff(a,b);ck(ds.every(c=>c[1]===top||c[1]===bottom)&&ds.some(c=>c[1]===top)&&ds.some(c=>c[1]===bottom));return ph?ph.rank(a,b)[1]:null};
function rectangle(lo,hi){let a=RR(lo,s),b=PP(hi,t);let ds=diff(a,b);ck(ds.every(c=>j<=c[1]&&c[1]<=k+1));
for(let row=j;row<=k+1;row++)if(!ph||ph.rank(a,b)[1]===row){
if(row===j)ordinary(hi,t,[RR(hi,t),RR(hi,s),a,b],[k+1,k,j],"rectangle-top");
if(row===k)ordinary(lo,t,[RR(lo,t),a,b,PP(lo,t)],[k+1,k,j],"rectangle-mid");
if(row===k+1)ordinary(lo,s,[a,b,PP(hi,s),PP(lo,s)],[k+1,k,j],"rectangle-bottom");
}}
if(g>f){rectangle(f,g);return}
if(g===e){rectangle(e,f);return}
if(e<g&&g<f){
let c=role(KK(e),PP(f,s),j,k);
if(!ph||c===k)ordinary(e,s,[RR(e,s),KK(e),PP(f,s),PP(e,s)],[k+1,k,j],"inc-low1");
if(ph&&c===k)return;
let d=role(RR(f,s),KK(g),k,k+1);
if(!ph||d===k+1)ordinary(f,s,[RR(f,s),KK(g),KK(e),PP(f,s)],[k+1,k,j],"inc-low2");
if(ph&&d===k+1)return;
let z=role(KK(g),PP(f,t),j,k);
if(!ph||z===j)ordinary(f,t,[RR(f,t),RR(f,s),KK(g),PP(f,t)],[k+1,k,j],"inc-low3");
if(!ph||z===k)ordinary(g,t,[RR(g,t),KK(g),PP(f,t),PP(g,t)],[k+1,k,j],"inc-low4");
return;
}
if(g<f&&f<e){
let c=role(KK(g),PP(e,s),j,k);
if(!ph||c===j)ordinary(e,s,[RR(e,s),KK(e),KK(g),PP(e,s)],[k+1,k,j],"cross1");
if(ph&&c===j)return;
let d=role(RR(f,s),KK(g),k,k+1);
if(!ph||d===k+1)ordinary(f,s,[RR(f,s),KK(g),PP(e,s),PP(f,s)],[k+1,k,j],"cross2");
if(ph&&d===k+1)return;
let z=role(KK(g),PP(f,t),j,k);
if(!ph||z===j)ordinary(f,t,[RR(f,t),RR(f,s),KK(g),PP(f,t)],[k+1,k,j],"cross3");
if(!ph||z===k)ordinary(g,t,[RR(g,t),KK(g),PP(f,t),PP(g,t)],[k+1,k,j],"cross4");
return;
}
ck(g<e&&e<f);let x=e,z=s,steps=0;
function stop(B,name){dead.add(B.join());dead.add(W(B,p).join());R.markedPreimageChecks+=2;R.missing++;if(ph)R.physicalMissing++;cnt(name);ck(![[e,s],[f,s],[f,t],[g,t]].some(([x,y])=>eq(make(x,y),B)))}
function state(isEnd){if(isEnd)return 1;if(!mark)return 1;return rnd(8)<5?0:rnd(2)?1:-1} // 0 outer-only,1 inner present,-1 neither; mark tests only interior window
for(let y=s+1;y<t;y++){
let u=state(false),B0=make(e,y),A0=make(e,y-1),path=[RR(e,y-1),KK(e),A(B0,p,j),PP(e,y)];
R.vertical++;steps++;
if(!ph||u===1)hybrid(A0,B0,path,[k+1,k,j],"hard-vertical");
if(ph&&u===1){R.maxPropagation=Math.max(R.maxPropagation,steps);return}if(ph&&u===-1){stop(B0,"missing-vertical");R.maxPropagation=Math.max(R.maxPropagation,steps);return}if(ph){dead.add(B0.join());R.markedPreimageChecks++;}
z=y;
}
for(let y=e+1;y<=f;y++){let c=role(KK(g),PP(y,t),j,k),B0=make(y,t),A0=make(y-1,z);R.horizontal++;steps++;
if(!ph||c===k)ordinary(g,t,[RR(g,t),KK(g),PP(y,t),PP(g,t)],[k+1,k,j],"hard-low");
if(ph&&c===k){R.maxPropagation=Math.max(R.maxPropagation,steps);return}
let u=state(y===f);
if(!ph||u===1)hybrid(A0,B0,[RR(y-1,z),KK(y-1),KK(g),PP(y,t)],[k+1,k,j],"hard-high");
if(ph&&u===1){R.maxPropagation=Math.max(R.maxPropagation,steps);return}if(ph&&u===-1){stop(B0,"missing-high");R.maxPropagation=Math.max(R.maxPropagation,steps);return}if(ph){dead.add(B0.join());R.markedPreimageChecks++;}
z=t;
}
R.maxPropagation=Math.max(R.maxPropagation,steps);ck(!ph)
}
let rng=9187;function coin(){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng&65536}
function physical(p,q,mode){if(!p||!q)return [[0n,0n]];let low=mode===0||mode>1&&coin(),L=physical(p-(low?0:1),q-(low?1:0),mode),K=physical(p-(low?1:0),q-(low?0:1),mode),X=L.at(-1)[0]+1n,minL=L.reduce((a,b)=>a<b[1]?a:b[1],L[0][1]),maxL=L.reduce((a,b)=>a>b[1]?a:b[1],L[0][1]),maxK=K.reduce((a,b)=>a>b[1]?a:b[1],K[0][1]),minK=K.reduce((a,b)=>a>b[1]?a:b[1],K[0][1]);let dy;if(low)dy=minL-maxK-1n;else{let S=1n;for(let B of [L,K])for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){let s=(B[j][1]-B[i][1])/(B[j][0]-B[i][0])+2n;if(s>S)S=s}dy=maxL-minK+S*(X+K.at(-1)[0])+1n}let P=L.concat(K.map(([x,y])=>[x+X,y+dy])),M=1n;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(P[j][1]-P[i][1]<0n){let a=(P[i][1]-P[j][1])/(P[j][0]-P[i][0])+1n;if(a>M)M=a}return P.map(([x,y])=>[x,y+M*x])}

function bank(p,q,mode){let P=physical(p,q,mode),n=P.length,Z=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[k][0]-P[i][0])*(P[j][1]-P[i][1]),U=Array.from({length:n},()=>Array(n).fill(0)),C=U.map(x=>x.slice());for(let j=n-1;j>=0;j--)for(let i=0;i<j;i++){U[i][j]=C[i][j]=1;for(let k=j+1;k<n;k++){let d=Z(i,j,k);ck(d!==0n);if(d>0n)U[i][j]=Math.max(U[i][j],U[j][k]+1);else C[i][j]=Math.max(C[i][j],C[j][k]+1)}}let O=U.map((u,i)=>Array.from({length:q},(_,c)=>Math.max(0,...u.filter((x,j)=>C[i][j]>c)))),idx=new Map(O.map((a,i)=>[a.join(),i]));ck(idx.size===n&&n===ideals(p,q).length&&O.every(x=>V(x,p))&&U.every(x=>x.every(y=>y<=p))&&C.every(x=>x.every(y=>y<=q)));R.physicalBanks++;
function turn(L,cup){let x=L.map(a=>idx.get(a.join()));ck(x.every((v,i)=>v!==undefined&&(!i||x[i-1]<v)));for(let i=2;i<x.length;i++){ck(cup?Z(x[i-2],x[i-1],x[i])>0n:Z(x[i-2],x[i-1],x[i])<0n);let mat=cup?C:U;ck(mat[x[i-2]][x[i-1]]<=mat[x[i-1]][x[i]])}return Math.max(0,x.length-2)}

function window(a0,b0,loU,hiU,len,holes){
let start=idx.get(a0.join()),end=idx.get(b0.join());if(start===undefined||end===undefined||start>=end)return null;let allow=O.flatMap((x,i)=>!holes.has(x.join())&&le(x,a0)&&le(b0,x)?[i]:[]),S=new Map([[start,{u:loU,P:[start]}]]);for(let j=0;j<len;j++){let T=new Map(),last=j===len-1;for(let [i,path]of S)for(let k of allow)if(i<k&&(!last||k===end)&&le(O[k],O[i])){let u=U[i][k];if(u<path.u||last&&u>hiU)continue;let old=T.get(k);if(!old||old.u>u)T.set(k,{u,P:path.P.concat(k)})}S=T;if(!S.size)break}if(!S.has(end))return null;let P0=S.get(end).P.map(i=>O[i]);turn(P0,false);return P0}

function rank(a,b){return [U[idx.get(a.join())][idx.get(b.join())],C[idx.get(a.join())][idx.get(b.join())]]}


let ph={turn,rank};for(let j=1;j+1<q;j++)for(let f=1;f<p;f++)for(let s=0;s<f;s++)for(let t=s+1;t<=f;t++)for(let e=s;e<p;e++)if(e!==f)for(let g=t;g<p;g++)if(g!==f){
let D=Array.from({length:q},(_,r)=>r<j-1?p-1:r===j-1?f:r===j?s:0);
trial(D,j,e,f,g,s,t,p,ph);if(g<e&&e<f&&j>1&&j+1<q-1)for(let l=0;l<6;l++)trial(D,j,e,f,g,s,t,p,ph,true);
}
}
for(let p=3;p<=6;p++)for(let q=3;q<=6;q++)if(p+q<=10)for(let m=0;m<3;m++)bank(p,q,m);
for(let n=0;n<15000;n++){
let p=3+rnd(35),q=3+rnd(20),j=1+rnd(q-2),f=1+rnd(p-1),s=rnd(f),t=s+1+rnd(f-s),e=s+rnd(p-s),g=t+rnd(p-t);if(e===f||g===f)continue;
let v=Math.max(e,f,g),top=v+rnd(p-v),low=rnd(s+1),D=Array.from({length:q},(_,r)=>r<j-1?top:r===j-1?f:r===j?s:r===q-1?0:low);trial(D,j,e,f,g,s,t,p);
}
console.log(JSON.stringify(R,null,2));