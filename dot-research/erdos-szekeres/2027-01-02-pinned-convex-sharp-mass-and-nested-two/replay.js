function ranks(P){let n=P.length,edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j,P[j][1]-P[i][1],P[j][0]-P[i][0]]);
 edges.sort((a,b)=>{let v=a[2]*b[3]-b[2]*a[3];return v<0n?-1:v>0n?1:a[0]-b[0]||a[1]-b[1]});
 let run=E=>{let M=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-1e6));for(let [i,j] of E)for(let k=0;k<=i;k++)if(M[k][i]>=0)M[k][j]=Math.max(M[k][j],M[k][i]+1);return M};
 let U=run(edges),C=run(edges.slice().reverse()),H=U.map((r,i)=>r.map((v,j)=>v+C[i][j])),u=U.map((r,j)=>Math.max(...U.map(r=>r[j]))),v=C.map(r=>Math.max(...r));return{U,C,H,u,v}
}

function gcd(a,b){while(b){let t=a%b;a=b;b=t}return a}
function det(P,i,j,k){return(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[k][0]-P[i][0])*(P[j][1]-P[i][1])}
function invTransform(P){let S=1n;for(let [r,s] of P)S=S*(r+s)/gcd(S,r+s);let A=P.map(([r,s],i)=>[S*r/(r+s),S/(r+s),i]);A.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);return{Q:[[0n,0n],...A.map(p=>p.slice(0,2)),[S,0n]],order:A.map(p=>p[2]),scale:S}}
function gp(P){for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++)if(!det(P,i,j,k))return false;return true}
let seed=134395;function rand(m){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;return seed%m}
function nested(n){for(;;){let r=1n,s=1n,P=[];for(let i=0;i<n;i++){r+=BigInt(1+rand(100));s+=BigInt(1+rand(100));P.push([r,s])}let O=invTransform(P);if(gp([[0n,0n],...P])&&gp(O.Q)&&O.Q.every((x,i)=>!i||x[0]>O.Q[i-1][0]))return P}}
function eventOrder(P){let E=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)E.push([i,j,P[j][1]-P[i][1],P[j][0]-P[i][0]]);E.sort((a,b)=>{let z=a[2]*b[3]-b[2]*a[3];return z<0n?-1:z>0n?1:a[0]-b[0]||a[1]-b[1]});return E}
function pinned(G,t){let n=t.length+2,E=Array(n).fill(-1e9);E[0]=0;for(let j=1;j<n;j++)for(let i=0;i<j;i++)E[j]=Math.max(E[j],E[i]+G.H[i][j]-1-(i?t[i-1]:0));return E[n-1]-1}
function dyadicSum(t){let T=Math.max(0,...t),M=t.reduce((a,h)=>a+(1n<<BigInt(T-h)),0n);return{numerator:String(M),denominator:String(1n<<BigInt(T)),valid:M<=(1n<<BigInt(T))}}
function ctrl(P){
 let n=P.length,{Q,order}=invTransform(P),G=ranks(Q),E=eventOrder(P),A=Array(n).fill(0),D=A.slice(),B=A.slice(),C=A.slice(),pre=Array(n).fill(""),post=pre.slice(),tri=0,evs=0;
 let isPre=([i,j,y,x])=>{let a=y*P[i][0]-x*P[i][1],b=y*P[j][0]-x*P[j][1];if(!a||!b||(a<0n)!==(b<0n))throw Error("origin crossing");return a<0n};
 for(let e of E)if(isPre(e)){let [i,j]=e,dx=Math.max(0,A[i]+1-A[j]),dy=Math.max(0,D[j]+1-D[i]);A[j]+=dx;D[i]+=dy;pre[j]+="0".repeat(dx);pre[i]+="1".repeat(dy)}
 for(let h=E.length-1;h>=0;h--)if(!isPre(E[h])){let[i,j]=E[h],dx=Math.max(0,B[j]+1-B[i]),dy=Math.max(0,C[i]+1-C[j]);B[i]+=dx;C[j]+=dy;post[i]+="0".repeat(dx);post[j]+="1".repeat(dy)}
 for(let e of E){let[i,j]=e,W=isPre(e)?pre:post;if(W[i].startsWith(W[j])||W[j].startsWith(W[i]))throw Error("prefix rectangle separation");evs++}
 let direct=[];
 for(let p=0;p<n;p++){
 let a=Array(n).fill(0),d=a.slice(),b=a.slice(),c=a.slice();let before=e=>e[2]*P[p][0]<e[3]*P[p][1];
 for(let e of E)if(before(e)){let[i,j]=e;a[j]=Math.max(a[j],a[i]+1);d[i]=Math.max(d[i],d[j]+1)}
 for(let h=E.length-1;h>=0;h--)if(!before(E[h])){let[i,j]=E[h];b[i]=Math.max(b[i],b[j]+1);c[j]=Math.max(c[j],c[i]+1)}
 if(a[p]!==A[p]||b[p]!==B[p]||c[p]!==C[p]||d[p]!==D[p])throw Error("threshold ranks");
 direct.push([a[p],b[p],c[p],d[p]])
 }
 let lengths=order.map((p,j)=>{let alpha=G.H[0][j+1]-2,beta=G.H[j+1][n+1]-2;if(alpha!==A[p]+B[p]||beta!==C[p]+D[p])throw Error("anchored formulas");return alpha+beta});
 for(let i=1;i<=n;i++)for(let j=i+1;j<=n;j++)if(G.H[i][j]>G.H[0][j]+G.H[i][n+1]-4)throw Error("nested hull pair bound"); if(G.H[0][n+1]!==3)throw Error("nested H");let mass=dyadicSum(lengths);if(!mass.valid)throw Error("Kraft");let t=lengths.map(x=>Math.max(1,x)),budget=pinned(G,t);
 if(budget!==1)throw Error("G1 exact sufficiency");if(!dyadicSum(t).valid||pinned(G,t)!==1)throw Error("G1");
 for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++)for(let k=j+1;k<Q.length;k++){if(!det(Q,i,j,k))throw Error("GP");tri++}
 return{n,triChecks:tri,events:evs,initialBudget:budget,finalBudget:pinned(G,t),massNumerator:mass.numerator,massDenominator:mass.denominator,fullEquality:mass.numerator===mass.denominator,thresholdChecks:4*n}
}
function antichain(n){
 let P=Array.from({length:n},(_,i)=>[BigInt(i+1),BigInt((n+1)**2-(i+1)**2)]),{Q,order}=invTransform(P),G=ranks(Q),R=ranks(P),k=n+1,H=G.H[0][k]-2,lengths=[];
 if(!gp(Q)||order.some((x,i)=>x!==i))throw Error("antichain order");
 let outCup=R.U.map(r=>Math.max(...r));for(let i=0;i<n;i++){let a=G.H[0][i+1]-2,b=G.H[i+1][k]-2;if(a!==R.u[i]||b!==outCup[i])throw Error("antichain ranks");lengths.push(a+b)}
 let mass=dyadicSum(lengths),T=Number(mass.numerator)/Number(mass.denominator),t=lengths.map(x=>Math.max(1,x)),D=0;
 for(let M=0;M<(1<<n);M++){if(!M)continue;let J=Array.from({length:n},(_,i)=>i).filter(i=>M&(1<<i)),s=R.u[J[0]]+outCup[J.at(-1)]-J.reduce((z,i)=>z+t[i],0);for(let h=1;h<J.length;h++)s+=R.H[J[h-1]][J[h]]-1;D=Math.max(D,s)}
 let budget=pinned(G,t);
 if(H!==2||T<=H||budget!==Math.max(H,1+D)||T>budget)throw Error("antichain negative/control");
 return{n,Hminus2:H,lengths,mass:T,pinnedBudget:budget,transformedVariantD:D,singletonExtensionFalse:true}
}

function compareMass(t,G){let m=dyadicSum(t),M=BigInt(m.numerator),D=BigInt(m.denominator);if(G===1){if(M>D)throw Error("G1 mass")}else if(2n*M>BigInt(G+2)*D)throw Error("sharp convex mass");return [M,D]}
function latticeCtrl(Q,t){
 let n=t.length,G0=ranks(Q),G=pinned(G0,t),pairChecks=0;
 if(n===0)return{G:0,pairChecks,z2:null};
 if(G===1){compareMass(t,G);return{G,pairChecks,z2:null}}
 let h2=G-1,L=[],R=[];
 for(let i=0;i<n;i++){let a=t[i]-(i?1:0),b=t[i]-(i+1<n?1:0);if(a<0||b<0)throw Error("negative radius");L[i]=2*i-2*b-h2;R[i]=2*i+2*a+h2}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  if(G0.H[i+1][j+1]!==j-i+1)throw Error("interior not convex");
  if(R[i]<L[j]||R[j]<L[i])throw Error("interval intersection");
  pairChecks++;
 }
 let z2=Math.max(0,Math.min(2*(n-1),Math.max(...L)));if(z2<Math.max(...L)||z2>Math.min(...R))throw Error("clamp");
 for(let i=0;i<n;i++){let e=i===0?Math.ceil((z2-h2)/2):i===n-1?Math.ceil((2*(n-1)-z2-h2)/2):Math.ceil((Math.abs(2*i-z2)+3-G)/2);if(t[i]<Math.max(1,e))throw Error("radius bound")}
 compareMass(t,G);
 return{G,pairChecks,z2}
}
function convexStock(n,mixed){
 for(;;){let Y=BigInt((n+2)**2),P=[[0n,mixed?0n:BigInt(rand(4))*Y]];
 let lower=0,upper=0;for(let i=1;i<=n;i++){let x=BigInt(i),h=x*BigInt(n+1-i)*100n,sgn=rand(2)?1n:-1n;P.push([x,sgn*h]);if(sgn>0)upper++;else lower++}P.push([BigInt(n+1),mixed?0n:BigInt(rand(4))*Y]);
 if(mixed&&n>=2&&(!lower||!upper))continue;let X=BigInt(n+1),K=100n*(X+100n*Y+1n)**3n;P=P.map(([x,y])=>[x,K*y+x*x]);if(!gp(P))throw Error("quadratic symbolic GP");return P}
}
function equalExample(G){let n=G+2,P=Array.from({length:n},(_,i)=>[BigInt(i+1),BigInt((n+1)**2-(i+1)**2)]),Q=invTransform(P).Q,t=Array(n).fill(1),r=latticeCtrl(Q,t);if(r.G!==G)throw Error("sharp G");let [M,D]=compareMass(t,G);if(2n*M!==BigInt(G+2)*D)throw Error("not exact mass");return{G,n,mass:String(M)+"/"+String(D),z2:r.z2}}
function run(mode="default"){
 let nmax=mode==="small"?8:35,reps=mode==="small"?5:25,S={stocks:0,mixed:0,GPchecks:0,pairs:0,budgetOne:0,budgetTwo:0,halfIntegerZ:0,integerZ:0,nestedG2Trials:0,nestedG2Cases:0},eq=[];
 for(let n=1;n<=nmax;n++)for(let h=0;h<reps;h++){let mix=!!(h%2),P=convexStock(n,mix),t=Array.from({length:n},()=>1+rand(10)),a=latticeCtrl(P,t);S.stocks++;S.mixed+=mix&&n>=2;S.GPchecks+=(n+2)*(n+1)*n/6;S.pairs+=a.pairChecks;S.budgetOne+=a.G===1;S.budgetTwo+=a.G===2;if(a.z2!==null){if(a.z2%2)S.halfIntegerZ++;else S.integerZ++}
 let J=nested(n),Q=invTransform(J).Q,G=ranks(Q),tt=Array.from({length:n},(_,i)=>Math.max(1,G.H[0][i+1]+G.H[i+1][n+1]-5));let D=pinned(G,tt);S.nestedG2Trials++;if(D<=2){compareMass(tt,D);S.nestedG2Cases++}}
 for(let G=2;G<=nmax;G++)eq.push(equalExample(G));return{mode,stats:S,equality: eq}
}
if(typeof module!=="undefined")module.exports={run};
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run(process.argv[2]||"default"),null,2));
