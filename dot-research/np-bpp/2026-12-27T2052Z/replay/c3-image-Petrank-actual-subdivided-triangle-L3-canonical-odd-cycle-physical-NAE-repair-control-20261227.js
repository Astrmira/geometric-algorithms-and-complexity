// Same fixed previous L=3 actual subdivided bidirected triangle,
// all independent selected actual option policies; arbitrary phase0 repair replay.
const L=3,opts=[[],[],[]];let next=3;
for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j){
 const chain=[i];for(let z=1;z<L;z++){chain.push(next++);opts.push([]);}chain.push(j);
 for(let z=0;z<chain.length-1;z++)opts[chain[z]].push(chain[z+1]);
}
let f=0;for(let i=3;i<opts.length;i++)opts[i].push(-1-f++);
const n=opts.length,stats={policies:0,oddPolicies:0,oddRepairs:0,actualLoss0:0,actualLoss1:0,oddLoss0:0,oddLoss1:0,retainedChecks:0};
for(let mask=0;mask<(1<<n);mask++){
 const dest=opts.map((a,i)=>a[(mask>>i)&1]),seenAll=new Uint8Array(n),anchor=new Set(),cuts=new Set();
 for(let i=0;i<n;i++)if(!seenAll[i]){
   let v=i;const path=[],seen=new Map();
   while(v>=0&&!seenAll[v]&&!seen.has(v)){seen.set(v,path.length);path.push(v);v=dest[v];}
   if(v>=0&&seen.has(v)){
     const cy=path.slice(seen.get(v)),m=Math.min(...cy);anchor.add(m);if(cy.length%2)cuts.add(m);
   }
   for(const u of path)seenAll[u]=1;
 }
 const x=Array(n).fill(-1);for(const i of anchor)x[i]=0;
 function bit(i){if(i<0)return 0;if(x[i]>=0)return x[i];return x[i]=1-bit(dest[i]);}
 for(let i=0;i<n;i++)bit(i);
 let loss=0;
 for(let i=0;i<n;i++){
   if(!cuts.has(i)){if(bit(i)===bit(dest[i]))throw Error('retained');stats.retainedChecks++;}
   const a=bit(i),u=bit(opts[i][0]),v=bit(opts[i][1]);if(a===u&&a===v)loss++;
 }
 if(loss>cuts.size)throw Error("loss charge");
 stats.policies++;if(cuts.size){stats.oddPolicies++;stats.oddRepairs+=cuts.size;if(loss===0)stats.oddLoss0++;else stats.oddLoss1++;}
 if(loss===0)stats.actualLoss0++;else stats.actualLoss1++;
}
console.log(JSON.stringify(stats,null,2));
