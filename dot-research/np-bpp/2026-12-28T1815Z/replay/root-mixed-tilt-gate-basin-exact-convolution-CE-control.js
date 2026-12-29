function control(){
 function choices(qs){let a=[[]];for(let q of qs)a=a.flatMap(x=>Array.from({length:q},(_,i)=>x.concat(i)));return a}
 const bank=choices(Array(6).fill(3)).map(x=>{let b=0,z=0;for(let j=0;j<3;j++){b^=Number(x[2*j]===1&&x[2*j+1]===1);z=(z+x[2*j]*x[2*j+1])%3}return{x,b,z,good:b===0&&z===0}});
 const good=bank.filter(x=>x.good).length,results=[];let queries=0,terms=0;
 function conv(P,A){let Q=Array(P.length+1).fill(0n);for(let i=0;i<P.length;i++){Q[i]+=P[i]*A[0];Q[i+1]+=P[i]*A[1]}return Q}
 for(let r of [1,2,3,4,6]){let n=2**r,N=6*r+n,D=r*n,gamma=(good/729)**r,b=.25,kk=Math.ceil(Math.log(2/(gamma*b))/Math.log(1/(1-b))),gatePrefixes=Array.from({length:r},()=>[]),noise=[];
  function value(){let P=[1n],Q=[1n];for(let j=0;j<r;j++){let a=bank.filter(w=>gatePrefixes[j].every((z,i)=>w.x[i]===z)),yes=a.filter(w=>w.good).length;P=conv(P,[BigInt(yes),BigInt(a.length-yes)])}for(let j=0;j<n;j++)Q=conv(Q,j<noise.length?(noise[j]?[0n,1n]:[1n,0n]):[1n,1n]);let num=0n,den=0n;for(let x=0;x<P.length;x++)for(let y=0;y<Q.length;y++){let c=P[x]*Q[y];den+=c;let k=x*y;num+=c*BigInt(D-4*k)*BigInt(D-k)**BigInt(kk);terms++}queries++;return{num,den}}
  let initial=value();if(initial.num<=0n)throw Error("margin");
  for(let j=0;j<r;j++)for(let l=0;l<6;l++){let best=null,mode=0;for(let z=0;z<3;z++){gatePrefixes[j].push(z);let v=value();gatePrefixes[j].pop();if(!best||v.num*best.den>best.num*v.den){best=v;mode=z}}gatePrefixes[j].push(mode)}
  for(let j=0;j<n;j++){let best=null,mode=0;for(let z=0;z<2;z++){noise.push(z);let v=value();noise.pop();if(!best||v.num*best.den>best.num*v.den){best=v;mode=z}}noise.push(mode)}
  let bad=gatePrefixes.filter(x=>!bank.find(w=>w.x.every((z,i)=>z===x[i])).good).length,ones=noise.reduce((a,b)=>a+b,0),q=bad*ones/D;if(q>=b)throw Error("tilt");results.push({r,n,N,gateGood:good,gateTotal:729,gamma,mean:(1-good/729)/2,k:kk,finalBad:bad,finalNuisanceOnes:ones,q})
 }
 return{queries,terms,results}
}if(typeof require!=="undefined")console.log(JSON.stringify(control(),null,2));