"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const maxQ=xs=>xs.reduce((a,b)=>a.cmp(b)>=0?a:b),minQ=xs=>xs.reduce((a,b)=>a.cmp(b)<=0?a:b),d2=(a,b)=>norm(sub(a,b));
function inv(x){let z=norm(x);A(z.cmp(0)>0,"nonzero inversion");return scale(x,q(1).div(z))}
function line(p,u){let p0=sub(p,scale(u,dot(p,u).div(norm(u))));A(dot(p0,u).eq(0)&&norm(p0).cmp(0)>0,"line not through inversion pole");return {p0,u}}
let seed=122003,rand=n=>{seed=(1664525*seed+1013904223)>>>0;return seed%n};
let groups=[],circlePlaneChecks=0,circleSphereChecks=0,sharedPointChecks=0,nearestDeletionChecks=0,minPoleChecks=0,pairDistanceChecks=0,spreadChecks=0,globalSpreadChecks=0,queryPowerChecks=0,inversionPowerChecks=0,insideChecks=0,exteriorChecks=0,halfspaceChecks=0,endpointChecks=0,poleExtremeRatioChecks=0,mixedTypeQueries=0,queryCount=0,bitSizes=[16,128,512,1000,2000];
for(let gi=0;gi<bitSizes.length;gi++){
 let b=bitSizes[gi],eps=dyad(b),origin=v(q(20*gi).add(eps),q(gi+2),q(3-gi)),L=[],P=[];
 let y0=v(q(-1).div(eps),0,0),u0=v(1,eps,0),ybase=v(0,1,0);
 // y0 = ybase + (-1/eps) u0, inverse is original label (20*gi,gi+2,3-gi).
 A(vecEq(add(ybase,scale(u0,q(-1).div(eps))),y0),"near-pole label lies exactly on first inverse line");
 let specs=[{base:ybase,u:u0,ts:[q(-1).div(eps),q(-2),q(-1),q(0),q(1),q(2)]},{base:v(0,0,2),u:v(1,2,0),ts:[q(-2),q(-1),q(1),q(2)]},{base:v(1,2,0),u:v(0,1,1),ts:[q(-2),q(-1),q(0),q(1),q(2)]},{base:v(2,-1,1),u:v(1,0,2),ts:[q(-2),q(-1),q(1),q(2)]}];
 for(let sp of specs){
  let LL=line(sp.base,sp.u),normp=norm(LL.p0),center=add(origin,scale(LL.p0,q(1).div(normp.mul(2)))),r2=q(1).div(normp.mul(4)),pts=[];
  A(d2(origin,center).eq(r2),"actual circle contains shared point");sharedPointChecks++;
  for(let tt of sp.ts){let y=add(sp.base,scale(sp.u,tt)),x=add(origin,inv(y)),local=sub(x,origin);
   A(d2(x,center).eq(r2),"actual original circle squared radius");circleSphereChecks++;
   A(vecEq(add(scale(LL.p0,dot(local,LL.p0).div(normp)),scale(LL.u,dot(local,LL.u).div(norm(LL.u)))),local),"actual original circle plane");circlePlaneChecks++;
   A(vecEq(inv(sub(x,origin)),y),"exact inverse returns original line coordinate");
   let obj={gi,li:L.length,tt,x,y,id:P.length};pts.push(obj);P.push(obj);
  }
  L.push({LL,pts});
 }
 let nearest=P.reduce((a,p)=>d2(p.x,origin).cmp(d2(a.x,origin))<0?p:a),R=P.filter(p=>p!==nearest);
 A(vecEq(nearest.y,y0)&&d2(nearest.x,origin).eq(eps.pow(2)),"extreme nearest pole label identified exactly");nearestDeletionChecks++;
 let mmin=minQ(R.map(x=>d2(x.x,origin))),mmax=maxQ(R.map(x=>d2(x.x,origin)));
 A(mmin.div(eps.pow(2)).cmp(q(1n<<B(b)))>0,"removing one label prevents arbitrarily large pole norm ratio");poleExtremeRatioChecks++;
 groups.push({gi,b,origin,L,P,R,nearest,mmin,mmax});
}
let P=groups.flatMap(G=>G.P),lo=null,hi=q(0);
for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let d=d2(P[i].x,P[j].x);A(d.cmp(0)>0,"actual original distinct label stock");if(lo===null||d.cmp(lo)<0)lo=d;if(d.cmp(hi)>0)hi=d;globalSpreadChecks++}
let W0sq=hi.div(lo),report=[];
for(let G of groups){
 A(G.mmin.mul(4).cmp(lo)>=0,"all remaining labels at least half original minimum separation from pole");minPoleChecks++;
 // Max/min squared pole distance <=(1+2W0)^2 <=9 W0².
 A(G.mmax.div(G.mmin).cmp(W0sq.mul(9))<=0,"pole-distance ratio independent of arbitrarily small nearest label distance");
 let dlo=null,dhi=q(0),R=G.R;
 for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){
  let x=R[i],y=R[j],d=d2(x.y,y.y);
  A(d.eq(d2(x.x,y.x).div(d2(x.x,G.origin).mul(d2(y.x,G.origin)))),"exact inversion squared distance identity");pairDistanceChecks++;
  if(dlo===null||d.cmp(dlo)<0)dlo=d;if(d.cmp(dhi)>0)dhi=d;
 }
 A(dhi.div(dlo).cmp(W0sq.pow(3).mul(81))<=0,"exact inverse squared spread <=81 W0^6");spreadChecks++;
 let ratio=dhi.div(dlo);report.push({poleExponent:G.b,N:G.P.length,removed:1,transformedSquaredSpreadLog2Upper:ratio.a.toString(2).length-ratio.b.toString(2).length+1});
}
let queries=[];
for(let G of groups){
 let c0=G.origin;
 // At pole, just outside/inside the pole, and onto the sphere through pole.
 for(let j=0;j<20;j++){
  let d=v(q(rand(15)-7,5),q(rand(15)-7,5),q(rand(15)-7,5)),c=add(c0,d),s=norm(d);
  if(s.eq(0))continue;
  for(let r2 of [s.div(2),s,s.add(q(1,5))])queries.push({c,r2});
 }
 // Broad balls that hit several geometrically separated groups.
 queries.push({c:c0,r2:q(100)},{c:add(c0,v(10,0,0)),r2:q(121)});
}
for(let Qr of queries){
 let types=new Set();queryCount++;
 for(let G of groups){
  let c=sub(Qr.c,G.origin),D=norm(c).sub(Qr.r2),H=new Set(),kind=D.cmp(0);types.add(kind);
  if(kind>0)insideChecks++;else if(kind<0)exteriorChecks++;else halfspaceChecks++;
  for(let p of G.R){let power=d2(p.x,Qr.c).sub(Qr.r2),trans=q(1).sub(dot(c,p.y).mul(2)).add(D.mul(norm(p.y)));A(power.eq(trans.mul(d2(p.x,G.origin))),"actual physical sphere inversion power identity");queryPowerChecks++;inversionPowerChecks++;if(power.cmp(0)<0)H.add(p.id)}
  if(kind<=0&&H.size){
   let hitEndpoint=false;
   for(let L of G.L){let pts=L.pts.filter(p=>p!==G.nearest).sort((a,b)=>a.tt.cmp(b.tt));if(pts.length&&(H.has(pts[0].id)||H.has(pts.at(-1).id)))hitEndpoint=true;}
   A(hitEndpoint,"outer ball/halfspace actual group trace includes assigned scalar endpoint");endpointChecks++;
  }
 }
 if(types.size>1)mixedTypeQueries++;
}
const result={report,groups:groups.length,originalN:P.length,originalSquaredSpreadLog2Upper:W0sq.a.toString(2).length-W0sq.b.toString(2).length+1,circlePlaneChecks,circleSphereChecks,sharedPointChecks,nearestDeletionChecks,minPoleChecks,pairDistanceChecks,spreadChecks,globalSpreadChecks,queryPowerChecks,inversionPowerChecks,insideChecks,exteriorChecks,halfspaceChecks,endpointChecks,poleExtremeRatioChecks,mixedTypeQueries,queryCount};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
