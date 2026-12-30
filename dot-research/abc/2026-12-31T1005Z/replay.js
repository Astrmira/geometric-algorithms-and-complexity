const assert=require('node:assert/strict');
const q=7,ans=Array(11).fill(Infinity),ans2=Array(11).fill(Infinity),
 cases=Array(11).fill(0),mins=Array.from({length:11},()=>[]);
function bounds(a,b,c,t){
 let s=a+b+c,P=s<3?s*(s-1)/2:3*s-6,B=s<3?s*(s-1)/2:2*s-4;
 return [Math.max(0,a*b+a*c+b*c-t-P),
 Math.max(0,a*(b+c)-t-B),Math.max(0,b*(a+c)-t-B),Math.max(0,c*(a+b)-t-B)];
}
function loss(a,b,c,t){
 let [D,dA,dB,dC]=bounds(a,b,c,t);
 return Math.max(0,Math.ceil(D/2),D-t,dA,dB,dC);
}
// Independently force the simultaneous cut/edge losses by counts
// x missing full triples, i,j,k missing AB,AC,BC split requests.
function loss2(a,b,c,t){
 let [D,dA,dB,dC]=bounds(a,b,c,t),best=Infinity;
 for(let x=0;x<=t;x++)for(let i=0;i<=a*b-t;i++)for(let j=0;j<=a*c-t;j++){
   if(x+i+j<dA)continue;
   let k=Math.max(0,D-2*x-i-j,dB-x-i,dC-x-j);
   if(k<=b*c-t)best=Math.min(best,x+i+j+k);
 }
 return best;
}
for(let a=0;a<=q;a++)for(let b=0;b<=a;b++)for(let c=0;c<=b;c++){
 let s=a+b+c;if(s>10)continue;
 let m=q*q-q*s+a*b+a*c+b*c;
 for(let t=0;t<=b*c;t++){
  let u=m-t;if(u<0||u>Math.min((q-a)*(q-b),(q-a)*(q-c),(q-b)*(q-c)))continue;
  cases[s]++;
  let d=loss(a,b,c,t)+loss(q-a,q-b,q-c,u),
    d2=loss2(a,b,c,t)+loss2(q-a,q-b,q-c,u);
  assert(d2>=d);
  if(d<ans[s]){ans[s]=d;mins[s]=[]}
  if(d==ans[s])mins[s].push([a,b,c,t,u]);
  ans2[s]=Math.min(ans2[s],d2);
 }
}
assert.equal(cases.reduce((a,b)=>a+b,0),147);
assert.deepEqual(ans,[21,19,17,15,13,11,9,8,7,6,6]);
assert.deepEqual(ans,ans2);
console.log(JSON.stringify({cases,ans,ans2,mins},null,2));
