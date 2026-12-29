'use strict';
function gcd(a,b){a=a<0n?-a:a;while(b){let t=a%b;a=b;b=t}return a;}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const z=R(0),one=R(1),two=R(2);
const A=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),N=a=>R(-a[0],a[1]),S=(a,b)=>A(a,N(b)),M=(a,b)=>R(a[0]*b[0],a[1]*b[1]),D=(a,b)=>R(a[0]*b[1],a[1]*b[0]),pow=(a,k)=>R(a[0]**BigInt(k),a[1]**BigInt(k));
const C=(a,b)=>{let t=a[0]*b[1]-b[0]*a[1];return t>0n?1:t<0n?-1:0;};
const dot=(a,b)=>a.reduce((s,x,i)=>A(s,M(x,b[i])),z),scale=(a,r)=>a.map(x=>M(x,r)),add=(a,b)=>a.map((x,i)=>A(x,b[i])),sub=(a,b)=>a.map((x,i)=>S(x,b[i])),eq=(a,b)=>a.length===b.length&&a.every((x,i)=>C(x,b[i])===0),f=a=>a.map(String),vec=a=>a.map(x=>R(x)),num=a=>Number(a[0])/Number(a[1]);
function chk(v,s){if(!v)throw Error(s);}

function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x)return x;x=y;}}
const addI=(I,J)=>[A(I[0],J[0]),A(I[1],J[1])],negI=I=>[N(I[1]),N(I[0])],subI=(I,J)=>addI(I,negI(J));
function mulI(I,J){let a=[M(I[0],J[0]),M(I[0],J[1]),M(I[1],J[0]),M(I[1],J[1])].sort(C);return[a[0],a[3]];}
function asI(x){return[x,x]}
function logNear(y,m=32){
 chk(C(y,one)>=0&&C(y,two)<=0,'normalized log near');
 let t=D(S(y,one),A(y,one)),pn=t[0],pd=t[1],tn=pn*pn,td=pd*pd,S0=2n**110n,lo=0n,hi=0n;
 const ceil=(a,b)=>(a+b-1n)/b;
 for(let j=0;j<m;j++){let num=2n*pn*S0,den=pd*BigInt(2*j+1);lo+=num/den;hi+=ceil(num,den);pn*=tn;pd*=td;}
 // geometric upper bound for the positive remainder; no reduction or floating logs.
 hi+=ceil(2n*pn*td*S0,pd*BigInt(2*m+1)*(td-tn));
 return[R(lo,S0),R(hi,S0)];
}
const LN2=logNear(two),LN3=addI(logNear(R(3,2)),LN2);
function logI(x){chk(C(x,z)>0,'positive log');let y=x,k=0;while(C(y,one)<0){y=M(y,two);k--;}while(C(y,two)>0){y=D(y,two);k++;}return addI(logNear(y),mulI(asI(R(k)),LN2));}
function sqrtI(x,B=84){let den=2n**BigInt(B),p=isqrt(x[0]*den*den/x[1]);return[R(p,den),R(p+1n,den)];}
function phi(r){if(C(r,z)===0)return subI(mulI(asI(R(4,3)),LN2),LN3);
 let sq=sqrtI(A(one,M(R(24),r))),x=mulI(asI(R(1,16)),subI(asI(A(one,M(R(12),r))),sq)),q=[subI(asI(r),x),addI(asI(S(one,M(R(3,2),r))),x),x,subI(asI(D(r,two)),x)];
 let H=asI(z);for(let u of q){chk(C(u[0],z)>0&&C(u[1],one)<0,'prob interval');let lu=[logI(u[0])[0],logI(u[1])[1]];H=addI(H,negI(mulI(u,lu)));}
 return addI(addI(H,mulI(subI(addI(q[1],q[2]),asI(two)),LN3)),mulI(asI(R(4,3)),LN2));
}
function approx(x){if(x[0]===0n)return 0;let s=x[0]<0n?-1:1,a=(x[0]<0n?-x[0]:x[0]).toString(),b=x[1].toString(),pa=a.slice(0,15),pb=b.slice(0,15);return s*Number(pa)/Number(pb)*10**(a.length-b.length-pa.length+pb.length);}
function decimalEnclosure(I,places=18){
  const d=10n**BigInt(places);
  function floorScaled(r){const t=r[0]*d;return t>=0n?t/r[1]:-((-t+r[1]-1n)/r[1]);}
  function ceilScaled(r){return -floorScaled(N(r));}
  return {places,lowerInteger:String(floorScaled(I[0])),upperInteger:String(ceilScaled(I[1]))};
}
let logs=[];for(let r of [z,R(1,100),R(1,50),R(3,100),R(3199889,100000000),R(3199890,100000000),R(4,125),R(7,200),R(1,10)]){
 let v=phi(r);logs.push({r:f(r),decimalEnclosure:decimalEnclosure(v),neg:C(v[1],z)<0,pos:C(v[0],z)>0});}
chk(logs[4].neg&&logs[5].pos&&logs[3].neg&&logs[8].pos,'exact root bracket');
for(let[r,lo,hi] of [[R(3199889,100000000),R(-7,1000000000),R(-6,1000000000)],[R(319989,10000000),R(33,1000000000),R(34,1000000000)],[R(3,100),R(-814,100000),R(-813,100000)]]){
 const v=phi(r);chk(C(v[0],lo)>0&&C(v[1],hi)<0,'coarse rational enclosure');
}
const derivativeControl={zPositive:C(R(3n*17n**3n),R(7n**4n))>0,monotone:C(pow(R(17,20),3),M(R(27),M(pow(R(1,10),2),R(1,20))))>0};chk(derivativeControl.zPositive&&derivativeControl.monotone,'global derivative domains');
function factorials(N){let F=[1n];for(let n=1;n<=N;n++)F.push(F[n-1]*BigInt(n));return F;}
function choose(F,n,k){return F[n]/(F[k]*F[n-k]);}
function exactCount(N,delta){let F=factorials(3*N),lim=Number((BigInt(N)*delta[0])/delta[1]),total=z,types=0,minK=N,B=new Map(),po3=[1n];for(let i=1;i<=N;i++)po3.push(po3[i-1]*3n);
 for(let a=0;a<=lim;a++)for(let b=0;b+a<=lim;b++)for(let c=0;2*c+b<=a;c++){
  let d=N-a-b-c;if(d<0)continue;let S=d+2*b+3*c;if(S%3)continue;let k=S/3;if(k>N/3)continue;minK=Math.min(minK,k);
  let numer=F[N]/(F[a]*F[d]*F[b]*F[c])*po3[d+b];B.set(k,(B.get(k)??0n)+numer);types++;
 }
 for(let[k,num]of B)total=A(total,R(num*choose(F,N,k),choose(F,3*N,3*k)));
 return{N,delta:f(delta),types,minK,maxK:N/3,expectationApprox:approx(total),belowOne:C(total,one)<0,log10Approx:Math.log10(approx(total))};
}
function literalSmall(N,k){let counts=new Map(),total=0,nn=3*N,m=3*k,F=factorials(nn);
 function rec(a,i){if(a.length===m){let types=[0,0,0,0],occ=Array(N).fill(0);for(let x of a)occ[Math.floor(x/3)]++;for(let x of occ)types[x]++;let label=types.join(',');counts.set(label,(counts.get(label)??0)+1);total++;return;}for(let j=i;j<=nn-(m-a.length);j++){a.push(j);rec(a,j+1);a.pop();}}rec([],0);chk(BigInt(total)===choose(F,nn,m),'literal total slot subsets');
 for(let[key,c]of counts){let[a,b,e,d]=key.split(',').map(Number),theory=F[N]/(F[a]*F[b]*F[e]*F[d])*3n**BigInt(b+e);chk(BigInt(c)===theory,'literal row multiplicity');}
 return{N,k,slotSubsets:total,types:counts.size};
}
const data={logs,derivativeControl,counts:[3,6,9,12,30,60,90,120,180,300,600,900,1500].map(n=>exactCount(n,R(3,100))),literal:[literalSmall(3,0),literalSmall(3,1),literalSmall(6,0),literalSmall(6,1),literalSmall(6,2)]};
chk(data.counts.every(o=>o.belowOne),'all named finite expectations below one');
if(typeof console!=='undefined')console.log(JSON.stringify(data));data;