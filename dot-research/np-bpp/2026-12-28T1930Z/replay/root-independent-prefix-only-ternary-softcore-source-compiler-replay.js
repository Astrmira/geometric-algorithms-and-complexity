// Independent actual exact5 prefix-only ternary soft-core compiler and risk verification.
let sd=22912026;function rnd(n){sd^=sd<<13;sd^=sd>>>17;sd^=sd<<5;return(sd>>>0)%n}
let out={heights:[],policies:0,originalClauseChecks:0,degreeChecks:0};
for(let h=0;h<=6;h++){let n=2**(h+1)-1,edges=[];for(let v=1;v<n;v++)edges.push([Math.floor((v-1)/2),v]);let deg=Array(n).fill(0);for(let[u,v]of edges){deg[u]++;deg[v]++;}let rows=[],slots=[],penalty=[],next=n;
for(let[u,v]of edges){let d=next++;penalty.push(d);slots.push({type:"edge",u,v,d,ri:rows.length});rows.push([[u,1],[v,1],[d,1]])}
for(let v=0;v<n;v++)for(let k=deg[v];k<3;k++){let a=next++,d=next++;penalty.push(d);slots.push({type:"private",u:v,a,d,ri:rows.length});rows.push([[v,1],[a,1],[d,1]])}
let M=slots.length,pins=[];for(let v of [...Array.from({length:n},(_,i)=>i),...penalty]){pins.push([rows.length,0]);rows.push([[v,0],[next++,1],[next++,1]])}
while(rows.length%5){pins.push([rows.length,0]);rows.push([[next++,1],[next++,1],[next++,1]])}
const coreN=next,coreRows=rows.length;let d=Array(next).fill(0);for(let row of rows)for(let[v,s]of row)d[v]++;let deficits=[];for(let v=0;v<next;v++)for(let k=d[v];k<5;k++)deficits.push(v);let F=deficits.length,D=2*F/5;if(!Number.isInteger(D)||D%2||D<6)throw Error('dummy');
let de=[];for(let i=0;i<D;i++)for(let j=i+1;j<D;j++){let q=Math.min(j-i,D-j+i);if(q===1||q===2||q===D/2)de.push([i,j])}if(de.length!==F)throw Error('dummy edges');
for(let i=0;i<F;i++){pins.push([rows.length,1]);rows.push([[deficits[i],1],[next+de[i][0],1],[next+de[i][1],1]])}
let N=next+D,dd=Array(N).fill(0),seen=new Set(),uf=Array.from({length:N},(_,i)=>i);function root(i){while(uf[i]!==i)i=uf[i];return i}
for(let row of rows){let ids=row.map(x=>x[0]);if(new Set(ids).size!==3)throw Error('proper');let k=ids.slice().sort((a,b)=>a-b).join(',');if(seen.has(k))throw Error('distinct');seen.add(k);for(let v of ids){dd[v]++;uf[root(v)]=root(ids[0]);}}if(dd.some(x=>x!==5)||new Set(uf.map((_,i)=>root(i))).size!==1)throw Error('degree/connected');out.degreeChecks+=N;
let sampleCount=h<=1?3**M:128,maxBad=0;for(let it=0;it<sampleCount;it++){let choices=Array(rows.length).fill(-1),idx=it,hit=new Set(),dcount=0;for(let s of slots){let j=h<=1?idx%3:rnd(3);if(h<=1)idx=Math.floor(idx/3);choices[s.ri]=j;if(j===0)hit.add(s.u);if(j===1&&s.type==="edge")hit.add(s.v);if(j===2)dcount++;}for(let [i,j]of pins)choices[i]=j;if(choices.some(x=>x<0))throw Error('prefix');let a=Array(N).fill(0),b=Array(N).fill(0);for(let i=0;i<rows.length;i++){let[v,s]=rows[i][choices[i]];(s?a:b)[v]++;}let B=0,truth=Array.from({length:N},(_,i)=>+(a[i]>=b[i]));for(let i=0;i<N;i++)if(a[i]&&b[i])B++;if(B!==hit.size+dcount)throw Error('B identity');let U=0;for(let row of rows){out.originalClauseChecks++;if(row.every(([v,s])=>truth[v]!==s))U++;}if(U>2*B)throw Error('decode');maxBad=Math.max(maxBad,B);out.policies++;}
out.heights.push({h,n,M,coreN,coreRows,F,D,N,rows:rows.length,sampleCount,maxBad});}

console.log(JSON.stringify(out,null,2));
