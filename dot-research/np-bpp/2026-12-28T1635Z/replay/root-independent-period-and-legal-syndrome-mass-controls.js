// Abstract checks, fixed xorshift sample directions; not a sampling independence proof.
console.log(JSON.stringify((function(){let seed=0x20c70228;function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
function pop(x){let z=0;while(x){x&=x-1;z++}return z}
function span(B){let s=[0];for(let b of B)s=s.concat(s.map(x=>x^b));return s}
function kernel(B,rows){let sol=[];let add=b=>{let x=b;for(let p of sol)x=Math.min(x,x^p);if(x){sol.push(x);sol.sort((a,b)=>b-a)}};for(let mask=0;mask<(1<<B.length);mask++)if(rows.every(row=>pop(mask&row)%2===0))add(mask);return sol.map(mask=>B.reduce((a,b,i)=>a^((mask>>i&1)?b:0),0))}
let trials=0,periodChecks=0,randomQueries=0,strictReduction=0;
for(let d=3;d<=7;d++)for(let t=0;t<15;t++){
 const D=1+rnd()%(d<5?d:5),n=1<<d,coef=Array.from({length:n},(_,m)=>pop(m)<=D?((rnd()>>>16)&1):0),f=coef.slice();for(let i=0;i<d;i++)for(let m=0;m<n;m++)if(m>>i&1)f[m]^=f[m^(1<<i)];
 let brute=[];for(let h=0;h<n;h++){if(f.every((v,x)=>v===f[x^h]))brute.push(h);periodChecks++}
 let W=Array.from({length:d},(_,i)=>1<<i),Wr=W.slice();
 for(let r=D-1;r>=0;r--){
  let ds=W.map(h=>{let a=f.map((v,x)=>v^f[x^h]);for(let i=0;i<d;i++)for(let m=0;m<n;m++)if(m>>i&1)a[m]^=a[m^(1<<i)];if(a.some((v,m)=>v&&pop(m)>r))throw Error("invariant");return a});
  let rows=[];for(let m=0;m<n;m++)if(pop(m)===r)rows.push(ds.reduce((s,a,i)=>s|(a[m]<<i),0));W=kernel(W,rows);
  let rr=[];for(let j=0;j<(r===0?1:Math.ceil(2**r*(d*Math.log(2)+Math.log(1e9))));j++){
    let dirs=Array.from({length:r},()=>(rnd()>>>(32-d))&(n-1)),ss=span(dirs);
    let row=0;for(let i=0;i<Wr.length;i++){let h=Wr[i],z=0;for(let x of ss){z^=f[x]^f[x^h];randomQueries+=2;}row|=z<<i}rr.push(row);
  }Wr=kernel(Wr,rr);
  if(span(W).sort((a,b)=>a-b).join()!==span(Wr).sort((a,b)=>a-b).join())throw Error("RP differs");
 }
 if(span(W).sort((a,b)=>a-b).join()!==brute.join())throw Error("period mismatch");
 trials++;if(W.length<d)strictReduction++;
}
let massLaws=0,massChecks=0,minRatio=Infinity;
for(let k=1;k<=7;k++)for(let t=0;t<40;t++){
 const n=1<<k,groups=Array.from({length:1+rnd()%9},()=>Array.from({length:1+rnd()%3},()=>[(rnd()>>>11)&(n-1),1+rnd()%5]));
 let pn=1n,pd=1n,den=1n,dist=Array(n).fill(0n);dist[0]=1n;for(let g of groups){let total=BigInt(g.reduce((a,b)=>a+b[1],0));for(let [v,w] of g){let a=BigInt(w);if(a*pd<pn*total){pn=a;pd=total}}den*=total;const q=Array(n).fill(0n);for(let i=0;i<n;i++)for(let [v,w] of g)q[i^v]+=dist[i]*BigInt(w);dist=q}
 for(let x=0;x<n;x++)if(dist[x]>0n){const left=dist[x]*pd**BigInt(k),right=den*pn**BigInt(k);if(left<right)throw Error("mass lower");minRatio=Math.min(minRatio,Number(left)/Number(right));massChecks++}
 massLaws++;
}
return {trials,periodChecks,randomQueries,strictReduction,massLaws,massChecks,minRatio};})(),null,2));
