'use strict';const result=(()=>{

let stats={asserts:0,localBanks:0,localLabels:0,localAnchors:0,gridCenters:0,acceptedCenters:0,coarseAnchors:0,trueQueries:0,radialCases:0,midpointChecks:0,coarseChecks:0,globalBanks:0,clusters:0,globalQueries:0,quantileChecks:0,firstIntersectChecks:0,volumeLineChecks:0};const assert=(x,m)=>{stats.asserts++;if(!x)throw Error(m||'assert')},range=n=>Array.from({length:n},(_,i)=>i),DS=(p,q)=>p.reduce((s,x,i)=>s+(x-q[i])**2,0),N=p=>p.reduce((s,x)=>s+x*x,0),key=p=>p.join(','),scale=(p,k)=>p.map(x=>x*k),minIndex=(P,q)=>{let j=0,b=DS(P[0],q);for(let i=1;i<P.length;i++){let d=DS(P[i],q);if(d<b){b=d;j=i}}return j},ceilSqrt=x=>{let y=Math.ceil(Math.sqrt(x));while(y*y<x)y++;while((y-1)*(y-1)>=x)y--;return y};
let local=[],global=[],line=[];
function core(P,D,C,gden){let d=P[0].length,n=P.length,c=D/(4*C),delta=Math.min(D/(8*C),D/(2*C*Math.sqrt(gden))),h=delta/2;assert(Number.isInteger(c)&&Number.isInteger(delta)&&Number.isInteger(h)&&P.every(p=>N(p)<=D*D),'exact normalized integer grid');assert(d<=4&&h*2===delta,'grid covers by delta/2');let coarse=[],chosen=new Set();
for(let i=0;i<n;i++)if(coarse.every(j=>DS(P[i],P[j])>(D/(2*C))**2)){coarse.push(i);chosen.add(i)}
assert(P.every(p=>coarse.some(i=>DS(p,P[i])<=(D/(2*C))**2)),'true coarse cover');stats.coarseAnchors+=coarse.length;
let rad=c+delta/2,inner=c-delta/2,grid=new Map();for(let p of P){let L=p.map(x=>Math.ceil((x-rad)/h)),U=p.map(x=>Math.floor((x+rad)/h));function rec(v){let j=v.length;if(j===d){let z=v.map(x=>x*h);if(DS(p,z)<=rad*rad)grid.set(key(z),z);return}for(let x=L[j];x<=U[j];x++)rec([...v,x])}rec([])}
let accepted=new Map();for(let z of grid.values()){let i=minIndex(P,z),r2=DS(P[i],z);stats.gridCenters++;if(r2>=inner*inner&&r2<=rad*rad){accepted.set(key(z),i);chosen.add(i);stats.acceptedCenters++}}
assert(accepted.size>0,'true offset shell grid nonempty');
let count=accepted.size; // deliberately loose explicit cube-volume bound: (2d/c)*[2(1+c+delta)]^d*(2d)^d*delta^(1-d), normalized
let bound=(2*d/(c/D))*(2*(1+c/D+delta/D))**d*(2*d)**d*(delta/D)**(1-d);assert(count<=bound,'actual selected grid count within tube bound');
return {P,D,C,gden,c,delta,h,coarse,chosen:[...chosen].sort((a,b)=>a-b),accepted,gridCount:grid.size}}
const U=60;
function verify(core,q){let {P,D,C,gden,chosen}=core,A=P.map(p=>DS(scale(p,U),q)),r=Math.min(...A),b=Math.min(...chosen.map(i=>A[i])),M=Math.max((D*U/C)**2,r);assert(Number.isSafeInteger(b)&&Number.isSafeInteger(gden*gden*b)&&gden*gden*b<=(gden+1)**2*M,'real margin nearest inequality');stats.trueQueries++;return {r,b}}
function localBank(name,coords,D,C,gden){let P=coords.map(p=>p.slice()),d=P[0].length,n=P.length,K=core(P,D,C,gden),dirs=[];for(let i=0;i<d;i++)for(let s of [-1,1])dirs.push(range(d).map(j=>i===j?U*s:0));
for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)for(let a of [-1,1])for(let b of [-1,1])dirs.push(range(d).map(z=>z===i?36*a:z===j?48*b:0));if(d>=3)dirs.push([20,40,40,...Array(d-3).fill(0)]);if(d===4)dirs.push([30,30,30,30]);assert(dirs.every(v=>N(v)===U*U),'exact rational unit directions');
let maxRatioNum=0,maxRatioDen=1,far=0;
for(let i=0;i<n;i++)for(let v of dirs)for(let r0 of [D/8,D/4,D/2,D,2*D,4*D]){let q=P[i].map((x,j)=>U*x+r0*v[j]),{r,b}=verify(K,q),M=Math.max((D*U/C)**2,r);if(b*maxRatioDen>maxRatioNum*M){maxRatioNum=b;maxRatioDen=M}
if(r!==(U*r0)**2)continue;stats.radialCases++;
if(r0<D/(2*C)){let p=K.coarse.find(j=>DS(P[j],P[i])<=(D/(2*C))**2);assert(p!==undefined&&DS(scale(P[p],U),q)<=(D*U/C)**2,'near coarse transfer');stats.coarseChecks++;continue}
let m=P[i].map((x,j)=>U*x+K.c*v[j]),z=m.map(x=>Math.round(x/(U*K.h))*K.h),e2=DS(scale(z,U),m);assert(e2<=(U*K.delta/2)**2,'true round midpoint within shell grid distance');assert(P.every(p=>DS(scale(p,U),m)>=(U*K.c)**2),'true radial offset level');let j=K.accepted.get(key(z));assert(j!==undefined,'actual grid center accepted');let diff=DS(scale(P[j],U),q)-(U*r0)**2;assert(diff*K.c<=2*r0*(U*K.delta)**2,'exact midpoint squared distance transfer bound');stats.midpointChecks++;far++}
for(let j=0;j<200;j++){let q=range(d).map(h=>U*D*((j*(37+h*19)+h*11)%73-36)/12);assert(q.every(Number.isSafeInteger));let {r,b}=verify(K,q),M=Math.max((D*U/C)**2,r);if(b*maxRatioDen>maxRatioNum*M){maxRatioNum=b;maxRatioDen=M}}
stats.localBanks++;stats.localLabels+=P.length;stats.localAnchors+=K.chosen.length;
local.push({name,D,C,gden,P,selected:K.chosen,coarse:K.coarse,grid:K.gridCount,shell:K.accepted.size,far,maxRatio:[maxRatioNum,maxRatioDen]})}
const disk=[];for(let x=-8;x<=8;x++)for(let y=-8;y<=8;y++)if(x*x+y*y<=64)disk.push([8*x,8*y]);
localBank('dense-planar-disk',disk,64,2,16);
localBank('irregular-3D',[[0,0,0],[64,0,0],[-64,0,0],[0,64,0],[0,-64,0],[0,0,64],[0,0,-64],[32,32,32],[-32,-32,-32],[16,8,-8],[-32,24,-16],[24,-32,16]],64,2,16);
localBank('fine-margin-3D',[[0,0,0],[128,0,0],[-128,0,0],[0,128,0],[0,0,128],[64,64,64],[-64,-64,-64],[32,16,-16]],128,2,64);
localBank('actual-4D',[[0,0,0,0],[64,0,0,0],[-64,0,0,0],[0,64,0,0],[0,0,64,0],[0,0,0,-64],[32,32,32,32],[-32,-32,32,32],[16,8,-8,24]],64,2,16);
function globalBank(name,P,m,gden){let n=P.length,d=P[0].length,S=[],clusters=[],I=range(n);
while(I.length>=m){let best=null;for(let i of I){let ord=I.slice().sort((a,b)=>DS(P[i],P[a])-DS(P[i],P[b])||a-b),L=ord.slice(0,m),r2=DS(P[i],P[L.at(-1)]);if(best===null||r2<best.r2)best={i,L,r2}}
let {i,L,r2}=best;let anchors;if(!r2){assert(m===1);anchors=L}else{let R=ceilSqrt(r2);assert(R*R>=r2&&R*R<=4*r2,'rational enclosing radius at most factor two');let C=4,D=128*R,K=core(L.map(j=>P[j].map((x,h)=>128*(x-P[i][h]))),D,C,gden);anchors=K.chosen.map(k=>L[k]);assert(anchors.length>0)}
S.push(...anchors);clusters.push({i,L,r2,anchors});I=I.filter(i=>!L.includes(i));stats.clusters++}
assert(I.length<m&&new Set(S).size===S.length);let Q=[...P.map(p=>scale(p,U))];for(let j=0;j<60;j++)Q.push(range(d).map(h=>U*((j*(13+h*17)+h*7)%89-44)));for(let j=1;j<n;j+=Math.max(1,Math.floor(n/12)))Q.push(P[j].map((x,h)=>U*(x+P[j-1][h])/2));
let worstDeficit=0,checked=0;for(let q of Q){let A=P.map(p=>DS(scale(p,U),q)),ord=range(n).sort((a,b)=>A[a]-A[b]||a-b),sa=S.map(i=>A[i]).sort((a,b)=>a-b);
for(let t=m;t<=n;t++){let k=Math.floor(t/m),r2=A[ord[t-1]];assert(gden*gden*sa[k-1]<=(gden+1)**2*r2,'simultaneous true global margin-rank profile');stats.quantileChecks++;let T=new Set(ord.slice(0,t)),first=clusters.filter(c=>c.L.some(i=>T.has(i))).slice(0,k);assert(first.length===k,'enough real distinct intersecting clusters');for(let c of first){assert(U*U*c.r2<=4*r2,'first intersect min actual t-nearest radius');assert(c.anchors.some(i=>gden*gden*A[i]<=(gden+1)**2*r2),'actual representative contributed independently');stats.firstIntersectChecks++}checked++}stats.globalQueries++}
stats.globalBanks++;global.push({name,n,m,gden,P,clusters,remaining:I,anchors:S,queries:Q.length,profileChecks:checked})}
let P=[];for(let x=-5;x<=5;x++)for(let y=-5;y<=5;y++)if(x*x+y*y<=25)P.push([x,y]);P.push(...P.slice(0,20).map(p=>[30+p[0],50+p[1]]));globalBank('two-scale-planar',P,17,16);
globalBank('irregular-3D',[[0,0,0],[1,1,1],[2,0,0],[0,2,0],[0,0,2],[2,2,0],[-1,3,1],[9,9,9],[9,10,9],[11,9,9],[10,9,12],[50,50,50],[-12,-5,2],[-13,-5,1],[-12,-6,2],[3,-3,0],[2,-2,-1]],5,16);
for(let X of [[0],[0,1,3,10],[-10,-9,-5,0,2,3,4,9]]){function V(r){let L=X.map(x=>[x-r,x+r]).sort((a,b)=>a[0]-b[0]),s=0,[a,b]=L[0];for(let i=1;i<L.length;i++){let [u,v]=L[i];if(u>b){s+=b-a;a=u;b=v}else b=Math.max(b,v)}return s+b-a}
for(let r=1;r<=20;r++)for(let s=r+1;s<=25;s++){assert(V(r)*s>=V(s)*r,'exact 1D union tube scaling');stats.volumeLineChecks++}line.push({X,volumes:range(25).map(i=>V(i+1))})}
return {stats,local,global,line};
})();console.log(JSON.stringify(result));
