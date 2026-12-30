/* Global fixed-frame vs near-resonant drift for literal three sites; exact static comparisons and Gaussian intervals. */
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


const I=(a,b=a)=>[new Q(a),new Q(b)],add=(a,b)=>I(a[0].add(b[0]),a[1].add(b[1])),sub=(a,b)=>I(a[0].sub(b[1]),a[1].sub(b[0]));
function imul(a,b){let z=a.flatMap(x=>b.map(y=>x.mul(y))).sort((a,b)=>a.cmp(b));return I(z[0],z.at(-1))}
function div(a,b){assert(b[0].a>0n);return imul(a,I(q(1).div(b[1]),q(1).div(b[0])))}
const S=1n<<100n;function isqrt(x){if(x<2n)return x;let y=1n<<BigInt(Math.ceil(x.toString(2).length/2));for(;;){let z=(y+x/y)>>1n;if(z>=y)return y;y=z}}
function sqrt(a){return I(q(isqrt(a.a*S*S/a.b),S),q(isqrt(a.a*S*S/a.b)+1n,S))}

const P=[[-1,-1],[1,-1],[1,1]].map(p=>p.map(x=>q(x))),m=[[1,0],[0,1],[1,1]].map(p=>p.map(x=>q(x))),ray=[[0,-1],[1,0],[-1,1]].map(p=>p.map(x=>q(x))),pair=[[0,1],[1,2],[0,2]];
let bis=0,nav=0;for(let i=0;i<3;i++){assert(norm(P[i]).cmp(2)===0&&dot(m[i],ray[i]).a===0n);for(let k=0;k<2;k++)assert(P[pair[i][1]][k].sub(P[pair[i][0]][k]).cmp(m[i][k].mul(2))===0);for(let j=0;j<3;j++){let z=dot(ray[i],P[j]).cmp(dot(ray[i],P[pair[i][0]]));assert(pair[i].includes(j)?z===0:z<0);bis++;if(i!==j){assert(norm(P[i].map((x,k)=>x.sub(P[j][k]))).a>0n);nav++}}}
function floor(x){let z=x.a/x.b;return x.a<0n&&x.a%x.b?z-1n:z}function frac(x){return x.sub(q(floor(x)))}function e(x){return frac(x).sub(q(1,2))}function Aaxis(x){return e(x).abs()}function Ddiag(x){let z=frac(x);return z.mul(z).sub(z).add(q(1,2))} // sqrt(2)*A_diag
let grid=0,mins=[0,0];for(let i=0;i<100;i++)for(let j=0;j<100;j++){let x=q(i,100),y=q(j,100),a=Aaxis(x).add(Aaxis(y)),b=Ddiag(x.add(y)).sub(q(1,2));assert(b.a<=0n&&a.a>=0n&&a.mul(a).mul(2).cmp(b.mul(b))>=0);if(a.mul(a).mul(2).cmp(b.mul(b))===0)mins[0]++;let c=Aaxis(x),d=e(x.add(y)).mul(e(x.add(y))).add(e(x.sub(y)).mul(e(x.sub(y))));assert(c.a>=0n&&d.a>=0n);if(!c.a&&!d.a)mins[1]++;grid+=2}
assert(mins.every(n=>n===1));let primitive=0;for(let a=1;a<=100;a++)for(let b=1;b<=a;b++){if(G(BigInt(a),BigInt(b))!==1n)continue;assert(2*a*a>=a*a+b*b);primitive++}
let envelope=0;for(let j=0;j<=3000;j++){let t=q(j,113);assert(Ddiag(t).cmp(q(1,2).add(t.mul(t)).sub(t))<=0);assert(Aaxis(q(1,2).add(t)).cmp(t.abs())<=0&&Aaxis(q(1,2).sub(t)).cmp(t.abs())<=0);envelope+=3}
function atanInv(n,N){let t=q(0);for(let i=0;i<N;i++){let v=q(i%2?-1:1,BigInt(2*i+1)*BigInt(n)**BigInt(2*i+1));t=t.add(v)}let z=q(N%2?-1:1,BigInt(2*N+1)*BigInt(n)**BigInt(2*N+1));return z.a<0n?I(t.add(z),t):I(t,t.add(z))}
function alternating(integral,N){let t=q(0),factor=1n;for(let i=0;i<N;i++){if(i)factor*=BigInt(i);let v=q(i%2?-1:1,(1n<<BigInt(i))*factor*(integral?BigInt(2*i+1):1n));t=t.add(v)}factor*=BigInt(N);let z=q(N%2?-1:1,(1n<<BigInt(N))*factor*(integral?BigInt(2*N+1):1n));return z.a<0n?I(t.add(z),t):I(t,t.add(z))}
const pi=sub(imul(I(q(16)),atanInv(5,50)),imul(I(q(4)),atanInv(239,20))),sqI=a=>I(sqrt(a[0])[0],sqrt(a[1])[1]),k=sqI(div(I(q(2)),pi)),r2=sqrt(q(2)),att=div(I(q(1,2)),r2),PhiAbs=imul(k,alternating(true,30)),expHalf=alternating(false,30);
// E|1-|Z|| = 2F(1)-1-k+2k exp(-1/2)
const absMean=add(sub(sub(imul(I(q(2)),PhiAbs),I(q(1))),k),imul(I(q(2)),imul(k,expHalf)));
const linear=sub(sub(imul(I(q(2)),absMean),r2),k),quad=add(imul(I(q(3)),r2),imul(I(q(4)),k)),gamma=I(q(1,50)),improve=sub(I(q(0)),add(imul(gamma,linear),imul(imul(gamma,gamma),quad))),upper=sub(att,improve);
assert(k[0].cmp(q(3,4))>0&&linear[1].cmp(q(-3,4))<0&&quad[1].cmp(q(17,2))<0&&improve[0].cmp(q(29,2500))>0);
function out(a,n=12){let d=10n**BigInt(n),l=floor(a[0].mul(q(d))),u=floor(a[1].mul(q(d)))+1n;return [q(l,d).toString(),q(u,d).toString()]}
const R={sites:P.map(p=>p.map(String)),normals:m.map(p=>p.map(String)),rays:ray.map(p=>p.map(String)),bis,nav,grid,mins,primitive,envelope,k:out(k),absMean:out(absMean),fixedGlobal:out(att),linear:out(linear),quad:out(quad),gamma:"1/50",improvementLower:out(improve),upperBound:out(upper)};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("phaseGlobalDriftResult",R);text(R)}
