"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));


const result={banks:0,actualProperBalls:0,actualCompleteBalls:0,originalPowerChecks:0,properTwoContacts:0,properEmptyPowerChecks:0,strictContainments:0,completeContactPowerChecks:0,liftedSupportChecks:0,liftedRankChecks:0,reverseTraceChecks:0,cyclicStrictEdges:0,cyclicEmptyPowerChecks:0,nonadjacentCandidateSpheres:0,nonadjacentPowerChecks:0,maxPerturbExponent:0};
const e0=v(1,0,0),e1=v(0,1,0),e2=v(0,0,1),one=q(1),zero=q(0);
const frames=[[e0,e1,e2],[v(q(3,5),q(4,5),0),v(q(-4,5),q(3,5),0),e2],[v(q(1,3),q(2,3),q(2,3)),v(q(2,3),q(1,3),q(-2,3)),v(q(-2,3),q(2,3),q(-1,3))]];
const lin=(F,x)=>F.reduce((a,U,i)=>add(a,scale(U,x[i])),v(0,0,0)),power=(x,c,R2)=>R2.sub(norm(sub(x,c))),min=(a,b)=>a.cmp(b)<=0?a:b;
function contained(c,R2,cc,rr){let d=norm(sub(c,cc)),D=R2.sub(d).sub(rr);return D.cmp(0)>0&&D.pow(2).cmp(d.mul(rr).mul(4))>0}
function subpair(c,R2,p,q0){
 let u=sub(q0,p),m=scale(add(p,q0),q(1,2)),sc=dot(sub(c,m),u),far=sc.cmp(0)>=0?p:q0,ss=dot(sub(far,m),u),t=sc.eq(0)?zero:sc.div(sc.sub(ss)),cc=add(c,scale(sub(far,c),t)),rr=norm(sub(cc,p));
 A(t.cmp(0)>=0&&t.cmp(1)<0&&rr.eq(norm(sub(cc,q0)))&&contained(c,R2,cc,rr),"exact strict subordinate two-contact geometry");result.strictContainments++;return [cc,rr];
}
function rank(M){M=M.map(r=>r.map(q));let i=0;for(let j=0;j<M[0].length&&i<M.length;j++){let k=i;while(k<M.length&&M[k][j].eq(0))k++;if(k===M.length)continue;[M[k],M[i]]=[M[i],M[k]];let t=M[i][j];for(let l=j;l<M[i].length;l++)M[i][l]=M[i][l].div(t);for(let k=i+1;k<M.length;k++){let t=M[k][j];if(t.eq(0))continue;for(let l=j;l<M[k].length;l++)M[k][l]=M[k][l].sub(t.mul(M[i][l]))}i++}return i}
function cyclic(P,a,F,I){let coord=i=>[dot(sub(P[i],a),F[0]),dot(sub(P[i],a),F[1])],half=(x,y)=>y.cmp(0)>0||y.eq(0)&&x.cmp(0)>=0?0:1;return I.slice().sort((i,j)=>{let [x,y]=coord(i),[u,w]=coord(j);if(half(x,y)!==half(u,w))return half(x,y)-half(u,w);return -x.mul(w).sub(y.mul(u)).cmp(0)})}
let U=[];for(let t of [q(-3),q(-2),q(-1),q(-1,2),q(-1,5),q(0),q(1,3),q(1,2),q(1),q(2),q(3)]){let d=one.add(t.pow(2));U.push(v(one.sub(t.pow(2)).div(d),t.mul(2).div(d),0))}U.push(v(-1,0,0));
const nc=U.length,extra=[v(0,0,q(-1,4)),v(q(1,3),q(-1,2),-1),v(8,0,0),v(0,9,0),v(2,3,-2)];
for(let F of frames)for(let L of [q(1),dyad(70),q(1n<<70n)]){
 let a=scale(v(q(13,17),q(19,23),q(-5,11)),L),P=U.concat(extra).map(x=>add(a,scale(lin(F,x),L))),order=cyclic(P,a,F,range(nc)),H=L.mul(1000),normN=F[2];
 for(let i of order)A(norm(sub(P[i],a)).eq(L.pow(2))&&dot(sub(P[i],a),normN).eq(0),"literal rational carrier circle");
 for(let e of [F[0],F[1],scale(F[0],q(-1)),scale(F[1],q(-1))])for(let rad of [q(1,4),q(1),q(2),q(7,2)]){
  let c=add(a,add(scale(e,L),scale(normN,H))),R2=H.pow(2).add(rad.mul(L.pow(2))),hits=new Set();
  for(let i=0;i<P.length;i++){if(power(P[i],c,R2).cmp(0)>0)hits.add(i);result.originalPowerChecks++}
  A([...hits].every(i=>i<nc)&&hits.size<nc,"literal proper full circle actual trace");if(hits.size<3)continue;
  let miss=order.findIndex(i=>!hits.has(i)),rot=order.slice(miss+1).concat(order.slice(0,miss+1)),sequence=rot.filter(i=>hits.has(i));
  let first=rot.findIndex(i=>hits.has(i)),last=rot.length-1;while(!hits.has(rot[last]))last--;A(last-first+1===hits.size,"proper arc actual contiguous order");
  for(let j=1;j<sequence.length;j++){
   let i0=sequence[j-1],i1=sequence[j],[cc,rr]=subpair(c,R2,P[i0],P[i1]);
   for(let i=0;i<P.length;i++){let f=power(P[i],cc,rr);A(f.cmp(0)===(i===i0||i===i1?0:-1),"strict actual proper-arc Delaunay edge");result.properEmptyPowerChecks++}
   result.properTwoContacts++;
  }
  result.actualProperBalls++;
 }
 // Complete geometry: section disk radius 2L, center displaced L/3; rational homothety t=1/2.
 for(let dir of [F[0],F[1]])for(let delta of [q(1),dyad(60)]){
  let cH=add(a,scale(dir,L.mul(delta).div(3))),c=add(cH,scale(normN,H)),R2=H.pow(2).add(L.pow(2).mul(q(1).add(delta).pow(2))),t=q(1).div(q(1).add(delta)),y=scale(sub(a,scale(cH,t)),one.div(one.sub(t))),cc=add(scale(c,t),scale(y,one.sub(t))),rr=R2.mul(t.pow(2));
  A(contained(c,R2,cc,rr),"literal strict circle subordinate sphere containment");result.strictContainments++;
  let h=dot(sub(cc,a),normN);A(vecEq(sub(cc,scale(normN,h)),a)&&rr.sub(h.pow(2)).eq(L.pow(2)),"exact subordinate section is carrier disk");
  let margin=null,lift=[];
  for(let i=0;i<P.length;i++){
   A(power(P[i],c,R2).cmp(0)===(i<nc?1:-1),"actual complete geometric circle full trace");result.originalPowerChecks++;
   let f=power(P[i],cc,rr);A(f.cmp(0)===(i<nc?0:-1),"exact entire circle contacts and all off-circle missed");result.completeContactPowerChecks++;
   let fl=dot(cc,P[i]).mul(2).sub(norm(P[i])).add(rr).sub(norm(cc));A(fl.eq(f),"literal lifted exposed face functional");result.liftedSupportChecks++;
   if(i<nc)lift.push([q(1),...P[i],norm(P[i])]);else margin=margin===null?f.neg():min(margin,f.neg());
  }
  A(rank(lift)===3,"lift contact affine rank 2");result.liftedRankChecks++;
  for(let i=0;i<P.length;i++){A(power(P[i],cc,rr.add(margin.div(2))).cmp(0)===(i<nc?1:-1),"reverse exact same full circ trace by enlarging sphere");result.reverseTraceChecks++}
  for(let j=0;j<order.length;j++){
   let i0=order[j],i1=order[(j+1)%order.length],p=P[i0],qq=P[i1],v0=cross(normN,sub(qq,p)),sign=dot(v0,sub(P[order[(j+2)%order.length]],p)).cmp(0);A(sign!==0,"true no third collinear circle label");if(sign>0)v0=scale(v0,q(-1));
   let got=false;
   for(let b=0;b<=150;b++){
    let e=dyad(b),c2=add(cc,scale(v0,e)),r2=norm(sub(p,c2));if(!contained(c,R2,c2,r2))continue;
    A(r2.eq(norm(sub(qq,c2))),"perturbed maintains equal contact");
    for(let i=0;i<P.length;i++){let f=power(P[i],c2,r2);A(f.cmp(0)===(i===i0||i===i1?0:-1),"literal strict cyclic Delaunay edge");result.cyclicEmptyPowerChecks++}
    result.maxPerturbExponent=Math.max(result.maxPerturbExponent,b);result.cyclicStrictEdges++;result.strictContainments++;got=true;break
   }
   A(got,"strict perturb possible")
  }
  result.actualCompleteBalls++;
 }
 // Representative exact centers through nonconsecutive pair.
 for(let i=0;i<nc;i++)for(let j=i+2;j<nc;j++)if(!(i===0&&j===nc-1)){
  let p=P[order[i]],qq=P[order[j]],ch=sub(qq,p),m=scale(add(p,qq),q(1,2)),v0=cross(normN,ch);
  for(let s of [q(-2),q(0),q(3)])for(let h of [q(-1),q(0),q(1)]){
   let c=add(m,add(scale(v0,s),scale(normN,L.mul(h)))),rr=norm(sub(p,c));
   A(rr.eq(norm(sub(qq,c))),"exact nonadjacent candidate contacts");
   let f=order.filter(k=>k!==order[i]&&k!==order[j]).map(k=>power(P[k],c,rr));
   A(f.some(t=>t.cmp(0)>=0),"nonconsecutive pair cannot be strict two-contact empty sphere");result.nonadjacentCandidateSpheres++;result.nonadjacentPowerChecks+=f.length;
  }
 }
 result.banks++;
}
text(JSON.stringify(result,null,2));
