function replay(){
 function assert(v,m){if(!v)throw Error(m)}
 const pop=x=>{let z=0;while(x){x&=x-1;z++}return z};
 function rank(cols){const b=[];let r=0;for(let x of cols){while(x){let p=31-Math.clz32(x);if(b[p]!==undefined)x^=b[p];else{b[p]=x;r++;break}}}return r}
 function trits(v,d){let a=[];for(let i=0;i<d;i++){a.push(v%3);v=Math.floor(v/3)}return a}
 const mod3=x=>((x%3)+3)%3;
 let mixedCases=0,smallC=0,largeC=0,localFactors=0;
 for(let d=1;d<=4;d++){
  const N=1<<d,mons=[0,...Array.from({length:d},(_,i)=>1<<i)];
  for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)mons.push((1<<i)|(1<<j));
  const phases=Array.from({length:3**d},(_,c)=>{let a=trits(c,d),C=a.filter(x=>x).length;return {a,C,L:Array.from({length:N},(_,x)=>mod3(a.reduce((s,v,i)=>s+v*((x>>i)&1),0)))}});
  for(let z=0;z<(1<<mons.length);z++){
   const q=mons.filter((m,i)=>(z>>i)&1),adj=Array(d).fill(0);
   for(let m of q)if(pop(m)===2){let i=31-Math.clz32(m&-m),j=31-Math.clz32(m^(1<<i));adj[i]^=1<<j;adj[j]^=1<<i;}
   let R=rank(adj);assert(R%2===0,"polar rank");
   const vals=Array.from({length:N},(_,x)=>q.reduce((v,m)=>v^((x&m)===m?1:0),0));
   for(let {a,C,L} of phases){
    let A=[0,0,0];for(let x=0;x<N;x++)A[L[x]]+=vals[x]?-1:1;
    let u=BigInt(A[0]-A[2]),v=BigInt(A[1]-A[2]),norm=u*u-u*v+v*v,den=BigInt(N)*BigInt(N);
    if(C<=R/2){assert(norm*(2n**BigInt(R/2))<=den,"small-C bound");smallC++}
    else {assert(norm*(16n**BigInt(C))<=den*(15n**BigInt(C)),"large-C bound");largeC++}
    mixedCases++;
   }
  }
 }
 // Verify all local complex factors via signed Eisenstein integer norm.
 for(let h=0;h<2;h++)for(let b=0;b<2;b++)for(let c=0;c<3;c++){
  const A=[0,0,0];for(let x=0;x<2;x++)A[mod3(h?c*(2*x-1):0)]+=b&&x?-1:1;
  let u=A[0]-A[2],v=A[1]-A[2],norm=u*u-u*v+v*v;
  if(b&&(!h||!c))assert(norm===0,"support condition");
  if(h&&c)assert(norm<=3,"sqrt3/2 squared");
  localFactors++;
 }
 let mixCases=0;
 for(const q of [2,3,6]){
   let a=Array(q).fill(0n);a[0]=1n;
   for(let m=1;m<=32;m++){
    a=a.map((v,i)=>v+a[(i-1+q)%q]);let sum=1n<<BigInt(m),tvNum=a.reduce((s,v)=>{let x=BigInt(q)*v-sum;return s+(x<0n?-x:x)},0n);
    // TV=tvNum/(2 q 2^m), bound (q−1)/2*(7/8)^m.
    assert(tvNum*(8n**BigInt(m))<=BigInt(q*(q-1))*sum*(7n**BigInt(m)),"cyclic mixing");
    mixCases++;
   }
 }
 let independentCases=0;
 for(let D=1;D<=20;D++)for(let a=0;a<=D;a++)for(let b=0;b<=D;b++){
  const e=a*(D-b)+(D-a)*b,pErr=Math.min(a,D-a)*D,qErr=(a*2<=D?b:D-b)*D;
  assert(pErr<=e&&qErr<=2*e,"majority bounds");
  const total=Math.min(a+b,2*D-a-b)*D;assert(total<=2*e,"total bound");
  independentCases++;
 }
 // One rare bit a and m common high bits, f=a*(sum high mod2), g=a*1[sum high mod3=0].
 // g is a Boolean function of two F3 linear sums (no degree2 claim).
 const m=24;
 let w=Array(6).fill(0n);w[0]=1n;
 for(let j=0;j<m;j++)w=w.map((v,i)=>v+w[(i+5)%6]);
 const W=1n<<BigInt(m);
 let fErr=0n,gErr=0n,discord=0n;
 for(let a=0;a<=1;a++)for(let j=0;j<6;j++){const f=a*(j%2),g=a*(j%3===0?1:0),J=0;fErr+=BigInt(f!==J?1:0)*w[j];gErr+=BigInt(g!==J?1:0)*w[j];discord+=BigInt(f!==g?1:0)*w[j];}
 let tvNum=w.reduce((s,z)=>{let t=6n*z-W;return s+(t<0n?-t:t)},0n);
 assert(fErr===W/2n,"rare example f mean");assert(discord>0n,"rare example mismatch");
 // actual normalized error denominators 2W; mixing TV denominator12W.
 const rareExample={m,weights:w.map(String),denominator:String(2n*W),fJErrors:String(fErr),gJErrors:String(gErr),disagreement:String(discord),mixTvNumerator:String(tvNum),mixTvDenominator:String(12n*W)};
 return {scope:"fixed abstract Boolean cubes and finite residues only; no data",mixedCases,smallC,largeC,localFactors,mixCases,independentCases,rareExample,status:"all exact checks passed"};
}
console.log(JSON.stringify(replay(),null,2));
