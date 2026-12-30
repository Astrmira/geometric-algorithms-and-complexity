"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));


const min=(a,b)=>a.cmp(b)<=0?a:b;
function pow2(j){return j>=0?q(1n<<BigInt(j)):q(1,1n<<BigInt(-j))}
function floorQ(x){let z=x.a/x.b;if(x.a<0n&&x.a%x.b!==0n)z--;return z}
function dyadicBin(x){let j=Math.floor((x.a.toString(2).length-x.b.toString(2).length));while(pow2(j).cmp(x)>0)j--;while(pow2(j+1).cmp(x)<=0)j++;return j}
let result={models:[],physicalQueries:0,physicalPowerChecks:0,virtualNearContactChecks:0,curvatureCompatibilityChecks:0,oneSidedChecks:0,normalProjectionChecks:0,virtualSignedMarginChecks:0,nestingChecks:0,hugeRadiusVirtualNestings:0,distinctEqualSizeTraces:0,graphCodeChecks:0,virtualGraphOffsetChecks:0,actualDeepCaptured:0,halfspaceSubsetChecks:0,shallowCurvatureProxyChecks:0,negativeOutsideCondition:0,nonplanarDeterminants:0,oneSidedBeyondCurvatureCompatibility:0};
let r=q(1,4096),al=q(1,4),rr=r.mul(al),rho=q(1),xi=r.div(al),C=q(1),v0=r.pow(2),gn=r.pow(2).div(8192),m=8;
function stock(o,hs,farSign){let P=[v(0,0,0)],j=0;for(let x of [-1,1])for(let y of [-1,1])P.push(v(rr.mul(x),rr.mul(y),o[2].add(hs[j++])));P.push(v(q(3,5),0,q(4,5).mul(farSign)),v(q(-3,5),0,q(4,5).mul(farSign)),v(0,q(3,5),q(4,5).mul(farSign)),v(0,q(-3,5),q(4,5).mul(farSign)));return P}
function make(P,o,c,R2,h,requireGood=true){let d0=d2(c,o),gs=P.map(p=>R2.sub(d2(p,c))),H=gs.map(x=>x.cmp(0)>0),go=R2.sub(d0),w=sub(c,o);result.physicalQueries++;result.physicalPowerChecks+=P.length;assert(H[0]&&range(m).every(i=>!H[i+1]),'p hit excludes actual bank');assert(range(P.length).filter(i=>i>0&&H[i]).every(i=>norm(P[i]).cmp(1)>=0));
 let compatible=d0.mul(h.pow(2)).cmp(r.pow(4).mul(C.pow(2)))<=0,oneside=range(4).every(i=>w[2].mul(P[i+1][2].sub(o[2])).cmp(0)>=0);
 if(requireGood){assert(go.cmp(C.mul(r.pow(2)).neg())>=0&&(compatible||oneside),'actual virtual admissibility');result.virtualNearContactChecks++;if(compatible)result.curvatureCompatibilityChecks++;if(oneside)result.oneSidedChecks++;assert(go.abs().cmp(r.pow(2).mul(6))<=0,'virtual signed power');result.virtualSignedMarginChecks++;let proj=w[0].pow(2).add(w[1].pow(2));assert(proj.mul(al.pow(2)).cmp(r.pow(2).mul(25))<=0,'virtual exact projected normal');result.normalProjectionChecks++}
 return {c,R2,H,gs,w,L2:d0,go}
}
function nest(records){for(let A0 of records)for(let B0 of records)if(A0.w[2].cmp(0)===B0.w[2].cmp(0)&&B0.L2.cmp(A0.L2.mul(4))>=0){assert(A0.H.every((x,i)=>!x||B0.H[i]),'virtual literal nesting');result.nestingChecks++;if(A0.L2.cmp(q(1n<<80n))>0)result.hugeRadiusVirtualNestings++}}
function nonplanar(one){let o=v(0,0,0),h=r.pow(2).div(1024),hs=one?[q(0),h,h.div(2),h]:[h,h.neg(),h.neg(),h],P=stock(o,hs,-1);
 let d=dot(sub(P[2],P[1]),cross(sub(P[3],P[1]),sub(P[4],P[1])));assert(!d.eq(0),'actual local cloud noncoplanar');result.nonplanarDeterminants++;
 for(let z of [2,3,4,6,8,12])P.push(v(0,0,z));let rec=[];for(let L of [q(1),q(3),q(9),q(27),q(48)]){let c=v(q(0),q(0),L);rec.push(make(P,o,c,norm(c).add(gn),h))}nest(rec);result.models.push({name:one?'one-sided nonplanar':'two-sided nonplanar',N:P.length,queries:rec.length});
}
nonplanar(false);nonplanar(true);
function graph(c,R2,D,x0){let cp=scale(sub(c,x0),q(1).div(D)),lam=q(1).div(cp[2].mul(2)),a=cp[0].neg().div(cp[2]),b=cp[1].neg().div(cp[2]),t=norm(cp).sub(R2.div(D.pow(2))).mul(lam);return {cp,lam,a,b,t}}
function score(g,u){return u[2].sub(g.a.mul(u[0])).sub(g.b.mul(u[1])).sub(g.lam.mul(norm(u))).sub(g.t)}
function code(g){let j=dyadicBin(g.lam),mesh=pow2(j).mul(xi),z=[g.lam,g.a,g.b,g.t].map(x=>floorQ(x.div(mesh))),w=z.map(k=>mesh.mul(k));return {lam:w[0],a:w[1],b:w[2],t:w[3],plus:w[0].add(mesh),mesh,key:[j,...z].join(':')}}
function virtual(){let o=v(0,0,v0.neg()),P=stock(o,[0,0,0,0],-1),L=q(1n<<120n),az=r.div(64),z=q(2).sub(az.div(2)).div(L),zv=o[2].add(z);for(let [x,y] of [[2,0],[-2,0],[0,2],[0,-2]])P.push(v(x,y,zv));for(let zz of [2,4,6])P.push(v(0,0,zz));let D=q(8),x0=v(-8,-8,0),U=P.map(p=>scale(sub(p,x0),q(1).div(D))),uo=scale(sub(o,x0),q(1).div(D)),rec=[];
 for(let i=0;i<4;i++){let a=az.mul(i===0?1:i===1?-1:0),b=az.mul(i===2?1:i===3?-1:0),LL=L.mul(q(1).add(az.mul(i-2).div(128))),c=add(o,v(a,b,LL)),R2=d2(c,o).add(gn),A=make(P,o,c,R2,q(0)),G=graph(c,R2,D,x0),Q=code(G),fo=score(G,uo);assert(fo.eq(G.lam.mul(A.go).div(D.pow(2))));assert(fo.abs().cmp(G.lam.mul(r.pow(2)).mul(6).div(D.pow(2)))<=0);result.virtualGraphOffsetChecks++;let deep=score(G,U[0]),half=i=>U[i][2].sub(G.a.mul(U[i][0])).sub(G.b.mul(U[i][1])).sub(Q.plus.mul(norm(U[i]))).sub(G.t);
 assert(deep.cmp(G.lam.mul(xi).mul(100))>0&&half(0).cmp(0)>0,'actual p deep even virtual shallow');result.actualDeepCaptured++;for(let j=0;j<P.length;j++){if(half(j).cmp(0)>0)assert(A.H[j],'literal halfspace subset true ball');result.halfspaceSubsetChecks++;if(j>0&&A.H[j]&&score(G,U[j]).cmp(G.lam.mul(xi).mul(10))<=0){let V=U[j][2].sub(Q.a.mul(U[j][0])).sub(Q.b.mul(U[j][1])).sub(Q.t).div(Q.lam);assert(V.sub(norm(U[j])).abs().cmp(xi.mul(64))<=0,'actual shallow proxy');result.shallowCurvatureProxyChecks++}}rec.push({...A,G,Q})}
 let distinct=new Set(rec.map(A=>A.H.map(Number).join('')));assert(distinct.size===4&&rec.every(A=>A.H.filter(Boolean).length===rec[0].H.filter(Boolean).length),'literal distinct equal-size virtual-contact queries');result.distinctEqualSizeTraces+=distinct.size;assert(new Set(rec.map(A=>A.Q.key)).size<=8);result.graphCodeChecks++;
 for(let A of rec)for(let B of rec){let l=A.G.lam;assert(B.G.lam.div(l).sub(1).abs().cmp(xi.mul(16))<0);for(let k of ['a','b','t'])assert(A.G[k].sub(B.G[k]).abs().cmp(xi.mul(l).mul(64))<=0);result.graphCodeChecks++}
 let larger=[];for(let factor of [q(1),q(3),q(9),q(1n<<40n)]){let c=add(o,v(az,0,L.mul(factor)));larger.push(make(P,o,c,d2(c,o).add(gn),q(0)))}nest(larger);result.models.push({name:'displaced virtual shallow actual deep',N:P.length,queries:rec.length+larger.length,centerScale:'2^120'});
}
virtual();
function neg(){let o=v(0,0,v0.neg()),P=stock(o,[0,0,0,0],-1),L=q(1n<<40n);P.push(v(-2,0,q(3).div(L)),v(2,0,0),v(0,0,2),v(0,0,3));let cA=v(0,0,L),cB=v(L.mul(3).div(1n<<12n),0,L.mul(3));let A=make(P,o,cA,norm(cA).add(gn),q(0),false),B=make(P,o,cB,norm(cB).add(gn),q(0),false);assert(A.go.cmp(C.mul(r.pow(2)).neg())<0&&B.go.cmp(C.mul(r.pow(2)).neg())<0,'outside virtual contact assumption');assert(A.H[9]&&!B.H[9]&&!A.H[10]&&B.H[10]&&A.H.filter(Boolean).length===B.H.filter(Boolean).length,'real same-sign displaced failure outside regime');result.negativeOutsideCondition++;result.models.push({name:'outside virtual deficit counterexample',N:P.length,queries:2})}
neg();
function oneSideOnly(){let o=v(0,0,v0.neg()),L=q(1n<<80n),h=r.pow(2).mul(q(11,10)).div(L),P=stock(o,[0,0,0,0],-1);P.splice(5,0,v(r.mul(q(15,16)),0,o[2].add(h)));P.push(v(0,0,2));let w=v(r.div(-2),0,L),c=add(o,w),R2=norm(w).sub(r.pow(2).div(2)),gs=P.map(p=>R2.sub(d2(p,c)));assert(gs[0].cmp(0)>0&&gs[P.length-1].cmp(0)>0&&range(9).every(i=>gs[i+1].cmp(0)<0),'true one-side-only actual hits');assert(norm(w).mul(h.pow(2)).cmp(r.pow(4))>0,'violates curvature-matched height budget');assert(R2.sub(norm(w)).cmp(r.pow(2).neg())>=0&&w[2].mul(h).cmp(0)>0&&d2(P[5],P[0]).cmp(r.pow(2))<0,'satisfies virtual near-contact and one-side bank');result.oneSidedBeyondCurvatureCompatibility++;result.physicalQueries++;result.physicalPowerChecks+=P.length;result.models.push({name:'one-sided only, exceeds C=1 curvature compatibility',N:P.length,queries:1,centerScale:'2^80'})}
oneSideOnly();
assert(result.actualDeepCaptured>0&&result.shallowCurvatureProxyChecks>0&&result.nonplanarDeterminants===2&&result.hugeRadiusVirtualNestings>0&&result.negativeOutsideCondition>0);console.log(JSON.stringify(result,null,2));
