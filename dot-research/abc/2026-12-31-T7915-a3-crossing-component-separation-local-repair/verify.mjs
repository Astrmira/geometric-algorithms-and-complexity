function replay(){
 let seed=614239,rd=n=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return Math.floor(seed*n/4294967296)},ck=(x,m)=>{if(!x)throw Error(m)},stats={stocks:0,trials:0,components:0,nontrivial:0,maxEndpoints:0,allChordSeparation:0,betweenComponentChordSeparation:0,selectedTriangulations:0,triangulationsTested:0,localRows:0,initialComplete:0,visibleTransfers:0,allRowFinal:0,pairMarkingsAudits:0,possiblePairFlags:0};
 const sq=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2,ori=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 function hull(P){P.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);function half(Q){let L=[];for(let p of Q){while(L.length>1&&ori(L.at(-2),L.at(-1),p)<=0)L.pop();L.push(p)}return L.slice(0,-1)}return half(P).concat(half(P.slice().reverse()))}
 let tm=new Map;
 function triangles(n){if(n<3)return [[]];if(tm.has(n))return tm.get(n);let out=[];for(let k=1;k<n-1;k++)for(let A of triangles(k+1))for(let B of triangles(n-k)){let X=A.map(([i,j])=>[i,j]).concat(B.map(([i,j])=>[i+k,j+k]));if(k>1)X.push([0,k]);if(k<n-2)X.push([k,n-1]);out.push(X)}tm.set(n,out);return out}
 function study(P,id){let n=P.length;if(n<4)return;stats.stocks++;let E=[],idx=Array.from({length:n},()=>Array(n)),D=P.map(x=>P.map(y=>sq(x,y)));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=idx[j][i]=E.length;E.push([i,j])}
 const cross=(e,f)=>{let [a,b]=E[e],[c,d]=E[f];return a<c&&c<b&&b<d||c<a&&a<d&&d<b};
 let F=new Set;for(let i=0;i<n;i++){let min=Math.min(...D[i].filter((_,j)=>i!==j));for(let j=0;j<n;j++)if(j!==i&&D[i][j]===min)F.add(idx[i][j])}
 const serve=(e,s,t)=>E[e].includes(s)&&D[E[e][0]===s?E[e][1]:E[e][0]][t]<D[s][t],wit=E.map(([a,b],e)=>{let z=[];for(let u=0;u<n;u++)for(let v=0;v<n;v++)if(u!==v&&cross(e,idx[u][v])&&D[u][v]<=Math.min(D[a][v],D[b][v]))z.push([u,v]);return z});
 for(let rep=0;rep<4;rep++){let T=id===0&&rep===0?[idx[0][3],idx[1][4]]:E.map((_,i)=>i).filter(e=>!F.has(e)&&rd(5)<1+rep);if(!T.length)continue;stats.trials++;
 let C=[],rem=new Set(T);while(rem.size){let e=[...rem][0],G=[e];rem.delete(e);for(let k=0;k<G.length;k++)for(let f of [...rem])if(cross(G[k],f)){rem.delete(f);G.push(f)}C.push(G)}
 let V=C.map(G=>[...new Set(G.flatMap(e=>E[e]))].sort((a,b)=>a-b)),K=V.map(S=>S.flatMap((a,i)=>S.slice(i+1).map(b=>idx[a][b])));
 for(let c=0;c<C.length;c++){stats.components++;if(C[c].length>1)stats.nontrivial++;stats.maxEndpoints=Math.max(stats.maxEndpoints,V[c].length);for(let e of K[c])for(let f of T)if(!C[c].includes(f)){ck(!cross(e,f),'component to outside');stats.allChordSeparation++}
 for(let d=0;d<c;d++)for(let e of K[c])for(let f of K[d]){ck(!cross(e,f),'all internal chords of different components');stats.betweenComponentChordSeparation++}}
 let rows=[],M=C.map(()=>[]),complete=true;
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(a!==b&&![...F].some(e=>serve(e,a,b))){let k=C.findIndex(G=>G.some(e=>serve(e,a,b)));if(k<0){complete=false;continue}let l=rows.length;rows.push({a,b});M[k].push(l)}
 if(complete)stats.initialComplete++;
 let live=new Map;
 for(let k=0;k<C.length;k++){
 let S=V[k],N=S.length,rim=S.map((a,i)=>idx[a][S[(i+1)%N]]).filter((x,i,A)=>A.indexOf(x)===i),chosen;
 for(let D of triangles(N)){stats.triangulationsTested++;let H=[...rim,...D.map(([i,j])=>idx[S[i]][S[j]])];ck(H.length===2*N-3||N===2&&H.length===1,'triang edge count');if(M[k].every(j=>H.some(e=>serve(e,rows[j].a,rows[j].b)))){chosen=H;break}}
 ck(chosen,'local triangulation serves all marked external rows');stats.selectedTriangulations++;stats.localRows+=M[k].length;
 if(N<=4&&M[k].length&&stats.pairMarkingsAudits<200){let L=K[k],pass=false;for(let mask=0;mask<4**L.length;mask++){let A=[];for(let i=0;i<L.length;i++){let d=(mask>>>(2*i))&3;if(d)A.push([L[i],d])}if(A.some(([e])=>A.some(([f])=>cross(e,f))))continue;if(M[k].every(j=>{let {a,b}=rows[j];return A.some(([e,d])=>serve(e,a,b)&&(E[e][0]===a?(d&1):(d&2)))})){pass=true;stats.possiblePairFlags++}}ck(pass,'local directed flag feasibility');stats.pairMarkingsAudits++}
 for(let j of M[k]){let {a,b}=rows[j],e=chosen.find(e=>serve(e,a,b));if(!live.has(e))live.set(e,[]);live.get(e).push(j)}
 }
 ck([...live.keys()].every(e=>[...live.keys()].every(f=>!cross(e,f))),'merged plane');
 while([...live.keys()].some(e=>wit[e].length)){let ch;for(let e of live.keys()){for(let [v] of wit[e]){let [a,b]=E[e];if([idx[a][v],idx[b][v]].every(l=>[...live.keys()].every(f=>f===e||!cross(l,f)))){ch=[e,v];break}}if(ch)break}ck(ch,'visible');let [e,v]=ch,H=live.get(e),[a,b]=E[e];live.delete(e);stats.visibleTransfers++;ck(D[a][v]+D[b][v]<D[a][b],'diameter');for(let j of H){let z=rows[j],f=idx[z.a][v];ck(serve(f,z.a,z.b),'repair');if(!live.has(f))live.set(f,[]);live.get(f).push(j)}}
 ck([...live.keys()].every(e=>[...F,...live.keys()].every(f=>!cross(e,f))),'final plane');if(complete){for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(a!==b)ck([...F,...live.keys()].some(e=>serve(e,a,b)),'all rows');stats.allRowFinal++}
 }
 }
 study([[-74,-22],[21,-36],[62,-28],[78,4],[-10,41],[-68,26]],0);
 for(let j=1;j<=600;j++){let P=hull(Array.from({length:7+rd(9)},()=>[rd(70),rd(70)]));if(P.length<=10)study(P,j)}
 return stats
}
console.log(JSON.stringify(replay(),null,2))