
function run(){
 const mod=x=>((x%3)+3)%3,assert=(p,m)=>{if(!p)throw Error(m)};
 function owners(rows,N){let o=Array.from({length:N},()=>[]);assert(rows.length===N,"square");rows.forEach((row,r)=>{assert(row.length===3&&new Set(row).size===3,"proper");row.forEach((v,j)=>o[v].push([r,j]))});assert(o.every(x=>x.length===3),"cubic");return o}
 function counts(rows,t,N){let k=Array(N).fill(0);for(let r=0;r<N;r++)k[rows[r][t[r]]]++;return k}
 function station(rows,t,k){let lambda=[];
 for(let r=0;r<rows.length;r++){let a=k[rows[r][t[r]]]-1,b=k[rows[r][(t[r]+1)%3]],c=k[rows[r][(t[r]+2)%3]];if(b!==c||a<b)return null;lambda.push(2*(a-b))}
 return lambda}
 const sig=(j,t)=>mod(j-t)===0?0:mod(j-t)===1?1:-1;
 // scaled (4/3) Taylor quadratic = lambda4/3 diagonal minus2 signed derivative products
 function directQ(o,t,L,delta){let out=L.reduce((s,x,r)=>s+x*delta[r]*delta[r],0);for(let O of o)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let [r,a]=O[i],[s,b]=O[j];out-=2*sig(a,t[r])*sig(b,t[s])*delta[r]*delta[s]}return out}
 let latin=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)latin.push([i,3+j,6+mod(i+j)]);
 let O=owners(latin,9),stationary=0,exact=0,n1Cases=0,n2Only=0,negativeMinor=0,graphChecks=0;
 for(let z=0;z<3**9;z++){let q=z,t=[];for(let r=0;r<9;r++){t.push(q%3);q=Math.floor(q/3)}
  let k=counts(latin,t,9),L=station(latin,t,k);if(!L)continue;stationary++;
  if(k.every(x=>x===0||x===3)){exact++;continue}
  if(k.includes(1)){
    n1Cases++;let v=k.indexOf(1),r=O[v].find(([r,j])=>j===t[r])[0];assert(L[r]===0,"k1 zero");
    let w=latin[r][(t[r]+1)%3];assert(k[w]===0,"k1 row k0");
    let [s,j]=O[w].find(([s,j])=>s!==r);assert(j!==t[s],"neighbor unchosen");
    let shared=latin[r].filter(x=>latin[s].includes(x));assert(shared.length===1&&shared[0]===w,"sole material");
    let rsig=sig((t[r]+1)%3,t[r])*sig(j,t[s]);assert(rsig!==0,"cross");
    // scaled Hessian quadratic principal determinant = 0*L[s]−rsig²
    assert(-rsig*rsig<0,"negative principal");negativeMinor++;
  }else{
    n2Only++;let A=[],B=[],H=Array.from({length:9},()=>0),low=[];
    for(let r=0;r<9;r++){let [a,b,c]=[k[latin[r][t[r]]],k[latin[r][(t[r]+1)%3]],k[latin[r][(t[r]+2)%3]]];if(b===0&&c===0){A.push(r);H[latin[r][(t[r]+1)%3]]++;H[latin[r][(t[r]+2)%3]]++;if(a===2)low.push(r);assert(a===2||a===3,"A");}else{assert(a===3&&b===2&&c===2&&L[r]===0,"B");B.push(r)}}
    assert(k.every((x,i)=>x===0?H[i]===3:H[i]===0)&&low.length===2*k.filter(x=>x===2).length,"H degree low");
    let delta=Array(9).fill(0),vsum=Array(9).fill(0);for(let r of A){delta[r]=r%3-1;for(let j=0;j<3;j++)if(j!==t[r])vsum[latin[r][j]]+=sig(j,t[r])*delta[r]}
    let formula=6*delta.reduce((s,x)=>s+x*x,0)-vsum.reduce((s,x)=>s+x*x,0)-2*low.reduce((s,r)=>s+delta[r]*delta[r],0);
    assert(formula===directQ(O,t,L,delta),"H exact formula");graphChecks++;
  }
 }
 // Fixed n1>0 stationary proper cubic stock. Six k1 materials 0..5,
 // two k3 materials 6,7, four k0 materials 8..11.
 let small=[];for(let i=0;i<6;i++)small.push([6+(i%2),i,(i+1)%6]);
 let ee=[];for(let i=8;i<12;i++)for(let j=i+1;j<12;j++)ee.push([i,j]);
 for(let i=0;i<6;i++)small.push([i,...ee[i]]);
 let so=owners(small,12),st=Array(12).fill(0),sk=counts(small,st,12),sl=station(small,st,sk);
 assert(sl&&sk.filter(x=>x===1).length===6,"n1 stationary stock");
 for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)assert(small[i].filter(x=>small[j].includes(x)).length<=1,"small proper no two-row overlap");
 let rr=6,ww=small[rr][1],ss=so[ww].find(([i,j])=>i!==rr)[0],ssi=small[ss].indexOf(ww),cross=sig(1,0)*sig(ssi,0);
 assert(sl[rr]===0&&sl[ss]===0&&cross!==0,"zero principal");
 let dd=Array(12).fill(0);dd[rr]=1;dd[ss]=cross;
 let sq=directQ(so,st,sl,dd);assert(sq===-2,"n1 exact negative principal");
 // Fixed cubic H: central edge with depth-four binary branches, leaves in one cycle.
 let edges=[[0,1]],depth=[0,0],color=[0,1],front=[0,1],n=2;
 for(let level=1;level<=4;level++){let next=[];for(let v of front)for(let j=0;j<2;j++){let w=n++;depth[w]=level;color[w]=1-color[v];edges.push([v,w]);next.push(w)}front=next}
 for(let j=0;j<front.length;j++)edges.push([front[j],front[(j+1)%front.length]]);
 assert(n===62&&edges.length===93,"H size");
 let edgeAdj=edges.map(()=>[]);for(let i=0;i<edges.length;i++)for(let j=i+1;j<edges.length;j++)if(edges[i].some(x=>edges[j].includes(x))){edgeAdj[i].push(j);edgeAdj[j].push(i)}
 let dist=Array(edges.length).fill(-1),queue=[0];dist[0]=0;for(let i=0;i<queue.length;i++)for(let j of edgeAdj[queue[i]])if(dist[j]<0){dist[j]=dist[queue[i]]+1;queue.push(j)}
 let R=3,low=[0,1,...Array.from({length:10},(_,i)=>edges.length-1-i)],LS=new Set(low);assert(low.length===12&&dist[1]===1&&low.slice(2).every(i=>dist[i]>R),"fixed impurity");
 let n2=6,Bcount=3,N=edges.length+Bcount,n3=(edges.length-low.length+Bcount)/3;assert(n+n2+n3===N&&N%3===0,"physical N");
 let k2=Array.from({length:n2},(_,i)=>n+i),aChosen=Array(edges.length).fill(-1);
 // Pair each low root/near edge with remote edges, all 12 in pairs.
 for(let i=0;i<n2;i++){aChosen[low[i]]=aChosen[low[i+n2]]=k2[i]}
 let high=[];for(let r=0;r<edges.length;r++)if(!LS.has(r))high.push(r);for(let j=0;j<Bcount;j++)high.push(edges.length+j);
 let highChosen=new Map;for(let i=0;i<high.length;i++)highChosen.set(high[i],n+n2+Math.floor(i/3));
 for(let r=0;r<edges.length;r++)if(aChosen[r]<0)aChosen[r]=highChosen.get(r);
 let rows=edges.map(([u,v],r)=>color[u]===0?[aChosen[r],u,v]:[aChosen[r],v,u]);
 for(let j=0;j<Bcount;j++)rows.push([highChosen.get(edges.length+j),k2[2*j],k2[2*j+1]]);
 const own=owners(rows,N),t=Array(N).fill(0),k=counts(rows,t,N),L=station(rows,t,k);assert(L&&k.filter(x=>x===2).length===n2&&k.filter(x=>x===1).length===0,"stationary constructed");
 let delta=Array(N).fill(0);for(let e=0;e<edges.length;e++)if(dist[e]<=R)delta[e]=2**(R-dist[e]);let qdirect=directQ(own,t,L,delta);
 let Vsum=Array(n).fill(0);for(let r=0;r<edges.length;r++){Vsum[rows[r][1]]+=delta[r];Vsum[rows[r][2]]-=delta[r]}
 let base=6*delta.reduce((s,x)=>s+x*x,0)-Vsum.reduce((s,x)=>s+x*x,0),rootOnly=base-2*delta[0]*delta[0],qformula=base-2*low.reduce((s,r)=>s+delta[r]*delta[r],0);
 assert(rootOnly===2**(R+1),"root boundary scaled");assert(qdirect===qformula&&qformula===-16,"negative tree witness");
 return {status:"PASS",scope:"fixed abstract cubic controls; no actual highgirth claim for leaf-cycle stock",latin:{assignments:3**9,stationary,exact,n1Cases,n2Only,negativeMinor,graphChecks},k1Stock:{N:12,m:6,chosenZeroField:rr,neighbor:ss,scaledQuadratic:sq},tree:{Hvertices:n,Hedges:edges.length,N,lowEdges:low.length,rootRadius:R,ballSize:delta.filter(Boolean).length,secondLowDistance:dist[1],scaledBase:base,scaledRootOnly:rootOnly,scaledActualQuadratic:qdirect,scale:2**R}}
}

console.log(JSON.stringify(run(),null,2));
