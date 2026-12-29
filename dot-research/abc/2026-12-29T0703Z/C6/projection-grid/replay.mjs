// Node 18+. Exact full-dimensional hull facet enumeration; no hull package or tolerance.
const ok=(x,s)=>{if(!x)throw Error(s)};
const dot=(a,b)=>a.reduce((s,x,j)=>s+x*b[j],0n);
const det3=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
function normal(A){return [0,1,2,3].map(i=>(i%2?-1n:1n)*det3(...A.map(r=>r.filter((_,j)=>j!==i))))}
let results=[],totalFacets=0,totalQuad=0,totalFour=0,totalRows=0,totalInteriorFaceChecks=0,totalVertices=0;
for(const [q,M] of [[4,4],[5,5],[6,5],[5,6],[7,5],[6,6],[4,8],[8,4]]){
 const K=BigInt(1+q+M)**4n,B=120n*K**5n,D=4n*B,DS=D*D,labels=[],V=[];
 for(let y=1;y<=M;y++)for(let i=1;i<=q;i++){let X=BigInt(i*i),Y=D*BigInt(y)+BigInt(i);labels.push([i,y]);V.push([DS*X,D*Y,D*X*Y,Y*Y]);}
 let keys=new Map(),n=V.length,quad=0,rank3=0;const delta=V.map(a=>V.map(b=>b.map((x,j)=>x-a[j])));
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){
  quad++;let h=normal([delta[a][b],delta[a][c],delta[a][d]]);if(h.every(v=>!v))continue;rank3++;
  let pos=false,neg=false,C=[];for(let j=0;j<n;j++){let f=dot(delta[a][j],h);if(f>0n)pos=true;else if(f<0n)neg=true;else C.push(j);if(pos&&neg)break;}
  if(pos&&neg)continue;ok(pos||neg,"full dimension");keys.set(C.join(","),C);
 }
 let F=[...keys.values()],count4=F.filter(C=>C.length===4).length,seen=new Set();
 for(let y=1;y<=M;y++){let f=F.find(C=>C.length===q&&C.every(j=>labels[j][1]===y));ok(f,"row facet absent");f.forEach(i=>seen.add(i));totalRows++;}
 ok(seen.size===n,"all labels row vertices");totalVertices+=seen.size;
 let S=new Set();labels.forEach(([x,y],i)=>{if(x>1&&x<q&&y>1&&y<M&&(!(y%2)||!(x%2)))S.add(i)});
 let nsel=(q-2)*Math.ceil((M-2)/2)+Math.ceil((q-2)/2)*Math.floor((M-2)/2);
 ok(S.size===nsel,"density bound construction");for(const C of F){ok(!C.every(i=>S.has(i)),"independent set violated");
  const R=C.map(i=>labels[i]).filter(([x,y])=>x>1&&x<q&&y>1&&y<M);
  if(R.length){const Y=R.map(r=>r[1]);ok(Math.max(...Y)-Math.min(...Y)<=1,"interior rows");totalInteriorFaceChecks++;}
  const allInterior=C.every(i=>labels[i][0]>1&&labels[i][0]<q);if(allInterior)for(let y=1;y<=M;y++){let X=C.map(i=>labels[i]).filter(r=>r[1]===y).map(r=>r[0]);ok(X.length<=2,"row contacts");if(X.length===2)ok(X[1]===X[0]+1,"row adjacency")}}
 let histogram={};for(const C of F)histogram[C.length]=(histogram[C.length]||0)+1;
 results.push({q,M,vertices:n,quadruples:quad,independentQuadruples:rank3,facets:F.length,facetSizeHistogram:histogram,selected:S.size,denominatorBits:D.toString(2).length});
 totalFacets+=F.length;totalQuad+=quad;totalFour+=count4;
}
console.log(JSON.stringify({totals:{totalFacets,totalQuad,totalFour,totalRows,totalInteriorFaceChecks,totalVertices},results},null,2));