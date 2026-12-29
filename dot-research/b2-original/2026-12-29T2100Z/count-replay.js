'use strict';
const chk=(x,s)=>{if(!x)throw Error(s);};
function factorials(n){let F=[1n];for(let i=1;i<=n;i++)F.push(F[i-1]*BigInt(i));return F;}
function C(F,n,k){if(k<0||k>n)return 0n;return F[n]/(F[k]*F[n-k]);}
function gcd(a,b){a=a<0n?-a:a;while(b){let t=a%b;a=b;b=t}return a;}
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);let g=gcd(a,b);return[a/g,b/g];}
function add(a,b){return Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);}
function div(a,b){return Q(a[0]*b[1],a[1]*b[0]);}
function approx(a){if(a[0]===0n)return 0;let x=a[0].toString(),y=a[1].toString(),p=x.slice(0,16),q=y.slice(0,16);return Number(p)/Number(q)*10**(x.length-y.length-p.length+q.length);}
function slotPolynomial(m,s){
 let N=3*m,marked=3*s,P=new Map([[0,1n]]);
 for(let r=0;r<N;r++){
   let A=r<marked,NP=new Map();
   for(let[k,v]of P){let j=Math.floor(k/(N+1)),D=k%(N+1);
    for(let u=0;u<3;u++){if(j+u>marked)continue;let d=(A?(u%2===0):(u===1))?1:0;
      let key=(j+u)*(N+1)+D+d;NP.set(key,(NP.get(key)||0n)+v*BigInt(u===1?2:1));}
   }
   P=NP;
 }
 return Array.from({length:N+1},(_,d)=>P.get(marked*(N+1)+d)||0n);
}
function literal(m,s){
 let N=3*m,marked=3*s,n=6*m,h=Array(N+1).fill(0n),total=0,maxDist=0,counts=Array(N).fill(0);
 function rec(i,k){if(k===marked){let d=0,flips=0,a=0;for(let r=0;r<N;r++){let j=counts[r],A=r<marked;if(A){if(j%2===0)d++;if(j===0)a++;flips+=Math.abs(j-1);}else{if(j===1)d++;flips+=j;}}chk(flips===2*a&&flips<=2*d,'exact canonical slot Hamming repair');chk(d%2===0,'balanced parity');h[d]++;total++;maxDist=Math.max(maxDist,flips);return;}for(let p=i;p<=n-(marked-k);p++){counts[p>>1]++;rec(p+1,k+1);counts[p>>1]--;}}
 rec(0,0);
 let P=slotPolynomial(m,s),F=factorials(n);chk(P.every((v,i)=>v===h[i]),'literal poly coefficients');chk(h[0]===2n**BigInt(marked)&&BigInt(total)===C(F,n,marked),'exact base slots');return{m,s,total,nonzero:h.map((n,d)=>[d,n.toString()]).filter(x=>x[1]!=="0"),maxDist};
}
const slots=[];for(let m=1;m<=3;m++)for(let s=0;s<=m;s++)slots.push(literal(m,s));
function exactExpect(m){let F=factorials(6*m),sum=Q(0),first=Q(0);
 for(let s=1;s<=m;s++){let x=Q(C(F,m,s)*C(F,2*m,s)*2n**BigInt(3*s),C(F,6*m,3*s));if(s===1)first=x;sum=add(sum,x);}
 chk(first[0]*C(F,6*m,3)===first[1]*16n*BigInt(m)**2n,'exact single-trade expectation');
 return{m,expect:approx(sum),single:approx(first),scaled:approx(Q(sum[0]*BigInt(m),sum[1])),tail:approx(add(sum,Q(-first[0],first[1])))};
}
const expectations=[1,2,3,6,10,30,60,100,300].map(exactExpect);
// Exact finite count of cycle expectations in the coloured configuration model.
function fall(n,k){if(k>n)return 0n;let x=1n;for(let i=0;i<k;i++)x*=BigInt(n-i);return x;}
function expectedCycles(m,l){
 let z=Q(0),spectrum=0n;
 for(let mask=0;mask<2**l;mask++){
  let ok=true,a=0;for(let i=0;i<l;i++)if(mask&(1<<i)){a++;if(mask&(1<<((i+1)%l)))ok=false;}
  if(!ok)continue;let b=l-a;spectrum+=4n**BigInt(a)*2n**BigInt(b);
  if(2*a>3*m||2*b>6*m)continue;
  let num=fall(m,a)*fall(2*m,b)*fall(3*m,l)*12n**BigInt(l),den=BigInt(2*l)*fall(3*m,2*a)*fall(6*m,2*b);
  if(den)z=add(z,Q(num,den));
 }
 chk(spectrum===4n**BigInt(l)+(-2n)**BigInt(l),'transfer-matrix word spectrum');return z;
}
function* perms(a){if(!a.length){yield[];return;}for(let i=0;i<a.length;i++)for(let q of perms(a.filter((x,j)=>i!==j)))yield[a[i],...q];}
function cyclesByMultiplicity(M,l){
 let N=M.length,total=0;
 if(l===1){for(let row of M)for(let v of row)total+=v*(v-1)/2;return total;}
 let all=[...Array(N).keys()];
 for(let V of perms(all))for(let R of perms(all)){
   let prod=1;for(let i=0;i<l;i++)prod*=M[V[i]][R[i]]*M[V[(i+1)%l]][R[i]];
   total+=prod;
 }
 // permutations of unused vertices multiply count by ((N-l)!)^2
 let f=1;for(let i=2;i<=N-l;i++)f*=i;chk(total%(2*l*f*f)===0,'literal cycle normalization');
 return total/(2*l*f*f);
}
let cycleTotals=[0n,0n,0n],matchCount=0;
for(let A of perms([0,1,2]))for(let B of perms([0,1,2,3,4,5])){
 let M=Array.from({length:3},()=>[0,0,0]);
 for(let r=0;r<3;r++){M[0][r]++;M[1+Math.floor(B[2*r]/3)][r]++;M[1+Math.floor(B[2*r+1]/3)][r]++;}
 for(let l=1;l<=3;l++)cycleTotals[l-1]+=BigInt(cyclesByMultiplicity(M,l));matchCount++;
}
chk(matchCount===4320,'all m=1 colored matchings');
let cycleSmall=[];for(let l=1;l<=3;l++){let x=expectedCycles(1,l),y=Q(cycleTotals[l-1],BigInt(matchCount));chk(x[0]===y[0]&&x[1]===y[1],'literal finite matching cycle expectation');cycleSmall.push({l,cycleTotal:String(cycleTotals[l-1]),expected:x.map(String)});}
let spectral=[];for(let l=1;l<=12;l++){let e=expectedCycles(100,l);spectral.push({l,m:100,finiteExpectation:approx(e),limit:approx(Q(4n**BigInt(l)+(-2n)**BigInt(l),BigInt(2*l)))});}
const data={slots,expectations,cycleSmall,matchCount,spectral};
if(typeof console!=='undefined')console.log(JSON.stringify(data));data;