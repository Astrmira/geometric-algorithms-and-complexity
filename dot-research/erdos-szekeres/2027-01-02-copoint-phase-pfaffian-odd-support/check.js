'use strict';
const A=(x,m)=>{if(!x)throw Error(m||'assert')};
const pc=x=>{let c=0;while(x){x&=x-1;c++;}return c;};
function C(n,k){if(k<0||k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return r;}
let R={banks:0,oddSets:0,permitted:0,rejected:0,decompositions:0,maxGradeChecks:0,cornerCases:0,monomialChecks:0};
function check(h,G,full=false){let g=Array(h).fill(-1);G.forEach((z,j)=>{for(let i=0;i<h;i++)if(z>>i&1){A(g[i]<0);g[i]=j;}});A(g.every(i=>i>=0)&&G.length>=3);let N=1<<h,dp=new Uint32Array(N);dp[0]=1;
 for(let m=1;m<N;m++)if(pc(m)%2===0){let i=0;while(!(m>>i&1))i++;for(let j=i+1;j<h;j++)if((m>>j&1)&&g[i]!==g[j])dp[m]+=dp[m^(1<<i)^(1<<j)];let q=pc(m)/2;A((dp[m]>0)===G.every(z=>pc(z&m)<=q));}
 let max=0;
 for(let S=0;S<N;S++){let s=pc(S);if(s<3||s%2===0)continue;let r=(s-1)/2,ok=G.every(z=>pc(z&S)<=r),sum=0,RB=[];
 for(let i=0;i<h;i++)if(S>>i&1)for(let j=i+1;j<h;j++)if((S>>j&1)&&g[j]!==g[i])for(let k=j+1;k<h;k++)if((S>>k&1)&&g[k]!==g[i]&&g[k]!==g[j]){let T=(1<<i)|(1<<j)|(1<<k),rem=S^T;sum+=dp[rem];if(full&&dp[rem])RB.push([T,rem]);}
 A((sum>0)===ok);R.oddSets++;if(ok){R.permitted++;max=Math.max(max,s);}else R.rejected++;R.decompositions+=sum;
 if(full){let mon=new Set;function all(m,E){if(!m){let key=E.slice().sort().join(',');A(!mon.has(key));mon.add(key);return;}let i=0;while(!(m>>i&1))i++;for(let j=i+1;j<h;j++)if((m>>j&1)&&g[i]!==g[j])all(m^(1<<i)^(1<<j),E.concat(i*h+j));}
 for(let [T,rem]of RB){let before=mon.size;all(rem,[-1-T]);A(mon.size-before===dp[rem]);}A(mon.size===sum);R.monomialChecks+=mon.size;}
 }
 let M=Math.max(...G.map(pc)),lim=Math.min(h-(1-h%2),2*(h-M)-1);A(max===lim);R.maxGradeChecks++;R.banks++;
 for(let m=3;m<=h+2;m+=2){let want=Math.min(m,lim);A(want>=3);R.cornerCases++;}
}
for(let h=3;h<=10;h++)for(let cuts=1;cuts<(1<<h);cuts++){if(pc(cuts)<3)continue;let i=0;while(!(cuts>>i&1))i++;let G=[];for(let j=0;j<h;j++){let k=(i+j)%h;if(cuts>>k&1)G.push(0);G[G.length-1]|=1<<k;}check(h,G,h<=7);}
let z=0xb6f05e73;function rand(n){z^=z<<13;z^=z>>>17;z^=z<<5;return(z>>>0)%n;}
for(let h=4;h<=14;h++)for(let t=0;t<40;t++){let k=3+rand(h-2),G=Array(k).fill(0);for(let i=0;i<h;i++)G[i<k?i:rand(k)]|=1<<i;check(h,G,h<=7);}
console.log(JSON.stringify(R,null,2));
