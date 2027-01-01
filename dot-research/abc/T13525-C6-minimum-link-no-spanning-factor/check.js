"use strict";
function ck(x,s=""){if(!x)throw Error(s);}
const absBig=x=>x<0n?-x:x;
const pc=x=>{let s=0;while(x){s++;x&=x-1}return s}
function ids(m){let z=[];for(let k=0;m;m>>>=1,k++)if(m&1)z.push(k);return z}
function sub(m,r){let a=[];for(let t=m;t;t=(t-1)&m)if(pc(t)===r)a.push(t);return a}
function det(A){let a=A.map(r=>r.map(BigInt)),n=a.length,sg=1n,prev=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&a[j][i]===0n)j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];sg=-sg}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/prev;for(let j=i+1;j<n;j++)a[j][i]=0n;prev=p}return sg*a[n-1][n-1]}
let seed=1762382;function rnd(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k}


const H=[["7634","-2634","-4200","3900","4300"],["5023","23","1700","4700","500"],["4489","511","-3300","2400","1800"],["5889","889","2400","3800","-3700"],["6178","-1178","-500","-4700","3800"],["6822","1822","-1900","-4400","4500"],["4986","14","-3700","2100","2600"],["5110","110","2000","-2900","3700"]].map(row=>row.map(BigInt)),N=255,d=4;
for(let x of H)ck(x.slice(1).reduce((s,a)=>s+a*a,0n)===x[0]*x[0],"unit");
let signs=new Map,fs=[],edges=[];
for(let F of sub(N,5)){let z=det(ids(F).map(i=>H[i]));ck(z!==0n,"GP");signs.set(F,z)}
for(let F of sub(N,4)){let S=0,ok=true;for(let i of ids(N^F)){let z=det([...ids(F),i].map(i=>H[i])),s=z>0n?1:-1;if(S&&S!==s){ok=false;break}S=s}if(ok)fs.push(F)}
for(let E of sub(N,2)){let cnt=fs.filter(F=>(F&E)===E).length;ck(cnt>=3,"neighborly full graph");if(cnt===3)edges.push(E)}
const deg=Array.from({length:8},(_,i)=>edges.filter(E=>E&(1<<i)).length);
let hi=deg.reduce((s,d,i)=>s|(d===3?1<<i:0),0);
ck(pc(hi)===2&&deg.every(d=>d===2||d===3)&&!edges.includes(hi),"2-factor obstruction");
for(let i of ids(hi))ck(edges.filter(E=>E&(1<<i)).every(E=>!(E&hi&~(1<<i))),"capped fractional obstruction");
console.log(JSON.stringify({gp:signs.size,facets:fs.map(ids),edges:edges.map(ids),degree:deg,hasTwoFactor:false,hasCappedFractionalTwoFactor:false},null,2));
