const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function q(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>{let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0},f=a=>Number(a[0])/Number(a[1]),st=a=>a.map(String);
const chk=(c,s)=>{if(!c)throw Error(s)};
function expBounds(x,N=100){if(cmp(x,q(0))<0){let [l,h]=expBounds(neg(x),N);return [div(q(1),h),div(q(1),l)]}chk(cmp(x,q(N+2))<0,'series convergence');let sum=q(1),term=q(1);for(let j=1;j<=N;j++){term=div(mul(term,x),q(j));sum=add(sum,term)}term=div(mul(term,x),q(N+1));let tail=div(term,sub(q(1),div(x,q(N+2))));return [sum,add(sum,tail)]}
function roundBounds(a,b,D=1000000000000n){chk(a[0]>=0n&&b[0]>=0n,'positive round');return [String(a[0]*D/a[1]),String((b[0]*D+b[1]-1n)/b[1]),String(D)]}

function acosAlt(a,N){let x=q(1,a),s=q(0),term=x;for(let j=0;j<N;j++){let v=div(term,q(2*j+1));s=j%2?sub(s,v):add(s,v);term=mul(term,sq(x))}let next=div(term,q(2*N+1));return N%2?[sub(s,next),s]:[s,add(s,next)]}
let [aL,aH]=acosAlt(5,24),[bL,bH]=acosAlt(239,24),piL=sub(mul(q(16),aL),mul(q(4),bH)),piH=sub(mul(q(16),aH),mul(q(4),bL));
const nL=q(25066,10000),nH=q(25067,10000);chk(cmp(sq(nL),mul(q(2),piL))<0&&cmp(sq(nH),mul(q(2),piH))>0,'sqrt 2pi bounds from exact Machin series');
function exBox(x,N,D=10n**70n){let l=D,h=D,L=D,H=D;const ceil=(n,d)=>(n+d-1n)/d;for(let j=1;j<=N;j++){let d=x[1]*BigInt(j);l=l*x[0]/d;h=ceil(h*x[0],d);L+=l;H+=h}let z=x[1]*BigInt(N+2);chk(z>x[0],'tail');h=ceil(h*x[0],x[1]*BigInt(N+1));H+=ceil(h*z,z-x[0]);return [q(L,D),q(H,D)]}
let out={machinArctanTermsPerSeries:24,exactThresholdIdentities:0,conditionalCurvatureSigns:[],millsCriticalBrackets:[],marginalYConvexityChecks:0};
const crit=h=>div(mul(q(2),sub(q(1),h)),sub(q(1),mul(q(2),h)));
function signForm(K,h){let A=sub(q(1),div(q(1),K)),B=sub(K,q(1)),raw=sub(sub(B,mul(q(2),A)),mul(q(2),mul(div(sq(B),K),h))),fact=mul(A,sub(sub(K,q(2)),mul(q(2),mul(B,h))));chk(cmp(raw,fact)===0,'threshold factor');out.exactThresholdIdentities++;return cmp(raw,q(0))}
for(let h of [q(1,4),q(1,10),q(1,100),q(1,1000),q(1,10n**30n)]){let K=crit(h),d=div(sub(K,q(2)),q(1000000));let signs=[signForm(sub(K,d),h),signForm(K,h),signForm(add(K,d),h)];chk(signs.join(',')==='-1,0,1','exact signs');out.conditionalCurvatureSigns.push({h:st(h),Kcritical:st(K),probeSigns:signs})}
for(let t of [1n,2n,4n,8n,16n,32n]){let X=q(t*t,2),[lE,hE]=exBox(X,Number(t*t*3n+100n)),phiL=div(q(1),mul(nH,hE)),phiH=div(q(1),mul(nL,lE)),lo=add(q(t),q(t,1n+t*t)),hi=add(q(t),q(1,t)),hL=mul(phiL,lo),hH=mul(phiH,hi);
 chk(cmp(hH,q(1,2))<0,'critical interval finite');
 let dL=sub(crit(hL),q(2)),dH=sub(crit(hH),q(2)),probeLow=add(q(2),div(dL,q(2))),probeHigh=add(q(2),mul(q(2),dH));
 chk(signForm(probeLow,hL)<0&&signForm(probeLow,hH)<0,'actual curvature negative below interval');chk(signForm(probeHigh,hL)>0&&signForm(probeHigh,hH)>0,'actual curvature positive above interval');
 // scaled critical increment: (κ_c−2)/(2t φ) = (h/(tφ))/(1−2h).
 let ratioL=div(add(q(1),q(1,1n+t*t)),sub(q(1),mul(q(2),hL))),ratioH=div(add(q(1),q(1,t*t)),sub(q(1),mul(q(2),hH)));
 // significant decimal enclosure of d using a sufficiently fine denominator, not a fake zero.
 let scaleDigits=Number(t*t)+12,D=10n**BigInt(scaleDigits);
 out.millsCriticalBrackets.push({sigma:st(q(1,t)),incrementScaledDecimalInterval:[String(dL[0]*D/dL[1]),String((dH[0]*D+dH[1]-1n)/dH[1]),scaleDigits],relativeTo2tPhi:roundBounds(ratioL,ratioH),actualCurvatureSignsOutsideBrackets:[-1,1]});
}
for(let K of [q(3,2),q(19999,10000),q(2),q(20001,10000),q(5,2)])for(let j=3;j<=17;j++){let s=q(1,1n<<BigInt(j)),y=mul(q(3),sq(s)),A=sub(q(1),div(q(1),K)),B=sub(K,q(1));for(let f of [div(q(1),sub(q(1),mul(A,y))),div(q(1),add(q(1),mul(B,y)))]){chk(cmp(f,mul(q(3),sq(s)))>0,'each exact y-second derivative positive');out.marginalYConvexityChecks++}}
console.log(JSON.stringify(out,null,2));