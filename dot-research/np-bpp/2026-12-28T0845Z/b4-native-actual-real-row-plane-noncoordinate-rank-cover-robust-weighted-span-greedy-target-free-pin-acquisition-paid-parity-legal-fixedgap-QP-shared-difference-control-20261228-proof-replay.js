// Fixed noncoordinate-hit carrier and true physical paid near word.
function assert(x,m){if(!x)throw Error(m)}
function rank(A,p){let B=A.map(r=>r.map(x=>(x%p+p)%p)),r=0,d=B[0].length,M=x=>(x%p+p)%p;for(let j=0;j<d&&r<B.length;j++){let k=r;while(k<B.length&&!B[k][j])k++;if(k===B.length)continue;[B[k],B[r]]=[B[r],B[k]];let a=1;while(M(a*B[r][j])!==1)a++;for(let q=j;q<d;q++)B[r][q]=M(a*B[r][q]);for(let i=r+1;i<B.length;i++)if(B[i][j]){let a=B[i][j];for(let q=j;q<d;q++)B[i][q]=M(B[i][q]-a*B[r][q])}r++}return r}
function make(m,R){let D=m+1,L=4*m-1,rows=[],norm=[],hid=Array(D).fill(0);hid[0]=1;
 const id=(i,t)=>3*i+t;for(let i=0;i<m;i++){let a=hid.slice(),b=hid.map(x=>-x),c=Array(D).fill(0);a[i+1]=1;b[i+1]=1;c[i+1]=-2;norm.push(a,b,c);for(let q=0;q<R;q++)rows.push([id(i,0),id(i,1),id(i,2)]);}
 for(let i=0;i<m-1;i++){let z=Array(D).fill(0);z[i+1]=z[i+2]=-1;let t=norm.length;norm.push(z);rows.push([id(i,0),id(i+1,1),t],[id(i,1),id(i+1,0),t]);}
 let M=rows.length;assert(norm.length===L&&M===R*m+2*(m-1),'logical counts');
 let A=rows.map(r=>Array.from({length:L},(_,j)=>+r.includes(j))),ranks=[2,101].map(p=>rank(A,p));assert(ranks.every(r=>r===L-D),'full chart ranks');
 let hits=0,U=[norm[0],norm[1]],uncovered=[];
 for(let [j,row] of rows.entries()){assert(row.length===3&&new Set(row).size===3,'logical proper');for(let k=0;k<D;k++)assert(row.reduce((s,i)=>s+norm[i][k],0)===0,'logical normals');
  assert(rank(row.map(i=>norm[i]),101)===2,'rank2');if(rank([...row.map(i=>norm[i]),hid],101)===2)hits++;
  if(rank([...U,...row.map(i=>norm[i])],101)===4)uncovered.push(j);
 }
 assert(norm.every(n=>rank([n,hid],101)===2),'hidden h noncoordinate');assert(hits===R*m&&uncovered.length===2*(m-2),'known plane intersection counts');
 let trueBits=Array.from({length:L},(_,j)=>j<3*m?+(j%3===2):1),near=trueBits.slice();for(let i=1;i<m-1;i++)near[3*m+i]=0;
 function physical(bits){let PR=[],PV=[],old=[];for(let q=0;q<3;q++)for(let row of rows){let p=[];for(let i of row){p.push(PV.length);PV.push(bits[i]);old.push(i)}PR.push(p)}
 let high=PV.length;for(let i=0;i<L;i++){let a=[...Array(high).keys()].filter(j=>old[j]===i);assert(a.length%3===0,'clone groups');for(let sh of [0,1])for(let q=0;q<a.length;q+=3){let u=PV.length,v=u+1;PV.push(0,1-bits[i]);for(let j=0;j<3;j++)PR.push([a[(q+j+sh)%a.length],u,v]);}}
 assert(PV.length===21*M&&PR.length===PV.length,'physical counts');let degree=Array(PV.length).fill(0),inc=Array.from({length:PV.length},()=>[]),s=new Set;for(let [r,row] of PR.entries()){assert(new Set(row).size===3,'proper');let key=row.slice().sort((a,b)=>a-b).join(',');assert(!s.has(key),'distinct');s.add(key);for(let i of row){degree[i]++;inc[i].push(r)}}assert(degree.every(x=>x===3),'cubic');
 let vis=new Set([0]),q=[0];while(q.length){let v=q.pop();for(let r of inc[v])for(let i of PR[r])if(!vis.has(i)){vis.add(i);q.push(i)}}assert(vis.size===PV.length,'connected');
 let hist=[0,0,0,0];for(let row of PR)hist[row.reduce((s,i)=>s+PV[i],0)]++;let W=PV.reduce((s,v)=>s+v,0);return {N:PV.length,W,D:hist[0]+hist[2],hist,legal:W<=PV.length/3};
 }
 let exact=physical(trueBits),nearOut=physical(near),B=3*(M-hits),T=3*uncovered.length;
 assert(exact.D===0&&nearOut.D===T&&nearOut.legal,'actual paid word');
 return {m,R,M,L,D,ranks,hitOriginalPlanes:hits,noncoordinate:true,fullActualN:21*M,projectedRowMass:3*M,B,T,firstSampleHit:' '+(R*m)+'/'+M,exact,near:nearOut};
}
return [make(3,4),make(5,8)];