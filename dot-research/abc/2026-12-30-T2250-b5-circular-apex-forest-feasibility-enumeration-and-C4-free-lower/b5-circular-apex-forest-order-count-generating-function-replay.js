
'use strict';
const assert=require('node:assert/strict');
const S={pruferTrees:0,connectedAdmissible:0,dpGapTransitions:0,coefficientChecks:0,forestChecks:0,treeCounts:[]};
function valid(n,E){let A=Array.from({length:n},()=>[]);for(let[a,b]of E){A[a].push(b);A[b].push(a);}for(let[a,b]of E){if(a>b)[a,b]=[b,a];let parent=-1;for(let x=a+1;x<b;x++){if(A[x].length!==1)return false;let p=A[x][0];if(p!==a&&p!==b||parent>=0&&p!==parent)return false;parent=p;}}return true;}
function enumerate(n){
 let count=0;function rec(P=[]){if(P.length===n-2){let d=Array(n).fill(1),E=[];for(let v of P)d[v]++;for(let v of P){let u=d.indexOf(1);assert(u>=0);E.push([u,v]);d[u]--;d[v]--;}let A=d.flatMap((x,i)=>x===1?[i]:[]);E.push(A);S.pruferTrees++;if(valid(n,E)){count++;S.connectedAdmissible++;}return;}for(let i=0;i<n;i++)rec(P.concat(i));}rec();return count;
}
const max=45,C=Array(max+1).fill(0n);C[1]=1n;C[2]=1n;
// Independently count gap weights and endpoint degree flags, without using the closed form.
for(let h=1;h<=max-2;h++){
 if(h===1){for(let m=3;m<=max;m++)C[m]+=BigInt(m);continue;}
 let N=max-h,dp=Array.from({length:N+1},()=>Array(4).fill(0n));dp[0][0]=1n;
 for(let g=0;g<=h;g++){
  let q=Array.from({length:N+1},()=>Array(4).fill(0n));for(let s=0;s<=N;s++)for(let bits=0;bits<4;bits++)if(dp[s][bits]){
   q[s][bits]+=dp[s][bits];S.dpGapTransitions++;
   for(let a=1;s+a<=N;a++){
    let owners=g===0?[1]:g===h?[h]:[g,g+1];for(let v of owners){let flag=(v===1?1:0)|(v===h?2:0);q[s+a][bits|flag]+=dp[s][bits];S.dpGapTransitions++;}
   }
  }dp=q;
 }
 for(let s=0;s<=N;s++)C[h+s]+=dp[s][3];
}
for(let n=1;n<=8;n++){let v=n===1?1:enumerate(n);assert.equal(BigInt(v),C[n]);S.treeCounts.push(v);}
for(let n=3;n<=max;n++){assert.equal(C[n],2n*C[n-1]+C[n-2]);S.coefficientChecks++;}
let F=Array(max+1).fill(0n);F[0]=1n;for(let n=1;n<=max;n++){for(let j=1;j<=n;j++)F[n]+=C[j]*F[n-j];assert.equal(F[n],n===1?1n:2n*3n**BigInt(n-2));S.forestChecks++;}
console.log(JSON.stringify({...S,c45:String(C[max]),f45:String(F[max])}));
