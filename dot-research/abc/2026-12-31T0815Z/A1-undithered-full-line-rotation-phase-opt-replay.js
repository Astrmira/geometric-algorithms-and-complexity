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

const P=[[q(1),q(5)],[q(-1),q(5)],[q(-5),q(1)],[q(-1),q(-5)],[q(1),q(-5)],[q(5),q(-1)]],m=[[q(1),q(0)],[q(-2),q(3)],[q(1),q(1)]],det=(a,b)=>a[0].mul(b[1]).sub(a[1].mul(b[0]));
assert(P.every(p=>norm(p).cmp(26)===0));let bis=0;for(let i=0;i<P.length;i++){let p=P[i],r=P[(i+1)%P.length],df=p.map((x,j)=>x.sub(r[j])),ray=p.map((x,j)=>x.add(r[j]));assert(det(p,r).a>0n&&m.some(a=>!det(a,df).a));for(let j=0;j<P.length;j++){let a=dot(ray,P[j]).cmp(dot(ray,p));assert(j===i||j===(i+1)%P.length?a===0:a<0);bis++}}
let rel=[5,1,-3];assert([0,1].every(j=>sum(m.map((p,i)=>p[j].mul(rel[i]))).a===0n)&&rel.reduce((a,b)=>a+b,0)%2!==0);
const I=(a,b=a)=>[new Q(a),new Q(b)],add=(a,b)=>I(a[0].add(b[0]),a[1].add(b[1])),sub=(a,b)=>I(a[0].sub(b[1]),a[1].sub(b[0]));
function imul(a,b){let z=a.flatMap(x=>b.map(y=>x.mul(y))).sort((a,b)=>a.cmp(b));return I(z[0],z.at(-1))}
function div(a,b){assert(b[0].a>0n);return imul(a,I(q(1).div(b[1]),q(1).div(b[0])))}
const S=1n<<100n;function isqrt(x){if(x<2n)return x;let y=1n<<BigInt(Math.ceil(x.toString(2).length/2));for(;;){let z=(y+x/y)>>1n;if(z>=y)return y;y=z}}
function sqrt(a){return I(q(isqrt(a.a*S*S/a.b),S),q(isqrt(a.a*S*S/a.b)+1n,S))}
const u=div(I(q(1,3)),sqrt(q(13))),v=div(I(q(1)),sqrt(q(2))),U=imul(I(q(9)),u),D=add(U,v),lip=add(imul(I(q(2)),u),v),yOpt=div(imul(I(q(3)),u),imul(I(q(2)),D)),yOther=div(U,imul(I(q(2)),D)),gap=div(imul(u,v),imul(I(q(4)),D));
assert(lip[1].cmp(1)<0&&U[1].cmp(imul(I(q(2)),v)[0])<0&&yOpt[0].a>0n&&yOpt[1].cmp(q(1,3))<0&&yOther[1].cmp(q(1,3))<0&&gap[0].a>0n);
const mean2=div(I(q(31,36)),sqrt(q(13))),mean3=div(I(q(1,3)),sqrt(q(2))),minIdeal=sub(add(mean2,mean3),div(add(u,v),I(q(12)))),opt=add(minIdeal,gap);
function floor(x){let z=x.a/x.b;return x.a<0n&&x.a%x.b?z-1n:z}
function b2(t){let r=t.sub(q(floor(t)));return r.mul(r).sub(r).add(q(1,6))}
function Aaxis(t){let r=t.sub(q(floor(t))),d=r.cmp(q(1,2))<=0?r:q(1).sub(r);return q(1,2).sub(d)}
let checks=0;for(let i=0;i<100;i++)for(let j=0;j<100;j++){let x=q(i,100),y=q(j,100),f=add(I(Aaxis(x)),add(add(mean2,mean3),add(imul(u,I(b2(y.mul(3).sub(x.mul(2))))),imul(v,I(b2(x.add(y)))))));assert(f[0].cmp(opt[1])>0);checks++}
function out(a,n=12){let d=10n**BigInt(n);return[String(q(a[0].a*d/a[0].b,d)),String(q(a[1].a*d/a[1].b+1n,d))]}
const R={sites:P.map(p=>p.map(String)),normals:m.map(n=>n.map(String)),bis,relation:rel,lip:out(lip),yOpt:out(yOpt),yOther:out(yOther),gap:out(gap),opt:out(opt),ideal:out(minIdeal),gridChecks:checks};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("phaseOptResult",R);text(R)}
