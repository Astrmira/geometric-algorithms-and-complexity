"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));


const result={halfPlanarPoints:0,halfChordPoints:0,strictOriginalPowers:0,finitePhysicalBanks:0,finiteStockPowers:0,gridContainments:0,supportingPlaneTests:0,faceEqualityTests:0,faceLatticeChecks:[],subordinateBalls:0,subdiskTransfers:0,subdiskPlanePowers:0,actualEmptyEdgeChecks:0,actualEmptyEdgePowerChecks:0};
const f=q=>{let a=q.a,b=q.b;let t=a/b;return a<0n&&a%b!==0n?t-1n:t};
const cube=(p,s)=>p.map(x=>f(x.div(s)).toString()).join(",");
const min=(a,b)=>a.cmp(b)<=0?a:b;
const Q0=q(0),Q1=q(1);
const e0=v(1,0,0),e1=v(0,1,0),e2=v(0,0,1);
const frames=[[e0,e1,e2],[v(q(3,5),q(4,5),0),v(q(-4,5),q(3,5),0),e2],[v(q(3,5),0,q(4,5)),e1,v(q(-4,5),0,q(3,5))],[v(q(1,3),q(2,3),q(2,3)),v(q(2,3),q(1,3),q(-2,3)),v(q(-2,3),q(2,3),q(-1,3))]];
for(let F of frames)for(let i=0;i<3;i++)for(let j=0;j<3;j++)A(dot(F[i],F[j]).eq(i===j?1:0),"orthonormal rational frame");
const linear=(F,coords)=>F.reduce((acc,U,j)=>add(acc,scale(U,coords[j])),v(0,0,0));
const S=[q(1),dyad(40),q(1n<<40n),dyad(140),q(1n<<140n)];
for(let L of S)for(let F of frames)for(let sign of [-1,0,1]){
 let p=scale(v(q(13,19),q(-5,7),q(9,13)),L),R_H=L.mul(2),d=L.mul(q(1,2)),cH=add(p,scale(F[0],L.mul(q(3,2)))),h=L.mul(q(sign)).mul(q(1n<<45n)),c=add(cH,scale(F[2],h)),R2=R_H.pow(2).add(h.pow(2));
 for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)for(let k=-3;k<=3;k++){
  let z=d.mul(q(k,5)),rel=linear(F,[d.mul(q(i,5)),d.mul(q(j,5)),z]),y=add(p,rel);
  if(norm(rel).cmp(d.pow(2))>=0||h.mul(z).cmp(0)<0)continue;
  A(norm(sub(y,c)).cmp(R2)<0,"original planar ball power");result.halfPlanarPoints++;result.strictOriginalPowers++;
 }
 let m=p,a=L.mul(q(3,2)),b=L.mul(q(sign===0?-17:sign*17,3)),hv=scale(F[1],h),cl=add(m,add(scale(F[0],b),hv)),Pm=add(m,scale(F[0],a.neg())),Pp=add(m,scale(F[0],a)),RR=max(norm(sub(Pm,cl)),norm(sub(Pp,cl))).add(L.pow(2).mul(q(1,100)));
 for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)for(let k=-4;k<=4;k++){
  let rel=linear(F,[a.mul(q(i,6)),a.mul(q(j,6)),a.mul(q(k,6))]),y=add(m,rel);
  if(norm(rel).cmp(a.pow(2))>=0||dot(hv,rel).cmp(0)<0)continue;
  A(norm(sub(y,cl)).cmp(RR)<0,"original chord ball power");result.halfChordPoints++;result.strictOriginalPowers++;
 }
}
function subpair(c,R2,p,qpt){
 let u=sub(qpt,p),m=scale(add(p,qpt),q(1,2)),sc=dot(sub(c,m),u),xx=sc.cmp(0)>=0?p:qpt;
 let sx=dot(sub(xx,m),u),lam=sc.eq(0)?q(0):sc.div(sc.sub(sx)),cc=add(c,scale(sub(xx,c),lam)),rr=norm(sub(cc,p));
 A(lam.cmp(0)>=0&&lam.cmp(1)<0,"bisector crossing coefficient");
 A(dot(sub(cc,m),u).eq(0)&&rr.eq(norm(sub(cc,qpt))),"literal two sphere contacts");
 let far=norm(sub(xx,c));A(far.cmp(R2)<0,"farther endpoint strictly interior");
 A(norm(sub(cc,c)).eq(far.mul(lam.pow(2)))&&rr.eq(far.mul(q(1).sub(lam).pow(2))),"exact proportional distances ensuring radius sum");
 result.subordinateBalls++;return [cc,rr];
}
for(let L of S)for(let F of frames)for(let h0 of [-101,-1,0,1,101])for(let t0 of [q(1,100),q(1,2),q(99,100)]){
 let p=scale(v(q(29,17),q(-3,2),q(23,18)),L),h=L.mul(h0),c=add(p,scale(F[2],h)),R2=h.pow(2).add(L.pow(2)),y=add(p,linear(F,[L.div(3),L.div(5),q(0)])),t=t0,cc=add(scale(c,t),scale(y,q(1).sub(t))),pp=add(scale(p,t),scale(y,q(1).sub(t))),rr2=R2.mul(t.pow(2));
 A(norm(sub(cc,c)).cmp(R2.mul(q(1).sub(t).pow(2)))<0,"strict subordinate ball containment by homothety");
 A(dot(sub(pp,p),F[2]).eq(0)&&norm(sub(cc,pp)).eq(h.pow(2).mul(t.pow(2)))&&rr2.sub(norm(sub(cc,pp))).eq(L.pow(2).mul(t.pow(2))),"exact actual plane section");
 for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
  let z=add(pp,linear(F,[L.mul(q(i,4)),L.mul(q(j,4)),q(0)]));
  A((norm(sub(z,cc)).cmp(rr2)<0)===(norm(sub(z,pp)).cmp(L.pow(2).mul(t.pow(2)))<0),"exact subsection trace identity");
  result.subdiskPlanePowers++;
 }
 result.subdiskTransfers++;
 for(let b of [-17,-1,0,1,17]){
  let c2=add(c,scale(F[0],L.mul(b))),p2=add(p,scale(F[0],L.neg())),q2=add(p,scale(F[0],L)),RR=max(norm(sub(c2,p2)),norm(sub(c2,q2))).add(L.pow(2).div(100));
  subpair(c2,RR,p2,q2)
 }
}
// Local finite stocks in very small rational cubes, with actual original ball traces independently classified.
for(let L of S)for(let F of frames)for(let sign of [-1,1])for(let kind of ["plane","line"])for(let dim of [1,2,3]){
 if(kind==="plane"&&dim===1)continue;
 const s=L.div(32),p=scale(v(q(17,2),q(-11,2),q(21,2)),s),h=L.mul(q(sign)).mul(q(1n<<30n)),n=F[2],U=F[0],V=F[1],Rr=L.div(2);
 const c=add(p,add(scale(n,h),scale(U,kind==="line"?L.div(7):q(0))));
 const pm=add(p,scale(U,Rr.neg())),pp=add(p,scale(U,Rr));
 const RR=kind==="line"?max(norm(sub(pm,c)),norm(sub(pp,c))).add(L.pow(2).div(1000)):h.pow(2).add(Rr.pow(2));
 const stock=[],deep=[],loc=[];
 const ins=(x,tag)=>{A(!stock.some(y=>vecEq(y,x)),"distinct stock");stock.push(x);if(tag==="deep")deep.push(x);if(tag==="deep"||tag==="otherlocal")loc.push(x)};
 if(kind==="line"){
  for(let i=-4;i<=4;i++)ins(add(p,scale(U,s.mul(q(i,32)))),"deep");
  ins(pm,"endpoint");ins(pp,"endpoint");
 }else for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)ins(add(p,add(scale(U,s.mul(q(i,16))),scale(V,s.mul(q(j,16))))),"deep");
 if(dim>=(kind==="line"?2:3)){
  for(let i of [-1,1]){
   ins(add(p,add(scale(n,s.mul(q(-sign,8))),scale(U,s.mul(q(i,16))))),"otherlocal");
   if(dim===3&&kind==="line")ins(add(p,add(scale(n,s.mul(q(-sign,7))),scale(V,s.mul(q(i,15))))),"otherlocal");
  }
 }
 // Additional off-plane sites are definitely outside the actual ball.
 ins(add(p,scale(n,h.neg().mul(4))),"far");
 ins(add(p,add(scale(U,L.mul(8)),scale(n,h.neg().mul(2)))),"far");
 let hits=[],ids=[];
 for(let i=0;i<stock.length;i++){
  let y=stock[i],hit=norm(sub(y,c)).cmp(RR)<0;
  if(hit){hits.push(y);A(dot(sub(y,p),n).eq(0),"actual full trace planar");if(kind==="line")A(norm(cross(sub(y,p),U)).eq(0),"actual full trace linear")}
  result.finiteStockPowers++;
  if(cube(y,s)===cube(p,s))ids.push(i);
 }
 A(hits.length===deep.length+(kind==="line"?2:0),"literal finite full trace");
 for(let y of deep)A(dot(sub(y,p),n).eq(0)&&norm(sub(y,p)).cmp(L.pow(2).div(16))<0,"strict deep clearance");
 A(deep.every(y=>cube(y,s)===cube(p,s))&&ids.length===loc.length,"grid local stock exact");
 for(let i of ids){
   let y=stock[i];for(let x of deep){A(norm(sub(y,x)).cmp(L.pow(2).div(16))<0,"entire local cube in deep radius");result.gridContainments++}
   let z=dot(sub(y,p),n);A(z.mul(sign).cmp(0)<=0,"actual supporting plane");result.supportingPlaneTests++;
   A(z.eq(0)===deep.some(x=>vecEq(x,y)),"literal stock on exposed face");result.faceEqualityTests++;
   if(z.eq(0))A(norm(sub(y,c)).cmp(RR)<0,"literal equality-face hit");
 }
 if(kind==="line"){
 let ordered=hits.slice().sort((x,y)=>dot(x,U).cmp(dot(y,U)));
 for(let j=1;j<ordered.length;j++){
   let p0=ordered[j-1],p1=ordered[j],[cc,rr]=subpair(c,RR,p0,p1);
   for(let x of stock){let cmp=norm(sub(x,cc)).cmp(rr);A(cmp===(vecEq(x,p0)||vecEq(x,p1)?0:1),"actual exact strictly empty two-contact ball");result.actualEmptyEdgePowerChecks++}
   result.actualEmptyEdgeChecks++;
 }
}
 result.finitePhysicalBanks++;
}
// Independent tiny face-lattice enumerator. Face subsets record every stock label, not just vertices.
const key=I=>I.join(","),dimAff=P=>{if(P.length<=1)return 0;let D=P.slice(1).map(x=>sub(x,P[0]));let u=D.find(x=>!norm(x).eq(0));if(!u)return 0;let n=D.map(x=>cross(u,x)).find(x=>!norm(x).eq(0));if(!n)return 1;return D.some(x=>!dot(x,n).eq(0))?3:2};
function faces(P){
 let d=dimAff(P),m=P.length,all=range(m),F=new Map();
 function ins(I){if(I.length)F.set(key(I),I)};
 function supports(p,n){let z=P.map(x=>dot(sub(x,p),n));if(z.every(x=>x.cmp(0)>=0)||z.every(x=>x.cmp(0)<=0)){let I=all.filter(i=>z[i].eq(0));if(dimAff(I.map(i=>P[i]))===d-1)ins(I)}}
 if(d<3)ins(all);
 if(d===3)for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)for(let k=j+1;k<m;k++){let n=cross(sub(P[j],P[i]),sub(P[k],P[i]));if(!norm(n).eq(0))supports(P[i],n)}
 if(d===2){let U=P.slice(1).map(x=>sub(x,P[0])).find(x=>!norm(x).eq(0)),n=P.slice(1).map(x=>cross(U,sub(x,P[0]))).find(x=>!norm(x).eq(0));for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)supports(P[i],cross(n,sub(P[j],P[i])))}
 if(d===1){let U=P.slice(1).map(x=>sub(x,P[0])).find(x=>!norm(x).eq(0));supports(P[all.reduce((i,j)=>dot(P[i],U).cmp(dot(P[j],U))<=0?i:j)],U);supports(P[all.reduce((i,j)=>dot(P[i],U).cmp(dot(P[j],U))>=0?i:j)],U)}
 let changed=true;while(changed){let z=F.size,L=[...F.values()];for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)ins(L[i].filter(x=>L[j].includes(x)));changed=F.size!==z}
 return [...F.values()].map(I=>({I,dim:dimAff(I.map(i=>P[i]))}))
}
for(let d of [0,1,2,3]){
 let P=[];for(let i=0;i<(d>=1?3:1);i++)for(let j=0;j<(d>=2?3:1);j++)for(let k=0;k<(d>=3?3:1);k++)P.push(v(i,j,k));
 let FF=faces(P),num=[0,0,0],inc=[0,0,0],counts=Array(P.length).fill(0);
 for(let F of FF){A(F.dim<=2,"face dimension");num[F.dim]++;inc[F.dim]+=F.I.length;for(let i of F.I)counts[i]++}
 let expected=d===0?[1,0,0]:d===1?[2,1,0]:d===2?[4,4,1]:[8,12,6];
 A(num.every((x,i)=>x===expected[i]),"exact lattice cube/polygon/segment/point");
 A(counts.reduce((a,b)=>a+b,0)<=7*P.length,"total label-face linear in examples");
 result.faceLatticeChecks.push({dim:d,labels:P.length,faces:num,incidences:inc,maxIncidence:Math.max(...counts)})
}
text(JSON.stringify(result,null,2));
