"use strict";
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a||1n}
function Q(n,d=1n){if(!d)throw Error("zero");if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const neg=a=>[-a[0],a[1]], sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]), div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
const sq=a=>mul(a,a), int=x=>[x,1n];
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const diff=(a,b)=>a.map((x,i)=>x-b[i]), norm=x=>dot(x,x);
const cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
function ok(x,msg){if(!x)throw Error(msg)}
const zero=Q(0n), one=Q(1n), two=Q(2n);
function between(lo,hi){if(lo&&hi&&cmp(lo,hi)>=0)return null;if(lo&&hi)return div(add(lo,hi),two);if(lo)return add(lo,one);if(hi)return sub(hi,one);return zero}
function bound(rows){// a*x<h, exact strict interval
 let lo=null,hi=null;for(const [a,h] of rows){if(!a){if(h<=0n)return null;continue}let x=Q(h,a);if(a>0n){if(!hi||cmp(x,hi)<0)hi=x}else if(!lo||cmp(x,lo)>0)lo=x}return between(lo,hi)
}
function offset(rows,v){// v={u,w,d}; x=D*Delta_x,y=D*Delta_y
 let p=[],n=[],x=[];
 for(const r of rows){let h=r.b*v.d-r.l[0]*v.u-r.l[1]*v.w;
 if(!r.a[1])x.push([r.a[0],h]);else (r.a[1]>0n?p:n).push([r.a[0],r.a[1],h])}
 for(const [A,B,H] of p)for(const [a,b,h] of n)x.push([B*a-b*A,B*h-b*H]);
 let X=bound(x);if(!X)return null;
 let lo=null,hi=null;
 for(const r of rows){let h=r.b*v.d-r.l[0]*v.u-r.l[1]*v.w;
 let rem=sub(int(h),mul(int(r.a[0]),X));
 if(!r.a[1]){ok(cmp(rem,zero)>0,"x strict");continue}
 let y=div(rem,int(r.a[1]));if(r.a[1]>0n){if(!hi||cmp(y,hi)<0)hi=y}else if(!lo||cmp(y,lo)>0)lo=y}
 let Y=between(lo,hi);if(!Y)return null;
 return [div(X,int(v.d)),div(Y,int(v.d))]
}
function make(P,o,vt,balls){let rows=[],origTests=0;for(let s=0;s<balls.length;s++){
 const {lambda:L,rr}=balls[s];ok(L%vt.d===0n,"integer fixture");
 let c=[o[0]+(L/vt.d)*vt.u,o[1]+(L/vt.d)*vt.w,o[2]+L];balls[s].c=c;
 let inside=[],outside=[];for(let i=0;i<P.length;i++){let d=norm(diff(P[i],c));(cmp(int(d),rr)<0?inside:outside).push(i);origTests++}
 ok(inside.length&&outside.length,"proper row");balls[s].inside=inside;
 for(let i of inside)for(let j of outside){let a=diff(P[j],P[i]).slice(0,2).map(x=>2n*x),g=norm(diff(P[j],c))-norm(diff(P[i],c));
 ok(g>0n,"actual strict gap");let l=a.map(x=>x*L),b=g+(l[0]*vt.u+l[1]*vt.w)/vt.d;rows.push({a,l,b,g,s,i,j})}
 }return {P,o,vt,balls,rows,origTests}}
function circuits(col){let rr=col.rows, out=[],num=[0,0,0,0];function emit(ii,yy){
 let A=[0n,0n],L=[0n,0n],B=0n,G=0n;
 for(let k=0;k<ii.length;k++){let r=rr[ii[k]],y=yy[k];ok(y>0n,"positive");A=A.map((a,j)=>a+y*r.a[j]);L=L.map((a,j)=>a+y*r.l[j]);B+=y*r.b;G+=y*r.g}
 ok(A[0]===0n&&A[1]===0n&&G>0n,"balanced exact circuit");ok(B*col.vt.d-L[0]*col.vt.u-L[1]*col.vt.w===G*col.vt.d,"circuit at original");
 num[ii.length]++;out.push({L,B,G,k:ii.length,ii,yy})
 }
 for(let i=0;i<rr.length;i++){let a=rr[i].a;if(!a[0]&&!a[1])emit([i],[1n]);else for(let j=i+1;j<rr.length;j++){let b=rr[j].a;if(cross(a,b)===0n&&dot(a,b)<0n)emit([i,j],[abs(b[0])+abs(b[1]),abs(a[0])+abs(a[1])]);}}
 for(let i=0;i<rr.length;i++)for(let j=i+1;j<rr.length;j++)for(let k=j+1;k<rr.length;k++){let a=rr[i].a,b=rr[j].a,c=rr[k].a;let y=[cross(b,c),cross(c,a),cross(a,b)];if(y.every(x=>x>0n))emit([i,j,k],y);else if(y.every(x=>x<0n))emit([i,j,k],y.map(x=>-x))}
 return {out,num}
}
function rsdist(p,c){return p.reduce((s,x,i)=>add(s,sq(sub(int(x),c[i]))),zero)}
function retarget(col,v,off){let z=0;for(let B of col.balls){let c=[add(int(col.o[0]),add(off[0],Q(B.lambda*v.u,v.d))),add(int(col.o[1]),add(off[1],Q(B.lambda*v.w,v.d))),int(col.o[2]+B.lambda)];
 let dp=col.P.map(x=>rsdist(x,c)),inside=new Set(B.inside),mx=null,mn=null;
 for(let i=0;i<dp.length;i++)if(inside.has(i)){if(!mx||cmp(dp[i],mx)>0)mx=dp[i]}else{if(!mn||cmp(dp[i],mn)<0)mn=dp[i]}
 ok(cmp(mx,mn)<0,"retarget gap");let rr=div(add(mx,mn),two);for(let i=0;i<dp.length;i++){ok((cmp(dp[i],rr)<0)===inside.has(i),"actual retarget sphere");z++}}
 return z
}
const ctr={columns:0,originalMemberships:0,realComparisons:0,circuitsBySupport:[0,0,0],directionTests:0,feasible:0,infeasible:0,retargetMemberships:0,obstructionBySupport:[0,0,0],witnessCauchyChecks:0};
function test(col,vs){ctr.columns++;ctr.originalMemberships+=col.origTests;ctr.realComparisons+=col.rows.length;const all=circuits(col);for(let k=1;k<=3;k++)ctr.circuitsBySupport[k-1]+=all.num[k];
 for(let v of vs){ctr.directionTests++;let fails=all.out.filter(r=>r.B*v.d-r.L[0]*v.u-r.L[1]*v.w<=0n).sort((a,b)=>a.k-b.k), off=offset(col.rows,v);
 ok(Boolean(off)===!fails.length,"Farkas vs independent FM");
 if(off){ctr.feasible++;ctr.retargetMemberships+=retarget(col,v,off)}else{ctr.infeasible++;let r=fails[0];ctr.obstructionBySupport[r.k-1]++;
 let du=v.u*col.vt.d-col.vt.u*v.d,dw=v.w*col.vt.d-col.vt.w*v.d,den=v.d*col.vt.d;
 ok(r.G*den<=r.L[0]*du+r.L[1]*dw,"actual gap threshold");ok(r.G*r.G*den*den<=norm(r.L)*(du*du+dw*dw),"Cauchy");ctr.witnessCauchyChecks++}}
 return all.out
}
let state=289141n;function rng(n){state=(state*1664525n+1013904223n)%4294967296n;return state%BigInt(n)}
let polyBanks=[];
for(let b=0;b<16;b++){
 let P=[],seen=new Set();while(P.length<7){let p=[rng(19)-9n,rng(19)-9n,rng(19)-9n],key=p.join(",");if(!seen.has(key)){seen.add(key);P.push(p)}}
 let o=[rng(7)-3n,rng(7)-3n,0n],vt={u:rng(7)-3n,w:rng(7)-3n,d:2n}, balls=[];
 for(let L of [-4n,0n,4n]){let c=[o[0]+(L/2n)*vt.u,o[1]+(L/2n)*vt.w,o[2]+L],d=P.map(p=>norm(diff(p,c))).sort((a,b)=>a<b?-1:a>b?1:0),idx=Number(rng(5))+1;while(idx<d.length&&d[idx]===d[idx-1])idx++;if(idx===d.length){idx=1;while(d[idx]===d[idx-1])idx++}balls.push({lambda:L,rr:Q(d[idx]+d[idx-1],2n)})}
 let col=make(P,o,vt,balls),vs=[vt];for(let i=0;i<35;i++)vs.push({u:rng(15)-7n,w:rng(15)-7n,d:2n});polyBanks.push(test(col,vs))
}
let M=100000n;let twoCol=make([[-1n,0n,0n],[1n,0n,0n]],[0n,0n,0n],{u:1n,w:0n,d:M},[-M,M].map(lambda=>({lambda,rr:Q(M*M+2n)})));
let c2=test(twoCol,[twoCol.vt,{u:0n,w:0n,d:M},{u:-1n,w:0n,d:M},{u:1n,w:100n,d:M}]);ok(c2.some(x=>x.k===2&&x.G*M===abs(x.L[0])),"support two margin tight");
let threeCol=make([[0n,0n,-M],[1n,0n,-M],[0n,0n,0n],[0n,1n,0n],[0n,0n,M],[-1n,-1n,M]],[0n,0n,0n],{u:0n,w:0n,d:1n},[-M,0n,M].map(lambda=>({lambda,rr:Q(1n,2n)})));
let c3=test(threeCol,[threeCol.vt,{u:-1n,w:0n,d:M},{u:-1n,w:0n,d:2n*M},{u:-1n,w:1n,d:M}]);
ok(c3.some(x=>x.k===3&&x.B*M+x.L[0]===0n),"support three margin tight");ok(!c3.some(x=>x.k<3&&x.B*M+x.L[0]<=0n),"requires three");
polyBanks.push(c2,c3);
function clip(poly,r){let out=[];if(!poly.length)return out;const val=p=>sub(int(r.B*100n-1n),mul(int(100n),add(mul(int(r.L[0]),p[0]),mul(int(r.L[1]),p[1]))));
 for(let i=0;i<poly.length;i++){let a=poly[i],b=poly[(i+1)%poly.length],x=val(a),y=val(b),ai=cmp(x,zero)>=0,bi=cmp(y,zero)>=0;
 if(ai)out.push(a);if(ai!==bi){let t=div(x,sub(x,y));out.push(a.map((v,j)=>add(v,mul(t,sub(b[j],v)))))}}
 return out
}
const box=[[-4n,-4n],[4n,-4n],[4n,4n],[-4n,4n]].map(p=>p.map(int));
function cell(indices){let p=box;for(let i of indices)for(let r of polyBanks[i]){p=clip(p,r);if(!p.length)return p;}return p}
let cells=polyBanks.map((r,i)=>cell([i])),pairs=new Map(),triples=0,assigned=0,maxDepth=0,nc=cells.length,vertices=0;
let rank=0n;function better(a,b){let x=add(a[0],mul(Q(29n,113n),a[1])),y=add(b[0],mul(Q(29n,113n),b[1]));let c=cmp(x,y);return c||cmp(a[1],b[1])}
function minim(p){return p.reduce((a,b)=>better(a,b)<=0?a:b)}
function has(i,p){return polyBanks[i].every(r=>cmp(sub(int(r.B*100n-1n),mul(int(100n),add(mul(int(r.L[0]),p[0]),mul(int(r.L[1]),p[1])))),zero)>=0)}
function count(p){let d=cells.reduce((s,z,i)=>s+(has(i,p)?1:0),0);if(d>maxDepth)maxDepth=d;vertices++}
for(let i=0;i<nc;i++){ok(cells[i].length,"nonempty shrink");for(let p of cells[i])count(p)}
for(let i=0;i<nc;i++)for(let j=i+1;j<nc;j++){let p=cell([i,j]);if(p.length){pairs.set(i+","+j,minim(p));for(let a of p)count(a)}}
for(let i=0;i<nc;i++)for(let j=i+1;j<nc;j++)for(let k=j+1;k<nc;k++){let p=cell([i,j,k]);if(!p.length)continue;triples++;let m=minim(p),w=[[i,j],[i,k],[j,k]].map(x=>pairs.get(x.join(",")));ok(w.some(a=>a&&cmp(a[0],m[0])===0&&cmp(a[1],m[1])===0),"two polygon minimizer");assigned++}
ok(triples<=pairs.size*Math.max(0,maxDepth-2),"fractional Helly counts");
console.log({complete:true,physical:ctr,exactShrunkPolygonAtlas:{cells:nc,nonemptyPairs:pairs.size,intersectingTriples:triples,assignedPairWitness:assigned,maxDepth,vertexChecks:vertices},tightCriticalFixtures:{twoComparison:true,threeComparison:true,directionShiftDenominator:Number(M)}});
