"use strict";
const A=(x,m)=>{if(!x)throw Error(m)},fact=n=>{let z=1n;for(let i=1;i<=n;i++)z*=BigInt(i);return z;},fall=(n,k)=>fact(n)/fact(n-k);
function det(M){let a=M.map(r=>r.slice()),n=a.length,p=1n,s=1n;if(!n)return 1n;for(let i=0;i<n-1;i++){if(!a[i][i]){let j=i+1;while(j<n&&!a[j][i])j++;if(j===n)return 0n;[a[i],a[j]]=[a[j],a[i]];s=-s;}let v=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++){let z=a[j][k]*v-a[j][i]*a[i][k];A(!(z%p),"Bareiss");a[j][k]=z/p;}for(let j=i+1;j<n;j++)a[j][i]=0n;p=v;}return s*a[n-1][n-1];}
let stats={banks:0,leadingChecks:0,lowerZeroChecks:0,velocityMinors:0,rankSums:[]};
for(let q=1;q<=7;q++)for(let s=1;s<=4;s++){
 let h=Array.from({length:q},(_,i)=>s+(i+q)%3),sum=0;stats.banks++;
 for(let k=0;k<=s;k++){let r=Math.min(k+1,q),M=Array.from({length:r},(_,i)=>Array.from({length:r},(_,b)=>BigInt(i)**BigInt(b)));A(det(M)!==0n,"Vandermonde velocity");sum+=r;stats.velocityMinors++;}
 A(sum===(q>=s+1?(s+1)*(s+2)/2:q*(s+1)-q*(q-1)/2),"rank sum");
 for(let j=0;j<q;j++){
  let P=new Map([["0,0,0",1n]]);for(let i=0;i<q;i++)for(let z=0;z<h[i];z++){
   let N=new Map(),C=BigInt(2*(j-i));for(let [key,v] of P){let [a,b,t]=key.split(",").map(Number);for(let [da,db,dt,c] of [[0,0,0,C],[1,0,0,-1n],[0,1,0,-BigInt(i)],[0,0,1,1n]]){if(!c||a+da+b+db>s||t+dt>h[j])continue;let k=[a+da,b+db,t+dt].join(",");N.set(k,(N.get(k)||0n)+v*c);}}P=N;
  }
  let g0=1n;for(let i=0;i<q;i++)if(i!==j)g0*=BigInt(2*(j-i))**BigInt(h[i]);
  for(let k=0;k<=s;k++)for(let b=0;b<=k;b++){
   let a=k-b,t=h[j]-k,got=(P.get([a,b,t].join(","))||0n)*fact(a)*fact(b),want=(k%2?-1n:1n)*fall(h[j],k)*BigInt(j)**BigInt(b)*g0;
   A(got===want,"leading derivative coefficient");stats.leadingChecks++;
   for(let z=0;z<t;z++){A(!(P.get([a,b,z].join(","))||0n),"higher vanishing");stats.lowerZeroChecks++;}
  }
 }stats.rankSums.push({q,s,h,sum});
}
console.log(JSON.stringify(stats,null,2));
