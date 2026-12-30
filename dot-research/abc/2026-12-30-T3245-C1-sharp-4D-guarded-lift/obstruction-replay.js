"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;
const A=assert,range=n=>Array.from({length:n},(_,i)=>i),mx=a=>a.map(x=>x.abs()).reduce(max),pk=(a,b)=>a+","+b,mon=d=>{let r=[];for(let a=0;a<=d;a++)for(let b=0;b<=d-a;b++)r.push([a,b]);return r};
function pol(entries){let m=new Map();for(let [a,b,c] of entries){let k=pk(a,b);m.set(k,(m.get(k)??q(0)).add(c))}for(let [k,v]of m)if(v.eq(0))m.delete(k);return m}
function pmul(A0,B0){let rows=[];for(let [k,a]of A0)for(let [l,b]of B0){let i=k.split(",").map(Number),j=l.split(",").map(Number);rows.push([i[0]+j[0],i[1]+j[1],a.mul(b)])}return pol(rows)}
function pplus(A0,B0){let rows=[];for(let M of [A0,B0])for(let [k,c]of M){let [a,b]=k.split(",").map(Number);rows.push([a,b,c])}return pol(rows)}
function pval(P,x,y){let s=q(0);for(let [k,c]of P){let [a,b]=k.split(",").map(Number);s=s.add(c.mul(x.pow(a)).mul(y.pow(b)))}return s}
function pnorm(P){return mx([...P.values()])}
function solve(M,b){let n=b.length,W=M.map((r,i)=>[...r,b[i]]);for(let i=0;i<n;i++){let j=i;while(j<n&&W[j][i].eq(0))j++;A(j<n,"nonsingular fixed interpolation");[W[j],W[i]]=[W[i],W[j]];let z=W[i][i];for(let h=i;h<=n;h++)W[i][h]=W[i][h].div(z);for(let k=0;k<n;k++)if(k!==i){let t=W[k][i];for(let h=i;h<=n;h++)W[k][h]=W[k][h].sub(t.mul(W[i][h]))}}return W.map(r=>r[n])}

const PScale=(a,c)=>pol([...a].map(([k,v])=>[...k.split(",").map(Number),v.mul(c)])),polyone=pol([[0,0,q(1)]]),px=pol([[1,0,q(1)]]),py=pol([[0,1,q(1)]]);
const psub=(a,b)=>pplus(a,PScale(b,q(-1))),pconst=c=>pol([[0,0,q(c)]]),powP=(a,n)=>{let r=polyone;for(let i=0;i<n;i++)r=pmul(r,a);return r},pmat=(P,mo)=>mo.map(([a,b])=>P.get(pk(a,b))??q(0));
function prank(rows){let W=[],piv=[];for(let row of rows){let u=[...row];for(let i=0;i<W.length;i++)u=sub(u,scale(W[i],u[piv[i]]));let k=u.findIndex(x=>!x.eq(0));if(k>=0){W.push(scale(u,q(1).div(u[k])));piv.push(k)}}return W.length}
function pdiff(P,y){let out=[];for(let [k,c]of P){let [a,b]=k.split(",").map(Number);if((y?b:a)>0)out.push([a-(y?0:1),b-(y?1:0),c.mul(y?b:a)])}return pol(out)}
function prestrict(P,s,t){let Y=pplus(PScale(px,s),pconst(t)),out=pol([]);for(let [k,c]of P){let [a,b]=k.split(",").map(Number);out=pplus(out,PScale(pmul(powP(px,a),powP(Y,b)),c))}return out}
function pdegree(P){return Math.max(0,...[...P.keys()].map(k=>k.split(",").map(Number).reduce((a,b)=>a+b)))}
function Acol(P,s,t,d){let a=prestrict(P,s,t),b=prestrict(pdiff(P,true),s,t);return range(d+1).map(j=>a.get(pk(j,0))??q(0)).concat(range(d).map(j=>b.get(pk(j,0))??q(0)))}
const result={jets:[],jetIndependenceChecks:0,linearSystemBanks:[],restrictionRankChecks:0,doubleFactorChecks:0,dualBanks:[],dualIncidenceChecks:0,physicalGuardBanks:[],physicalPowerChecks:0,guardTaylorChecks:0,nongraphSpanChecks:0,oneSidedControls:[]};
for(let a of [2,3,4,7])for(let par of [[q(-2),q(1,3)],[dyad(100),dyad(200)]]){
 let [s,t]=par,L=psub(psub(py,PScale(px,s)),pconst(t));
 // m(s,t;x,y)=1+x+y^2+s*x+t^2, so m itself varies with parameters.
 let m=pplus(pplus(pconst(q(1).add(t.pow(2))),PScale(px,q(1).add(s))),powP(py,2)),ms=px,mt=pconst(t.mul(2)),mtt=pconst(2);
 const Q=pmul(powP(L,a),m),Ds=psub(pmul(powP(L,a),ms),PScale(pmul(pmul(px,powP(L,a-1)),m),q(a))),Dt=psub(pmul(powP(L,a),mt),PScale(pmul(powP(L,a-1),m),q(a)));
 const Dss=psub(PScale(pmul(pmul(powP(px,2),powP(L,a-2)),m),q(a*(a-1))),PScale(pmul(pmul(px,powP(L,a-1)),ms),q(2*a)));
 const Dst=psub(PScale(pmul(pmul(px,powP(L,a-2)),m),q(a*(a-1))),PScale(pmul(powP(L,a-1),pplus(ms,pmul(px,mt))),q(a)));
 const Dtt=pplus(psub(PScale(pmul(powP(L,a-2),m),q(a*(a-1))),PScale(pmul(powP(L,a-1),mt),q(2*a))),pmul(powP(L,a),mtt));
 let mo=mon(a+2),V=[Q,Ds,Dt,Dss,Dst,Dtt],r=prank(V.map(P=>pmat(P,mo)));
 A(r===6,"second parameter-jet independence for moving multiple line");result.jetIndependenceChecks+=6;
 A(prestrict(m,s,t).size>0,"exact multiplicity a, nonzero remainder");result.doubleFactorChecks++;
 result.jets.push({multiplicity:a,degree:a+2,parameters:[s.str(),t.str()],rank:r});
}
const mono=(a,b)=>pol([[a,b,q(1)]]);
let banks=[
 {name:"full-quadratic-6",space:mon(2).map(([a,b])=>mono(a,b)),full:true},
 {name:"missing-xy-5",space:[polyone,px,py,powP(px,2),powP(py,2)],full:false},
 {name:"fixed-two-pencils",space:[powP(px,3),pmul(powP(px,2),py),pmul(px,powP(py,2)),powP(py,3),polyone],full:false},
 {name:"nongraph-cubic-ball",space:null,full:false},
 {name:"arbitrary-noaffine-degree5",space:[powP(px,5),powP(py,5),pmul(px,py),pmul(powP(px,3),py),pplus(powP(px,2),powP(py,2))],full:false}
];
let Fmap=[pplus(powP(px,2),py),pplus(pmul(px,py),px),pplus(powP(py,2),PScale(px,q(2)))],normpoly=Fmap.reduce((s,p)=>pplus(s,pmul(p,p)),pol([]));banks[3].space=[polyone,...Fmap,normpoly];
for(let bank of banks){
 let sp=bank.space,d=Math.max(...sp.map(pdegree)),m=sp.length;
 A(prank(sp.map(P=>pmat(P,mon(d))))===m,"independent polynomial-space basis");
 let fullRank=0,deficient=0;
 for(let s of [q(-3),q(-1),q(0),q(1),q(2),dyad(60)])for(let t of [q(-2),q(0),q(3,7),dyad(80)]){
  let rank=prank(sp.map(P=>Acol(P,s,t,d)));
  if(rank===m)fullRank++;else deficient++;
  if(bank.full){A(rank===5,"all quadratic double lines have one kernel dimension");let L=psub(psub(py,PScale(px,s)),pconst(t)),L2=powP(L,2);A(Acol(L2,s,t,d).every(x=>x.eq(0)),"actual double line kernel");result.doubleFactorChecks++}
  if(bank.name==="missing-xy-5")A((rank<m)===s.eq(0),"nonzero dual polynomial restricts to one slope");
  result.restrictionRankChecks++;
 }
 A(bank.full?fullRank===0:fullRank>0,"proper dual locus for <=5 controls");
 result.linearSystemBanks.push({name:bank.name,degree:d,dimension:m,fullRank,deficient});
}
// Polynomial in line parameters (s,t) vanishes approximately on a union
// of D selected dual lines. Distinct original p give distinct dual lines.
for(let D of [1,2,3,5]){
 let apex=range(D).map(i=>v(i,2*i*i+1)),P=[...apex],req=[],seen=new Set;
 for(let i=0;i<D;i++)for(let s of [q(-7),q(-2),q(0),q(1),q(4),q(8),dyad(90)]){
  let t=apex[i][1].sub(s.mul(apex[i][0])),key=s.str()+"/"+t.str();if(!seen.has(key)){seen.add(key);req.push(v(s,t))}
 }
 // Add a genuine point of every chosen line (typically nonexceptional).
 for(let i=0;i<req.length;i++){let [s,t]=req[i],x=q(40+i);P.push(v(x,s.mul(x).add(t)))}
 let f=apex.reduce((F,[x,y])=>pmul(F,pplus(pplus(py,PScale(px,x)),pconst(y.neg()))),polyone);
 let eps=dyad(240);f=pplus(f,pconst(eps));let norm0=pnorm(f);f=PScale(f,q(1).div(norm0));
 for(let [s,t]of req)A(pval(f,s,t).abs().eq(eps.div(norm0)),"every guarded dual request is near polynomial zero");
 let high=0,inc=0;
 for(let j=0;j<P.length;j++){let [x,y]=P[j],n=req.filter(([s,t])=>s.mul(x).add(t).eq(y)).length;inc+=n;
  if(n>D){A(j<D,"ordinary dual line intersects D factor lines at <=D labels");high++}result.dualIncidenceChecks++;
 }
 A(high===D&&inc<=D*(P.length+req.length),"sharp exceptional dual points count");
 result.dualBanks.push({degree:D,stock:P.length,requests:req.length,highPoints:high,incidenceMass:inc});
}
// A non-graph rational map (circle rational parametrization, y) realizes
// arbitrarily many parallel symmetric guarded line traces; their total incidence is linear.
for(let b of [40,120,240]){
 let h=dyad(b),D=pplus(polyone,powP(px,2)),Y=[psub(polyone,powP(px,2)),PScale(px,q(2)),pmul(py,D)],normnum=Y.reduce((s,p)=>pplus(s,pmul(p,p)),pol([])),d2=pmul(D,D);
 let req=range(5).map(t=>q(t)),N=0;
 // x is not in coordinate+constant function span, and y is, so no previous graph theorem.
 let space=[D,...Y],deg=Math.max(...space.map(pdegree),3);
 A(prank([...space,pmul(px,D)].map(P=>pmat(P,mon(deg))))===prank(space.map(P=>pmat(P,mon(deg))))+1,"not preserving x as affine combination");
 result.nongraphSpanChecks++;
 for(let t of req){
  let Q=pplus(psub(normnum,PScale(pmul(Y[2],D),t.mul(2))),PScale(d2,t.pow(2).sub(1).sub(h.pow(2).div(4))));
  let Qnorm=pnorm(Q),C=v(0,0,t),R2=q(1).add(h.pow(2).div(4));
  for(let x of [q(-3),q(-1),q(0),q(2),q(5)])for(let base of req){
   let p=v(x,base);for(let j of [-1,0,1]){
    let u=v(x,base.add(h.mul(j))),den=pval(D,...u),phys=Y.map(P=>pval(P,...u).div(den)),power=norm(sub(phys,C)).sub(R2),num=pval(Q,...u);
    A(num.eq(power.mul(den.pow(2))),"true rational ball numerator");result.physicalPowerChecks++;
    A((num.cmp(0)<0)===(base.eq(t)&&j===0),"all symmetric guards and off-line labels missed");result.guardTaylorChecks++;
   }
   if(base.eq(t)){
    A(pval(Q,...p).abs().div(Qnorm).cmp(h.pow(2).mul(1000))<0,"symmetric guards give second order pinned numerator");
    A(pval(pdiff(Q,true),...p).eq(0),"exact double line normal derivative");result.guardTaylorChecks+=2;
   }
  }
 }
 result.physicalGuardBanks.push({distanceBits:b,baseLabels:25,guards:50,queries:5,powerChecks:375});
}
// The one-sided guard gives a genuine near-planar true-ball limit with slope 1,
// so it cannot be silently treated as a double-line condition.
for(let b of [40,120,240]){
 let h=dyad(b),C=h.pow(2),L=q(1).div(C),radius2=L.pow(2).add(2),center=v(0,L.neg(),0);
 let Q=pplus(pplus(powP(px,2),powP(py,2)),pplus(PScale(py,L.mul(2)),pconst(-2))),Qnm=pnorm(Q);
 for(let x of [q(-1),q(0),q(1)]){
  let powers=[h.neg(),q(0),h].map(y=>{let P=v(x,y,0),f=norm(sub(P,center)).sub(radius2);A(f.eq(pval(Q,x,y)),"physical halfspace-like limit identity");return f});
  A(powers[0].cmp(0)<0&&powers[1].cmp(0)<0&&powers[2].cmp(0)>0,"one-sided miss but other side hit");
  A(pval(pdiff(Q,true),x,q(0)).div(Qnm).eq(1),"normalized normal derivative remains one");
  result.physicalPowerChecks+=3;result.guardTaylorChecks+=2;
 }
 result.oneSidedControls.push({distanceBits:b,normalDerivative:"1",threeSites:true});
}
console.log(JSON.stringify(result,null,2));