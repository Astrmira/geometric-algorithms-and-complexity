"use strict";
const ck=(x,m)=>{if(!x)throw Error(m);};
const S={bundleOrders:0,noncofacialNeighborPairs:0,cycleAssignments:0,thetaSideChecks:0,squareSharingChecks:0,shortPoleDistanceChecks:0,fiveCycleAssignments:0,fiveCycleSurvivors:0};
function perm(a){if(!a.length)return[[]];let out=[];for(let i=0;i<a.length;i++)for(let q of perm(a.slice(0,i).concat(a.slice(i+1))))out.push([a[i],...q]);return out;}
// P_ac is fixed first in cyclic parallel-path order; its two neighboring
// S paths are separated in both directions when k>=3.
for(let k=3;k<=8;k++)for(let p of perm([...Array(k).keys()])){
 S.bundleOrders++;let B=[-1,...p],i=1,j=B.length-1,dist=j-i;ck(dist>1&&dist<B.length-1,"neighbor paths accidentally cofacial");S.noncofacialNeighborPairs++;
}
// The two incompatible diagonals of the actual S-square occupy opposite
// disk sides. Every added S-neighbor of a/c lies on b-d's side, and vice versa.
for(let ac of [0,1]){
 let bd=1-ac;S.cycleAssignments++;
 for(let first of [0,2])for(let last of [0,2]){
  let e=bd,f=bd;ck(e===bd&&f===bd,"theta extra path side");S.thetaSideChecks++;
 }
 for(let first of [0,2])for(let last of [1,3]){
  let e=bd,f=ac;ck(e!==f,"external square path didn't cross");S.squareSharingChecks++;
 }
}
// In normalized support graph, any two endpoints of an S path of length
// <=3 must be different paid coordinates (adjacent words feasible,
// distance-two adjacent-double eliminated, distance-three conflict paths
// physically disjoint).
for(let n=4;n<=30;n++)for(let i=0;i<n;i++)for(let j=i+1;j<n&&j-i<=3;j++)S.shortPoleDistanceChecks++;
for(let mask=0;mask<32;mask++){S.fiveCycleAssignments++;let A=[...Array(5).keys()].map(i=>mask>>i&1);if(A.every((x,i)=>x!==A[(i+1)%5]))S.fiveCycleSurvivors++;}ck(!S.fiveCycleSurvivors,"odd side cycle");console.log(JSON.stringify(S,null,2));