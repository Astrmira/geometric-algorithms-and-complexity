// Original affine-mask equality system over a small prime; no tensor reduction used.
function run(n,lam,p=101){
 const N=3**n, pow=Array.from({length:n},(_,i)=>3**i), piv=Array(N).fill(null);
 const mod=x=>((x%p)+p)%p;
 const inverse=x=>{let a=1;for(let k=0;k<p-2;k++)a=mod(a*x);return a};
 const inv=Array.from({length:p},(_,i)=>i?inverse(i):0);
 let rank=0,rows=0,steps=0;
 for(let B=1;B<(1<<n);B++){
   let M=0;for(let i=0;i<n;i++)if(B>>i&1)M+=pow[i];
   for(let j=1;j<N;j++){
      let v=j,good=true;
      for(let i=0;i<n;i++){if((B>>i&1)&&(v%3)!==0){good=false;break}v=Math.floor(v/3)}
      if(!good)continue;rows++;
      let r=new Int32Array(N);
      for(let t=0;t<3;t++){r[j+t*M]=mod(r[j+t*M]+lam[t]);r[t*M]=mod(r[t*M]-lam[t]);}
      for(let i=0;i<N;i++)if(r[i]){
        if(!piv[i]){let c=inv[r[i]];for(let k=i;k<N;k++)r[k]=mod(r[k]*c);piv[i]=r;rank++;break}
        let c=r[i],b=piv[i];for(let k=i;k<N;k++){r[k]=mod(r[k]-c*b[k]);steps++}
      }
   }
 }
 return {n,lam,p,N,rows,rank,dim:N-rank,steps}
}
const res=[];for(let n=1;n<=5;n++)for(let l of [[3,6,-8],[2,3,-4],[1,2,-2],[1,1,-1]])res.push(run(n,l));
res.push(run(6,[3,6,-8]));
console.log(JSON.stringify(res,null,2));
