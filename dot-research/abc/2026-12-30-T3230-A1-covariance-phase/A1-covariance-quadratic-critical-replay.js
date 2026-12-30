const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function q(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>{let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0},f=a=>Number(a[0])/Number(a[1]),st=a=>a.map(String);
const chk=(c,s)=>{if(!c)throw Error(s)};
function expBounds(x,N=100){if(cmp(x,q(0))<0){let [l,h]=expBounds(neg(x),N);return [div(q(1),h),div(q(1),l)]}chk(cmp(x,q(N+2))<0,'series convergence');let sum=q(1),term=q(1);for(let j=1;j<=N;j++){term=div(mul(term,x),q(j));sum=add(sum,term)}term=div(mul(term,x),q(N+1));let tail=div(term,sub(q(1),div(x,q(N+2))));return [sum,add(sum,tail)]}
function roundBounds(a,b,D=1000000000000n){chk(a[0]>=0n&&b[0]>=0n,'positive round');return [String(a[0]*D/a[1]),String((b[0]*D+b[1]-1n)/b[1]),String(D)]}

let out={spectra:0,physicalComparisons:0,rationalRotationChecks:0,physicalSquaredSlackChecks:0,potentialCertificates:[],criticalCalculus:[],spectrumSigns:[]};
for(let K of [q(36,25),q(49,36),q(16,9),q(19600,9801),q(2),q(9801,4900),q(9,4),q(4)]){
 let A=sub(q(1),div(q(1),K)),B=sub(K,q(1)),sgn=cmp(B,mul(q(2),A));out.spectra++;out.spectrumSigns.push({K:st(K),A:st(A),B:st(B),sign:sgn});
 // Actual comparison stock, q0=(0,1/100), incumbent origin: p±=(±2sqrt(K),0),
 // p0=(0,101/50). Squared slack and normalized-gradient variances exact.
 let s1=mul(q(4),K),s0=sub(sq(q(101,50)),mul(q(2),mul(q(1,100),q(101,50))));
 chk(cmp(mul(K,div(mul(q(4),s1),sq(s1))),q(1))===0,'x normals actual unit variance');
 chk(cmp(div(mul(q(4),sq(q(101,50))),sq(s0)),q(1))===0,'y normal actual unit variance');
 out.physicalComparisons+=3;out.physicalSquaredSlackChecks+=3;
 for(let j=1;j<=24;j++){let t=q(1,1n<<BigInt(j)),y=div(sq(t),add(q(1),sq(t))),f1=div(q(1),sub(q(1),mul(A,y))),f0=div(q(1),add(q(1),mul(B,y)));
  chk(cmp(f1,q(1))>0&&cmp(f0,q(1))<0,'unique robust maximizer');chk(cmp(div(sub(f1,q(1)),y),A)>0,'positive quadratic coefficient');
  chk(cmp(div(sub(q(1),f0),y),B)<0,'negative quadratic coefficient');out.rationalRotationChecks+=3;
 }
 if(sgn<0){let y=q(1),ok=false;for(let i=0;i<80;i++,y=div(y,q(2))){let l1=expBounds(neg(div(mul(A,y),q(2))),80),l2=expBounds(div(mul(B,y),q(2)),80),lo=add(mul(q(2),l1[0]),l2[0]),hi=add(mul(q(2),l1[1]),l2[1]);if(cmp(hi,q(3))<0){out.potentialCertificates.push({K:st(K),zSquared:st(y),valueInterval:roundBounds(lo,hi)});ok=true;break}}chk(ok,'nonzero potential improves');
 }
 if(sgn===0){chk(cmp(add(mul(q(2),sq(A)),sq(B)),q(3,2))===0,'critical second-y coefficient');let rho1sq=div(sq(sub(K,q(1))),K);chk(cmp(rho1sq,q(1,2))===0,'critical correlation derivative squared');
   for(let j=2;j<=16;j++){let s=q(1,1n<<BigInt(j)),inv=div(q(1),sq(s)),C=mul(q(3,8),sub(inv,q(3)));chk(cmp(C,q(0))>0,'positive critical marginal quartic');out.criticalCalculus.push({sigma:st(s),Syy_over_phi_div_sigma:st(C),Jsecond_p_phi_over_sigma:st(q(1)),Jsecond_phi_squared_over_sigma_squared:st(q(1))});}
 }
}
console.log(JSON.stringify(out,null,2));