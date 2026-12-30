"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));


const result={banks:[],sharedEndpointPowerChecks:0,exclusiveBoundaryChecks:0,exclusiveDifferenceChecks:0,rationalCirclePoints:0,privatePowerChecks:0,originalPowerChecks:0,enlargedPowerChecks:0,carrierPowerChecks:0,linearPairChecks:0,assignmentEnumerations:0,assignmentChecks:0,maxDyadicPrivateExponent:0};
const min=(a,b)=>a.cmp(b)<=0?a:b,one=q(1),zero=q(0),key=p=>p.map(x=>x.str()).join("|");
function power(x,C){return C.R2.sub(norm(sub(x,C.c)))}
function powerFormula(P,i,j){let [X,Y,Z]=P,x=q(i),y=q(j);return norm(P).neg().add(Z).add(x.mul(X).mul(2)).add(Z.sub(1).mul(x.pow(2))).add(y.mul(Y).mul(2)).sub(Z.mul(y.pow(2)))}
function geometry(m,r){
 const P=range(m).map(i=>v(i+1,0,0)).concat(range(m).map(j=>v(0,j+1,1))),C=[];
 for(let i=1;i<=m;i++)for(let j=1;j<=m;j++){
  let p=P[i-1],qq=P[m+j-1],c=v(i,j,q(1+i*i-j*j,2)),R2=norm(sub(p,c)),ids=[i-1,m+j-1];
  A(R2.eq(norm(sub(qq,c))),"exact two shared contacts");let B={i,j,c,R2,ids};C.push(B);
  for(let k=0;k<2*m;k++){let f=power(P[k],B);A(f.eq(powerFormula(P[k],i,j))&&f.cmp(0)===(ids.includes(k)?0:-1),"literal original shared sphere power");result.sharedEndpointPowerChecks++}
 }
 let minMargin=null;
 for(let B of C){
  let {i,j}=B,K=q(1+i*i+j*j),T=K.mul(4).add(2*i+1),Z=K.div(K.add(T.pow(2)).sub(T.mul(2*i))),u=T.mul(Z),X=q(i).mul(one.sub(Z)).add(u),Y=q(j).mul(Z),s=v(X,Y,Z);
  A(Z.cmp(0)>0&&Z.cmp(1)<0&&u.pow(2).sub(Z.mul(u).mul(2*i)).eq(K.mul(Z).mul(one.sub(Z)))&&u.div(one.sub(Z)).cmp(q(1,4))<0&&power(s,B).eq(0),"exact private exclusive boundary point");
  for(let D of C)if(D!==B){
    let dx=q(D.i-i),dy=q(D.j-j),dif=one.sub(Z).mul(dx.pow(2)).sub(u.mul(dx).mul(2)).add(Z.mul(dy.pow(2))),f=power(s,D);
    A(dif.eq(f.neg())&&f.cmp(0)<0&&f.eq(powerFormula(s,D.i,D.j)),"literal exclusive boundary difference");result.exclusiveDifferenceChecks++;
  }
  result.exclusiveBoundaryChecks++;
  let p=P[B.ids[0]],qq=P[B.ids[1]],V=sub(qq,p),W=sub(s,p),N=cross(V,W),g11=norm(V),g12=dot(V,W),g22=norm(W),Dg=g11.mul(g22).sub(g12.pow(2));
  A(Dg.cmp(0)>0&&!norm(N).eq(0),"genuine noncollinear circle");
  let a=add(p,add(scale(V,g22.mul(g11.sub(g12)).div(Dg.mul(2))),scale(W,g11.mul(g22.sub(g12)).div(Dg.mul(2))))),rc=norm(sub(p,a)),U=sub(s,a),tangent=cross(N,U);
  A(rc.eq(norm(sub(qq,a)))&&rc.eq(norm(U))&&dot(sub(a,p),N).eq(0)&&!norm(tangent).eq(0),"literal rational circle circumcenter");
  B.circle={a,rc,N,p};
  let priv=[s],chosen=0;
  for(let b=0;b<500;b++){
   let pts=[s];for(let h=1;h<r-2;h++){let eps=dyad(b).mul(q(h,r+1)),d=add(tangent,scale(U,eps)),y=add(s,scale(d,dot(U,d).mul(-2).div(norm(d))));pts.push(y)}
   let pass=pts.every((x,k)=>pts.slice(0,k).every(z=>!vecEq(z,x))&&!vecEq(x,p)&&!vecEq(x,qq)&&C.every(D=>D===B||power(x,D).cmp(0)<0));
   if(pass){priv=pts;chosen=b;break}if(b===499)throw Error("private rational circle search");
  }
  result.maxDyadicPrivateExponent=Math.max(result.maxDyadicPrivateExponent,chosen);
  for(let x of priv){
   A(norm(sub(x,a)).eq(rc)&&dot(sub(x,p),N).eq(0)&&power(x,B).eq(0),"actual rational point on intended circle and contact sphere");
   A(P.every(y=>!vecEq(x,y)),"distinct real stock label");
   for(let D of C)if(D!==B){let f=power(x,D);A(f.cmp(0)<0,"literal exclusive private point");minMargin=minMargin===null?f.neg():min(minMargin,f.neg());result.privatePowerChecks++}
   B.ids.push(P.length);P.push(x);result.rationalCirclePoints++;
  }
 }
 for(let B of C)for(let i=0;i<P.length;i++){
  let f=power(P[i],B),intended=B.ids.includes(i);
  A(f.eq(powerFormula(P[i],B.i,B.j))&&f.cmp(0)===(intended?0:-1),"actual original complete contact inventory");result.originalPowerChecks++;
  if(!intended)minMargin=minMargin===null?f.neg():min(minMargin,f.neg());
  let {a,rc,N,p}=B.circle,inCircle=norm(sub(P[i],a)).eq(rc)&&dot(sub(P[i],p),N).eq(0);A(inCircle===intended,"exact complete actual carrier stock");result.carrierPowerChecks++;
 }
 A(minMargin.cmp(0)>0,"strict universal radius enlargement available");
 let enlarge=minMargin.div(2),pair=new Set();
 for(let B of C){
  let E={c:B.c,R2:B.R2.add(enlarge)},I=[];
  for(let i=0;i<P.length;i++){let f=power(P[i],E);A(f.cmp(0)!==0,"all final powers strict");if(f.cmp(0)>0)I.push(i);result.enlargedPowerChecks++}
  A(I.join(",")===B.ids.join(","),"actual final full-circle trace exactly intended");
  for(let i=0;i<I.length;i++)for(let j=i+1;j<I.length;j++){let ky=[I[i],I[j]].join(",");A(!pair.has(ky),"linear actual trace family");pair.add(ky);result.linearPairChecks++}
 }
 A(P.length===2*m+(r-2)*m*m,"literal expected stock size");
 function assignment(A0){
  let G=new Map(),mult=Array(P.length).fill(0);
  for(let i=0;i<C.length;i++){let a=A0[i];A(C[i].ids.includes(a),"stock anchor is actual trace label");if(!G.has(a))G.set(a,new Set());for(let x of C[i].ids)G.get(a).add(x)}
  let s=0;for(let g of G.values()){s+=g.size;for(let i of g)mult[i]++}
  A(s===(r-1)*m*m+G.size,"exact total anchor group membership formula");
  A(Math.max(...mult)>=Math.ceil(m/2)+1&&G.size>=m,"proved max multiplicity and min anchor counts");
  result.assignmentChecks++;
  return {groups:G.size,total:s,max:Math.max(...mult)}
 }
 let parity=assignment(C.map(B=>(B.i+B.j)%2===0?B.ids[0]:B.ids[1])),side=assignment(C.map(B=>B.ids[0]));
 A(parity.max===Math.ceil(m/2)+1&&side.groups===m&&side.total===(r-1)*m*m+m,"parity achieves optimum max, side optimum total");
 let exact=null;
 if(m===2||m===3&&r===3){
  let bestMax=Infinity,bestTotal=Infinity,n=0;function recurse(I){if(I.length===C.length){let a=assignment(I);n++;bestMax=Math.min(bestMax,a.max);bestTotal=Math.min(bestTotal,a.total);return}for(let j of C[I.length].ids)recurse(I.concat(j))}
  recurse([]);A(bestMax===Math.ceil(m/2)+1&&bestTotal===(r-1)*m*m+m,"exhaustive geometric assignment optimum");result.assignmentEnumerations+=n;exact={n,bestMax,bestTotal};
 }
 result.banks.push({m,r,sites:P.length,edges:C.length,enlarge:enlarge.str(),parity,side,exact})
}
for(let m of [2,3,5,8])for(let r of [3,5,9])geometry(m,r);
text(JSON.stringify(result,null,2));
