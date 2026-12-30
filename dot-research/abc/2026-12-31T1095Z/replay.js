"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),d2=(a,b)=>norm(sub(a,b)),parse=s=>{let [a,b]=s.split("/");return q(a,b)},vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
let summary=[],actualPowerChecks=0,codegreeChecks=0,polynomialCurveChecks=0,strictMinimumChecks=0,actualBallChecks=0;
for(let C of cases){
 let P=C.points.map(p=>p.map(parse)),n=P.length,seen=new Set(P.map(p=>p.map(x=>x.str()).join(",")));A(seen.size===n&&n===C.N,"all actual target site labels distinct");
 if(C.degree>=0){
  let coeff=C.coefficients.map(L=>L.map(p=>p.map(parse)));
  for(let i=0;i<n;i++){let p=C.labels[i],L=C.forms[p.line],t=q(2*p.m-L.m0-L.m1,L.m1-L.m0),value=range(3).map(k=>coeff[p.line].reduce((s,a,j)=>s.add(a[k].mul(t.pow(j))),q(0)));A(vecEq(value,P[i]),"exact label lies on stated shared polynomial curve");polynomialCurveChecks++}
 }
 let minPower=null,pairs=new Set(),traces=new Set(),count=0;
 for(let ball of C.balls){
  let c=ball.center.map(parse),radius2=parse(ball.radiusSquared),H=C.labels.map((p,k)=>p.m===C.forms[p.line].A*ball.i+C.forms[p.line].B*ball.j?k:-1).filter(k=>k>=0);
  A(radius2.cmp(0)>0&&H.length===C.r,"actual positive-radius ball and designated r labels");actualBallChecks++;
  let got=[];
  for(let i=0;i<n;i++){let power=d2(P[i],c).sub(radius2);A(power.cmp(0)!==0&&(power.cmp(0)<0)===H.includes(i),"actual strict Euclidean ball trace after rational rounding");if(power.cmp(0)<0)got.push(i);actualPowerChecks++;count++;if(minPower===null||power.abs().cmp(minPower)<0)minPower=power.abs()}
  A(got.join(",")===H.join(",")&&!traces.has(got.join(",")),"actual exactly designated distinct trace");traces.add(got.join(","));
  for(let i=0;i<H.length;i++)for(let j=i+1;j<H.length;j++){let key=H[i]+","+H[j];A(!pairs.has(key),"actual codegree one");pairs.add(key);codegreeChecks++}
 }
 A(traces.size===C.q*C.q&&count===C.actualPowerChecks&&pairs.size===C.actualPairChecks&&minPower.eq(parse(C.minStrictPower)),"actual exact inventory and recorded strict power minimum agree");strictMinimumChecks++;
 summary.push({case:C.name,q:C.q,r:C.r,N:n,polynomialDegree:C.degree,actualTraces:traces.size,powerChecks:count,codegreeChecks:pairs.size,minStrictPower:minPower.str()});
}
text(JSON.stringify({summary,actualPowerChecks,codegreeChecks,polynomialCurveChecks,strictMinimumChecks,actualBallChecks},null,2));
