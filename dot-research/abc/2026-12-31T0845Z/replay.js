/* General-dimensional rational phase ripple and multiscale skew strata: exact controls. */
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


function fac(n){let x=1n;for(let i=2;i<=n;i++)x*=BigInt(i);return x}
function pow(x,n){let a=q(1);while(n--)a=a.mul(x);return a}
function floor(x){let z=x.a/x.b;return x.a<0n&&x.a%x.b?z-1n:z}
function cdfData(a){let W=a.reduce((s,x)=>s+x,0),P=a.reduce((s,x)=>s*BigInt(x),1n),r=a.length,subs=[];for(let mask=0;mask<(1<<r);mask++){let s=0,z=1;for(let i=0;i<r;i++)if(mask>>i&1){s+=a[i];z=-z}subs.push([s,z])}return {W,P,r,subs}}
function tail(D,t){let s=t.abs();if(s.mul(2).cmp(D.W)>=0)return q(0);let z=q(0),u=s.add(q(D.W,2));for(let [a,sign] of D.subs){let v=u.sub(a);if(v.a>0n)z=z.add(pow(v,D.r).mul(sign))}return q(1).sub(z.div(q(fac(D.r)*D.P)))}
function mean(D){let z=q(0),h=q(D.W,2);for(let [a,sign] of D.subs){let u=h.sub(a),v=q(D.W-a);if(v.a>0n)z=z.add(pow(v,D.r+1).mul(sign));if(u.a>0n)z=z.sub(pow(u,D.r+1).mul(sign))}return q(D.W).sub(z.mul(2).div(q(fac(D.r+1)*D.P)))}
let rng=123456789;function rand(n){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng%n}
let banks=0,ripples=0,kernels=0,lips=0,maxRatio=q(0);
for(let d=2;d<=6;d++)for(let b=0;b<22;b++){let a=b===0?[1]:Array.from({length:2+rand(d-1)},()=>1+rand(12));let gg=a.reduce((s,x)=>G(s,BigInt(x)),0n);a=a.map(x=>x/Number(gg));let D=cdfData(a),mu=mean(D),maxa=Math.max(...a),bound=q(1,3*maxa),prev=null;
for(let j=0;j<=24;j++){let rho=q(j,24),sum=q(0);for(let k=-Math.ceil(D.W/2)-1;k<=Math.ceil(D.W/2)+1;k++){sum=sum.add(tail(D,q(k).sub(rho)));kernels++}let err=sum.sub(mu).abs();assert(err.cmp(bound)<=0);if(err.div(bound).cmp(maxRatio)>0)maxRatio=err.div(bound);ripples++;if(prev){assert(sum.sub(prev).abs().cmp(q(D.W+2,maxa*24))<=0);lips++}prev=sum}banks++}
const id=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>q(i===j?1:0))),zero=n=>id(n).map(r=>r.map(()=>q(0))),trans=A=>A[0].map((_,i)=>A.map(r=>r[i])),mm=(A,B)=>A.map(r=>trans(B).map(c=>dot(r,c))),mv=(A,x)=>A.map(r=>dot(r,x)),addM=(A,B)=>A.map((r,i)=>r.map((x,j)=>x.add(B[i][j]))),scaleM=(A,t)=>A.map(r=>r.map(x=>x.mul(t))),subV=(a,b)=>a.map((x,i)=>x.sub(b[i])),eqM=(A,B)=>A.every((r,i)=>r.every((x,j)=>x.cmp(B[i][j])===0));
function inv(A){let n=A.length,M=A.map((r,i)=>[...r,...id(n)[i]]);for(let j=0;j<n;j++){let p=j;while(p<n&&!M[p][j].a)p++;assert(p<n);[M[p],M[j]]=[M[j],M[p]];let u=M[j][j];M[j]=M[j].map(x=>x.div(u));for(let i=0;i<n;i++)if(i!==j){let v=M[i][j];M[i]=M[i].map((x,k)=>x.sub(v.mul(M[j][k])))}}return M.map(r=>r.slice(n))}
function cayley(A,t){let E=id(A.length),B=scaleM(A,t.div(2));return mm(addM(E,B),inv(addM(E,scaleM(B,q(-1)))))}
function maxNorm(v){return v.reduce((s,x)=>x.abs().cmp(s)>0?x.abs():s,q(0))}
let strata=0,orthogonal=0,preserved=0,outside=0,extensions=0,errors=[];
for(let d=3;d<=7;d++)for(let r=1;r<=d-1;r++){let A=zero(d),B=zero(d);
for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)if(i<r){A[i][j]=q(((i+2)*(j+3))%5-2,3);A[j][i]=A[i][j].neg()}
for(let i=r;i+1<d;i+=2){B[i][i+1]=q(1);B[i+1][i]=q(-1)}
let V=Array.from({length:r},(_,j)=>Array.from({length:d},(_,i)=>q(i===j?1:i<j?((i+j)%3+1):0)));
for(let x of V)for(let y of V){assert(dot(mv(A,x),y).add(dot(x,mv(A,y))).a===0n);extensions++}
let W=Array.from({length:5},(_,j)=>Array.from({length:d},(_,i)=>q(i===r?1:((i+j)%3)-1)));
if(d-r>=2)assert(W.every(x=>maxNorm(mv(B,x)).a>0n));
for(let n of [10,100,1000]){let t=q(1,n),s=t.mul(t),T=mm(cayley(A,s),cayley(B,t));assert(eqM(mm(trans(T),T),id(d)));orthogonal++;let ep=q(0),eo=q(0);
for(let x of V){let ax=mv(A,x),y=subV(mv(T,x),x).map(z=>z.div(s)),err=maxNorm(subV(y,ax));assert(err.cmp(s.mul(100))<=0);ep=err.cmp(ep)>0?err:ep;preserved++}
if(d-r>=2)for(let x of W){let bx=mv(B,x),y=subV(mv(T,x),x).map(z=>z.div(t)),err=maxNorm(subV(y,bx));assert(err.cmp(t.mul(100))<=0);eo=err.cmp(eo)>0?err:eo;if(n===1000)assert(maxNorm(y).cmp(q(1,2))>0);outside++}
errors.push({d,r,n,preservedError:String(ep),outsideError:String(eo)})}
strata++}
const R={banks,ripples,kernels,lips,maxFractionOfRippleBound:String(maxRatio),strata,orthogonal,preserved,outside,extensions,errors:errors.map(x=>({d:x.d,r:x.r,n:x.n,preservedErrorBelow100sigma:true,outsideErrorBelow100sqrtSigma:true}))};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("phaseHigherDriftResult",R);text({...R,errors:"omitted verbose bank labels"})}
