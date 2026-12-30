
const assert=(x,m)=>{if(!x)throw Error(m)};
function quaternary(W,K){let L=BigInt(10*(W+2)),den=100n*BigInt(W+2)*L**3n,w=[1n,L,BigInt(W)*den+L**2n,BigInt(W)*den+L**3n],v=Array(K+1).fill(0),rows=[],checks=0,spikes=[];
 for(let d=1;d<=Math.max(K,W+1);d++)for(let p=0;p<4;p++){let a=w[p],b=w[(p+d)%4],D=BigInt(d),rank=1,ties=0;
  for(let h=-(W+2);h<=d+W+2;h++){let H=BigInt(h),q=((p+h)%4+4)%4,z=den*D*H*(H-D)+D*(w[q]-a)-H*(b-a);if(z<0n)rank++;else if(!z)ties++;checks++}
  assert(ties===2,'persistent tie');if(d>W+1)assert(rank===d,'large gap rank');else assert(rank<=W+1,'rank support');
  if(rank<=K)v[rank]++;if((d===1&&(p===1||p===3))||d===2)spikes.push({d,p,rank});rows.push({d,p,rank});
 }
 let R2=(W+1)/2,R0=Math.floor(2*Math.sqrt(W+5))+1;assert(R2>R0&&spikes.filter(x=>x.d===1&&x.rank===W).length===2&&spikes.filter(x=>x.d===2&&x.rank===R2).length===4,'spike rank');
 for(let r=R0+1;r<=Math.min(K,W+1);r++)assert(v[r]>=4,'negative high deviation');
 return {W,K,den:String(den),w:w.map(String),v,spikes,checks,R0,rows};
}
let out=[];for(let W=29;W<=205;W+=8)out.push(quaternary(W,W+1));let pairs=[];for(let j=3;j<=100;j++)for(let A of [6*j+2,6*j+4]){let W=8*j+5,k=A+(W+1)/2,s=Math.floor(Math.sqrt(A)),R3=2*Math.floor((A/3+1)/2);assert(k===W+R3&&k-(W+1)>s&&k-A>Math.floor(2*Math.sqrt(W+5))+1,'alignment');pairs.push({j,k,A,W,R3,R2:(W+1)/2});}

console.log(JSON.stringify({out,pairs},null,2));
