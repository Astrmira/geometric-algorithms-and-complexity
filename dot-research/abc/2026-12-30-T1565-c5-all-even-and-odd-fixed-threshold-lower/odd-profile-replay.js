
const assert=(x,m)=>{if(!x)throw Error(m)};
function tri(W){
 let u=Array(W+2).fill(0),same=Array(W+2).fill(0),opposite=Array(W+2).fill(0),checks=0,spikes=[];
 for(let d=1;d<=W+1;d++)for(let p=0;p<3;p++){
  let a=p?W:0,b=(p+d)%3?W:0,dep=0,tie=0,L=Math.floor(W/d)+1;
  for(let h=-L;h<=d+L;h++){let q=((p+h)%3+3)%3,sg=d*h*(h-d)+d*((q?W:0)-a)-h*(b-a);if(sg<0)dep++;else if(!sg)tie++;checks++;}
  assert(tie===2,'triple tie');let r=dep+1;assert(r<=W+1,'rank support');u[r]++;
  let ss=a!==b&&d*d<W;if(ss)same[r]++;else opposite[r]++;
  if(ss&&d<=2)spikes.push({d,p,r});
 }
 let R0=Math.floor(2*Math.sqrt(W+1)/3)+1;
 for(let r=R0+1;r<=W+1;r++)assert(opposite[r]===3&&u[r]===3+same[r],'boundary flux identity W='+W+' r='+r);
 assert(u.slice(1).reduce((a,b)=>a+b,0)===3*(W+1),'deviation sum');
 if(W>=27&&W%12===3){assert(spikes.filter(e=>e.d===1&&e.r===W).length===2&&spikes.filter(e=>e.d===2&&e.r===(W-1)/2).length===2,'two spikes');}
 return {W,u,same,opposite,R0,checks,spikes}
}
function even(W,K){let s=Math.floor(Math.sqrt(W)),v=Array(K+1).fill(2);v[0]=0;for(let i=1;i<=Math.min(K,s);i++)v[i]--;for(let d=1;d<=s;d+=2){let r=2*Math.floor((W/d+1)/2);if(r<=K)v[r]+=2;}if(s%2&&s+1<=K)v[s+1]--;return v}
let out=[],cache={},checks=0;for(let W=3;W<=303;W+=6){let x=tri(W);out.push(x);checks+=x.checks;cache[W]=x;}
let pairs=[],arithmeticChecks=0;for(let h=2;h<=1000;h++){let B=12*h+3,Ws=h%2?[9*h+3]:[9*h+2,9*h+4],R2=6*h+1,R0=Math.floor(2*Math.sqrt(B+1)/3)+1;
 for(let A of Ws){let k=A+R2,R3=2*Math.floor((A/3+1)/2),s=Math.floor(Math.sqrt(A));assert(k%2===1&&B+R3===k&&R3-1>s&&R2>R0,'alignment and negative overlap');arithmeticChecks++;
  if(B<=303){let va=even(A,k-1),vb=cache[B].u.slice();while(vb.length<k)vb.push(3);let sum=0;for(let j=1;j<k;j++)sum+=va[j]*vb[k-j];assert(sum>=6*k+2,'odd convolution');pairs.push({h,A,B,k,R0,R2,R3,asymNumerator:sum});}
 }
}

console.log(JSON.stringify({out,checks,pairs,arithmeticChecks},null,2));
