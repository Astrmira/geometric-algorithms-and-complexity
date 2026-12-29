"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let x=a%b;a=b;b=x}return a};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const unit=t=>[q(1).sub(t.pow(2)).div(q(1).add(t.pow(2))),t.mul(2).div(q(1).add(t.pow(2)))];
const inv=p=>scale(p,q(1).div(norm(p)));
function rank(M){M=M.map(row=>row.slice());let k=0;for(let j=0;j<M[0].length&&k<M.length;j++){let s=k;while(s<M.length&&M[s][j].eq(0))s++;if(s===M.length)continue;[M[k],M[s]]=[M[s],M[k]];for(let i=k+1;i<M.length;i++){if(M[i][j].eq(0))continue;const t=M[i][j].div(M[k][j]);for(let c=j;c<M[i].length;c++)M[i][c]=M[i][c].sub(t.mul(M[k][c]));}k++;}return k}
const lift=p=>[...p,norm(p)];const evalRange=({a,b,c},p)=>a.mul(norm(p)).add(dot(b,p)).add(c);
let linePoints=0,circlePoints=0,exactQuerySigns=0,exactBoundary=0,rankChecks=0,queries=0;
const cases=[];
for(let b of [1,20,100,500]){
 const pLine=[],pCircle=[];
 for(let j=-4;j<=4;j++){
  const t=q(j,3).mul(dyad(b));pLine.push(v(2,t,0));
  let [x,y]=unit(t);pCircle.push(v(x,y,3));
 }
 const Yline=pLine.map(inv),Ycircle=pCircle.map(inv);
 for(let p of Yline){assert(p[2].eq(0)&&norm(sub(p,v(q(1,4),0,0))).eq(q(1,16)),"line to exact circle");linePoints++}
 for(let p of Ycircle){assert(p[2].eq(q(3,10))&&norm(sub(p,v(0,0,q(3,10)))).eq(q(1,100)),"circle maps");circlePoints++}
 for(let bank of [pLine,pCircle,Yline,Ycircle]){
  let P=bank.map(lift);assert(rank(P.slice(1).map(p=>sub(p,P[0])))===2,"lifted affine rank 2");rankChecks++;
 }
 const P=[...pLine,...pCircle,v(1,0,0),v(3,0,0),v(4,1,2),v(0,0,5)];
 const Y=P.map(inv);
 const sphere=(c,R2)=>({a:q(1),b:scale(c,q(-2)),c:norm(c).sub(R2)});
 const base=[
  sphere(v(0,0,0),q(4)),sphere(v(3,0,0),q(9)),sphere(v(2,0,0),q(1)),sphere(v(2,0,0),q(0)),
  {a:q(0),b:v(1,0,0),c:q(-2)},{a:q(1),b:v(0,0,0),c:q(-10)},
  {a:q(0),b:v(0,0,0),c:q(-1)},{a:q(0),b:v(0,0,0),c:q(0)}
 ];
 for(let R of base)for(let side of [-1,1]){
  const a=R.a.mul(side),b=scale(R.b,q(side)),c=R.c.mul(side),S={a,b,c},T={a:c,b,c:a};queries++;
  for(let i=0;i<P.length;i++){let x=evalRange(S,P[i]),y=evalRange(T,Y[i]);assert(y.eq(x.div(norm(P[i])))&&x.cmp(0)===y.cmp(0),"all generalized spherical signs");if(x.eq(0))exactBoundary++;exactQuerySigns++}
 }
 cases.push({b,points:P.length,generalizedRanges:2*base.length});
}
const report={linePoints,circlePoints,rankChecks,queries,exactQuerySigns,exactBoundary,cases};
if(typeof console!=="undefined")console.log(JSON.stringify(report,null,2));else text(JSON.stringify(report,null,2));
