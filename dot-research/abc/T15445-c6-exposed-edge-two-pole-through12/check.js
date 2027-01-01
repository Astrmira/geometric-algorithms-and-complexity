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
function interp(core,ts,t){let U=ts.map((a,i)=>{let n=1n,d=1n;for(let j=0;j<4;j++)if(j!==i){n*=t-ts[j];d*=a-ts[j]}if(d<0n){d=-d;n=-n}return[n,d]});
 let D=1n;for(let i=0;i<4;i++){let q=U[i][1]*core[i][0];D=D*q/gcd(D,q)}let X=Array(3).fill(0n);for(let i=0;i<4;i++){let w=U[i][0]*(D/(U[i][1]*core[i][0]));for(let j=0;j<3;j++)X[j]+=w*core[i][j+1]}return norm([D,...X])}
function hsign(p,core,ts,a,b){let d=det(core),z=0n;for(let i=0;i<4;i++){let R=core.slice();R[i]=p;z+=det(R)*core[i][0]*(ts[i]-a)*(ts[i]-b)}return z*d;}
function lifted([D,...x]){return [D*D,...x.map(t=>D*t),sq(x)]}
function spherePower(p,T){let a=det(T),b=det([...T,p].map(lifted));return a*b}

function build(r,s,K,L,full=false){
 const d=[0n,0n,1n],P1=[1n,0n,0n,0n,1n],P2=inverse([1n,...d.map(a=>a*K)]),Pstar=inverse([1n,...d.map(a=>a*2n*K)]);
 const C0=Array.from({length:8},(_,i)=>{let t=BigInt(i+1);return [1n,t,t*t,t*t*t]}),C=C0.map(inverse),O2=rotation(P2),Os=rotation(Pstar);
 let n=8+2*r+2*s,rows=C.map(row=>row.slice()),atoms=Array.from({length:4},(_,i)=>[2*i,2*i+1]),marked=comb(4,2).map(([i,j])=>[...atoms[i],...atoms[j]]),hChecks=0,basePoleChecks=0;
 for(const T of marked)for(const p of [project(P2),project(Pstar)]){A(spherePower(p,T.map(i=>C0[i]))>0n,"base poles outside old spheres");basePoleChecks++;}
 const arms=[{O:null,other:P2,ts:[16n,1n,6n,23n],r,start:8,pairs:[[1,2],[0,3]],coreids:[0,1,2,3]},{O:O2,other:P1,ts:[23n,6n,1n,16n],r:s,start:8+2*r,pairs:[[5,6],[4,7]],coreids:[4,5,6,7]}];
 for(const arm of arms){
  let core=arm.coreids.map(i=>chart(C[i],arm.O)),other=chart(arm.other,arm.O),star=chart(Pstar,arm.O);
  for(const p of [other,star,...C.filter((_,i)=>!arm.coreids.includes(i)).map(a=>chart(a,arm.O))])
   for(const [a,b] of [[1n,6n],[16n,23n]]){A(hsign(p,core,arm.ts,a,b)>0n,"positive quadratic boundary form at other base and poles");hChecks++;}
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
 let result={r,s,K:String(K),L:String(L),n,marks:marked.length,hChecks,basePoleChecks,supports,poles,spheres,zero5,zero4};
 if(full)Object.assign(result,{sphere:rows.map(r=>r.map(String)),projection:R.map(r=>r.map(String)),pole:Pstar.map(String),marked});
 return result;
}

const reports=[build(1,1,10000n,100n,true),build(2,2,10000n,100n),build(3,2,10000n,100n)];
function hostControl(bank){
 let rows=[11,11,13,13],map=new Map([[0,0],[3,1],[4,3],[7,2],[8,4],[11,5],[12,7],[15,6],[1,8],[5,9],[10,10],[14,11]]);
 let V=[],marks=[];for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(rows[i]>>j&1)V.push(i*4+j);
 let P=V.map(x=>map.get(x));A(P.every(i=>i!==undefined)&&new Set(P).size===V.length&&P.length===bank.n,"host bijection");
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)if(((rows[i]&rows[j])>>a&1)&&((rows[i]&rows[j])>>b&1))marks.push([i*4+a,i*4+b,j*4+a,j*4+b].map(x=>map.get(x)).sort((a,b)=>a-b).join(","));
 A(new Set(marks).size===bank.marked.length&&bank.marked.every(T=>marks.includes(T.join(","))),"exact host rectangle equality");
 return{rows,c:4,permutation:P,marks:marks.length};
}
console.log(JSON.stringify({reports,host:hostControl(reports[0])},null,2));