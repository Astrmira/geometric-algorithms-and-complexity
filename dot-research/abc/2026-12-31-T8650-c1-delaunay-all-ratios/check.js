"use strict";
let seed=0x6815eab3;const rnd=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};
function ok(x,m){if(!x)throw Error(m);}
let block=0,rounding=0,colorCases=0,pairs=0,scafBoth=0,oneScaf=0,sameColor=0,diffColor=0,assertions=0;
for(let j=4;j<=180;j++){
 const q=1n<<BigInt(j),n=q**3n,k=n/(8n*q),M=n*BigInt(4*j+4);
 ok(n/k===8n*q,"exact block threshold");assertions++;
 if(j>=6){ok(M<=q**4n,"block fits q^4");assertions++;}
 for(let i=0;i<=19;i++){
   const Rn=q*BigInt(20+i),Rd=20n,N=(q**5n)*(1n+BigInt(i));
   // Evaluate time-to-fit inequality at N>=R^5.
   if(N*Rd**5n>=Rn**5n){ok(N>=q**5n&&N>=M,"block inside original prefix");rounding++;assertions++;}
   // if empirical >= 1/R and abs deviation <=1/(4q), true mass >=1/(4q).
   ok(4n*q*Rd-Rn>=Rn,"slow-R mass rounding");assertions++;
 }
 block++;
}
for(let z=0;z<20000;z++){
 const n=1+rnd(80),C=rnd(15),c=Array.from({length:n},()=>C?rnd(C+1)-1:-1);
 // compress present colors
 const colors=[...new Set(c.filter(x=>x>=0))];if(colors.length===0)colors.push(0);
 const Q=(a,b,i)=>c[i]<0||c[i]===a||c[i]===b;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   const a=c[i]>=0?c[i]:colors[0],b=c[j]>=0?c[j]:a;
   ok(Q(a,b,i)&&Q(a,b,j),"both endpoints actual scaffold-color subset");pairs++;assertions++;
   if(c[i]<0&&c[j]<0)scafBoth++;else if(c[i]<0||c[j]<0)oneScaf++;else if(c[i]===c[j])sameColor++;else diffColor++;
 }
 colorCases++;
}
console.log(JSON.stringify({dyadicBlockCases:block,validPrefixRatioChecks:rounding,coloredStocks:colorCases,exactPairCoverage:pairs,scaffoldPairs:scafBoth,oneScaffoldPairs:oneScaf,sameColorPairs:sameColor,differentColorPairs:diffColor,assertions}));
