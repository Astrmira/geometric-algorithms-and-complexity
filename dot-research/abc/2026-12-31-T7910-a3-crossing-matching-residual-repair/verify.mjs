function replay(){
 let rng=193872,rd=n=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return Math.floor(rng*n/4294967296)},ck=(x,m)=>{if(!x)throw Error(m)},stats={stocks:0,trials:0,feasibleInitial:0,crossingPairs:0,witnessPairs:0,perimeterPairs:0,localRowTransfers:0,visibleTransfers:0,markedRows:0,finalEdges:0,compatibility:0,wholeRepair:0,explicitSix:0};
 const D0=(x,y)=>(x[0]-y[0])**2+(x[1]-y[1])**2,ori=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 function hull(P){P.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);function half(Q){let L=[];for(let p of Q){while(L.length>1&&ori(L.at(-2),L.at(-1),p)<=0)L.pop();L.push(p)}return L.slice(0,-1)}return half(P).concat(half(P.slice().reverse()))}
 function stock(P,id){let n=P.length;if(n<4)return;stats.stocks++;
 let E=[],idx=Array.from({length:n},()=>Array(n)),D=P.map(x=>P.map(y=>D0(x,y)));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){idx[a][b]=idx[b][a]=E.length;E.push([a,b])}
 const cross=(e,f)=>{let [a,b]=E[e],[c,d]=E[f];return a<c&&c<b&&b<d||c<a&&a<d&&d<b};
 let F=new Set;for(let i=0;i<n;i++){let m=Math.min(...D[i].filter((_,j)=>i!==j));for(let j=0;j<n;j++)if(i!==j&&D[i][j]===m)F.add(idx[i][j])}
 const wit=E.map(([a,b],e)=>{let z=[];for(let u=0;u<n;u++)for(let v=0;v<n;v++)if(u!==v&&cross(e,idx[u][v])&&D[u][v]<=Math.min(D[a][v],D[b][v]))z.push([u,v]);return z});
 const srow=(e,s,t)=>E[e].includes(s)&&D[E[e][0]===s?E[e][1]:E[e][0]][t]<D[s][t];
 let pairs=[];for(let e=0;e<E.length;e++)for(let f=e+1;f<E.length;f++)if(!F.has(e)&&!F.has(f)&&cross(e,f))pairs.push([e,f]);if(!pairs.length)return;
 for(let rep=0;rep<7;rep++){
 let T=id===0&&rep===0?[idx[0][3],idx[1][4]]:pairs[rd(pairs.length)].slice();
 let Z=E.map((_,i)=>i);for(let j=Z.length-1;j>0;j--){let k=rd(j+1);[Z[k],Z[j]]=[Z[j],Z[k]]}
 if(id!==0||rep!==0)for(let e of Z){if(F.has(e)||T.includes(e))continue;let hit=T.filter(f=>cross(e,f));if(hit.length>1||hit.some(f=>T.some(g=>g!==f&&cross(f,g))))continue;T.push(e)}
 let rem=new Set(T),groups=[];while(rem.size){let e=[...rem][0];rem.delete(e);let f=[...rem].find(f=>cross(e,f));if(f!==undefined){rem.delete(f);groups.push([e,f])}else groups.push([e])}
 ck(T.every(e=>T.filter(f=>cross(e,f)).length<=1),'matching');
 let marks=new Map(T.map(e=>[e,[]])),R=[],complete=true;for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t&&![...F].some(e=>srow(e,s,t))){let e=T.find(e=>srow(e,s,t));if(e===undefined){complete=false;continue}let k=R.length;R.push({s,t,origin:e});marks.get(e).push(k)}
 stats.trials++;stats.markedRows+=R.length;if(complete)stats.feasibleInitial++;
 let live=new Map,put=(e,k)=>{ck(srow(e,R[k].s,R[k].t),'transfer row');if(!live.has(e))live.set(e,[]);live.get(e).push(k);R[k].first=e};
 for(let group of groups){if(group.length===1){let e=group[0];for(let k of marks.get(e))put(e,k);continue}
 stats.crossingPairs++;let [e,f]=group,[a,b]=E[e],[c,d]=E[f];
 for(let z of [idx[a][c],idx[a][d],idx[b][c],idx[b][d]])for(let x of T)if(x!==e&&x!==f){ck(!cross(z,x),'quadrilateral compatibility');stats.compatibility++}
 let test=wit[e].find(([v])=>E[f].includes(v));if(!test){test=wit[f].find(([v])=>E[e].includes(v));if(test)[e,f]=[f,e]}
 if(test){stats.witnessPairs++;let [v]=test,[u1,u2]=E[e];ck(D[u1][v]+D[u2][v]<D[u1][u2],'split witness diameter');
 for(let k of marks.get(e)){put(idx[R[k].s][v],k);stats.localRowTransfers++}for(let k of marks.get(f))put(f,k)}
 else{stats.perimeterPairs++;for(let [x,y] of [[e,f],[f,e]])for(let k of marks.get(x)){let z=R[k],v=E[y].find(v=>D[v][z.t]<D[z.s][z.t]);ck(v!==undefined,'perimeter witness dichotomy');put(idx[z.s][v],k);stats.localRowTransfers++}}
 }
 if(id===0&&rep===0){ck(complete,'six full');stats.explicitSix++}
 ck([...live.keys()].every(e=>[...live.keys()].every(f=>!cross(e,f))),'global plane');
 let initial=[...live.keys()];
 while([...live.keys()].some(e=>wit[e].length)){let choice;for(let e of live.keys()){for(let [v,t] of wit[e]){let [a,b]=E[e],sp=[idx[a][v],idx[b][v]];if(sp.every(l=>[...live.keys()].every(f=>f===e||!cross(l,f)))){choice=[e,v];break}}if(choice)break}ck(choice,'visible');
 let [e,v]=choice,H=live.get(e),[a,b]=E[e];live.delete(e);stats.visibleTransfers++;ck(D[a][v]+D[b][v]<D[a][b],'second split');
 for(let k of H){let z=R[k],f=idx[z.s][v];ck(srow(f,z.s,z.t)&&D[z.s][v]<D[a][b],'strict second repair');if(!live.has(f))live.set(f,[]);live.get(f).push(k)}
 }
 for(let [e,H] of live){ck(!wit[e].length&&[...F,...live.keys()].every(f=>!cross(e,f)),'finish plane');for(let k of H)ck(srow(e,R[k].s,R[k].t),'finish row')}
 for(let e of initial){let h=new Map;for(let [f,H] of live)for(let k of H){let z=R[k];if(z.first===e){ck(!h.has(z.s)||h.get(z.s)===f,'bundle no branch');h.set(z.s,f)}}let sum=0;for(let f of new Set(h.values()))sum+=D[E[f][0]][E[f][1]];ck(sum<=D[E[e][0]][E[e][1]],'per-initial split squared bound')}
 if(complete){for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(a!==b)ck([...F,...live.keys()].some(e=>srow(e,a,b)),'complete repaired all rows');stats.wholeRepair++}stats.finalEdges+=live.size;
 }
 }
 stock([[-74,-22],[21,-36],[62,-28],[78,4],[-10,41],[-68,26]],0);
 for(let j=1;j<=1000;j++){let sx=1+rd(10),sy=1+rd(10),P=hull(Array.from({length:8+rd(54)},()=>[rd(100)*sx,rd(100)*sy]));stock(P,j)}
 return stats
}
console.log(JSON.stringify(replay(),null,2))