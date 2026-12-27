'use strict';
// Exact spectrum folding identity on existing actual n6 balanced exact5 defect function.
const rows=[[[0,1],[1,1],[2,1]],[[0,0],[1,0],[2,0]],[[3,0],[1,1],[2,1]],[[3,1],[1,0],[2,1]],[[0,1],[1,1],[2,0]],[[3,0],[4,0],[5,1]],[[0,0],[4,1],[5,1]],[[3,1],[4,0],[5,1]],[[3,1],[4,1],[5,0]],[[0,1],[4,1],[5,0]]];
const n=6,N=1<<n,par=x=>{let p=0;for(;x;x&=x-1)p^=1;return p},D=Array.from({length:N},(_,x)=>rows.reduce((s,row)=>s+Number(!row.some(([v,b])=>((x>>v)&1)===b)),0));
const a=Array.from({length:N},(_,u)=>D.reduce((s,d,x)=>s+(par(u&x)?-d:d),0)),mu=a[0],L=a.slice(1).reduce((s,x)=>s+Math.abs(x),0),error2=L-mu;
let checks=0,forced=0,negative=0;for(let z=1;z<N;z++){
 const pivot=31-Math.clz32(z),pbit=1<<pivot;let Cpos=0,Cneg=0;
 for(let u=1;u<N;u++){let v=u^z;if(u>=v)continue;const w=Math.min(Math.abs(a[u]),Math.abs(a[v]));if(a[u]*a[v]>0)Cpos+=w;else if(a[u]*a[v]<0)Cneg+=w}
 if(Cpos+Cneg>error2){const s=Cpos>Cneg?1:-1;for(let x=0;x<N;x++)if(D[x]===0&&((par(z&x)?-1:1)!==s))throw Error("bad forced label");forced++}
 for(const s of [1,-1]){
 const xs=Array.from({length:N},(_,x)=>x).filter(x=>(par(z&x)?-1:1)===s),norms=Array.from({length:N},(_,u)=>u).filter(u=>!(u&pbit));
 const b=norms.map(u=>2*xs.reduce((t,x)=>t+(par(u&x)?-D[x]:D[x]),0)),mu2=b[0],L2=b.slice(1).reduce((t,x)=>t+Math.abs(x),0),eps2=L2-mu2;
 if(mu2!==mu+s*a[z]||L2!==L-Math.abs(a[z])-2*(s===1?Cneg:Cpos)||eps2!==error2-(Math.abs(a[z])+s*a[z])-2*(s===1?Cneg:Cpos))throw Error("fold mismatch");
 if(eps2<0){negative++;if(xs.some(x=>D[x]===0))throw Error("false NO")}checks++;
 }}
const o={variables:n,actualRows:rows.length,exactWords:D.filter(x=>x===0).length,coefficientDenominator:N,muNumerator:mu,L1Numerator:L,errorBudgetTwiceNumerator:error2,foldingBranchChecks:checks,forcedFrequencyCount:forced,negativeBudgetBranches:negative,allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;
