
'use strict';
const A=(x,m)=>{if(!x)throw Error(m||'assert')};
const pc=x=>{let r=0;while(x){r++;x&=x-1;}return r;};
function tris(n){let T=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)T.push([i,j,k]);return T;}
const key=(i,j,k)=>i*100+j*10+k;
function pairs(n){let P=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)P.push([i,j]);return P;}
function quads(n){let Q=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++)Q.push([i,j,k,l]);return Q;}
function extend(prev,n){let T=tris(n-1),P=pairs(n-1),idx=new Map(P.map(([i,j],k)=>[i*10+j,k])),out=[];
 let cons=T.map(([i,j,k])=>[idx.get(i*10+j),idx.get(i*10+k),idx.get(j*10+k),prev.get(key(i,j,k))]);
 for(let mask=0;mask<(1<<P.length);mask++){let bad=false;for(let [a,b,c,s]of cons){let x=mask>>a&1,y=mask>>b&1,z=mask>>c&1;if(s?x<y||y<z:x>y||y>z){bad=true;break;}}if(bad)continue;let S=new Map(prev);P.forEach(([i,j],k)=>S.set(key(i,j,n-1),mask>>k&1));out.push(S);}return out;}
function orient(S,i,j,k){let a=[i,j,k],p=0;for(let x=0;x<3;x++)for(let y=x+1;y<3;y++)if(a[x]>a[y])p^=1;a.sort((x,y)=>x-y);return S.get(key(...a))^p;}
function chartMasks(S,n){let M=new Set,U=(1<<n)-1;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let m=0;for(let k=0;k<n;k++)if(k!==i&&k!==j&&orient(S,i,j,k))m|=1<<k;for(let u=0;u<4;u++){let q=m|((u&1)<<i)|((u>>1)<<j);if(!(q&1))q^=U;M.add(q);}}return [...M];}
function chartStats(S,n,m){let bad=[],nonh=0;for(let Q of quads(n)){let r=0;for(let i=0;i<4;i++){let T=Q.filter((_,j)=>i!==j),s=S.get(key(...T))^(i&1)^((m>>Q[i])&1);if(s)r|=1<<i;}let p=pc(r);if(p===0||p===4)return null; // positive 4-circuit impossible in actual affine chart
 if(p===1||p===3){let i=Math.log2(p===1?r:r^15);nonh|=1<<Q[i];bad.push(Q.reduce((z,j)=>z|1<<j,0));}}
 let h=n-pc(nonh),k=h;for(let p=1;p<(1<<n);p++){let c=pc(p);if(c<=k)continue;if(!bad.some(b=>(p&b)===b))k=c;}return [h,k];}
let rows=[],B=[new Map([[key(0,1,2),0]])];for(let n=3;n<=7;n++){if(n>3){let C=[];for(let S of B)C.push(...extend(S,n));B=C;}
 let stat={n,tables:B.length,badChartCount:0,badAffineCircuit:0,validTables:0,noSideMax:0,noMinKChart:n<=6?0:null,charts:0,example:null};
 for(let S of B){let M=chartMasks(S,n);if(M.length!==n*(n-1)/2+1){stat.badChartCount++;continue;}let hks=M.map(m=>chartStats(S,n,m));if(hks.some(x=>x===null)){stat.badAffineCircuit++;continue;}stat.validTables++;stat.charts+=M.length;if(n<=6){let kmin=Math.min(...hks.map(x=>x[1]));if(!hks.some(([h,k])=>h===k&&k===kmin))stat.noMinKChart++;}if(!hks.some(([h,k])=>h===k)){stat.noSideMax++;if(!stat.example)stat.example={S:[...S],M,hks};}}
 rows.push(stat);}

function actual(P){let n=P.length,S=new Map;for(let [i,j,k]of tris(n)){let [a,b,c]=[P[i],P[j],P[k]],d=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);A(d!==0n);S.set(key(i,j,k),Number(d>0n));}
 let M=chartMasks(S,n);A(M.length===n*(n-1)/2+1);let hist={},cs=[];for(let m of M.sort((a,b)=>a-b)){let z=chartStats(S,n,m);A(z);let [h,k]=z;hist[h+','+k]=(hist[h+','+k]||0)+1;cs.push({m,h,k});}return {P:P.map(p=>p.map(String)),chartCount:M.length,hist,charts:cs};}
let six=actual([[99,-78],[-114,-22],[53,61],[-34,114],[-97,45],[-32,33]].map(p=>p.map(BigInt))),eight=actual([[31,38],[-44,19],[-56,-66],[40,-119],[-77,-131],[41,29],[110,-121],[23,46]].map(p=>p.map(BigInt)));
A(six.hist["3,4"]===10&&six.hist["5,5"]===6);A(eight.hist["4,5"]===11&&eight.hist["3,5"]===9&&eight.hist["4,6"]===4&&eight.hist["5,6"]===5);A(eight.charts.every(x=>x.h<x.k));
console.log(JSON.stringify({rows,six,eight},null,2));