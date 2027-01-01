const BANK=require("./bank.json");
const assert=(x,m)=>{if(!x)throw Error(m)};
function det(mat){let M=mat.map(r=>r.slice()),n=M.length,sgn=1n,p=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&M[j][i]===0n)j++;if(j===n)return 0n;if(i!==j){let t=M[i];M[i]=M[j];M[j]=t;sgn=-sgn}let q=M[i][i];for(let a=i+1;a<n;a++)for(let b=i+1;b<n;b++){let num=M[a][b]*q-M[a][i]*M[i][b];assert(num%p===0n,"Bareiss exact");M[a][b]=num/p;}for(let a=i+1;a<n;a++)M[a][i]=0n;p=q;}return sgn*M[n-1][n-1]}
function comb(n,k){let R=[];function go(a,S){if(S.length===k){R.push(S);return}for(let i=a;i<=n-k+S.length;i++)go(i+1,[...S,i])}go(0,[]);return R}
const ss=r=>r.reduce((s,x)=>s+x*x,0n);

const key=R=>R.slice().sort((a,b)=>a-b).join(",");
let n=9,rows=BANK.rows.map(r=>r.map(BigInt)),P=BANK.permutation,[H,...pole]=BANK.pole.map(BigInt);
assert(P.length===n&&new Set(P).size===n,"permutation");for(let[D,...x]of rows)assert(D>0n&&ss(x)===D*D,"unit sphere");
assert(H>0n&&ss(pole)===H*H,"safe pole norm");
let F=[],Fsign=new Map(),basisChecks=0;
for(let T of comb(n,5)){assert(det(T.map(i=>rows[i]))!==0n,"sphere GP");basisChecks++}
for(let T of comb(n,4)){let s=0,ok=true;for(let j=0;j<n;j++)if(!T.includes(j)){let d=det([...T,j].map(i=>rows[i])),z=d>0n?1:-1;if(s&&s!==z)ok=false;s=z;}if(ok){F.push(T);Fsign.set(key(T),s)}}
let C=[],triples=new Set();
for(let[a,b]of comb(3,2))for(let[c,d]of comb(3,2)){
 let T=[P[3*a+c],P[3*a+d],P[3*b+c],P[3*b+d]];assert(Fsign.has(key(T)),"actual rectangle facet");C.push(T);for(let U of comb(4,3)){let k=key(U.map(i=>T[i]));assert(!triples.has(k),"marked triangle unique");triples.add(k)}}
assert(new Set(C.map(key)).size===9&&F.length===27,"saturation");
let v=pole.map((x,i)=>x-(i===3?H:0n)),S=ss(v);
let r3=rows.map(([D,...x])=>{let den=S||1n,Y;if(S){let a=x.reduce((s,e,i)=>s+e*v[i],0n);Y=x.map((e,i)=>S*e-2n*a*v[i]);}else Y=x;let W0=D*den-Y[3];assert(W0>0n,"finite stereographic point");return[W0,...Y.slice(0,3)]}),lift=r3.map(([D,...x])=>[D*D,...x.map(t=>D*t),ss(x)]);
let volumes=0,sphereChecks=0,delaunayChecks=0,poleChecks=0;
for(let T of comb(n,4)){assert(det(T.map(i=>r3[i]))!==0n,"projected GP");volumes++}
for(let T of C){let j=Array.from({length:n},(_,i)=>i).find(i=>!T.includes(i)),sg=det([...T,j].map(i=>rows[i])),a=det(T.map(i=>r3[i]));assert(det([...T.map(i=>rows[i]),[H,...pole]])*sg>0n,"safe pole");poleChecks++;
 for(let j=0;j<n;j++)if(!T.includes(j)){assert(det([...T,j].map(i=>rows[i]))*sg>0n,"strict facet");sphereChecks++;assert(det([...T,j].map(i=>lift[i]))*a>0n,"actual sphere");delaunayChecks++}}
let marked=new Set(C.map(key)),U=F.filter(T=>!marked.has(key(T))),adj=U.map(()=>[]),triangleHits=0;
for(let i=0;i<U.length;i++){let T=U[i],count=comb(4,3).filter(J=>triples.has(key(J.map(j=>T[j])))).length;assert(count===2,"unmarked saturation");triangleHits+=count;
 for(let j=0;j<U.length;j++)if(i!==j&&T.filter(x=>U[j].includes(x)).length===3)adj[i].push(j);assert(adj[i].length===2,"2-regular unmarked dual")}
let seen=new Set(),cycles=[];for(let i=0;i<U.length;i++)if(!seen.has(i)){let q=[i];seen.add(i);let R=[];while(q.length){let x=q.pop();R.push(x);for(let y of adj[x])if(!seen.has(y)){seen.add(y);q.push(y)}}cycles.push(R.length)}
let cross=[];
for(let[a,b]of comb(3,2))for(let[c,d]of comb(3,2)){let t=[P[3*a+c],P[3*a+d],P[3*b+c],P[3*b+d]],f=[0,1,2].find(x=>x!==a&&x!==b),k=[0,1,2].find(x=>x!==c&&x!==d),X=[P[3*a+k],P[3*b+k]],Y=[P[3*f+c],P[3*f+d]],pattern=null;
 for(let x of X)for(let y of Y){let W=[...t,x,y],cof=W.map((_,j)=>(j%2?-1n:1n)*det(W.filter((_,k)=>k!==j).map(i=>rows[i])));assert(cof.every(a=>a!==0n),"circuit strict");let pos=cof.slice(0,4).map(a=>a*cof[4]>0n?1:0).join("");assert(cof[4]*cof[5]<0n&&(pos==="1001"||pos==="0110"),"actual cross Radon checkerboard");
  if(pattern===null)pattern=pos;else assert(pattern===pos,"uniform cross endpoint signs");}
 cross.push({a,b,c,d,extraRow:f,extraCol:k,pattern});
}
// Four-edge bipartite graph exhaustive classification of P4 triple counts
let census={};
for(let S of comb(16,4)){
 function p4(V){let R=V.map(x=>x>>2),C=V.map(x=>x&3),rr=new Set(R),cc=new Set(C);return rr.size===2&&cc.size===2;}
 let count=comb(4,3).filter(I=>p4(I.map(i=>S[i]))).length;
 let rect=new Set(S.map(x=>x>>2)).size===2&&new Set(S.map(x=>x&3)).size===2;
 assert(rect?count===4:count<=2,"four-edge graph bound");let k=(rect?"rectangle":"other")+":"+count;census[k]=(census[k]??0)+1;
}
console.log(JSON.stringify({n,facets:F.length,marked:C.length,markedTriangles:triples.size,unmarked:U.length,triangleHits,cycles,basisChecks,volumes,poleChecks,sphereChecks,delaunayChecks,cross,graphCensus:census},null,2));