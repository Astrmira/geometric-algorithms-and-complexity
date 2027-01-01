function orient(P,a,b,c){return(P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0]);}
function d2(P,a,b){let x=P[a][0]-P[b][0],y=P[a][1]-P[b][1];return x*x+y*y;}
function cr(P,a,b,c,d){return a!==c&&a!==d&&b!==c&&b!==d&&orient(P,a,b,c)*orient(P,a,b,d)<0&&orient(P,c,d,a)*orient(P,c,d,b)<0;}
function key(e){return e.slice().sort((a,b)=>a-b).join(',');}
function seedRand(seed0){let seed=seed0;return n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};}
function stock(n,rand){let P=[];while(P.length<n){let q=[rand(41)-20,rand(41)-20],k=P.length;if(P.some(p=>p[0]===q[0]&&p[1]===q[1]))continue;P.push(q);let ok=true;for(let a=0;a<k;a++)for(let b=0;b<a;b++)if(!orient(P,a,b,k))ok=false;if(!ok)P.pop();}return P;}
function H(p){return[p[0],p[1],1n];}
function cross3(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
function det(a,b,c){let d=cross3(a,b);return d[0]*c[0]+d[1]*c[1]+d[2]*c[2];}
function norm(q){return q[2]<0n?q.map(x=>-x):q;}
function inside(T,q){let d=det(...T);if(!d)throw Error('degenerate triangle');return det(T[0],T[1],q)*d>=0n&&det(T[1],T[2],q)*d>=0n&&det(T[2],T[0],q)*d>=0n;}
function prop(a,b,c,d){return det(a,b,c)*det(a,b,d)<0n&&det(c,d,a)*det(c,d,b)<0n;}
function connect(P,F,a,omit){let V=[a],S=new Set(V);for(let i=0;i<V.length;i++)for(let e of F)if(key(e)!==omit&&e.includes(V[i])){let x=e.find(x=>x!==V[i]);if(!S.has(x)){S.add(x);V.push(x);}}return S;}
function nearest(P){let E=[];for(let a=0;a<P.length;a++){let m=null;for(let b=0;b<P.length;b++)if(a!==b&&(m===null||d2(P,a,b)<m))m=d2(P,a,b);for(let b=0;b<P.length;b++)if(a!==b&&d2(P,a,b)===m&&!E.some(e=>key(e)===key([a,b])))E.push([a,b]);}return E;}
function sqrtI(n){if(n<2n)return n;let a=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let b=(a+n/a)/2n;if(b>=a)return a;a=b;}}

function ic(P,a,b,c,d){let V=[a,b,c].map(i=>{let x=P[i][0]-P[d][0],y=P[i][1]-P[d][1];return[x,y,x*x+y*y]});let z=det(...V);return orient(P,a,b,c)>0n?z:-z;}
let out={stocks:0,attempts:0,unicyclic:0,twoDefect:0,clusterPairs:0,internalRows:0,diamChecks:0,closestPairs:0,cutGateBlockers:0,baseCrossChecks:0,noncrossDefectPairs:0,crossDefectPairs:0,bothGuidesBlockedCross:0,atLeastOneClearCross:0,bothClearCross:0,oneClearCross:0,blockedIsLocalDelaunay:0,clearIsLocalDelaunay:0,nonConvexCross:0,fullCrossRepairs:0,fullCrossRows:0,fullCrossPairs:0,fullCrossCost:0,liftTie:0,delaunayCoverage:0,xyBridgeSafe:0,internalShortReverse:0,uvShort:0,sharedBlocker:0,triangleSide:0,maxRatio:0,fullCrossExamples:[],noncrossRepairRows:0,noncrossRepairPairs:0,shortSpokes:0,zeroGuides:0,pureCross:0,alternativeRows:0,alternativeRng:0,pureRepairRows:0,pureRepairPairs:0,shortEndpoint:0,examples:[]};
function isbad(P,f){let L=d2(P,...f);return P.some((_,v)=>!f.includes(v)&&d2(P,v,f[0])<L&&d2(P,v,f[1])<L);}
function checkNav(P,G){let n=P.length,rows=0;for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){if(!G.some(f=>f.includes(s)&&d2(P,f.find(v=>v!==s),t)<d2(P,s,t)))throw Error('not nav');rows++;}return rows;}
function plane(P,G){let k=0;for(let a=0;a<G.length;a++)for(let b=0;b<a;b++){if(cr(P,...G[a],...G[b]))throw Error('not plane final');k++;}return k;}
function pathIn(P,G,s,u){let V=[s],seen=new Set(V),par=new Map([[s,null]]);for(let i=0;i<V.length;i++)for(let f of G)if(f.includes(V[i])){let w=f.find(v=>v!==V[i]);if(!seen.has(w)){seen.add(w);V.push(w);par.set(w,V[i]);}}if(!seen.has(u))throw Error('path missing');let path=[u];while(path[path.length-1]!==s)path.push(par.get(path[path.length-1]));path.reverse();return path;}
function repair(P,G,B,Q,C){let add=[];for(let e of Q){let X=B.filter(f=>cr(P,...e,...f));if(!X.length){add.push(e);out.zeroGuides++;continue;}let path=pathIn(P,G.filter(f=>f!==e),e[0],e[1]),step=new Set(path.slice(1).map((v,i)=>key([v,path[i]]))),L=d2(P,...e);
for(let rev=0;rev<2;rev++){let s=e[rev],u=e[1-rev],V=rev?path.slice().reverse():path,targets=P.map((_,i)=>i).filter(t=>d2(P,u,t)<d2(P,s,t)),best=null;
for(let f of X){let w;if(step.has(key(f))){w=f[0];if(V.indexOf(f[1])>V.indexOf(w))w=f[1];}else{let v=f[0],part=connect(P,G,v,key(f));w=part.has(s)?v:f[1];}
if(d2(P,s,w)>L||targets.some(t=>d2(P,w,t)>=d2(P,s,t)))throw Error('short endpoint');out.shortEndpoint++;
let p=norm(cross3(cross3(H(P[s]),H(P[u])),cross3(H(P[f[0]]),H(P[f[1]]))));let axis=P[u][0]!==P[s][0]?0:1,num=p[axis]-p[2]*P[s][axis],den=p[2]*(P[u][axis]-P[s][axis]);if(den<0n){num=-num;den=-den;}if(!(num>0n&&num<den))throw Error('param');if(!best||num*best.den<best.num*den)best={p,w,f,num,den};}
let p=best.p,w=best.w,T=[H(P[s]),p,H(P[w])],side=det(...T)>0n?1n:-1n,v=null;for(let a=0;a<P.length;a++)if(a!==s&&inside(T,H(P[a]))){if(v===null||orient(P,s,a,v)*side>0n)v=a;}
if(v===null||targets.some(t=>d2(P,v,t)>=d2(P,s,t))||d2(P,v,s)>L||B.some(f=>cr(P,s,v,...f)))throw Error('spoke');out.shortSpokes++;add.push([s,v]);}
}return B.concat(add).filter((e,i,L)=>L.findIndex(f=>key(f)===key(e))===i);}
function first(P,Base,s,u){let best=null;for(let f of Base)if(cr(P,s,u,...f)){let p=norm(cross3(cross3(H(P[s]),H(P[u])),cross3(H(P[f[0]]),H(P[f[1]]))));let axis=P[u][0]!==P[s][0]?0:1,num=p[axis]-p[2]*P[s][axis],den=p[2]*(P[u][axis]-P[s][axis]);if(den<0n){num=-num;den=-den;}if(!(num>0n&&num<den))throw Error('param');if(!best||num*best.den<best.num*den)best={f,p,num,den};}return best;}
function directSpoke(P,Base,s,u,targets,choose,L){let h=first(P,Base,s,u);if(!h){if(!targets.every(t=>d2(P,u,t)<d2(P,s,t)))throw Error('unblocked helper');return {edge:[s,u],h:null};}
let w=choose(h.f);if(d2(P,s,w)>L||!targets.every(t=>d2(P,w,t)<d2(P,s,t)))throw Error('chosen endpoint length/coverage');let T=[H(P[s]),h.p,H(P[w])],side=det(...T)>0n?1n:-1n,v=null;
for(let a=0;a<P.length;a++)if(a!==s&&inside(T,H(P[a]))){if(v===null||orient(P,s,a,v)*side>0n)v=a;}
if(v===null||d2(P,s,v)>L||targets.some(t=>d2(P,v,t)>=d2(P,s,t))||Base.some(f=>cr(P,s,v,...f)))throw Error('spoke exact');
let q=norm(cross3(cross3(H(P[s]),H(P[v])),cross3(h.p,H(P[w])))),W=[H(P[s]),h.p,q];for(let a=0;a<P.length;a++)if(a!==s&&a!==v&&inside(W,H(P[a])))throw Error('nonempty wedge');
return {edge:[s,v],h,w,T};}
function costI(P,G){let Q=1000000000000n,lo=0n,hi=0n;for(let e of G){let v=d2(P,...e)*Q*Q,z=sqrtI(v);lo+=z;hi+=z*z===v?z:z+1n;}return {lo,hi};}
function fullCrossRepair(P,G,B,Q,A0,D0,x0,y0,u0,v0,bridges,C){
 let x=x0,y=y0,u=u0,v=v0,A=A0,D=D0,p=first(P,[[y,v]],x,u).p;
 // The lifted interpolation at p on a segment ab equals (1-lambda)|a|^2+lambda|b|^2.
 function lift(a,b){let axis=P[b][0]!==P[a][0]?0:1,num=p[axis]-p[2]*P[a][axis],den=p[2]*(P[b][axis]-P[a][axis]);if(den<0n){num=-num;den=-den;}let h=(den-num)*(P[a][0]**2n+P[a][1]**2n)+num*(P[b][0]**2n+P[b][1]**2n);return [h,den];}
 let h1=lift(x,u),h2=lift(y,v),gap=h1[0]*h2[1]-h2[0]*h1[1];if(!gap)out.liftTie++;if(gap<0n){[x,y]=[y,x];[u,v]=[v,u];[A,D]=[D,A];}
 let e1=Q.find(e=>key(e)===key([x,u])),e2=Q.find(e=>key(e)===key([y,v])),K=d2(P,x,y),L1=d2(P,x,u),L2=d2(P,y,v),W=d2(P,u,v),ordA=pathIn(P,B,x,v),ordB=pathIn(P,B,y,u),base=B.concat([[x,y]]);
 plane(P,base);if(isbad(P,[x,y]))throw Error('xy defect');out.xyBridgeSafe++;
 let T=(s,w)=>P.map((_,i)=>i).filter(t=>d2(P,w,t)<d2(P,s,t)),Tx=T(x,u),Tu=T(u,x),Ty=T(y,v),Tv=T(v,y);
 for(let t of Tx)for(let w of D){if(d2(P,w,t)>=d2(P,x,t))throw Error('not all B cover x');out.delaunayCoverage++;}
 for(let t of Tu)for(let w of A){if(d2(P,w,t)>=d2(P,u,t))throw Error('not all A cover u');out.delaunayCoverage++;}
 function gate(f){let real=bridges.find(g=>key(f)===key(g));if(!real)return null;let p=connect(P,G,real[0],key(real));return p.has(C[0])?real[0]:real[1];}
 function endpoint(f,path){let w=gate(f);if(w!==null)return w;return path.indexOf(f[0])>path.indexOf(f[1])?f[0]:f[1];}
 let add=[],es=first(P,base,y,v),ey=null,eu=null,ev=null,chooseY=f=>{let w=endpoint(f,ordA);if(!A.includes(w))throw Error('Y wrong side');return w;},chooseU=f=>{let w=gate(f);if(w!==null)return w;if(f.every(w=>A.includes(w)))return endpoint(f,ordA);if(f.every(w=>D.includes(w)))return endpoint(f,ordB.slice().reverse());throw Error('U mixed blocker');};
 if(!es)add.push([y,v]);else{
 ey=directSpoke(P,base,y,v,Ty,chooseY,L2);add.push(ey.edge);
 let hv=first(P,base,v,y);if(!hv)throw Error('reverse missing');let w=endpoint(hv.f,ordA.slice().reverse());if(!A.includes(w)||d2(P,v,w)>=K||!Tv.every(t=>d2(P,w,t)<d2(P,v,t)))throw Error('short reverse initial');
 ev=directSpoke(P,base,v,w,Tv,f=>{let z=endpoint(f,ordA.slice().reverse());if(!A.includes(z))throw Error('reverse outside A');return z;},K);if(!A.includes(ev.edge[1])||d2(P,...ev.edge)>=K)throw Error('reverse too long');out.internalShortReverse++;add.push(ev.edge);
 }
 eu=directSpoke(P,base,u,v,Tu,chooseU,W);add.push(eu.edge);out.uvShort++;
 if(ey&&ey.h&&eu.h&&key(ey.h.f)===key(eu.h.f)){out.sharedBlocker++;if(ey.w!==eu.w)throw Error('not same endpoint');let dy=d2(P,ey.w,ey.h.f.find(v=>v!==ey.w));let side=(T,s,u)=>{let z=T.map(a=>det(H(P[s]),H(P[u]),a));return z.every(x=>x>0n)||z.every(x=>x<0n);};if(!side(ey.T,u,v)&&!side(eu.T,y,v))throw Error('no single-sided triangle');out.triangleSide++;}
 // Crossing diagonals have strictly larger length sum than the swapped uncrossing sides.
 let d0=costI(P,[e1,e2]),d3=costI(P,[[x,y],[u,v]]);if(d3.hi>=d0.lo)throw Error('cross strict triangle sum');
 let J=base.concat(add).filter((e,i,L)=>L.findIndex(f=>key(f)===key(e))===i);out.fullCrossRows+=checkNav(P,J);out.fullCrossPairs+=plane(P,J);let residual=J.filter(e=>!B.some(f=>key(f)===key(e))),r=costI(P,residual);if(r.hi>2n*d0.lo)throw Error('cost over2');out.fullCrossCost++;out.fullCrossRepairs++;out.maxRatio=Math.max(out.maxRatio,Number(r.hi)/Number(d0.lo));
 if(out.fullCrossExamples.length<5&&P.length>C.length)out.fullCrossExamples.push({P:P.map(a=>a.map(String)),e1,e2,x,y,u,v,base:B,add,lowerOriginal:d0.lo.toString(),upperNew:r.hi.toString()});
}
function run(P0,G){if(G.length!==P0.length)return;out.unicyclic++;let P=P0.map(p=>p.map(BigInt)),Q=G.filter(e=>isbad(P,e));if(Q.length!==2)return;out.twoDefect++;checkNav(P,G);let B=G.filter(e=>!Q.includes(e)),bridges=G.filter(e=>connect(P,G,e[0],key(e)).size!==P.length),C=pathIn(P,G.filter(e=>e!==Q[0]),...Q[0]),comp=connect(P,B,Q[0][0]);let A=C.filter(v=>comp.has(v)),D=C.filter(v=>!comp.has(v));
let K=null,x=-1,y=-1;for(let a of A)for(let b of D){let d=d2(P,a,b);if(K===null||d<K){K=d;x=a;y=b;}}out.closestPairs++;let e1=Q.find(f=>f.includes(x)),e2=Q.find(f=>f.includes(y));if(!e1||!e2||e1===e2)throw Error('cross endpoints');let u=e1.find(v=>v!==x),v=e2.find(v=>v!==y);
if(!A.includes(v)||!D.includes(u)||d2(P,u,y)>=K||d2(P,v,x)>=K)throw Error('near alternative gates');
for(let S of [A,D]){for(let a of S)for(let b of S)if(a!==b){if(d2(P,a,b)>=K)throw Error('diam');out.diamChecks++;}let Gs=B.filter(f=>f.every(w=>S.includes(w)));for(let s of S)for(let t of S)if(s!==t){if(!Gs.some(f=>f.includes(s)&&d2(P,f.find(w=>w!==s),t)<d2(P,s,t)))throw Error('path nav');out.internalRows++;}}
for(let a of A)for(let b of D){if(d2(P,a,b)<K)throw Error('cut min');out.clusterPairs++;}
let XB1=B.filter(f=>cr(P,...e1,...f)),XB2=B.filter(f=>cr(P,...e2,...f));for(let [edges,side] of [[XB1,D],[XB2,A]])for(let f of edges){out.baseCrossChecks++;if(bridges.includes(f)){let p=connect(P,G,f[0],key(f)),w=p.has(C[0])?f[0]:f[1];if(!side.includes(w))throw Error('bridge cluster');out.cutGateBlockers++;}else if(!f.every(w=>side.includes(w)))throw Error('wrong cluster path');}
if(!cr(P,...e1,...e2)){out.noncrossDefectPairs++;let J=repair(P,G,B,Q,C);out.noncrossRepairRows+=checkNav(P,J);out.noncrossRepairPairs+=plane(P,J);}
else{out.crossDefectPairs++;if(XB1.length&&XB2.length)out.bothGuidesBlockedCross++;else{out.atLeastOneClearCross++;if(!XB1.length&&!XB2.length)out.bothClearCross++;else{out.oneClearCross++;let b1=ic(P,x,u,y,v)>0n,b2=ic(P,y,v,x,u)>0n;if(XB1.length?b2:b1)out.blockedIsLocalDelaunay++;else out.clearIsLocalDelaunay++;}}
if(out.examples.length<5)out.examples.push({P:P0,G,A,D,x,y,u,v,XB1,XB2,external:P.length-C.length});
fullCrossRepair(P,G,B,Q,A,D,x,y,u,v,bridges,C);if(C.length===P.length){out.pureCross++;let G2=B.concat([[x,y],[u,v]]);out.alternativeRows+=checkNav(P,G2);let Q2=G2.filter(f=>isbad(P,f));if(Q2.length>1||Q2.some(f=>key(f)===key([x,y])))throw Error('alternative defect');out.alternativeRng+=Q2.length;let J2=repair(P,G2,G2.filter(f=>!Q2.includes(f)),Q2,C);out.pureRepairRows+=checkNav(P,J2);out.pureRepairPairs+=plane(P,J2);}
}
}
function prepare(P){const n=P.length,E=[],rows=[];let all=0n;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){all|=1n<<BigInt(rows.length);rows.push([s,t]);}const cover=E.map(e=>rows.reduce((m,[s,t],k)=>e.includes(s)&&d2(P,e[0]===s?e[1]:e[0],t)<d2(P,s,t)?m|1n<<BigInt(k):m,0n));return {E,rows,all,cover};}
let rand=seedRand(42919604);
function sample(P,B,mode){let order=B.E.map((_,i)=>i);for(let i=order.length-1;i>0;i--){let j=rand(i+1);[order[i],order[j]]=[order[j],order[i]];}if(mode===0)order.sort((i,j)=>d2(P,...B.E[j])-d2(P,...B.E[i]));if(mode===1)order.sort((i,j)=>d2(P,...B.E[i])-d2(P,...B.E[j]));let F=order.slice();for(let e of order){let m=F.filter(f=>f!==e).reduce((q,f)=>q|B.cover[f],0n);if(m===B.all)F=F.filter(f=>f!==e);}return F.map(i=>B.E[i]);}
run([[0,0],[0,1],[3,0],[3,1]],[[0,1],[1,2],[2,3],[3,0]]);out.stocks++;out.attempts++;
let Pstar=[[0,0],[-1,4],[-2,4],[10,0],[11,4],[12,4]],Gstar=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0]];
for(let j=0;j<5;j++){let P=Pstar.map(([x,y])=>[10000*x+rand(21)-10,10000*y+rand(21)-10]);let ok=true;for(let a=0;a<P.length;a++)for(let b=0;b<a;b++)for(let c=0;c<b;c++)if(!orient(P,a,b,c))ok=false;if(!ok){j--;continue;}let n0=out.bothGuidesBlockedCross;run(P,Gstar);if(out.bothGuidesBlockedCross!==n0+1)throw Error('both blocked exact control lost');out.stocks++;out.attempts++;}
for(let i=0;i<2200;i++){let P=stock(5+i%8,rand),B=prepare(P);out.stocks++;for(let j=0;j<6;j++){out.attempts++;run(P,sample(P,B,j));}}
console.log(JSON.stringify(out,null,2));