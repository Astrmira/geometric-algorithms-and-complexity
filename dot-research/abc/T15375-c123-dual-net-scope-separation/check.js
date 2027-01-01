"use strict";
const s={assertions:0,primeBanks:0,trueLineSigns:0,extremeCoverPoints:0,rectangularBanks:0,
  rectangularSigns:0,rectangularPairChecks:0,residueQueryLabels:0,maxRectDegree:0};
function ok(x,m){if(!x)throw Error(m);s.assertions++}
for(const M of [3,5,7,11])for(const r of [2,4,6]){
 const n=r*M,H=Math.floor(M/2);s.primeBanks++;
 for(let t=0;t<r;t++)for(let X=1;X<=n;X++){
   const covered=Array.from({length:H},(_,j)=>j+1).some(h=>1+t*h<=X&&X<=n/2+t*h);
   const extreme=[1,H].some(h=>1+t*h<=X&&X<=n/2+t*h);
   ok(covered===extreme,"extreme slope cover");s.extremeCoverPoints++;
 }
 for(let h=1;h<=H;h++)for(let x=1;x<=n/2;x++)for(let y=1;y<=M;y++){
   let count=0;
   for(let i=1;i<=n;i++)for(let j=1;j<=n;j++){
     const actual=M*(i-x)===h*(j-y);
     const t=(j-y)/M,predicted=Number.isInteger(t)&&t>=0&&t<r&&i===x+t*h;
     ok(actual===predicted,"actual prime bank line sign");if(actual)count++;s.trueLineSigns++;
   }
   ok(count===r,"exact r uniform");
 }
}
for(const [b,D,M] of [[2,3,17],[3,4,19],[4,5,23],[3,7,29]]){
 const r=D**3,n=r*M,H=Math.floor(M/2);s.rectangularBanks++;
 ok(b<=H&&2*b*D<=n/2&&D<r,"actual original label bounds");
 const U=[];for(let h=1;h<=b;h++)for(let x=1;x<=2*b*D;x++)U.push([h,x]);
 const deg=Array(U.length).fill(0),E=[];
 for(let t=1;t<=D;t++)for(let X=b*D+1;X<=2*b*D;X++){
   const a=[];
   for(let v=0;v<U.length;v++){
     const [h,x]=U[v],actual=x+t*h===X;
     // Independent actual planar line check at residue 1.
     const physical=M*(X-x)===h*((1+t*M)-1);
     ok(actual===physical,"actual rectangular line incidence");s.rectangularSigns++;
     if(actual){a.push(v);deg[v]++}
   }
   ok(a.length===b,"rectangular b uniform");E.push(a);
 }
 ok(E.length===b*D*D,"query count");ok(deg.reduce((a,b)=>a+b,0)*2===D*U.length,"average degree");
 ok(Math.max(...deg)<=D,"maximum degree");s.maxRectDegree=Math.max(s.maxRectDegree,Math.max(...deg));
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){ok(E[i].filter(x=>E[j].includes(x)).length<=1,"linear rectangular bank");s.rectangularPairChecks++}
 const seen=new Set;
 for(let y=1;y<=M;y++)for(let t=1;t<=D;t++)for(let X=b*D+1;X<=2*b*D;X++){
   const yy=y+t*M,key=X+":"+yy;
   ok(1<=X&&X<=n&&1<=yy&&yy<=n,"actual original grid query point");
   ok(!seen.has(key),"different residues disjoint");seen.add(key);s.residueQueryLabels++;
 }
}
console.log(JSON.stringify(s,null,2));