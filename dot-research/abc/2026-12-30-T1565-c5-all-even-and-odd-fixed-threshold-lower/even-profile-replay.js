
const assert=(x,m)=>{if(!x)throw Error(m)};
function closed(W,K=W){
 let s=Math.floor(Math.sqrt(W)),v=Array(K+1).fill(2);v[0]=0;
 for(let r=1;r<=Math.min(s,K);r++)v[r]--;
 for(let d=1;d<=s;d+=2){let r=2*Math.floor((W/d+1)/2);if(r<=K)v[r]+=2;}
 if(s%2&&s+1<=K)v[s+1]--;
 return v;
}
function direct(W){
 let v=Array(W+1).fill(0),checks=0;for(let p=0;p<2;p++)for(let d=1;d<=W;d++){
  let q=(p+d)%2,rank=1,ties=0,B=Math.floor(W/d)+1;
  for(let h=-B;h<=d+B;h++){let z=d*h*(h-d)+W*(d*(((p+h)%2+2)%2-p)-h*(q-p));if(z<0)rank++;else if(!z)ties++;checks++;}
  assert(ties===2,'triple tie');assert(rank<=W,'rank overflow');v[rank]++;
 }
 return {v,checks}
}
function pairs(k){if(k===20)return [14,16];let h=Math.floor(k/8),r=k%8;return r===0?[6*h,6*h]:r===2?[6*h+2,6*h+2]:r===4?[6*h+2,6*h+4]:[6*h+4,6*h+4];}
let out=[],checks=0;for(let W=2;W<=200;W+=2){let a=closed(W),b=direct(W);assert(JSON.stringify(a)===JSON.stringify(b.v),'profile disagreement W='+W);checks+=b.checks;out.push({W,v2:a,checks:b.checks});}
let pairsOut=[];for(let k=20;k<=1000;k+=2){let [A,B]=pairs(k),a=closed(A,k-1),b=closed(B,k-1),R=w=>2*Math.floor((w/3+1)/2);assert(A+R(B)===k&&B+R(A)===k,'peak alignment');assert(k-A>Math.floor(Math.sqrt(B))&&k-B>Math.floor(Math.sqrt(A)),'no neg/positive overlap');let s=0;for(let j=1;j<k;j++)s+=a[j]*b[k-j];assert(s>=4*k+(k===20?2:4),'convolution lower');pairsOut.push({k,A,B,rank3A:R(A),rank3B:R(B),asymNumerator:s});}

console.log(JSON.stringify({checks,out,pairsOut},null,2));
