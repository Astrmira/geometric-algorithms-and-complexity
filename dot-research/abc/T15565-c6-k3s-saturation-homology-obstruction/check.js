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

const inv=Array(n);P.forEach((x,i)=>inv[x]=i);
F=F.map(T=>T.map(i=>inv[i]).sort((a,b)=>a-b));let mark=new Set(C.map(T=>key(T.map(i=>inv[i]))));
const allTri=new Set(F.flatMap(T=>comb(4,3).map(I=>key(I.map(i=>T[i])))));
let A=[],B=[];for(let T of F)if(!mark.has(key(T))){let nr=new Set(T.map(i=>Math.floor(i/3))).size,nc=new Set(T.map(i=>i%3)).size;assert(nr===3&&nc===2||nr===2&&nc===3,"saturation types");(nr===3?A:B).push(T)}
let arcs=[];for(let T of A){let cols=T.map(i=>i%3);for(let a=0;a<3;a++)if(cols.filter(x=>x===a).length===3)arcs.push([a,cols.find(x=>x!==a)])}
let q=[0,1,2].map(i=>Number(allTri.has(key([i,i+3,i+6])))),row=[0,1,2].map(i=>Number(allTri.has(key([3*i,3*i+1,3*i+2]))));
assert(q.every(x=>x===1)&&row.every(x=>x===1),"all three column and row triangles");
function rank(V){let piv=new Map();for(let x of V){while(x){let k=x.toString(2).length-1;if(piv.has(k))x^=piv.get(k);else{piv.set(k,x);break}}}return piv.size}
function complex(cols){let K=[[],[],[],[]];for(let T of F)for(let d=0;d<=3;d++)for(let I of comb(4,d+1)){let R=I.map(i=>T[i]);if(R.every(i=>cols.includes(i%3))){let k=key(R);if(!K[d].includes(k))K[d].push(k)}}
 let r=[0,0,0,0,0];for(let d=1;d<=3;d++){let I=new Map(K[d-1].map((s,i)=>[s,i]));r[d]=rank(K[d].map(s=>{let V=s.split(",");return V.reduce((b,_,i)=>b^(1n<<BigInt(I.get(V.filter((_,j)=>i!==j).join(",")))),0n)}))}
 let b=K.map((L,i)=>L.length-r[i]-r[i+1]),chi=K.reduce((z,L,i)=>z+(i%2?-1:1)*L.length,0),out=arcs.filter(([a,b])=>cols.includes(a)&&!cols.includes(b)).length;
 assert(b[0]===1&&b[2]===0&&b[3]===0&&chi===1-b[1]&&chi===out/2,"exact column subset homology");
 return{cols,faces:K.map(L=>L.length),rank:r,betti:b,chi,out};}
let subsets=[];for(let k=1;k<3;k++)for(let S of comb(3,k))subsets.push(complex(S));
const E=comb(4,2),cycles=comb(3,2).map(([i,j])=>E.reduce((z,[a,b],k)=>[i,j,3].includes(a)&&[i,j,3].includes(b)?z|(1n<<BigInt(k)):z,0n));assert(rank(cycles)===3,"three triangles fundamental K4 cycle basis");
console.log(JSON.stringify({A:A.length,B:B.length,q,row,arcs,subsets,K4CycleBasisRank:rank(cycles)},null,2));