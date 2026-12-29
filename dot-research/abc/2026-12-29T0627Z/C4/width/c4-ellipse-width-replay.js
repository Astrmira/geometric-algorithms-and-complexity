"use strict";
// Integer replay for the sampling/width supplement. Run: node c4-ellipse-width-replay.js
function replay(){
 const assert=(x,s)=>{if(!x)throw Error(s)},sg=x=>x<0n?-1:x>0n?1:0;
 function crossing(K,L){
   // Actual ellipse A(K)=K/(det K)^2 for diagonal K; clear a common denominator.
   const [p,q]=K,[r,s]=L, v=(r*s)**2n,w=(p*q)**2n;
   const a0=p*v,a1=q*v,b0=r*w,b1=s*w, A=a0*a1,B=b0*b1,z=a0*b1+a1*b0;
   return sg(z**3n-3n*A*B*z-A*B*(A+B));
 }
 function lis(seq){const tail=[];for(const x of seq){let l=0,r=tail.length;while(l<r){const m=(l+r)>>1;if(tail[m]<x)l=m+1;else r=m}tail[l]=x}return tail.length}
 function matchingWidth(K){const a=K.map(()=>[]);for(let i=0;i<K.length;i++)for(let j=i+1;j<K.length;j++)if(crossing(K[i],K[j])<=0)a[i].push(j);const mate=K.map(()=>-1);let M=0;
   for(let i=0;i<K.length;i++){const seen=new Set();function add(i){for(const j of a[i])if(!seen.has(j)){seen.add(j);if(mate[j]<0||add(mate[j])){mate[j]=i;return true}}return false}if(add(i))M++}return K.length-M}
 const out={families:[],regularSamples:0,actualEllipseChecks:0,matrixAntichainWidths:0,nonmonotoneWidth:0};
 for(const [b,kmax] of [[3,8],[4,7],[5,6],[7,5]]){
  const rows=[];for(let k=1;k<=kmax;k++){
   const n=b**k,c=2**k,K=[],N=BigInt(n),C=BigInt(c);let f=0;
   for(let j=0;j<=n;j++){const p=8n*N*C+2n*N*BigInt(f)-BigInt(j)*C,q=6n*N*C-2n*N*BigInt(f)-2n*BigInt(j)*C;K.push([p,q]);if(j<n){let w=j,ok=true;for(let d=0;d<k;d++){let z=w%b;ok=ok&&(z===0||z===b-1);w=Math.floor(w/b)}if(ok)f++}}
   assert(f===c,"total Cantor mass");let records=1,best=K[0][0];for(let i=1;i<K.length;i++){let [p,q]=K[i],[u,v]=K[i-1];assert(q<v&&p*q<u*v,"area monotonic");if(p>best){assert(p-best<=2n*N,"bounded record increase");records++;best=p}}
   let W=lis(K.map(x=>x[0]));assert(2*W>=c&&W<=c+1,"sharp aligned width");assert(records<=W,"records antichain");
   for(let j=0;j<160;j++){const i=(j*127+3)%n,l=i+1+((j*331+7)%(n-i));assert((crossing(K[i],K[l])>0)===(K[i][0]<K[l][0]),"direct determinant");out.actualEllipseChecks++}
   if(n<=50){assert(matchingWidth(K)===W,"independent minimum chain cover");out.matrixAntichainWidths++}
   rows.push({intervals:n,keptCells:c,width:W,recordWidth:records});out.regularSamples+=K.length;
  }out.families.push({base:b,rows})
 }
 // Two finite segments K=diag(1+t,1), diag(1,1+t), discretized at steps of 1/6.
 const bank=[];for(let i=6;i>=0;i--)bank.push([6n+BigInt(i),6n]);for(let i=1;i<=6;i++)bank.push([6n,6n+BigInt(i)]);
 for(let i=0;i<bank.length;i++)for(let j=i+1;j<bank.length;j++){let inc=i<6&&j>6;assert((crossing(bank[i],bank[j])>0)===inc,"two-chain crossing graph");out.actualEllipseChecks++}out.nonmonotoneWidth=2;
 return out;
}
if(typeof module!=="undefined"&&typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(replay(),null,2));
