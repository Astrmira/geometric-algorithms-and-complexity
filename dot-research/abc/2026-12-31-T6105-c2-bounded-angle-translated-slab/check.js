"use strict";
const assert=(x,m="assertion")=>{if(!x)throw Error(m)};
const abs=a=>a<0n?-a:a;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function Q(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),aq=a=>Q(abs(a[0]),a[1]),cmp=(a,b)=>{let v=a[0]*b[1]-b[0]*a[1];return v<0n?-1:v>0n?1:0},eq=(a,b)=>cmp(a,b)===0,min=(a,b)=>cmp(a,b)<=0?a:b,max=(a,b)=>cmp(a,b)>=0?a:b,str=a=>a[0]+"/"+a[1],sum=a=>a.reduce(add,Q(0)),dot=(a,b)=>sum(a.map((v,i)=>mul(v,b[i]))),floor=a=>a[0]/a[1]-(a[0]<0n&&a[0]%a[1]!==0n?1n:0n);
let seed=512921;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function solve(A,b){let n=A.length,M=A.map((r,i)=>[...r,b[i]]);for(let k=0;k<n;k++){let z=M.findIndex((r,i)=>i>=k&&r[k][0]!==0n);assert(z!==-1,"singular");[M[z],M[k]]=[M[k],M[z]];let p=M[k][k];for(let j=k;j<=n;j++)M[k][j]=div(M[k][j],p);for(let i=0;i<n;i++)if(i!==k){let v=M[i][k];for(let j=k;j<=n;j++)M[i][j]=sub(M[i][j],mul(v,M[k][j]))}}return M.map(r=>r[n])}
function outer(a,b){return a.flatMap(x=>b.map(y=>mul(x,y)))}
function vadd(a,b){return a.map((x,i)=>add(x,b[i]))}function smul(a,b){return a.map(x=>mul(x,b))}
function dist2(a,b){return sum(a.map((x,i)=>sq(sub(x,b[i]))))}
function samplePairs(P,normals){let tests=[];for(let {a,b} of normals){let v=P.map(p=>add(dot(a,p.X),mul(b,p.h))),idx=[...Array(P.length).keys()].sort((i,j)=>-cmp(v[i],v[j]));if(eq(v[idx[1]],v[idx[2]]))continue;
let t=mul(Q(1,2),add(v[idx[1]],v[idx[2]])),f=v.map(x=>sub(x,t)),g=f.map(aq).reduce(min),edge=idx.slice(0,2).sort((x,y)=>x-y);assert(g[0]>0n);assert(f.filter(x=>x[0]>0n).length===2);tests.push({a,b,t,f,g,edge})}return tests}
function bank(P,tests,label){let gamma=tests.map(t=>t.g).reduce(min),width=div(gamma,Q(8)),rho=P.map(p=>aq(p.h)).reduce(max),E=max(Q(1),div(rho,gamma)),bin=P.map(p=>floor(div(p.h,width))),off=bin.map(j=>mul(Q(j),width)),K=tests.map(q=>{let norm=q.a.map(aq).reduce(max);return div(aq(q.b),norm)}).reduce(max);
let stat={label,points:P.length,tests:tests.length,gamma:str(gamma),rho:str(rho),occupiedBins:new Set(bin.map(String)).size,K:str(K),sameBin:0,crossBin:0,trueScoreChecks:0,translatedSigns:0,positiveShifts:0,negativeShifts:0,nonzeroShift:0,axis:[0,0,0],closeScaleCrossPairs:0,crossEdges:0};
let pairs=new Map(),near=new Map();
for(let q of tests){let [i,j]=q.edge,bi=bin[i],bj=bin[j],s=Q(0),axis=q.a.map(aq).reduce((best,x,k)=>cmp(x,aq(q.a[best]))>0?k:best,0),au=aq(q.a[axis]);assert(au[0]!==0n);
for(let k=0;k<P.length;k++){let f=sub(add(dot(q.a,P[k].X),mul(q.b,P[k].h)),q.t);assert(eq(f,q.f[k])&&cmp(aq(f),gamma)>=0);stat.trueScoreChecks++}
if(bi===bj)stat.sameBin++;else{stat.crossBin++;let desired=div(mul(q.b,sub(off[j],off[i])),q.a[axis]);s=mul(Q(floor(div(desired,width))),width);assert(cmp(aq(sub(s,desired)),width)<=0);assert(cmp(aq(s),add(mul(K,add(mul(Q(2),rho),width)),width))<=0);stat.axis[axis]++;if(s[0]>0n)stat.positiveShifts++;if(s[0]<0n)stat.negativeShifts++;if(s[0]!==0n)stat.nonzeroShift++;
pairs.set(q.edge.join(","),q.edge);
let da2=sum(q.a.map(sq)),D2=dist2(P[i].X,P[j].X);
if(cmp(mul(da2,D2),sq(mul(mul(Q(4),E),gamma)))<=0){stat.closeScaleCrossPairs++;
for(let p of [i,j])for(let z=0;z<P.length;z++)if(z!==p&&bin[z]===bin[p]){assert(cmp(mul(da2,dist2(P[p].X,P[z].X)),sq(gamma))>=0)}
near.set(q.edge.join(","),q.edge)}}
let got=[];for(let k=0;k<P.length;k++)if(bin[k]===bi||bin[k]===bj){let xp=P[k].X.slice();if(bi!==bj&&bin[k]===bj)xp[axis]=add(xp[axis],s);let f=sub(add(dot(q.a,xp),mul(q.b,off[i])),q.t),err=aq(sub(f,q.f[k]));assert(cmp(err,mul(Q(2),width))<=0);assert(f[0]*q.f[k][0]>0n);if(f[0]>0n)got.push(k);stat.translatedSigns++}assert(got.sort((x,y)=>x-y).join(",")===q.edge.join(","));
}
stat.crossEdges=pairs.size;stat.distinctCloseScaleEdges=near.size;
return stat}
let out={abstract:[],sphere:[]};
for(let j=0;j<4;j++){let P=Array.from({length:24},(_,i)=>({X:Array.from({length:3},()=>Q(rng(91)-45,17)),h:Q(rng(11)-5,19)})),normals=[];for(let z=0;z<220;z++){let a=Array.from({length:3},()=>Q(rng(41)-20,64)),b=Q(rng(41)-20,64);if(a.some(x=>x[0]))normals.push({a,b})}out.abstract.push(bank(P,samplePairs(P,normals),"arbitrary slab "+j))}
for(let l of [2,5,12,22]){let t=Q(1,1n<<BigInt(l)),r=div(mul(Q(2),t),add(Q(1),sq(t))),d=div(sub(Q(1),sq(t)),add(Q(1),sq(t)));
let J0=[Q(1),Q(0),Q(0),r,d],J3=[Q(1),Q(0),Q(0),Q(-r[0],r[1]),d],J1=[Q(0),mul(Q(2),r),Q(0),Q(0),Q(0)],J2=[Q(0),Q(0),mul(Q(2),r),Q(0),Q(0)],eh=[Q(0),Q(0),Q(0),d,r];
let B=[outer(J0,J0),vadd(outer(J0,J1),outer(J1,J0)),vadd(outer(J0,J2),outer(J2,J0)),vadd(vadd(outer(J0,J3),outer(J3,J0)),outer(J1,J1))],G=B.map(x=>B.map(y=>dot(x,y))),P=[];
for(let j=0;j<22;j++){let u=Q(rng(21)-10,64),v=Q(rng(21)-10,64),w=Q(rng(21)-10,1024),L=add(sq(u),sq(v)),z=sum([L,mul(mul(Q(2),d),w),sq(w)]),den=add(Q(1),z),Y=vadd(vadd(vadd(J0,smul(J1,u)),smul(J2,v)),vadd(smul(J3,z),smul(eh,mul(mul(Q(2),r),w)))),X=smul(Y,div(Q(1),den));assert(eq(X[0],Q(1))&&eq(dot(X.slice(1),X.slice(1)),Q(1)));let h=sub(X[4],d),V=outer(X,X),q=B.map(a=>dot(a,V)),c=solve(G,q),delta2=sub(dot(V,V),dot(q,c));assert(cmp(delta2,Q(0))>=0);assert(cmp(sq(h),mul(add(sq(d),Q(1,2)),delta2))<=0);P.push({X:X.slice(1,4),h})}
let normals=[];
for(let j=0;j<140;j++){let a=Array.from({length:3},()=>Q(rng(31)-15,47)),b=Q(rng(31)-15,47);if(j%3===0)a=a.map(x=>mul(x,r));if(a.some(x=>x[0])){assert(cmp(add(dot(a,a),sq(b)),Q(1))<=0);normals.push({a,b})}}
let stat=bank(P,samplePairs(P,normals),"actual S3 "+l);stat.r=str(r);stat.actualGramChecks=P.length;out.sphere.push(stat)}
let result=JSON.stringify(out,null,2);if(typeof console!=="undefined")console.log(result);return result;