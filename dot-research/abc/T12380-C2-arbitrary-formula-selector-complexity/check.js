"use strict";
let out={colorBanks:0,rows:0,nonemptyColorLists:0,badCountChecks:0,shiftQueries:0,shiftCandidates:0,shiftInvalidations:0,validTriplets:0,exponentialScaleChecks:0,fiberBanks:0,goodFiberNodes:0,separatedNodeBanks:0,separatedNodes:0,denominatorChecks:0};
let seed=3077153;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
for(let bank=0;bank<140;bank++){
 const k=3+rnd(14),M=70+rnd(160),S=1+rnd(13),L=1+rnd(M);
 const labels=[],bad=[];
 for(let i=0;i<k;i++){
  const row=Array(M).fill(-1),cls=Array.from({length:S},()=>[]);
  for(let j=0;j<M;j++)if(rnd(7)!==0){const g=rnd(S);row[j]=g;cls[g].push(j);}
  const br=new Set();
  for(let g=0;g<S;g++){
   const a=cls[g];if(a.length)out.nonemptyColorLists++;
   let left=0,right=0;
   for(let j=0;j<a.length;j++){
    const l=j===0||a[j]-a[j-1]>L,r=j===a.length-1||a[j+1]-a[j]>L;
    if(l)left++;if(r)right++;if(l||r)br.add(a[j]);
   }
   if(left>1+M/L||right>1+M/L)throw Error("one-sided bad count");
   out.badCountChecks+=2;
  }
  labels.push(row);bad.push(br);out.rows++;
 }
 const total=bad.reduce((s,a)=>s+a.size,0);
 if(total>2*k*S*(1+M/L))throw Error("total bad bound");out.badCountChecks++;
 for(let z=0;z<7;z++){
  const b=rnd(Math.max(1,Math.floor(M/(4*k)))),c=rnd(Math.floor(M/2)),H=Math.floor((M-2-c-b*(k-1))/3);
  const seen=Array.from({length:k},()=>new Set()),invalid=new Set();
  for(let t=0;t<Math.max(0,H);t++){
   const cc=c+3*t;let success=true,invalidated=false;
   for(let i=0;i<k;i++){
    const j=b*i+cc;if(j<1||j>=M-1){success=false;continue;}
    if(seen[i].has(j))throw Error("noninjective middle shift");seen[i].add(j);
    if(labels[i][j]<0||labels[i][j-1]<0||labels[i][j+1]<0)success=false;
    if(bad[i].has(j))invalidated=true;
   }
   if(invalidated){invalid.add(t);out.shiftInvalidations++;}
   if(success&&!invalidated){
    for(let i=0;i<k;i++){
     const j=b*i+cc,g=labels[i][j];let left=false,right=false;
     for(let d=1;d<=L;d++){if(j-d>=0&&labels[i][j-d]===g)left=true;if(j+d<M&&labels[i][j+d]===g)right=true;}
     if(!left||!right)throw Error("same color neighbors");out.validTriplets++;
    }
   }
   out.shiftCandidates++;
  }
  if(invalid.size>total)throw Error("bad labels invalidate too many shifts");out.shiftQueries++;
 }
 out.colorBanks++;
}
for(let k of [128,256,512,1024,2048]){
 const M=1n<<BigInt(4*k),L=1n<<BigInt(15*k/4),H=1n<<BigInt(7*k/2),S=1n<<BigInt(k/8);
 const expectedNumer=H/3n, expectedDenom=1n<<BigInt(3*k);
 const bad=2n*BigInt(k)*S*(1n+M/L);
 if(bad*2n*expectedDenom>=expectedNumer||H*(1n<<BigInt(k/2))!==M||L*(1n<<BigInt(k/4))!==M)throw Error("exponential bookkeeping");
 out.exponentialScaleChecks++;
}
function nodes(a,D){
 if(a.length<D+1)return;
 let v=[];for(const i of a)if(!v.length||(i-v[v.length-1])*8*(D+1)>=a.length){v.push(i);if(v.length===D+1)break;}
 if(v.length!==D+1)throw Error("separated node selection");
 out.separatedNodeBanks++;out.separatedNodes+=v.length;
 let fact=[1n];for(let i=1;i<=D;i++)fact.push(fact[i-1]*BigInt(i));
 for(let j=0;j<=D;j++){
  let p=1n;for(let l=0;l<=D;l++)if(j!==l)p*=BigInt(Math.abs(v[l]-v[j]));
  if(p*BigInt(8*(D+1))**BigInt(D)<BigInt(a.length)**BigInt(D)*fact[j]*fact[D-j])throw Error("node denominator");
  out.denominatorChecks++;
 }
}
for(let bank=0;bank<150;bank++){
 const A=15+rnd(65),B=15+rnd(65),E=Array.from({length:A},()=>[]),keep=1+rnd(8);
 for(let x=0;x<A;x++)for(let y=0;y<B;y++)if(rnd(9)<keep)E[x].push(y);
 const mass=E.reduce((s,row)=>s+row.length,0);if(!mass)continue;
 const X=[];for(let x=0;x<A;x++)if(E[x].length*2*A>=mass)X.push(x);
 if(X.length*2*B<mass)throw Error("Fubini good fiber set");
 const D=2+rnd(9);nodes(X,D);
 for(const x of X){nodes(E[x],D);out.goodFiberNodes++;}
 out.fiberBanks++;
}
console.log(JSON.stringify(out,null,2));
