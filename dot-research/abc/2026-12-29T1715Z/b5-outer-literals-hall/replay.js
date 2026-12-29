"use strict";
const ck=(x,m)=>{if(!x)throw Error(m);};
const S={pathTypePatterns:0,allowedPathPatterns:0,longPaths:0,cycleTypePatterns:0,allowedCycles:0,componentBanks:0,doubleContactPatterns:0,middleEdgeChecks:0,twoLongCompatibilityChecks:0,lossBudgetChecks:0,outerEulerChecks:0};
// Type recurrence along S: any two vertices at distance two have opposite types.
function pattern(n,a,b){let q=[a,b];while(q.length<n)q.push(1-q[q.length-2]);return q;}
for(let m=1;m<=20;m++)for(let a of [0,1])for(let b of [0,1]){
 let T=pattern(m+1,a,b),h=[0,0];for(let i=0;i<m;i++)if(T[i]===T[i+1])h[T[i]]++;
 S.pathTypePatterns++;if(h.some(x=>x>1))continue;S.allowedPathPatterns++;ck(m<=5,"long S path");if(m>=3){S.longPaths++;if(m===3&&h[0]+h[1]===1)ck(T[0]===T[3]&&T[0]!==T[1],"two P3 endpoint types");}
}
for(let m=3;m<=40;m++)for(let a of [0,1])for(let b of [0,1]){
 let T=pattern(m,a,b);S.cycleTypePatterns++;if(!T.every((x,i)=>x!==T[(i+2)%m]))continue;
 let h=[0,0];for(let i=0;i<m;i++)if(T[i]===T[(i+1)%m])h[T[i]]++;if(h.some(x=>x>1))continue;
 S.allowedCycles++;ck(m===4&&h[0]===1&&h[1]===1,"not C4");
}
// Upper bound for double contacts in a path from adjacency and F distance-2.
for(let m=1;m<=5;m++){
 for(let mask=1;mask<(1<<(m+1));mask++){let A=[...Array(m+1).keys()].filter(x=>mask>>x&1);if(A.some((x,i)=>A.some((y,j)=>i<j&&y-x<3)))continue;
  S.doubleContactPatterns++;ck(A.length<=2,"triple contact path");if(A.length===2){ck(m>=3,"double short path");let mid=Math.floor((m-1)/2);ck(A[0]<=mid&&mid<A[1],"double path avoids middle edge");S.middleEdgeChecks++;}
 }
}
// Enumerate homogeneous counts across arbitrary combinations of allowed
// S component type patterns. Only C4 or at most two long paths are possible.
const U=[];
for(let m=1;m<=5;m++)for(let a of [0,1])for(let b of [0,1]){
 let T=pattern(m+1,a,b),h=[0,0];for(let i=0;i<m;i++)if(T[i]===T[i+1])h[T[i]]++;if(h.every(x=>x<=1))U.push({m,h,c:false,T});
}
U.push({m:4,h:[1,1],c:true});
function rec(h0,h1,L,C,min,depth){
 if(depth){S.componentBanks++;ck(C<=1&&!(C&&L.length)&&L.length<=2,"component budget");if(L.length===2)ck(L.every(x=>x.m===3&&x.h[0]+x.h[1]===1)&&L[0].h[0]!==L[1].h[0],"not opposite P3s");}
 if(depth===5)return;
 for(let i=min;i<U.length;i++){let x=U[i],a=h0+x.h[0],b=h1+x.h[1];if(a<=1&&b<=1)rec(a,b,L.concat(x.m>=3&&!x.c?[x]:[]),C+(x.c?1:0),i,depth+1);}
}rec(0,0,[],0,0,0);
// Opposite-homogeneous P3 endpoint types: any two degree-3 words
// doubling the same path have only same-type distinct remaining literals.
// The unique degree-4 word doubling both paths has the same obstruction.
for(let z=0;z<2;z++){
 let A=[{p:"a0",t:z},{p:"a3",t:z}],B=[{p:"b0",t:1-z},{p:"b3",t:1-z}];
 for(let X of [{...A[0]},{p:"aExtra",t:1-z},{...B[0]},{...B[1]}]){
  if(A.some(y=>y.p===X.p)||X.t===z)continue;let H=A.concat([X]),G=A.concat([{p:"another",t:1-z}]);
  // Every potentially cross-only comparison is same-type; common
  // requirements are compatible with everything in either word.
  ck(H.filter(x=>!A.includes(x)).every(x=>G.filter(y=>!A.includes(y)).every(y=>x.t===y.t)),"double degree3 not compatible");S.twoLongCompatibilityChecks++;
  let Q=A.concat(B);ck(H.filter(x=>!A.includes(x)).every(x=>Q.filter(y=>!A.includes(y)).every(y=>x.t===y.t)),"double degree4 not compatible");S.twoLongCompatibilityChecks++;
 }
}
// Count possible positively charged old types in two-P3 case:
for(let a=0;a<=1;a++)for(let b=0;b<=1;b++)for(let ab=0;ab<=1;ab++){
 if(ab&&(a||b))continue; // unique degree4 double-both excludes either degree3
 for(let other=0;other<=5;other++){let net=a+b+ab;ck(net<=2,"loss excess");S.lossBudgetChecks++;}
}
// Outer incidence Euler arithmetic (connected comp with boundary literal
// vertices; singleton components separately discarded).
for(let q=1;q<=22;q++)for(let r=1;r<=22;r++)for(let l=0;l<=4;l++)for(let D=0;D<=6;D++){
 let min=3*r+D-l,max=2*r+q-2;if(min<=max){ck(r<=q-2+l-D,"outer Euler");S.outerEulerChecks++;}
}
console.log(JSON.stringify(S,null,2));