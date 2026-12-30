const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function q(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>{let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0},f=a=>Number(a[0])/Number(a[1]),st=a=>a.map(String);
const chk=(c,s)=>{if(!c)throw Error(s)};
function expBounds(x,N=100){if(cmp(x,q(0))<0){let [l,h]=expBounds(neg(x),N);return [div(q(1),h),div(q(1),l)]}chk(cmp(x,q(N+2))<0,'series convergence');let sum=q(1),term=q(1);for(let j=1;j<=N;j++){term=div(mul(term,x),q(j));sum=add(sum,term)}term=div(mul(term,x),q(N+1));let tail=div(term,sub(q(1),div(x,q(N+2))));return [sum,add(sum,tail)]}
function roundBounds(a,b,D=1000000000000n){chk(a[0]>=0n&&b[0]>=0n,'positive round');return [String(a[0]*D/a[1]),String((b[0]*D+b[1]-1n)/b[1]),String(D)]}

function expBox(x,N=140,D=10n**60n){chk(x[0]>=0n&&cmp(x,q(N+2))<0,'exp domain');let l=D,h=D,L=D,H=D;const ceil=(n,d)=>(n+d-1n)/d;for(let j=1;j<=N;j++){let d=x[1]*BigInt(j);l=l*x[0]/d;h=ceil(h*x[0],d);L+=l;H+=h}h=ceil(h*x[0],x[1]*BigInt(N+1));let num=x[1]*BigInt(N+2);H+=ceil(h*num,num-x[0]);return [q(L,D),q(H,D)]}
const G=q(36,25),B=q(3);
function vals(t){let D=add(q(1),sq(t)),N0=add(q(1),mul(q(4),sq(t))),N1=add(sub(q(1),mul(G,t)),mul(q(8,5),sq(t))),p0=mul(q(8),t),p1=add(neg(G),mul(q(16,5),t));let f0=div(D,N0),f1=div(D,N1),d0=mul(D,div(sub(mul(mul(q(2),t),N0),mul(D,p0)),sq(N0))),d1=mul(D,div(sub(mul(mul(q(2),t),N1),mul(D,p1)),sq(N1)));let cov=div(add(sub(q(3,5),mul(q(6,5),t)),mul(q(12,5),sq(t))),D),rho2=mul(sq(cov),mul(f0,f1));return {f0,f1,d0,d1,rho2}}
function approx(t,s){let d=1+t*t,n0=1+4*t*t,n1=1-1.44*t+1.6*t*t,f0=d/n0,f1=d/n1,d0=d*(2*t*n0-d*8*t)/(n0*n0),d1=d*(2*t*n1-d*(-1.44+3.2*t))/(n1*n1);return d0*d0*f1/(d1*d1*f0)*Math.exp((f1-f0)/(s*s))}
function bracket(s,target){let lo=0,hi=.01;chk(approx(hi,s)>target,'upper');for(let j=0;j<80;j++){let t=(lo+hi)/2;if(approx(t,s)<target)lo=t;else hi=t}return q(BigInt(Math.round((lo+hi)/2*2**48)),1n<<48n)}
let out={physicalComparisons:[],localRationalControls:0,finiteDerivativeSignBrackets:[],balanceConstants:{g:st(G),B:st(B),lambertConstant:st(div(sq(G),mul(q(4),B)))}};
const q0=[q(1,100),q(1,200)],U=[[q(0),q(1)],[q(-2,5),q(3,5)]],dot=(x,y)=>add(mul(x[0],y[0]),mul(x[1],y[1]));
for(let u of U){let a=div(add(q(2),mul(q(2),dot(q0,u))),dot(u,u)),p=u.map(x=>mul(a,x)),sl=sub(dot(p,p),mul(q(2),dot(q0,p))),normal=p.map(x=>div(mul(q(2),x),sl));chk(cmp(sl,mul(q(2),a))===0&&normal.every((x,i)=>cmp(x,u[i])===0),'true comparison');chk(cmp(add(mul(q(4),sq(u[0])),sq(u[1])),q(1))===0,'active margin');out.physicalComparisons.push({u:u.map(st),p:p.map(st),slack:st(sl)})}
for(let j=8;j<=24;j++)for(let sign of [-1n,1n]){let t=q(sign,1n<<BigInt(j)),a=vals(t);chk(cmp(a.f0,q(1))<0,'unique robust');chk(cmp(div(sub(a.f1,q(1)),t),q(0))>0,'linear direction');chk(cmp(a.d1,q(0))>0,'positive angular derivative');out.localRationalControls+=3}
for(let j=5;j<=15;j++){let sigma=q(1,1n<<BigInt(j)),s=f(sigma),rec={sigma:st(sigma)};
 for(let [name,target] of [['lower',.75],['upper',4/3]]){let t=bracket(s,target),a=vals(t);chk(cmp(t,q(0))>0&&cmp(t,q(1,100))<0,'local parameter');chk(cmp(a.f0,q(99,100))>=0&&cmp(a.f1,q(1))>=0&&cmp(a.rho2,q(25,64))<=0,'intersection bounds');chk(cmp(neg(a.d0),mul(q(5),t))>0&&cmp(a.d1,q(0))>0,'main derivative');
 let exponent=div(sub(a.f1,a.f0),sq(sigma)),prefix=div(mul(sq(a.d0),a.f1),mul(sq(a.d1),a.f0)),E=expBox(exponent),l=mul(prefix,E[0]),h=mul(prefix,E[1]);if(name==='lower')chk(cmp(h,q(81,100))<0,'negative main');else chk(cmp(l,q(121,100))>0,'positive main');
 // normalized J' ≤ 804 sigma exp(−1/(25 sigma²)). Use e^X ≥ X^12/12!.
 let X=div(q(1,25),sq(sigma)),term=q(1);for(let k=1;k<=12;k++)term=div(mul(term,X),q(k));chk(cmp(div(mul(q(804),sigma),term),div(t,q(4)))<0,'interaction derivative small');rec[name]={tanTheta:st(t),ratioSquaredInterval:roundBounds(l,h),certifiedActualDerivativeSign:name==='lower'?-1:1};
 }out.finiteDerivativeSignBrackets.push(rec)}
console.log(JSON.stringify(out,null,2));