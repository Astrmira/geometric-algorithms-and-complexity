// True 3-arm convex obstruction and exact proper straight Schlegel-style counterexample.
// Node.js BigInt, no dependencies.
const A=(x,m)=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x;
function det(mat){let M=mat.map(r=>r.slice()),n=M.length,sgn=1n,p=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&M[j][i]===0n)j++;if(j===n)return 0n;if(i!==j){let t=M[i];M[i]=M[j];M[j]=t;sgn=-sgn}let q=M[i][i];for(let a=i+1;a<n;a++)for(let b=i+1;b<n;b++){let t=M[a][b]*q-M[a][i]*M[i][b];A(t%p===0n,"bareiss exact");M[a][b]=t/p}for(let a=i+1;a<n;a++)M[a][i]=0n;p=q;}return sgn*M[n-1][n-1]}


function comb(n,k){let R=[];function go(a,S){if(S.length===k){R.push(S);return}for(let i=a;i<=n-k+S.length;i++)go(i+1,[...S,i])}go(0,[]);return R}
const M=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]],cycles=[];
for(let a of M[2])for(let b of M[0])for(let c of M[1]){let E=[a,b,c],count=Array.from({length:4},(_,i)=>E.filter(z=>z.includes(i)).length);A(count.includes(0)||count.includes(3),"strict sign cycle contradiction");cycles.push({E,count,kind:count.includes(3)?"star":"triangle"})}
const anchor=[[4n,1n,1n,1n,1n],[12n,2n,1n,1n,8n],[21n,4n,8n,1n,8n]],V=[[1n,-1n,1n,-1n],[1n,1n,-1n,-1n],[1n,1n,-1n,-1n]],Q=1000n;
let rows=Array.from({length:4},(_,i)=>[1n,...Array.from({length:4},(_,j)=>i===j?1n:0n)]);
for(let i=0;i<3;i++)for(let z of [-1n,1n]){let[D,...X]=anchor[i];let p=[D*Q,...X.map((a,j)=>a*Q+z*D*V[i][j])];A(p.slice(1).every(a=>a>0n)&&p.slice(1).reduce((s,a)=>s+a,0n)===p[0],"strict inside core tetra");rows.push(p)}
let marked=[];for(let i=0;i<3;i++)for(let e of M[i])marked.push([...e,4+2*i,5+2*i]);
for(const T of marked)A(det(T.map(i=>rows[i].slice(1)))!==0n,"actual nonzero spatial volume");
function project(row,k){let X=row.slice(1).filter((_,i)=>i!==k);let D=X.reduce((s,x)=>s+x,0n);A(D>0n,"project onto opposite facet");return[D,X[0],X[1]]}
function compare(a,b){let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0}
function interval(R,a,b){let v=R.map(([D,x,y])=>[a*x+b*y,D]).sort(compare);return[v[0],v.at(-1)]}
const witnesses=[];let edgePairs=0,vertexPairs=0;
for(let [i,j] of comb(6,2)){let T=marked[i],U=marked[j],I=T.filter(x=>U.includes(x));
 if(I.length===2){A(Math.floor(i/2)===Math.floor(j/2),"same arm");let arm=Math.floor(i/2),S=M[arm][0],m=anchor[arm],score=p=>S.reduce((s,k)=>s+p[k+1]*m[0],0n)-p[0]*S.reduce((s,k)=>s+m[k+1],0n);
 A(I.every(x=>score(rows[x])===0n)&&T.filter(x=>!I.includes(x)).every(x=>score(rows[x])>0n)&&U.filter(x=>!I.includes(x)).every(x=>score(rows[x])<0n),"strict separation by common edge plane");edgePairs++;witnesses.push({i,j,shared:I,kind:"common-edge plane"});continue;}
 A(I.length===1&&I[0]<4,"cross-arm common core vertex");let k=I[0],P=T.filter(x=>x!==k).map(x=>project(rows[x],k)),R=U.filter(x=>x!==k).map(x=>project(rows[x],k)),sep=null;
 A(det(P)!==0n&&det(R)!==0n,"nondegenerate opposite-face projected triangles");
 for(let C of [P,R])for(let[a,b]of comb(3,2)){let p=C[a],q=C[b],dx=q[1]*p[0]-p[1]*q[0],dy=q[2]*p[0]-p[2]*q[0];let ux=-dy,uy=dx;if(!ux&&!uy)continue;let S=interval(P,ux,uy),T=interval(R,ux,uy);if(compare(S[1],T[0])<0||compare(T[1],S[0])<0){sep={axis:[ux,uy].map(String),intervals:[S,T].map(R=>R.map(([a,b])=>[String(a),String(b)]))};break}}
 A(sep,"strict opposite-face projected triangle separation");vertexPairs++;witnesses.push({i,j,shared:I,kind:"common-vertex cone",...sep});
}
console.log(JSON.stringify({cycles,rows:rows.map(r=>r.map(String)),marked,edgePairs,vertexPairs,witnesses},null,2));