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
function interp(core,ts,t){let U=ts.map((a,i)=>{let n=1n,d=1n;for(let j=0;j<4;j++)if(j!==i){n*=t-ts[j];d*=a-ts[j]}A(6n*n%d===0n,"integer scaled Lagrange");return 6n*n/d});let D=6n*core.reduce((a,row)=>a*row[0],1n),X=Array(3).fill(0n);
 for(let i=0;i<4;i++){let f=U[i]*(D/(6n*core[i][0]));for(let j=0;j<3;j++)X[j]+=f*core[i][j+1]}return norm([D,...X]);
}
function hsign(p,core,ts,a,b){let d=det(core),z=0n;for(let i=0;i<4;i++){let R=core.slice();R[i]=p;z+=det(R)*core[i][0]*(ts[i]-a)*(ts[i]-b)}return z*d;}
function lifted([D,...x]){return [D*D,...x.map(t=>D*t),sq(x)]}
function spherePower(p,T){let a=det(T),b=det([...T,p].map(lifted));return a*b}
function build(r,s,K,L,full=false){
 const d=[-1n,-1n,1n],P1=[1n,0n,0n,0n,1n],P2=inverse([1n,...d.map(a=>a*K)]),Pstar=inverse([1n,...d.map(a=>a*2n*K)]);
 const C0=[[1n,0n,0n,0n],[1n,1n,0n,0n],[1n,0n,1n,0n],[1n,0n,0n,1n]],C=C0.map(inverse),O2=rotation(P2),Os=rotation(Pstar);
 let n=4+2*r+2*s,rows=C.map(row=>row.slice()),marked=[[0,1,2,3]],hChecks=0,coreChecks=0;
 const arms=[{O:null,other:P2,ts:[1n,2n,3n,4n],r,start:4,pairs:[[0,1],[2,3]]},{O:O2,other:P1,ts:[2n,4n,1n,3n],r:s,start:4+2*r,pairs:[[0,2],[1,3]]}];
 for(const arm of arms){
  let core=C.map(a=>chart(a,arm.O)),other=chart(arm.other,arm.O),star=chart(Pstar,arm.O);
  for(const p of [other,star]){A(spherePower(p,core)>0n,"other and star outside core ball");coreChecks++;
   for(const [a,b] of [[1n,2n],[3n,4n]]){A(hsign(p,core,arm.ts,a,b)>0n,"positive quadratic boundary form");hChecks++;}}
  let atoms=[...arm.pairs,...Array.from({length:arm.r},(_,i)=>[arm.start+2*i,arm.start+2*i+1])];
  for(let i=0;i<2*arm.r;i++)rows[arm.start+i]=unchart(interp(core,arm.ts,L*BigInt(i+1)),arm.O);
  for(const [i,j] of comb(atoms.length,2)){if(i===0&&j===1)continue;marked.push([...atoms[i],...atoms[j]].sort((a,b)=>a-b))}
 }
 for(let row of rows)A(row[0]>0n&&sq(row.slice(1))===row[0]*row[0],"exact unit sphere");
 for(let [i,j]of comb(n,2))A(rows[i].slice(1).some((a,k)=>a*rows[j][0]!==rows[j][k+1]*rows[i][0]),"distinct points");
 const R=rows.map(row=>chart(row,Os)),lift=R.map(lifted);
 let supports=0,poles=0,spheres=0,zero5=0,zero4=0;
 for(const T of marked){let d0=0n;for(let j=0;j<n;j++)if(!T.includes(j)){let v=det([...T,j].map(i=>rows[i]));if(!d0)d0=v;A(v*d0>0n,"strict selected actual facet");supports++}
  A(det([...T.map(i=>rows[i]),Pstar])*d0>0n,"common safe pole");poles++;
  let a=det(T.map(i=>R[i]));A(a!==0n,"nonzero spatial tetra");
  for(let j=0;j<n;j++)if(!T.includes(j)){A(det([...T,j].map(i=>lift[i]))*a>0n,"strict ordinary Delaunay");spheres++}
 }
 for(const T of comb(n,5))if(det(T.map(i=>rows[i]))===0n)zero5++;
 for(const T of comb(n,4))if(det(T.map(i=>R[i]))===0n)zero4++;
 let result={r,s,K:String(K),L:String(L),n,marks:marked.length,hChecks,coreChecks,supports,poles,spheres,zero5,zero4};
 if(full)Object.assign(result,{sphere:rows.map(r=>r.map(String)),projection:R.map(r=>r.map(String)),pole:Pstar.map(String),marked});
 return result;
}

function hostControl(rows,c,fullRows,shortRows,common,extra,bank){
 let assign=new Map(),put=(a,b,i)=>assign.set(a*c+b,i),[a,b]=fullRows,[u,v]=common;
 put(a,u,0);put(b,u,1);put(a,v,2);put(b,v,3);
 let k=4;for(let j of extra){put(a,j,k++);put(b,j,k++)}for(let i of shortRows){put(i,u,k++);put(i,v,k++)}
 let V=[],marks=[];for(let i=0;i<rows.length;i++)for(let j=0;j<c;j++)if(rows[i]>>j&1)V.push(i*c+j);
 let P=V.map(x=>assign.get(x));A(P.every(i=>i!==undefined)&&new Set(P).size===V.length&&P.length===bank.n,"host bijection");
 for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++)for(let a=0;a<c;a++)for(let b=a+1;b<c;b++)if(((rows[i]&rows[j])>>a&1)&&((rows[i]&rows[j])>>b&1))marks.push([i*c+a,i*c+b,j*c+a,j*c+b].map(x=>assign.get(x)).sort((a,b)=>a-b).join(","));
 A(new Set(marks).size===bank.marked.length&&bank.marked.every(T=>marks.includes(T.join(","))),"exact host rectangle equality");
 return{rows,c,permutation:P,marks:marks.length};
}
const reports=[build(1,1,10n,10n),build(2,2,10n,10n,true),build(3,1,10n,10n,true),build(3,3,10n,10n)];
const hosts=[hostControl([10,10,15,15],4,[2,3],[0,1],[1,3],[0,2],reports[1]),hostControl([10,31,31],5,[1,2],[0],[1,3],[0,2,4],reports[2])];
console.log(JSON.stringify({reports,hosts},null,2));