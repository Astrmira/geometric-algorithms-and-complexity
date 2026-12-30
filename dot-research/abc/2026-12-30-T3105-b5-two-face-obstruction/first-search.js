'use strict';
let seed=107114;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>5)%n;}
function crossing(a,b,c,d){if(new Set([a,b,c,d]).size!==4)return false;let x=Math.min(a,b),y=Math.max(a,b);return(x<c&&c<y)!==(x<d&&d<y);}
function analyze(C,E){let m=E.length;if(m>28)return null;let ix=new Map(E.map((e,i)=>[e.join(','),i])),adj=Array.from({length:m},()=>[]),rule=[];
 for(let i=0;i<m;i++)for(let j=0;j<i;j++)if(crossing(...E[i],...E[j])){let[a,b]=E[i],[c,d]=E[j],g=ix.get(a+','+d),h=ix.get(c+','+b),src=(1<<i)|(1<<j);if(g===undefined||h===undefined){adj[i].push(j);adj[j].push(i);rule.push([src,-1]);}else rule.push([src,(1<<g)|(1<<h)]);}
 let S=Array(m).fill(-1),components=[];for(let i=0;i<m;i++)if(S[i]<0){let Q=[i],L=[0,0];S[i]=0;for(let k=0;k<Q.length;k++){let a=Q[k];L[S[a]]|=1<<a;for(let b of adj[a]){if(S[b]<0){S[b]=1-S[a];Q.push(b);}else if(S[b]===S[a])return{status:'odd'};}}components.push(L);}
 if(!rule.some(x=>x[1]<0))return{status:'yes-one'};
 function close(mask){let old;do{old=mask;for(let[a,b]of rule)if((mask&a)===a){if(b<0)return -1;mask|=b;}}while(mask!==old);return mask;}
 components.sort((a,b)=> (+(!!b[0]&&!!b[1]))-(+(!!a[0]&&!!a[1])));let F=(1<<m)-1,check=0,good0=new Map;
 function dfs(i,a,b){if(i===components.length){check++;return true;}let p=components[i];for(let f=0;f<(i?2:1);f++){let x=a|p[f],y=b|p[1-f],xx=close(x);if(xx<0)continue;let yy=close(y);if(yy<0)continue;if(dfs(i+1,xx,yy))return true;}return false;}
 let yes=dfs(0,0,0);return{status:yes?'yes-two':'bipartite-no',components,rule,E,adj,check};}
let counts={all:0,odd:0,'yes-one':0,'yes-two':0},per={};
for(let n=2;n<=8;n++){let ct={all:0,odd:0,'yes-one':0,'yes-two':0};for(let c=0;c<1<<(n-1);c++){let C=Array.from({length:n},(_,i)=>i?c>>(i-1)&1:0),P=[];for(let a=0;a<n;a++)if(!C[a])for(let b=0;b<n;b++)if(C[b])P.push([a,b]);for(let mask=0;mask<1<<P.length;mask++){if(n===8&&rand(10)!==0&&mask!==(1<<P.length)-1)continue;let E=P.filter((_,i)=>mask>>i&1),r=analyze(C,E);if(r.status==='bipartite-no'){console.log(JSON.stringify({n,C,E,r,counts,per,ct}));process.exit(0);}counts.all++;counts[r.status]++;ct.all++;ct[r.status]++;}}per[n]=ct;}
for(let n=9;n<=13;n++)for(let k=0;k<50000;k++){let C=Array.from({length:n},()=>rand(2)),E=[],prob=[2,3,4,6][k%4];for(let a=0;a<n;a++)if(!C[a])for(let b=0;b<n;b++)if(C[b]===1&&rand(prob)===0)E.push([a,b]);let r=analyze(C,E);if(!r)continue;if(r.status==='bipartite-no'){console.log(JSON.stringify({n,C,E,r,counts,per}));process.exit(0);}counts.all++;counts[r.status]++;}
console.log(JSON.stringify({counts,per,bad:null}));