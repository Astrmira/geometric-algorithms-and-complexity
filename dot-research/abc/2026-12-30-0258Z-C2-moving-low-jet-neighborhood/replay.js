"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));

function poly(a,t){let z=q(0);for(let i=a.length-1;i>=0;i--)z=z.mul(t).add(a[i]);return z}
function der(a){return a.slice(1).map((x,i)=>q(x).mul(i+1))}
function pmul(a,b){let out=Array(a.length+b.length-1).fill(q(0));for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)out[i+j]=out[i+j].add(q(a[i]).mul(b[j]));return out}
function padd(a,b){return Array.from({length:Math.max(a.length,b.length)},(_,i)=>q(a[i]??0).add(b[i]??0))}
function pscale(a,c){return a.map(x=>q(x).mul(c))}
function fact(n){let a=1;for(let j=2;j<=n;j++)a*=j;return a}
let anchorBanks=[],anchorQueries=0,intermediateSublevelChecks=0,dividedDifferenceChecks=0,anchorPowerChecks=0,multipleRootCases=0,positiveMinimumCases=0,endpointCases=0;
for(let L of [3,8,16,32,64,120,200]){
 let e=dyad(L),a=q(1,8).add(e.div(16)),baseT=[a.neg(),q(1)],forms=[];
 // (t-a)±e, (t-a)^2±e², (t-a)^3+e³ and ((t-a)^2-e²)^2[+e^4].
 for(let type of [0,1,2,3,4,5,6,7]){
   let m,F,Z,C;
   if(type===0){m=1;F=[a.neg(),q(1)];Z=[a];C=[]}
   if(type===1){m=1;F=[q(2),q(1)];Z=[];C=[];endpointCases++}
   if(type===2||type===3){m=2;F=padd(pmul(baseT,baseT),[e.pow(2).mul(type===2?-1:1)]);Z=type===2?[a.sub(e),a.add(e)]:[];C=[a];if(type===3)positiveMinimumCases++}
   if(type===4||type===5){m=3;F=pmul(pmul(baseT,baseT),baseT);Z=[a];C=[a];if(type===5){F=padd(F,[e.pow(3)]);Z=[a.sub(e)]}else multipleRootCases++}
   if(type===6||type===7){m=4;let q0=padd(pmul(baseT,baseT),[e.pow(2).neg()]);F=pmul(q0,q0);C=[a.sub(e),a,a.add(e)];Z=type===6?[a.sub(e),a.add(e)]:[];if(type===7){F=padd(F,[e.pow(4)]);positiveMinimumCases++}else multipleRootCases++}
   let dm=F;for(let j=0;j<m;j++)dm=der(dm);A(dm.length===1&&dm[0].abs().eq(fact(m)),'actual constant nonzero m-th derivative from rational polynomial');
   for(let z of Z)A(poly(F,z).eq(0),'all constructed exact root anchors');
   for(let z of C)A(poly(der(F),z).eq(0),'all constructed exact critical anchors');
   let anchors=[q(-1),...Z,...C,q(1)].filter(t=>t.cmp(-1)>=0&&t.cmp(1)<=0).sort((x,y)=>x.cmp(y)).filter((x,i,b)=>i===0||!x.eq(b[i-1]));
   A(anchors.length<=2*m+1,'anchor list bounded solely by derivative order');
   let T=[q(-1),q(0),q(1),a,a.add(e),a.sub(e)];for(let j of [2,8,24,80,160])T.push(a.add(e.mul(dyad(j))),a.sub(e.mul(dyad(j))),a.add(dyad(j)),a.sub(dyad(j)));
   for(let t of T.filter(t=>t.cmp(-1)>=0&&t.cmp(1)<=0)){
    let i=anchors.findIndex(x=>x.cmp(t)>=0),A0;if(anchors[i].eq(t))A0=t;else {let l=anchors[i-1],r=anchors[i];A0=poly(F,l).abs().cmp(poly(F,r).abs())<=0?l:r}
    let val=poly(F,t).abs(),length=t.sub(A0).abs(),samples=[];
    for(let j=0;j<=m;j++){let key=A0.add(t.sub(A0).mul(q(j,m))),fv=poly(F,key);A(fv.abs().cmp(val)<=0,'actual selected anchor segment remains in point sublevel');intermediateSublevelChecks++;samples.push(fv)}
    let diff=samples;while(diff.length>1)diff=diff.slice(1).map((x,j)=>x.sub(diff[j]));
    A(diff[0].eq(q(fact(m)).mul(t.sub(A0).div(m).pow(m))),'exact divided-difference formula equals m-th derivative');dividedDifferenceChecks++;
    A(length.pow(m).cmp(val.mul(q((2**m)*(m**m),fact(m))))<=0,'actual finite anchor power distance inequality');anchorPowerChecks++;anchorQueries++;
   }
   anchorBanks.push({L,type,m,anchors:anchors.length});
 }
}
const outer=(a,b)=>a.flatMap(x=>b.map(y=>x.mul(y)));
function rank(M){M=M.map(r=>r.map(q));let row=0;for(let col=0;col<M[0].length&&row<M.length;col++){let k=row;while(k<M.length&&M[k][col].eq(0))k++;if(k===M.length)continue;[M[k],M[row]]=[M[row],M[k]];let p=M[row][col];for(let j=col;j<M[row].length;j++)M[row][j]=M[row][j].div(p);for(let i=row+1;i<M.length;i++){let a=M[i][col];if(a.eq(0))continue;for(let j=col;j<M[row].length;j++)M[i][j]=M[i][j].sub(a.mul(M[row][j]));}row++}return row}
function divseries(num,den,M){let out=[];for(let j=0;j<=M;j++){let v=q(num[j]??0);for(let i=1;i<=j;i++)v=v.sub(q(den[i]??0).mul(out[j-i]));out.push(v.div(den[0]));}return out}
let movingBanks=[],actualSpherePoints=0,movingRankChecks=0,movingRowZeroJetChecks=0,movingGraphEquationChecks=0,movingPhysicalApproxChecks=0,movingAnchorChecks=0,movingScoreIdentityChecks=0;
for(let L of [3,8,16,32,64,120,200]){
 let eta=dyad(L),polys=[[eta,q(1)],[eta,q(0),q(1)],[q(0),eta,q(0),q(1)]],S=[q(0)];
 for(let a of polys)S=padd(S,pmul(a,a));
 let D=padd([q(1)],S),Num=[...polys.map(a=>pscale(a,2)),padd([q(1)],pscale(S,-1))],coef=Num.map(N=>divseries(N,D,3)),Xcoef=[v(1,...coef.map(c=>c[0]))];for(let j=1;j<=3;j++)Xcoef.push(v(0,...coef.map(c=>c[j])));
 let W=[];for(let j=0;j<=3;j++){let V=Array(25).fill(q(0));for(let i=0;i<=j;i++)V=add(V,outer(Xcoef[i],Xcoef[j-i]));W.push(V);}A(rank(W)===4,'actual moving rank4 osculating evaluation complement');movingRankChecks++;
 // Q=(Y-eta U0)^2, Y=x2/2, U0=(1+x4)/2. Its evaluation on W jets 0..3 vanishes.
 let rv=v(eta.mul(q(-1,2)),0,q(1,2),0,eta.mul(q(-1,2))),QQ=outer(rv,rv);
 for(let V of W){A(dot(V,QQ).eq(0),'actual moving graph residual row in equation complement');movingRowZeroJetChecks++}
 let deriv4=q(24).div(D[0].pow(2));A(deriv4.cmp(q(10))>0,'actual normalized moving residual fourth derivative uniformly positive at key anchor');movingAnchorChecks++;
 for(let J of [3,8,16,32,64,120,200,400]){
  for(let sg of [-1,1]){
   let h=dyad(J).mul(sg),P=polys.map(a=>poly(a,h)),Dp=q(1).add(norm(P)),x=v(...scale(P,q(2).div(Dp)),q(2).div(Dp).sub(1)),X=v(1,...x),s0=q(1).add(x[3]).div(2),T=x[0].div(2),Y=x[1].div(2),Z=x[2].div(2);
   A(norm(x).eq(1),'actual rational moving graph sphere point');actualSpherePoints++;
   // y=(t-eta)^2+eta and z=(t-eta)y, t=p1.
   A(Y.mul(s0).eq(T.sub(s0.mul(eta)).pow(2).add(s0.pow(2).mul(eta)))&&Z.mul(s0).eq(T.sub(s0.mul(eta)).mul(Y)),'actual two graph quadratic equations in homogeneous spherical affine rows');movingGraphEquationChecks+=2;
   let fv=dot(rv,X).pow(2);A(fv.eq(h.pow(4).div(Dp.pow(2)))&&h.pow(4).cmp(fv.mul(4))<=0,'true graph residual controls key distance to moving anchor eta across scales');movingAnchorChecks++;
   let Xh=v(...Array.from({length:5},(_,i)=>poly(Xcoef.map(a=>a[i]),h))),err=sub(X,Xh);
   A(norm(err).cmp(fv.pow(2).mul(4096))<=0,'actual moving degree-three Taylor graph error bounded by one residual');movingPhysicalApproxChecks++;
   let n=v(1,q(1,3),q(-1,4),q(1,5)),nn=v(0,...n);A(dot(nn,X).eq(poly(Xcoef.map(a=>dot(nn,a)),h).add(dot(nn,err))),'actual graph score represented by fixed-anchor cubic plus vector noise');movingScoreIdentityChecks++;
  }
 }
 movingBanks.push({L,movingAnchor:eta.str(),derivative4:deriv4.str(),scalesPerSign:8});
}
const result={anchorBanks,anchorQueries,intermediateSublevelChecks,dividedDifferenceChecks,anchorPowerChecks,multipleRootCases,positiveMinimumCases,endpointCases,movingBanks,actualSpherePoints,movingRankChecks,movingRowZeroJetChecks,movingGraphEquationChecks,movingPhysicalApproxChecks,movingAnchorChecks,movingScoreIdentityChecks};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
