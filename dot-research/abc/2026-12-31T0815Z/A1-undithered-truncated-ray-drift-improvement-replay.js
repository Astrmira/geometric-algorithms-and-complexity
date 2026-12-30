/* Literal strict three-site nearest-terminal half-ray rotation drift; exact and rigorous interval arithmetic. */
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

const P=[[q(1),q(-7)],[q(7),q(1)],[q(-1),q(7)]], m=[[q(3),q(4)],[q(-4),q(3)],[q(-1),q(7)]];
const J=a=>[a[1].neg(),a[0]],ray=[mul(J(m[0]),q(-1)),mul(J(m[1]),q(-1)),J(m[2])],r=[1,1,-1],pair=[[0,1],[1,2],[0,2]];
assert(P.every(p=>norm(p).cmp(50)===0));
let bis=0,nav=0;
for(let i=0;i<3;i++){assert(m[i].every((x,j)=>P[pair[i][1]][j].sub(P[pair[i][0]][j]).cmp(x.mul(2))===0));assert(dot(m[i],ray[i]).a===0n&&norm(ray[i]).cmp(norm(m[i]))===0);for(let j=0;j<3;j++){let d=dot(ray[i],P[j]).cmp(dot(ray[i],P[pair[i][0]]));assert(pair[i].includes(j)?d===0:d<0);bis++;if(i!==j){assert(norm(P[i].map((x,k)=>x.sub(P[j][k]))).a>0n);nav++}}}
assert([0,1].every(j=>sum(m.map((p,i)=>p[j].mul(r[i]))).a===0n));
assert(r.reduce((a,b)=>a+b,0)%2!==0);
function atanInv(n,N){let t=q(0);for(let i=0;i<N;i++){let v=q(i%2?-1:1,BigInt(2*i+1)*BigInt(n)**BigInt(2*i+1));t=t.add(v)}let z=q(N%2?-1:1,BigInt(2*N+1)*BigInt(n)**BigInt(2*N+1));return z.a<0n?I(t.add(z),t):I(t,t.add(z))}
const pi=sub(imul(I(q(16)),atanInv(5,50)),imul(I(q(4)),atanInv(239,20)));
const isqrtI=a=>I(sqrt(a[0])[0],sqrt(a[1])[1]),k=isqrtI(div(I(q(2)),pi)),rt2=sqrt(q(2)),S0=add(I(q(40)),imul(I(q(35)),rt2)),c=[I(q(1,20)),I(q(1,20)),div(I(q(1,35)),rt2)];
const e=[div(I(q(10)),S0),div(I(q(10)),S0),div(imul(I(q(-35,2)),rt2),S0)];
assert(e.every(x=>x[0].cmp(q(-1,2))>0&&x[1].cmp(q(1,2))<0));
const gap=div(I(q(1,4)),S0),coeff=div(imul(imul(I(q(5)),add(I(q(2)),rt2)),k),S0),D=add(I(q(5,2)),imul(I(q(5,7)),rt2)),gamma=I(q(1,50));
const improvement=sub(imul(gamma,coeff),imul(imul(gamma,gamma),D)),newUpper=sub(gap,improvement);
assert(improvement[0].a>0n&&newUpper[0].a>0n);
const h=[imul(I(q(5)),k),imul(I(q(5)),k),imul(I(q(-5)),imul(rt2,k))];
let derivative=I(q(0)),s2=I(q(0));for(let i=0;i<3;i++){assert(dot(m[i],J(ray[i])).cmp(i===2?norm(m[i]).neg():norm(m[i]))===0);derivative=add(derivative,imul(I(q(2)),imul(imul(c[i],e[i]),h[i])));s2=add(s2,imul(c[i],I(norm(m[i]))))}
assert(derivative[0].cmp(coeff[1])<=0&&derivative[1].cmp(coeff[0])>=0&&s2[0].cmp(D[1])<=0&&s2[1].cmp(D[0])>=0);
function floor(x){let z=x.a/x.b;return x.a<0n&&x.a%x.b?z-1n:z}
function centered(t){return t.sub(q(floor(t))).sub(q(1,2))}
let grid=0;for(let x=0;x<100;x++)for(let y=0;y<100;y++){let t=[q(x,100),q(y,100)],v=I(q(0));for(let i=0;i<3;i++){let a=centered(dot(m[i],t));v=add(v,imul(c[i],I(a.mul(a))));}assert(v[0].cmp(gap[1])>0);grid++}
// Independent rational physical cell polygons: compare the normal tail-sum to the exact projection Bernoulli coefficient.
const square=[[q(-1,2),q(-1,2)],[q(1,2),q(-1,2)],[q(1,2),q(1,2)],[q(-1,2),q(1,2)]];
function clipArea(n,t){let out=[];for(let i=0;i<square.length;i++){let a=square[i],b=square[(i+1)%square.length],u=dot(n,a).sub(t),v=dot(n,b).sub(t);if(u.a>=0n)out.push(a);if((u.a>=0n)!==(v.a>=0n)){let s=u.div(u.sub(v));out.push(a.map((x,j)=>x.add(b[j].sub(x).mul(s))))}}let A=q(0);for(let i=0;i<out.length;i++){let a=out[i],b=out[(i+1)%out.length];A=A.add(a[0].mul(b[1]).sub(a[1].mul(b[0])))}return A.abs().div(2)}
let cells=0,phaseChecks=0;for(let n of m){let [a,b]=n.map(x=>x.abs()).sort((x,y)=>y.cmp(x));const vmean=a.div(4).add(b.mul(b).div(a.mul(12)));for(let k=0;k<151;k++){let rho=q(k,151),v=q(0);for(let j=-8;j<=8;j++){v=v.add(clipArea(n,q(j).sub(rho).abs()));cells++}let x=centered(rho),want=vmean.add(x.mul(x).sub(q(1,12)).div(a));assert(v.cmp(want)===0);phaseChecks++}}
function out(a,n=12){let d=10n**BigInt(n),l=floor(a[0].mul(q(d))),u=floor(a[1].mul(q(d)))+1n;return [q(l,d).toString(),q(u,d).toString()]}
const R={sites:P.map(p=>p.map(String)),normals:m.map(p=>p.map(String)),ray:ray.map(p=>p.map(String)),bis,nav,grid,cells,phaseChecks,e:e.map(x=>out(x)),gap:out(gap),coefficient:out(coeff),quadratic:out(D),gamma:"1/50",improvementLowerInterval:out(improvement),driftUpperExcess:out(newUpper),derivative:out(derivative)};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("phaseRayResult",R);text(R)}
