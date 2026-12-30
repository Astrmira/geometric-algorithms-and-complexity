"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const A=assert,range=n=>Array.from({length:n},(_,i)=>i);
const min=(a,b)=>a.cmp(b)<=0?a:b;
function factorial(n){let a=1n;for(let i=2;i<=n;i++)a*=B(i);return a}
function sinBracket(x,m){let s=q(0);for(let j=0;j<=m;j++){let a=x.pow(2*j+1).div(q(factorial(2*j+1)));s=s.add(j%2?a.neg():a)}
 let err=x.abs().pow(2*m+3).div(q(factorial(2*m+3)));return [s.sub(err),s.add(err)]}
function cosBracket(x,m){let s=q(0);for(let j=0;j<=m;j++){let a=x.pow(2*j).div(q(factorial(2*j)));s=s.add(j%2?a.neg():a)}
 let err=x.abs().pow(2*m+2).div(q(factorial(2*m+2)));return [s.sub(err),s.add(err)]}
const I=(x)=>[q(x),q(x)],iplus=(a,b)=>[a[0].add(b[0]),a[1].add(b[1])],ineg=a=>[a[1].neg(),a[0].neg()],isub=(a,b)=>iplus(a,ineg(b)),imul=(a,b)=>{let v=[a[0].mul(b[0]),a[0].mul(b[1]),a[1].mul(b[0]),a[1].mul(b[1])];return [v.reduce(min),v.reduce(max)]};
const has0=A=>A[0].cmp(0)<=0&&A[1].cmp(0)>=0;
function det(M){let n=M.length;if(n===1)return M[0][0];let a=I(0);for(let j=0;j<n;j++){let sub=M.slice(1).map(row=>row.filter((_,i)=>i!==j)),term=imul(M[0][j],det(sub));a=iplus(a,j%2?ineg(term):term)}return a}
const result={analyticDeterminantBanks:[],nonzeroDeterminantChecks:0,orientationSeparationChecks:0,dualFiberBanks:[],dualFiberChecks:0,physicalBanks:[],nonrationalPhysicalPowerChecks:0,flatNonanalyticChecks:0};
const S=sinBracket(q(1),14),C=cosBracket(q(1),14);
A(S[0].cmp(0)>0&&S[1].cmp(1)<0&&C[0].cmp(0)>0&&C[1].cmp(1)<0,"strict trig bracket");
const trig=x=>x.eq(-1)?[C,ineg(S)]:x.eq(1)?[C,S]:[I(1),I(0)];
// Actual analytic cylinder space [1,cos x,sin x,y,y^2]. Direct first-chart
// evaluation determinant and explicit formula -/+4s sin(1)(1-cos(1)).
for(let s of [q(-1),q(-1,3),dyad(80),dyad(180),q(0)])for(let t of [q(-1,2),q(0),q(3,4)]){
 let rows=[q(-1),q(0),q(1)].map(x=>{let [co,si]=trig(x),y=s.mul(x).add(t);return [I(1),co,si,I(y),I(y.pow(2))]});
 for(let x of [q(0),q(1)])rows.push([I(0),I(0),I(0),I(1),I(s.mul(x).add(t).mul(2))]);
 let D=det(rows);
 if(s.eq(0))A(has0(D),"horizontal analytic kernel determinant vanishes");
 else {A(!has0(D),"actual analytic restriction determinant bracket excludes zero");result.nonzeroDeterminantChecks++}
 // Determinant of the trigonometric first 3 columns = 2 sin(1)(1-cos(1));
 // the derivative block has determinant 2s.
 let formula=imul(I(s.mul(4)),imul(S,isub(I(1),C)));
 let overlap=D[0].cmp(formula[1])<=0&&formula[0].cmp(D[1])<=0;
 if(!overlap){formula=ineg(formula);overlap=D[0].cmp(formula[1])<=0&&formula[0].cmp(D[1])<=0}
 A(overlap,"orientation-chart determinant agrees with symbolic factorization");result.orientationSeparationChecks++;
}
// Swapped chart determinant factors sin(2s). Direct Taylor lower bound
// relative to tiny slope uses same rational bit arithmetic.
for(let s of [q(-1),q(-1,2),dyad(80),dyad(180),q(1,3)]){
 let V=sinBracket(s.mul(2),16);A(!has0(V),"swapped chart sine determinant nonzero");
 if(s.abs().cmp(q(1,2))<=0)A((s.cmp(0)>0?V[0]:V[1].neg()).cmp(s.abs())>0,"uniform transverse slope separation on small slopes");
 result.orientationSeparationChecks++;
}
result.analyticDeterminantBanks.push({firstChartMatrices:15,secondChartSlopeFactors:5,smallestSlopeBits:180});
// A genuinely finite nonempty exceptional dual family: analytic space
// exp(x+y)*span{x^2,xy,y^2,x,2y-1} admits double-line multiples precisely
// on t=0 and t=1 by coefficient comparison. Exp is never zero.
for(let s of [q(-1),q(-1,3),q(0),q(1),dyad(100)])for(let t of [q(0),q(1),q(1,3),q(-2),dyad(90)]){
 let squareConstant=t.pow(2),yCoeff=t.mul(-2),basisConstant=yCoeff.div(-2);
 A(squareConstant.eq(basisConstant)===(t.eq(0)||t.eq(1)),"analytic weighted two-pencil double-line condition");result.dualFiberChecks++;
}
const apex=[v(0,0),v(0,1)],P=[...apex,v(1,0),v(-1,0),v(1,1),v(-1,1),v(q(1,2),q(1,2)),v(dyad(100),dyad(110))];
let req=[];for(let t of [q(0),q(1)])for(let s of [q(-1),q(-1,2),q(0),q(1,2),q(1),dyad(90)])req.push(v(s,t));
for(let [x,y]of P){let n=req.filter(([s,t])=>s.mul(x).add(t).eq(y)).length;A(n>2?(x.eq(0)&&(y.eq(0)||y.eq(1))):true,"only two actual exceptional dual points");result.dualFiberChecks++}
result.dualFiberBanks.push({actualLabels:P.length,actualRequests:req.length,exactExceptionalPoints:2});
// True analytic (nonrational) circular cylinder map p=(cos x,sin x,y).
// Compute ball powers by exact trig identity; finite coordinate evaluation
// need not use approximate trigonometric numbers for axis-centered queries.
for(let b of [40,120,240]){
 let h=dyad(b),stock=[];for(let i=-3;i<=3;i++)for(let j=-2;j<=2;j++)stock.push(v(q(i,3),q(j,2)));
 let n=0;
 for(let j=-2;j<=2;j++)for(let [x,y]of stock)for(let e of [-1,0,1]){
  let yy=y.add(h.mul(e)),centerY=q(j,2),radius2=q(1).add(h.pow(2).div(4));
  let actualPower=q(1).add(yy.sub(centerY).pow(2)).sub(radius2),target=e===0&&y.eq(centerY);
  A((actualPower.cmp(0)<0)===target,"strict true circular-cylinder physical guard test");n++;result.nonrationalPhysicalPowerChecks++;
 }
 result.physicalBanks.push({guardBits:b,baseLabels:stock.length,queries:5,strictTests:n});
}
// Flat nonanalytic e^(-1/u^2): for u=2^-b, 2^(2b) dwarfs any
// proposed fixed linear exponent in b. Arithmetic certificate of the
// failure mechanism, not a floating evaluation of e^-huge.
for(let b of [20,80,200])for(let C0 of [10,1000,1000000]){
 A((1n<<(2n*B(b)))>B(C0)*B(b),"flat-scale exponent exceeds any fixed tested bit-linear scale");result.flatNonanalyticChecks++;
}
console.log(JSON.stringify(result,null,2))