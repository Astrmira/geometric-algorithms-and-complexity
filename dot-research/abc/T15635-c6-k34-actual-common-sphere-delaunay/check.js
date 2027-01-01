const BANK=require("./bank.json");
// Exact common-sphere crossed-pair-clique gluing. Node.js, BigInt only.
const A=(x,m)=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x;
function comb(n,k){let R=[];function go(a,S){if(S.length===k){R.push(S);return}for(let i=a;i<=n-k+S.length;i++)go(i+1,[...S,i])}go(0,[]);return R}

function det(mat){let M=mat.map(r=>r.slice()),n=M.length,sgn=1n,p=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&M[j][i]===0n)j++;if(j===n)return 0n;if(i!==j){let t=M[i];M[i]=M[j];M[j]=t;sgn=-sgn}let q=M[i][i];for(let a=i+1;a<n;a++)for(let b=i+1;b<n;b++){let t=M[a][b]*q-M[a][i]*M[i][b];A(t%p===0n,"bareiss exact");M[a][b]=t/p}for(let a=i+1;a<n;a++)M[a][i]=0n;p=q;}return sgn*M[n-1][n-1]}

function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a}
function norm(r){let d=r.reduce((g,x)=>gcd(g,x),0n);A(d>0n&&r[0]!==0n,"nonzero homogeneous");if(r[0]<0n)d=-d;return r.map(x=>x/d)}
const sq=x=>x.reduce((s,a)=>s+a*a,0n),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
function inverse([D,...X]){let z=sq(X);return norm([D*D+z,...X.map(a=>2n*D*a),z-D*D])}
function project([D,...X]){A(D-X[3]>0n,"pole distinct");return norm([D-X[3],...X.slice(0,3)])}
function rotation([W,A,B,C,Z]){let X=[A,B,C],den=W*(W+Z);if(!den)throw Error("antipodal rotation");let R=X.map((x,i)=>[...X.map((y,j)=>(i===j?den:0n)-x*y),-x*(W+Z)]);R.push([...X.map(x=>x*(W+Z)),Z*(W+Z)]);return{den,R}}
function rotate(row,O,transpose=false){if(!O)return row.slice();let[D,...x]=row,{den,R}=O;return norm([D*den,...R.map((r,i)=>dot(transpose?R.map(a=>a[i]):r,x))])}
function chart(row,O){return project(rotate(row,O))}
function unchart(row,O){return rotate(inverse(row),O,true)}

let rows=BANK.rows.map(r=>r.map(BigInt)),P=BANK.pole.map(BigInt),n=rows.length;A(n===12&&P[0]>0n&&sq(P.slice(1))===P[0]*P[0],"safe pole exact unit");
for(let r of rows)A(r[0]>0n&&sq(r.slice(1))===r[0]*r[0],"unit sphere point");
for(let T of comb(n,2)){let[a,b]=T.map(i=>rows[i]);A(a.slice(1).some((x,i)=>x*b[0]!==b[i+1]*a[0]),"distinct labels");}
const key=T=>T.slice().sort((a,b)=>a-b).join(",");
let signs="",basis=0;for(let T of comb(n,5)){let d=det(T.map(i=>rows[i]));A(d!==0n,"all sphere affine bases nonzero");signs+=d>0n?"0":"1";basis++}
let agree=signs===BANK.targetChirotope,rev=signs.split("").every((a,i)=>a!==BANK.targetChirotope[i]);A(agree||rev,"exact target 792 signs");
let facets=[],facetTests=0;for(let T of comb(n,4)){let s=0n,ok=true;for(let j=0;j<n;j++)if(!T.includes(j)){let d=det([...T,j].map(i=>rows[i]));A(d!==0n,"nonzero facet test");if(!s)s=d;else if(s*d<0n)ok=false;facetTests++}if(ok)facets.push(T)}
let actual=new Set(facets.map(key));A(actual.size===54&&BANK.targetFacets.length===54&&BANK.targetFacets.every(T=>actual.has(key(T))),"exact full facet list");
let marks=[];for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)marks.push([4*a+i,4*a+j,4*b+i,4*b+j]);
A(marks.length===18&&marks.every(T=>actual.has(key(T))),"all rectangles");
let O=rotation(P),R=rows.map(r=>chart(r,O)),L=R.map(([D,...x])=>[D*D,...x.map(v=>v*D),sq(x)]),vol=0,liftGP=0,poles=0,strict=0,zeroVol=0;
for(let T of comb(n,4)){if(det(T.map(i=>R[i]))===0n)zeroVol++;vol++}
for(let T of comb(n,5)){A(det(T.map(i=>L[i]))!==0n,"all projected lifted five bases");liftGP++;}
for(let T of marks){let j=Array.from({length:n},(_,i)=>i).find(i=>!T.includes(i)),d=det([...T,j].map(i=>rows[i]));A(det([...T.map(i=>rows[i]),P])*d>0n,"pole strict outside cap");poles++;
 let a=det(T.map(i=>R[i]));A(a!==0n,"each true Delaunay tet spatial volume");for(let j=0;j<n;j++)if(!T.includes(j)){A(det([...T,j].map(i=>L[i]))*a>0n,"strict real Delaunay sphere");strict++}}
let tris=new Set(facets.flatMap(T=>comb(4,3).map(I=>key(I.map(i=>T[i]))))),col=[0,1,2,3].map(i=>Number(tris.has(key([i,i+4,i+8])))),row=Array.from({length:3},(_,a)=>comb(4,3).filter(I=>tris.has(key(I.map(i=>4*a+i)))));
A(col.join(",")==="1,1,1,0","distinguished columns");A(row.every(R=>R.length===3&&R.every(T=>T.includes(3))),"three row disks");
let markedTri=new Set(marks.flatMap(T=>comb(4,3).map(I=>key(I.map(i=>T[i]))))),un=facets.filter(T=>!marks.some(U=>key(U)===key(T))),adj=un.map((T,i)=>un.map((U,j)=>i!==j&&T.filter(x=>U.includes(x)).length===3?j:-1).filter(j=>j>=0));
for(let j=0;j<un.length;j++){A(comb(4,3).filter(I=>markedTri.has(key(I.map(i=>un[j][i])))).length===2&&adj[j].length===2,"saturation unmarked facets");}
let cyc=[],seen=new Set();for(let i=0;i<un.length;i++)if(!seen.has(i)){let q=[i],c=[];seen.add(i);while(q.length){let j=q.pop();c.push(j);for(let k of adj[j])if(!seen.has(k)){seen.add(k);q.push(k)}}cyc.push(c.length)}
console.log(JSON.stringify({n,facets:facets.length,marks:marks.length,basis,signGlobalReversal:rev,facetTests,vol,zeroVol,liftGP,poles,strict,col,row,unmarkedDualCycles:cyc,facetList:facets,projection:R.map(r=>r.map(String))},null,2));