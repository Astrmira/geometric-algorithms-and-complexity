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

function fact(n){let x=1n;while(n>1)x*=BigInt(n--);return x}function pow(x,n){let y=q(1);while(n--)y=y.mul(x);return y}
function tail(A,s){A=A.filter(x=>x.a>0n);let h=sum(A).div(2).sub(s.abs());if(h.a<=0n)return q(0);if(A.length===1)return h.div(A[0]);let v=q(0);for(let S=0;S<4;S++){let x=h,k=0;for(let i=0;i<2;i++)if(S>>i&1){x=x.sub(A[i]);k++}if(x.a>0n)v=v.add(x.mul(x).mul(k%2?-1:1))}return v.div(A[0].mul(A[1]).mul(2))}
function floor(x){let a=x.a/x.b;return x.a<0n&&x.a%x.b?a-1n:a}
function axis(t){let r=t.sub(q(floor(t))),d=r.cmp(q(1,2))<=0?r:q(1).sub(r);return q(1,2).sub(d)}
function integral(phase,g){if(!g.a)return axis(phase).mul(2);let pts=[q(-1),q(1)],lo=phase.sub(g),hi=phase.add(g);for(let z=2n*floor(lo)-3n;z<=2n*floor(hi)+3n;z++){let y=phase.sub(q(z,2)).div(g);if(y.cmp(-1)>0&&y.cmp(1)<0)pts.push(y)}pts.sort((a,b)=>a.cmp(b));let s=q(0);for(let i=0;i<pts.length-1;i++)s=s.add(axis(phase.sub(g.mul(pts[i]))).add(axis(phase.sub(g.mul(pts[i+1])))).mul(pts[i+1].sub(pts[i])).div(2));return s}
function control(N,g,rho){let sig=q(1,N),tilt=sig.mul(g),v=q(0),ties=0,centers=0;
 for(let j=-N;j<N;j++){let z=tilt.mul(j).sub(rho),k0=floor(z.neg());for(let k=k0-2n;k<=k0+3n;k++){let s=z.add(q(k)),w=tail([q(1),tilt.abs()],s);if(w.a){v=v.add(w);centers++}if(!s.a)ties++}}let val=v.mul(sig),lim=integral(rho,g),err=val.sub(lim).abs();assert(err.cmp(sig.mul(q(4).add(g.mul(4))))<=0);if(!g.a)assert(!err.a);return{N,gamma:String(g),rho:String(rho),value:String(val),limit:String(lim),error:String(err),ties,centers}}
let R={fixed:[],growing:[]};for(let N of [10,100,500])for(let g of [q(0),q(1,8),q(1,2),q(1),q(3,2),q(5,2)])for(let rho of [q(0),q(1,4),q(1,2)])R.fixed.push(control(N,g,rho));for(let k of [5,10,20,50,100])for(let rho of [q(0),q(1,2)]){let a=control(k*k,q(k),rho);assert(a.limit==="1/2");R.growing.push(a)}
R.totals={banks:R.fixed.length+R.growing.length,centers:[...R.fixed,...R.growing].reduce((a,r)=>a+r.centers,0),ties:[...R.fixed,...R.growing].reduce((a,r)=>a+r.ties,0)};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("nearPhaseResult",R);text({totals:R.totals,last:R.growing.slice(-2)})}
