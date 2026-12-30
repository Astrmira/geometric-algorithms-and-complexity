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

/* Rational phase-kernel polygon clipping, literal 3-site path cell measures,
   and exact Q(sqrt(2)) irrational-strip equidistribution controls. */
function fact(n){let x=1n;for(let i=2;i<=n;i++)x*=BigInt(i);return x}function pow(x,k){let y=q(1);while(k--)y=y.mul(x);return y}
function cdfTail(a,s){a=a.filter(x=>x.a>0n);let h=sum(a).div(2).sub(s.abs());if(h.a<=0n)return q(0);let n=a.length,v=q(0);for(let z=0;z<1<<n;z++){let t=h,k=0;for(let i=0;i<n;i++)if(z>>i&1){t=t.sub(a[i]);k++}if(t.a>0n)v=v.add(pow(t,n).mul(k%2?-1:1))}return v.div(a.reduce((s,x)=>s.mul(x),q(fact(n))))}
const vs=[[q(-1,2),q(-1,2)],[q(1,2),q(-1,2)],[q(1,2),q(1,2)],[q(-1,2),q(1,2)]];
function clip(m,t){let A=[];for(let i=0;i<4;i++){let p=vs[i],q0=vs[(i+1)%4],a=dot(m,p).sub(t),b=dot(m,q0).sub(t);if(a.a>=0n)A.push(p);if((a.a>=0n)!==(b.a>=0n)){let u=a.div(a.sub(b));A.push(p.map((x,j)=>x.add(u.mul(q0[j].sub(x)))))}}if(A.length<3)return q(0);let s=q(0);for(let i=0;i<A.length;i++){let p=A[i],r=A[(i+1)%A.length];s=s.add(p[0].mul(r[1]).sub(p[1].mul(r[0])))}return s.abs().div(2)}
let states=[],gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),clipChecks=0;
for(let a=1;a<=7;a++)for(let b=0;b<=7;b++)if(gcd(a,b)===1){let m=[q(a),q(b)],half=sum(m).div(2),K=a+b+2,pr=[];for(let z=0;z<26;z++){let phase=q(z,26),A=q(0);for(let j=-K;j<=K;j++){let t=q(j).sub(phase).abs(),v=cdfTail(m,t),c=clip(m,t);assert(v.cmp(c)===0);A=A.add(v);clipChecks++}pr.push(String(A))}states.push({m:[a,b],phasesUnnormalized:pr})}
let axis=states.find(s=>s.m[0]===1&&s.m[1]===0),diag=states.find(s=>s.m[0]===1&&s.m[1]===1);assert(axis.phasesUnnormalized[0]==="1/2"&&axis.phasesUnnormalized[13]==="0/1"&&diag.phasesUnnormalized[0]==="1/2"&&diag.phasesUnnormalized[13]==="1/4");
function max(a,b){return a.cmp(b)>=0?a:b}function min(a,b){return a.cmp(b)<=0?a:b}
function pathCell(k,half){let sig=half?q(2,2*k+1):q(1,k),T=[[q(0),q(0)],[q(0),q(0)]],N=0;
 for(let j=-4*k-10;j<=4*k+10;j++){let c=sig.mul(j),lo=max(q(-2),c.sub(sig.div(2))),hi=min(q(3),c.add(sig.div(2)));if(hi.cmp(lo)<=0)continue;N++;let Qs=c.cmp(1)>0?1:0;let len0=max(q(0),min(hi,q(1)).sub(lo)),len1=max(q(0),hi.sub(max(lo,q(1))));T[0][Qs]=T[0][Qs].add(len0);T[1][Qs]=T[1][Qs].add(len1)}
 let area=q(0);const f=(x,y)=>x===0?0:y===0?1:2;
 for(let x=0;x<2;x++)for(let xx=0;xx<2;xx++)for(let y=0;y<2;y++)for(let yy=0;yy<2;yy++)if(f(x,y)!==f(xx,yy))area=area.add(T[x][xx].mul(T[y][yy]));
 let expected=half?q(0):sig.div(2).mul(q(7).sub(sig.div(2)));assert(area.cmp(expected)===0);return{k,half,sigma:String(sig),cells1D:N,T:T.map(r=>r.map(String)),mismatchArea:String(area)}}
let paths=[];for(let k of [1,2,3,5,10,20,50,100])for(let h of [false,true])paths.push(pathCell(k,h));
// Exact quadratic field Q(sqrt(2)). The first coefficient is rational part.
const Z=(a=0,b=0)=>[new Q(a),new Q(b)],za=(x,y)=>Z(x[0].add(y[0]),x[1].add(y[1])),zs=(x,y)=>Z(x[0].sub(y[0]),x[1].sub(y[1])),zm=(x,y)=>Z(x[0].mul(y[0]).add(x[1].mul(y[1]).mul(2)),x[0].mul(y[1]).add(x[1].mul(y[0]))),zd=(x,y)=>{let den=y[0].mul(y[0]).sub(y[1].mul(y[1]).mul(2));return zm(x,Z(y[0].div(den),y[1].neg().div(den)))};
function zsign(x){let a=x[0].a,b=x[1].a;if(!a)return b>0n?1:b<0n?-1:0;if(!b||a*b>0n)return a>0n?1:-1;let c=x[0].mul(x[0]).cmp(x[1].mul(x[1]).mul(2));return a>0n?c:-c}
const zabs=x=>zsign(x)<0?Z(x[0].neg(),x[1].neg()):x,zcmp=(x,y)=>zsign(zs(x,y));
const rad=Z(q(1,2),q(1,2)),inner=Z(q(-1,2),q(1,2)),target=Z(0,q(7,24));
function wt(s){s=zabs(s);if(zcmp(s,rad)>=0)return Z();if(zcmp(s,inner)<=0)return zs(Z(q(1,2)),zd(s,Z(0,1)));let z=zs(rad,s);return zd(zm(z,z),Z(0,2))}
function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
let irrational=[];for(let N of [100,1000,10000])for(let phase of [q(0),q(1,7),q(1,2),q(6,7)]){let total=Z(),ties=0;for(let j=0;j<N;j++){let k0=Number(isqrt(2n*BigInt(j)*BigInt(j)));for(let k=-k0-3;k<=-k0+3;k++){let s=Z(q(k).sub(phase),j);if(!zsign(s))ties++;total=za(total,wt(s))}}let mean=zd(total,Z(N)),err=zabs(zs(mean,target)),bound=q(N===100?1:N===1000?1:1,N===100?50:N===1000?300:N===10000?3000:1);assert(zcmp(err,Z(bound))<0);assert(ties<=1);irrational.push({N,phase:String(phase),mean:mean.map(String),error:err.map(String),verifiedUpper:String(bound),ties})}
const R={rationalPhases:states,clipChecks,paths,irrational,irrationalTarget:target.map(String)};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("unditheredPhaseResult",R);text({rationalBanks:states.length,clipChecks,paths:paths.length,cells:paths.reduce((s,p)=>s+p.cells1D,0),irrational:irrational.length,irrationalTerms:irrational.reduce((s,r)=>s+7*r.N,0),ties:irrational.reduce((s,r)=>s+r.ties,0)})}
