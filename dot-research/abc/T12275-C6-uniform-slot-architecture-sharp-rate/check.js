"use strict";
const A=(x,m)=>{if(!x)throw Error(m)};
let seed=5032931n;function rand(n){seed=(seed*6364136223846793005n+1442695040888963407n)&((1n<<64n)-1n);return Number(seed%BigInt(n));}
let stats={banks:[],edges:0,colorClassChecks:0};
for(let [k,m,H,G] of [[3,2,3,[[0,1],[1,2]]],[4,2,6,[[0,3],[1,2],[0,1],[2,3]]],[4,4,4,[[0,2],[1,3],[0,1]]],[5,6,4,[[0,1],[1,2],[2,3],[3,4]]],[4,4,6,[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]]]]){
 let M=m**H,N=k*M,colors=Array.from({length:M},(_,v)=>{let r=0;for(let j=0;j<H;j++){r+=v%m;v=Math.floor(v/m);}return r%m;}),count=Array(m).fill(0);
 for(let c of colors)count[c]++;A(count.every(x=>x===M/m),"uniform color counts");let E=[];
 for(let d=0;d<G.length;d++){let L=m**(H-d-1),T=m*L,[a,b]=G[d];
  for(let p=0;p<M;p+=T)for(let j=0;j<L;j++){let c=Array.from({length:m},(_,i)=>i);for(let i=m-1;i>0;i--){let t=rand(i+1);[c[i],c[t]]=[c[t],c[i]];}
   for(let z=0;z<m;z+=2){let i=p+c[z]*L+j,l=p+c[z+1]*L+j;A(colors[i]!==colors[l],"proper leaf sum color");E.push([i,l,a,b]);stats.edges++;}
  }
 }
 for(let c=0;c<m;c++){for(let [i,j] of E)A(!(colors[i]===c&&colors[j]===c),"all labels in one leaf color independent");stats.colorClassChecks++;}
 A(E.length===G.length*M/2&&G.length<=H&&2*G.length<=k*(k-1),"average and level counts");
 stats.banks.push({k,m,H,selectedLevels:G.length,N,edges:E.length,certificateIndependent:k*count[0]});
}
console.log(JSON.stringify(stats,null,2));
