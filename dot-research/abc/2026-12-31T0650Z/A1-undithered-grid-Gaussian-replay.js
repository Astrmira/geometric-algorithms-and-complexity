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
const q=(a,b=1)=>new Q(a,b),assert=x=>{if(!x)throw Error("assert")};
const I=(a,b=a)=>[new Q(a),new Q(b)],add=(a,b)=>I(a[0].add(b[0]),a[1].add(b[1])),sub=(a,b)=>I(a[0].sub(b[1]),a[1].sub(b[0]));
function mul(a,b){let z=a.flatMap(x=>b.map(y=>x.mul(y))).sort((x,y)=>x.cmp(y));return I(z[0],z.at(-1))}
function div(a,b){assert(b[0].a>0n);return mul(a,I(q(1).div(b[1]),q(1).div(b[0])))}
function isqrt(x){if(x<2n)return x;let y=1n<<BigInt(Math.ceil(x.toString(2).length/2));for(;;){let z=(y+x/y)>>1n;if(z>=y)return y;y=z}}
const S=1n<<100n;function root(a){let l=isqrt(a[0].a*S*S/a[0].b),h=isqrt(a[1].a*S*S/a[1].b)+1n;return I(q(l,S),q(h,S))}
function atan(x){let z=x,p=x,s=q(0);for(let j=0;j<60;j++){s=s.add(p.div(2*j+1).mul(j%2?-1:1));p=p.mul(z).mul(z)}return I(s,s.add(p.div(121)))}
function exp(x){let p=q(1),s=p;for(let i=1;i<=60;i++){p=p.mul(x).div(i);s=s.add(p)}let r=p.mul(x).div(61).div(q(1).sub(x.div(62)));return I(s,s.add(r))}
const Pi=sub(mul(I(q(16)),atan(q(1,5))),mul(I(q(4)),atan(q(1,239)))),phi0=div(I(q(1)),root(mul(I(q(2)),Pi))),phi1=div(phi0,exp(q(1,2)));
function CDF(t){let sum=q(0),term=t;for(let j=0;j<60;j++){sum=sum.add(term.mul(j%2?-1:1));term=term.mul(t.mul(t)).mul(2*j+1).div(q(2*(j+1)*(2*j+3)))}return add(I(q(1,2)),mul(phi0,I(sum,sum.add(term))))}
const tail=sub(I(q(1)),CDF(q(1))),lim=mul(mul(I(q(1,2)),phi1),add(I(q(1)),tail)),irr=mul(mul(I(q(7,24)),root(I(q(2,3)))),mul(phi1,add(I(q(1)),tail)));
function outward(a,n=12){let d=10n**BigInt(n);return [String(q(a[0].a*d/a[0].b,d)),String(q(a[1].a*d/a[1].b+1n,d))]}
let rows=[];for(let k of [1,2,5,10,20,100,1000]){let sig=q(1,k),u=q(1).add(sig.div(2)),B=sub(CDF(u),CDF(q(1))),tail2=sub(I(q(1)),CDF(u)),p=mul(B,add(I(q(1)),tail2)),scaled=div(p,I(sig));assert(scaled[1].cmp(lim[0])<0&&lim[1].sub(scaled[0]).cmp(sig)<0);rows.push({k,sigma:String(sig),actual:outward(p),normalized:outward(scaled)})}
const R={limitRationalPhase0:outward(lim),leadingIrrationalRotated:outward(irr),rows};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("unditheredGaussianResult",R);text(R)}
