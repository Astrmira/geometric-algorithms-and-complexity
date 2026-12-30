
const assert=(x,m)=>{if(!x)throw Error(m)},mod=(x,n)=>(x%n+n)%n;
function find(k){
 assert(k>=4096&&k%2===1,'threshold');
 let lo=Math.floor(Math.sqrt(169*k/625));while(625*lo*lo<169*k)lo++;if(lo%2===0)lo++;
 let alpha=mod((k-5)/2,4),tested=0;
 for(let e=lo;625*e*e<=256*k;e+=2){assert(625*e*e>=169*k,'e interval');let den=2*(2*e-1),a=Math.floor(k/den);
  for(let u=a-1;u<=a+2;u++){for(let sig of [-1,1]){tested++;if(mod(u,4)!==mod(alpha+(sig===1?1:0),4))continue;if(Math.abs((2*e-1)*u-(k+sig)/2)>=e)continue;
    let A=(k+sig)/2+u,S=k-A,W=2*S+sig,R=2*Math.floor((A+e)/(2*e)),t=Math.floor(W/2),R2=t+(t%4===2?1:0);
    assert(A%2===0&&W%2===1&&A>e*e&&W>29&&[1,2].includes(t%4)&&R===2*u&&R2===S&&W+R===k&&A+S===k,'alignment');
    assert((R-1)**2>A&&R>1&&(S-1)**2>4*(W+5)&&S>1,'negative support separation');return {k,e,u,sig,A,W,R,S,tested};
  }}
 }
 throw Error('no constructive hit k='+k)
}
let tests=0,out=[],seen=new Set,checks=0;function run(k,keep=false){if(seen.has(k))return;seen.add(k);let r=find(k);tests++;checks+=r.tested;if(keep)out.push(r);}
for(let k=4097;k<=50001;k+=2)run(k,k<=4117||k>=49981);
for(let m=1;m<=100;m++)for(let sig of [-1,1])run(810810*m+sig,m<=3);
let seed=123456789;for(let i=0;i<1000;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;let k=4097+2*(seed%499997951);run(k,i<10);}

let spikeChecks=0,spikeTests=0,spikeCases=[];
for(let k of [4097,4099,50001,810809]){
 let x=find(k),W=x.W,L=BigInt(10*(W+2)),C=[1n,L,L**2n,L**3n];if(W%4===3)C.reverse();let den=100n*BigInt(W+2)*L**3n,w=[C[0],C[1],BigInt(W)*den+C[2],BigInt(W)*den+C[3]],todo=[{den:1n,w:[0n,BigInt(x.A)],d:x.e,p:0,r:x.R,W:x.A},{den:1n,w:[0n,BigInt(x.A)],d:x.e,p:1,r:x.R,W:x.A}];
 for(let p=0;p<4;p++)todo.push({den,w,d:2,p,r:x.S,W:W+1});for(let p of [1,3])todo.push({den,w,d:1,p,r:W,W:W+1});
 for(let z of todo){let {den,w,d,p,r,W}=z,a=w[p],b=w[(p+d)%w.length],rank=1,ties=0,H=Math.floor(W/d)+2,D=BigInt(d);for(let h=-H;h<=d+H;h++){let q=((p+h)%w.length+w.length)%w.length,I=BigInt(h),sg=den*D*I*(I-D)+D*(w[q]-a)-I*(b-a);if(sg<0n)rank++;else if(!sg)ties++;spikeChecks++;}assert(ties===2&&rank===r,'direct variable spike mismatch');spikeTests++;}
 spikeCases.push(x);
}

console.log(JSON.stringify({tests,checks,out,spikeChecks,spikeTests,spikeCases},null,2));
