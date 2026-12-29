function pc(x){let c=0;while(x){x&=x-1;c++}return c}
function C(n,k){if(k<0||k>n)return 0;let p=1;for(let i=1;i<=k;i++)p=p*(n-i+1)/i;return p}
function allowed(k,test){let A=Array.from({length:1<<k},(_,i)=>i).filter(test),F=new Set(A);function step(m,i){let n=m^(1<<i);return F.has(n)?n:m}let checks=0,M=Array(k).fill(0),H={};for(let m of A){H[pc(m)]=(H[pc(m)]||0)+1;for(let i=0;i<k;i++){let n=step(m,i);if(step(n,i)!==m||!F.has(n))throw Error('not involution');if(m&(1<<i))M[i]++;checks++}}return {A,step,M,H,checks}}
function count(a,k,s,origin,word){let total=0,paths=0;for(let u of a.A){let q=u,sc=pc(q)+(origin&&pc(q)<=s-1?1:0);if(pc(q)>s)throw Error('initial');
for(let i of word){let old=q;q=a.step(q,i);if((old&q&(1<<i))||pc(q)>s)throw Error('adjacent or capacity');if(q&(1<<i))sc++;paths++}total+=sc}let expect=k*a.M[0]+word.reduce((x,i)=>x+a.M[i],0)+(origin?a.A.filter(m=>pc(m)<=s-1).length:0);if(total!==expect)throw Error('uniform path average');return {total,expect,paths}}
let general=[],groups=[],stats={involutionChecks:0,pathChecks:0};
for(let k=1;k<=10;k++)for(let r=2;r<=6;r++){let s=r-1,a=allowed(k,m=>pc(m)<=s),D=0,M=0,B=0;for(let j=0;j<=s;j++)D+=C(k,j);for(let j=0;j<s;j++){M+=C(k-1,j);B+=C(k,j)}if(D!==a.A.length||a.M.some(x=>x!==M)||a.A.filter(m=>pc(m)<=s-1).length!==B)throw Error('binomial formula');let word=Array.from({length:21},(_,i)=>(i*i+2*i+3)%k),q=count(a,k,s,false,word),r0=count(a,k,s,true,word);stats.involutionChecks+=a.checks;stats.pathChecks+=q.paths+r0.paths;general.push({k,r,D,M,B})}
function verifyGroup(g,s){let k=g.length,L=new Set(g).size,a=allowed(k,m=>new Set(g.filter((_,i)=>m&(1<<i))).size<=s),H=a.H,loss=a.A.reduce((x,m)=>x+Math.max(0,pc(m)-s),0),corO=a.A.reduce((x,m)=>x+Math.min(pc(m)+1,s)-pc(m),0);stats.involutionChecks+=a.checks;
if(k===2*L){let D=0,M=0;for(let j=0;j<=s;j++)D+=C(L,j)*3**j;for(let j=0;j<s;j++)M+=2*C(L-1,j)*3**j;if(D!==a.A.length||a.M.some(x=>x!==M))throw Error('group count')}
let word=Array.from({length:24},(_,i)=>(i*i+3*i+1)%k),paths=0,sum=0,sumO=0;
for(let m0 of a.A){let m=m0,v=Math.min(pc(m),s),vO=Math.min(pc(m)+1,s);for(let i of word){let old=m;m=a.step(m,i);if(old&m&(1<<i))throw Error('adjacent');if(m&(1<<i)){v++;vO++}paths++}sum+=v;sumO+=vO}let raw=a.M.reduce((x,y)=>x+y,0)+word.reduce((x,i)=>x+a.M[i],0);if(sum!==raw-loss||sumO!==raw+corO)throw Error('group expectation');stats.pathChecks+=paths;
return {g,s,D:a.A.length,marginals:a.M,sizeDistribution:H,loss,originCorrection:corO}}
for(let L=1;L<=5;L++)for(let s=1;s<=4;s++)groups.push(verifyGroup(Array.from({length:2*L},(_,i)=>i>>1),s));groups.push(verifyGroup([0,0,1,2],2));
console.log(JSON.stringify({stats,general,groups},null,2));
