const BANK=require("./stage1.json");
function det(mat){let M=mat.map(r=>r.slice()),n=M.length,sgn=1n,p=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&M[j][i]===0n)j++;if(j===n)return 0n;if(i!==j){let t=M[i];M[i]=M[j];M[j]=t;sgn=-sgn}let q=M[i][i];for(let a=i+1;a<n;a++)for(let b=i+1;b<n;b++)M[a][b]=(M[a][b]*q-M[a][i]*M[i][b])/p;for(let a=i+1;a<n;a++)M[a][i]=0n;p=q;}return sgn*M[n-1][n-1]}
function comb(n,k){let R=[];function go(a,S){if(S.length===k){R.push(S);return}for(let i=a;i<=n-k+S.length;i++)go(i+1,[...S,i])}go(0,[]);return R}
function facets(bank){let n=bank.rows.length,F=[],tests=0,zero=0;for(let T of comb(n,4)){let s=0,ok=true;for(let j=0;j<n;j++)if(!T.includes(j)){let d=det([...T,j].map(i=>bank.rows[i]));tests++;let q=d>0n?1:d<0n?-1:0;if(!q){zero++;ok=false;}if(!s)s=q;else if(s!==q)ok=false;}if(ok)F.push(T)}return{F,tests,zero}}


const key=R=>R.slice().sort((a,b)=>a-b).join(","), tris=T=>comb(4,3).map(I=>key(I.map(i=>T[i])));
let marks=[];for(let[a,b]of comb(3,2))for(let[i,j]of comb(4,2))marks.push([4*a+i,4*a+j,4*b+i,4*b+j]);
let marked=new Set(marks.map(key)),triList=marks.flatMap(tris).sort(),triMap=new Map(triList.map((s,i)=>[s,i]));
if(triMap.size!==72)throw Error("unique marked triangles");
function maskOf(F){let m=0n;for(let T of F)for(let k of tris(T))if(triMap.has(k)){let bit=1n<<BigInt(triMap.get(k));if(m&bit)return null;m|=bit;}return m;}
function paths(a,b,S){
 let L=[...S.map(i=>4*a+i),...S.map(i=>4*b+i)],out=[];
 for(let m=0;m<3;m++){
  let sign=Array.from({length:6},(_,i)=>((i%3===m?1:0)^(i>=3?1:0)));
  let un=[];for(let[i,j]of comb(6,2))if(sign[i]!==sign[j]&&i%3!==j%3)un.push(L.filter((_,k)=>k!==i&&k!==j));
  let adj=un.map(()=>[]);for(let i=0;i<un.length;i++)for(let j=i+1;j<un.length;j++){let I=un[i].filter(x=>un[j].includes(x));if(I.length===3&&new Set(I.map(x=>Math.floor(x/4))).size===2){adj[i].push(j);adj[j].push(i)}}
  let seen=new Set();for(let i=0;i<un.length;i++)if(!seen.has(i)){let C=[],q=[i];seen.add(i);while(q.length){let v=q.pop();C.push(un[v]);for(let w of adj[v])if(!seen.has(w)){seen.add(w);q.push(w)}}if(C.length!==3)throw Error("path length");let mask=maskOf(C);if(mask===null)throw Error("path duplicate triangle");out.push({m,F:C,mask});}
 }
 if(out.length!==6)throw Error("six options");return out;
}
let units=[];for(let S of comb(4,3))if(S.includes(3))for(let[a,b]of comb(3,2))units.push({S,a,b,O:paths(a,b,S)});
function valid(F){let I=new Map();for(let T of F)for(let t of tris(T)){if(!I.has(t))I.set(t,[]);I.get(t).push(T)}
 if([...I.values()].some(a=>a.length!==2))return"bad-ridge";
 // Each edge link cycle and each vertex link connected closed surface with Euler=2. Also orientability.
 for(let E of comb(12,2)){let S=F.filter(T=>E.every(i=>T.includes(i))).map(T=>T.filter(i=>!E.includes(i))),A=new Map();for(let[a,b]of S){if(!A.has(a))A.set(a,[]);if(!A.has(b))A.set(b,[]);A.get(a).push(b);A.get(b).push(a)}
 if(!A.size||[...A.values()].some(a=>a.length!==2))return"bad-edge";
 let start=A.keys().next().value,q=[start],seen=new Set([start]);while(q.length){let i=q.pop();for(let j of A.get(i))if(!seen.has(j)){seen.add(j);q.push(j)}}if(seen.size!==A.size)return"split-edge";
 }
 for(let i=0;i<12;i++){let V=F.filter(T=>T.includes(i)).map(T=>T.filter(j=>j!==i)),edges=new Set(V.flatMap(T=>comb(3,2).map(J=>key(J.map(k=>T[k]))))),vertices=new Set(V.flat());
 if(vertices.size!==11||vertices.size-edges.size+V.length!==2)return"bad-link-chi";
 let adj=V.map(()=>[]);for(let a=0;a<V.length;a++)for(let b=a+1;b<V.length;b++)if(V[a].filter(x=>V[b].includes(x)).length===2){adj[a].push(b);adj[b].push(a)}
 let seen=new Set([0]),q=[0];while(q.length){let a=q.pop();for(let b of adj[a])if(!seen.has(b)){seen.add(b);q.push(b)}}if(seen.size!==V.length)return"split-link";
 }
 let sorted=F.map(T=>T.slice().sort((a,b)=>a-b)),ix=new Map(sorted.map((r,i)=>[key(r),i])),sg=Array(F.length).fill(0);sg[0]=1;let q=[0];while(q.length){let i=q.pop(),T=sorted[i];for(let k=0;k<4;k++){let s=key(T.filter((_,j)=>j!==k)),U=I.get(s).find(U=>key(U)!==key(T)),j=ix.get(key(U)),h=sorted[j].findIndex(x=>!T.includes(x)),v=sg[i]*(((k+h)%2)?1:-1);if(sg[j]&&sg[j]!==v)return"nonorientable";if(!sg[j]){sg[j]=v;q.push(j)}}}if(sg.includes(0))return"split-complex";
 return"ok";
}
let out=[];
for(let B of BANK)for(let transpose of [false,true]){
 let P=B.sets[0],inv=Array(9);P.forEach((x,i)=>inv[x]=transpose?4*(i%3)+Math.floor(i/3):4*Math.floor(i/3)+i%3);
 let F=facets({rows:B.rows.map(r=>r.map(BigInt))}).F.map(T=>T.map(i=>inv[i]).sort((a,b)=>a-b));
 let A=F.filter(T=>!marked.has(key(T))&&new Set(T.map(x=>Math.floor(x/4))).size===3);
 if(A.length!==9)throw Error("nine old A facets");
 let init=maskOf(A);if(init===null)throw Error("old A overlap");
 let full=(1n<<72n)-1n,count=0,states=0,status={},sample=null,solutions=[];
 let U=units.map(x=>({...x,O:x.O.filter(o=>!(o.mask&init))}));
 // DFS MRV over groups and require each uncovered marked triangle has a possible future option
 function dfs(mask,left,tets){states++;if(!left.length){if(mask!==full)return;count++;let F=[...marks,...A,...tets],s=valid(F);status[s]=(status[s]??0)+1;if(s==="ok"){solutions.push(F);if(!sample)sample={F,A,B:tets};}return;}
  let best=-1,opts=null,union=mask;
  for(let i=0;i<left.length;i++){let q=left[i].O.filter(o=>!(o.mask&mask));if(!q.length)return;for(let o of q)union|=o.mask;if(opts===null||q.length<opts.length){best=i;opts=q}}
  if(union!==full)return;let Q=left.filter((_,i)=>i!==best);for(let o of opts)dfs(mask|o.mask,Q,[...tets,...o.F]);
 }
 dfs(init,U,[]);out.push({id:B.id,transpose,A,states,count,status,sample,solutions});
}
console.log(JSON.stringify(out));