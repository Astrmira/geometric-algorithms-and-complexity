/* Actual shared-site R3 K3 twenty-one-site eight-support lower, exact rational. */
const G=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let z=a%b;a=b;b=z}return a};
class Q{constructor(a,b=1n){if(a instanceof Q){this.a=a.a;this.b=a.b;return}a=BigInt(a);b=BigInt(b);if(b<0){a=-a;b=-b}if(!b)throw Error("zero");let g=G(a,b);this.a=a/g;this.b=b/g}
add(x){x=new Q(x);return new Q(this.a*x.b+x.a*this.b,this.b*x.b)}
sub(x){x=new Q(x);return new Q(this.a*x.b-x.a*this.b,this.b*x.b)}
mul(x){x=new Q(x);return new Q(this.a*x.a,this.b*x.b)}
div(x){x=new Q(x);return new Q(this.a*x.b,this.b*x.a)}
neg(){return new Q(-this.a,this.b)}
abs(){return this.a<0n?this.neg():this}
cmp(x){let a=this.sub(x).a;return a<0n?-1:a>0n?1:0}
toString(){return this.a+"/"+this.b}}
const q=(a,b=1)=>new Q(a,b),dot=(a,b)=>a.reduce((s,x,i)=>s.add(x.mul(b[i])),q(0)),norm=p=>dot(p,p),mul=(a,s)=>a.map(x=>x.mul(s)),sum=a=>a.reduce((s,x)=>s.add(x),q(0)),assert=x=>{if(!x)throw Error("assert")};

const n=[[q(399,401),q(40,401)],[q(399,401),q(-40,401)]],P=[[q(-399),q(0)],[q(0),q(40)],[q(399),q(0)]];
assert(n.every(a=>norm(a).cmp(1)===0));const dist=(a,b)=>norm(a.map((x,i)=>x.sub(b[i])));assert(dist(P[0],P[1]).cmp(dist(P[0],P[2]))<0&&dist(P[2],P[1]).cmp(dist(P[0],P[2]))<0);
const c=n[0][0],s=n[0][1],c2=c.mul(c).sub(s.mul(s)),s2=c.mul(s).mul(2),maxA2=c2.add(s2).mul(c2.add(s2)).div(2);assert(q(2).sub(maxA2).sub(maxA2.mul(maxA2).mul(2)).a>0n);
function F(t){let R=q(0),D=q(1).add(t.mul(t));for(let [a,b] of n){let x=a.add(b.mul(t)).abs(),y=b.sub(a.mul(t)).abs(),l=x.cmp(y)>0?x:y;R=R.add(l.mul(2).add(D.div(l)))}return R.mul(R).div(D.mul(144))}
let cand=[q(-1),q(-359,439),q(0),q(359,439),q(1)],vals=cand.map(F);assert(vals[0].cmp(vals[4])===0&&vals.slice(1,4).every(x=>vals[0].cmp(x)<0));
const R={sites:P.map(p=>p.map(String)),normals:n.map(n=>n.map(String)),maxCosSquared:String(maxA2),convexNumerator:String(q(2).sub(maxA2).sub(maxA2.mul(maxA2).mul(2))),candidates:cand.map(String),squaredObjective:vals.map(String),strictGeometry:true};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("ditherSymResult",R);text(R)}
