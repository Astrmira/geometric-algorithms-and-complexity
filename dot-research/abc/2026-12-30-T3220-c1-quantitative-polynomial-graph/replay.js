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
const result={stars:[],starActualSignChecks:0,starSupportIdentityChecks:0,starNearZeroCountChecks:0,coefficientInterpolationChecks:0,lineRestrictionChecks:0,convexWeightChecks:0,angleBanks:[],angleInequalityChecks:0,angleNearZeroChecks:0,scaleFailureCounter:null};
for(let d of [2,4,6,10]){
 let F=pol([[0,0,q(1)]]),G=pol([[0,0,q(1)]]);
 for(let s of range(d))F=pmul(F,pol([[0,1,q(1)],[1,0,q(-s)]]));
 for(let s of range(d).map(i=>i+d))G=pmul(G,pol([[0,1,q(1)],[1,0,q(-s)]]));
 let tiny=dyad(300),pert=pol([[2,0,tiny],[0,2,tiny]]);F=pplus(F,pert);G=pplus(G,pert);
 let Fn=pnorm(F),Gn=pnorm(G),P=[],z=[];
 for(let s of range(2*d)){
   let ts=[];for(let t=1;t<=d/2;t++)ts.push(t,-t);
   let points=ts.map(t=>v(t,t*s));P.push(points);
   z.push(v(points.reduce((a,p)=>a.add(pval(F,...p)),q(0)).div(d),points.reduce((a,p)=>a.add(pval(G,...p)),q(0)).div(d)));
 }
 let own=q(0),crossMin=null;
 for(let i of range(2*d)){
   let poly=i<d?F:G,nm=i<d?Fn:Gn,f=i<d?v(q(1).div(nm),0):v(0,q(1).div(nm));
   for(let j of range(2*d)){
     let fs=dot(f,z[j]),avg=P[j].reduce((sum,p)=>{let val=pval(poly,...p).div(nm);A(val.cmp(0)>=0,"actual nonnegative degree-d star score");result.starActualSignChecks++;return sum.add(val)},q(0)).div(d);
     A(fs.eq(avg)&&pval(poly,q(0),q(0)).eq(0),"actual support residual convex-combination identity");result.starSupportIdentityChecks++;
     if((i<d)===(j<d))own=max(own,fs.abs());else if(crossMin===null||fs.cmp(crossMin)<0)crossMin=fs;
   }
 }
 let eta=crossMin.div(2);A(own.cmp(eta)<0,"true near-zero own supports separated from opposite cluster");
 for(let i of range(2*d)){
   let f=i<d?v(q(1).div(Fn),0):v(0,q(1).div(Gn)),ct=z.filter(z0=>dot(f,z0).abs().cmp(eta)<=0).length;
   A(ct===d&&dot(f,z[i]).abs().cmp(own)<=0,"exact d near-zero vectors on 2d-line actual star");result.starNearZeroCountChecks++;
 }
 result.stars.push({d,lines:2*d,labels:1+2*d*d,nearZeroPerSupport:d,ownApproxUpper:own.str(),crossMin:crossMin.str()});
}
for(let [d,bits]of [[2,20],[4,80],[6,120]]){
 let entries=mon(d).map(([a,b],i)=>[a,b,q((i*13+7)%23-11,i+2)]),h=pol(entries),p0=v(q(2,3),q(-1,5)),slopes=range(d+1).map(i=>q(2*i-d,3)),ts=range(d+1).map(i=>dyad(bits).mul(i+1)),restr=[];
 for(let s of slopes){
   let vals=ts.map(t=>{
     let physical=add(p0,v(t,s.mul(t))),relative=sub(physical,p0);
     return pval(h,relative[0],relative[1])
   }),coeff=solve(ts.map(t=>range(d+1).map(j=>t.pow(j))),vals);
   // Check one independent parameter beyond the interpolation nodes.
   let u=q(5,7);A(dot(coeff,range(d+1).map(j=>u.pow(j))).eq(pval(h,u,s.mul(u))),"actual translated line restriction exact");result.lineRestrictionChecks++;restr.push(coeff)
 }
 for(let j=0;j<=d;j++){
   let c=solve(slopes.slice(0,j+1).map(s=>range(j+1).map(b=>s.pow(b))),restr.slice(0,j+1).map(r=>r[j]));
   for(let b=0;b<=j;b++){A(c[b].eq(h.get(pk(j-b,b))??q(0)),"distinct rational line slopes recover every homogeneous coefficient");result.coefficientInterpolationChecks++}
 }
}
// Asymmetric convex weights: tiny uniform positive baseline plus two extremes.
for(let bits of [20,80,200]){
 let ts=[dyad(bits).neg(),q(-1),q(3),dyad(bits).mul(2),q(3,4)],T=ts.map(a=>a.abs()).reduce(max),minT=q(1),e=dyad(bits).div(T.mul(4)),alpha=ts.map(()=>e.div(ts.length));
 let sum=dot(alpha,ts),remaining=q(1).sub(e),left=1,right=2,xL=ts[left],xR=ts[right],rightW=sum.neg().sub(remaining.mul(xL)).div(xR.sub(xL)),leftW=remaining.sub(rightW);
 alpha[left]=alpha[left].add(leftW);alpha[right]=alpha[right].add(rightW);
 A(alpha.every(a=>a.cmp(0)>0)&&alpha.reduce((s,a)=>s.add(a),q(0)).eq(1)&&dot(alpha,ts).eq(0),"positive all-label rational convex combo");result.convexWeightChecks++
}
for(let [d,h,wide]of [[4,0,false],[5,2,false],[6,1,true],[8,3,true]]){
 let beta=dyad(100),eta=q(1,100),zz=[],ff=[],m=d-h;
 for(let i=0;i<m;i++){
   let e=beta.mul(q(2*i-m,4*m));zz.push(v(1,e));ff.push(v(0,1));
 }
 for(let i=0;i<m;i++){
   let e=beta.mul(q(2*i-m,4*m));
   if(!wide){zz.push(v(e,1));ff.push(v(1,0))}
   else{let u=v(-1,q(1,10).add(e));zz.push(u);ff.push(v(q(1,10),1))}
 }
 for(let i=0;i<h;i++){zz.push(v(beta.div(10).mul(i),0));ff.push(v(0,1))}
 let F=q(2),Z=q(2),rho=F.mul(Z).mul(beta).mul(2).div(eta.pow(2));
 A(beta.cmp(eta.pow(3).div(F.pow(2).mul(Z.pow(2)).mul(100)))<=0&&rho.cmp(q(1,50))<0,"actual approximate angle hierarchy");
 for(let i of range(zz.length)){
   A(norm(zz[i]).cmp(Z.pow(2))<=0&&norm(ff[i]).cmp(F.pow(2))<=0,"actual vector/form norms bounded");
   A(dot(ff[i],zz[i]).abs().cmp(beta.mul(2))<=0,"actual near support self");
   let ct=0;
   for(let j of range(zz.length)){let p=dot(ff[i],zz[j]);A(p.cmp(beta.neg())>=0,"actual approximate nonnegative support");result.angleInequalityChecks++;if(p.abs().cmp(eta)<=0)ct++;}
   A(ct<=d,"actual at most d nearzero directions incl small rays");result.angleNearZeroChecks++;
 }
 A(zz.length===2*d-h,"sharp approximate endpoint-cluster count");
 result.angleBanks.push({d,sharedSmall:h,wideArc:wide,lines:zz.length,expectedMax:2*d-h})
}
// Without the stringent small-beta hierarchy, approximate support alone allows many nearzero-isolated forms.
{
 let m=9,t=dyad(15),eta=t.div(2),beta=t.mul(m),Z=range(m).map(i=>v(1,t.mul(i))),F=range(m).map(i=>v(t.mul(-i),1));
 for(let i of range(m)){A(dot(F[i],Z[i]).eq(0),"counter self zero");A(Z.every(z=>dot(F[i],z).cmp(beta.neg())>=0),"loose approximate positivity");A(Z.filter(z=>dot(F[i],z).abs().cmp(eta)<=0).length===1,"only self nearzero")}
 result.scaleFailureCounter={lines:m,nearZeroPerForm:1,beta:beta.str(),eta:eta.str(),meaning:"no conclusion without beta much smaller than eta hierarchy"};
}

function pscl(P,c){return pol([...P].map(([k,v])=>{let [a,b]=k.split(",").map(Number);return [a,b,v.mul(c)]}))}
result.graphLiftChecks=0;result.graphFeatureSpanChecks=0;
for(let e of [2,3,4]){
 let f=pol([[e,0,q(1,3)],[1,e-1,q(-2,7)],[0,e,q(1,5)]]),
 aff=[pol([[1,0,q(2)],[0,1,q(1)],[0,0,q(1)]]),pol([[1,0,q(1)],[0,1,q(-3)],[0,0,q(2)]]),pol([[1,0,q(1)],[0,1,q(-1)]])],
 fc=v(1,-2,1),maps=aff.map((p,i)=>pplus(p,pscl(f,fc[i]))),Qnorm=maps.reduce((s,p)=>pplus(s,pmul(p,p)),pol([]));
 for(let C of [v(0,0,0),v(1,-2,3),v(q(1,3),q(-1,5),q(2,7))]){
   let r2=q(5,3),poly=maps.reduce((s,p,i)=>pplus(s,pscl(p,C[i].mul(-2))),pplus(Qnorm,pol([[0,0,norm(C).sub(r2)]])));
   let cf=dot(C,fc).mul(-2),two=pplus(Qnorm,pscl(f,cf));
   for(let [a,b] of mon(2*e))if(a+b>=2){let z=pk(a,b);A((poly.get(z)??q(0)).eq(two.get(z)??q(0)),"real graph-lift homogeneous score in exactly two shared feature span");result.graphFeatureSpanChecks++}
   for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
     let x=q(i,4),y=q(j,5),P=maps.map(M=>pval(M,x,y)),g=norm(sub(P,C)).sub(r2);
     A(g.eq(pval(poly,x,y)),"literal true 3D polynomial graph-lift ball power");result.graphLiftChecks++
   }
 }
}
console.log(JSON.stringify(result,null,2));
