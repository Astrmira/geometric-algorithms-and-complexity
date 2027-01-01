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

function mixedNested(u,l){
 for(;;){let A=u?nested(u):[],B=l?nested(l):[],R=A.map(p=>[p[0],p[1],1n]).concat(B.map(p=>[p[0],p[1],-1n]));let S=1n;for(let [r,s] of R)S=S*(r+s)/gcd(S,r+s);let P=R.map(([r,s,k])=>[S*r/(r+s),k*S/(r+s)]);P.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);P=[[0n,0n],...P,[S,0n]];if(P.every((x,i)=>!i||x[0]>P[i-1][0])&&gp(P))return P}
}
function views(P){
 let n=P.length-2,S=P.at(-1)[0],L=1n,M=1n;
 for(let i=1;i<=n;i++){let x=P[i][0];L=L*x/gcd(L,x);M=M*(S-x)/gcd(M,S-x)}
 let A=[],B=[];for(let i=1;i<=n;i++){let [x,y]=P[i];A.push([L*y/x,L*(S-x)/x,i]);B.push([M*y/(S-x),M*x/(S-x),i])}
 A.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);B.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);
 if(A.some((r,j)=>r[2]!==B[j][2]||j&&r[0]<=A[j-1][0]||j&&B[j][0]<=B[j-1][0]))throw Error("compatible orders");
 return{A:A.map(x=>x.slice(0,2)),B:B.map(x=>x.slice(0,2)),order:A.map(x=>x[2])}
}
function cupParts(P){
 let n=P.length,E=eventOrder(P),I=Array(n).fill(0),O=I.slice();for(let [i,j,y] of E)if(y<0n)I[j]=Math.max(I[j],I[i]+1);for(let h=E.length-1;h>=0;h--){let [i,j,y]=E[h];if(y>0n)O[i]=Math.max(O[i],O[j]+1)}return{I,O}
}
function ctrl(P,u,l){
 let n=P.length-2,G=ranks(P),{A,B,order}=views(P),EA=eventOrder(A),p=Array(n).fill(0),q=p.slice(),r=p.slice(),s=p.slice(),pre=Array(n).fill(""),post=pre.slice(),events=0,tri=0,comparison=0;
 for(let [i,j,y] of EA){let yy=B[j][1]-B[i][1];if(!y||!yy||(y>0n)===(yy>0n))throw Error("opposite signs")}
 for(let [i,j,y] of EA)if(y<0n){let dx=Math.max(0,p[i]+1-p[j]),dy=Math.max(0,q[j]+1-q[i]);p[j]+=dx;q[i]+=dy;pre[j]+="0".repeat(dx);pre[i]+="1".repeat(dy)}
 for(let h=EA.length-1;h>=0;h--){let[i,j,y]=EA[h];if(y>0n){let dx=Math.max(0,r[j]+1-r[i]),dy=Math.max(0,s[i]+1-s[j]);r[i]+=dx;s[j]+=dy;post[i]+="0".repeat(dx);post[j]+="1".repeat(dy)}}
 let RA=cupParts(A),RB=cupParts(B);if(RA.I.join(",")!==p.join(",")||RA.O.join(",")!==r.join(",")||RB.I.join(",")!==s.join(",")||RB.O.join(",")!==q.join(","))throw Error("independent synchronized ranks");
 for(let [i,j,y] of EA){let W=y<0n?pre:post;if(W[i].startsWith(W[j])||W[j].startsWith(W[i]))throw Error("pair code");events++}
 let h=Array(n);for(let i=0;i<n;i++){let j=order[i],a=G.H[0][j]-2,b=G.H[j][n+1]-2;if(a!==p[i]+r[i]||b!==q[i]+s[i])throw Error("projective view rank");h[j-1]=a+b}
 for(let i=1;i<=n;i++)for(let j=i+1;j<=n;j++){if(G.H[i][j]>G.H[i][n+1]+G.H[0][j]-4)throw Error("hull bound");comparison++}
 for(let i=0;i<n+2;i++)for(let j=i+1;j<n+2;j++)for(let k=j+1;k<n+2;k++){if(!det(P,i,j,k))throw Error("GP");tri++}
 let mass=dyadicSum(h),t=h.map(x=>Math.max(1,x-1)),g=pinned(G,t),t1=h.map(x=>Math.max(1,x)),g1=pinned(G,t1);
 if(!mass.valid||g>2||g1!==G.H[0][n+1]-2||G.H[0][n+1]!==((u>0&&l>0)?4:3)||!dyadicSum(t.map(x=>x+1)).valid)throw Error("compatible bound");
 return{u,l,n,tri,events,comparison,rankChecks:4*n,massEqual:mass.numerator===mass.denominator,massG2:Number(dyadicSum(t).numerator)/Number(dyadicSum(t).denominator),g,g1}
}
function run(mode="default"){
 let R=mode==="small"?2:8,max=mode==="small"?4:12,S={stocks:0,mixed:0,tri:0,events:0,hullPairs:0,rankChecks:0,kraftEqual:0,budget2Equal:0,maxMassG2:0};
 for(let u=0;u<=max;u++)for(let l=0;l<=max;l++)if(u+l>0)for(let h=0;h<R;h++){let a=ctrl(mixedNested(u,l),u,l);S.stocks++;S.mixed+=u>0&&l>0;S.tri+=a.tri;S.events+=a.events;S.hullPairs+=a.comparison;S.rankChecks+=a.rankChecks;S.kraftEqual+=a.massEqual;S.budget2Equal+=a.massG2===2;S.maxMassG2=Math.max(S.maxMassG2,a.massG2)}
 return{mode,stats:S}
}
if(typeof module!=="undefined")module.exports={run};
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run(process.argv[2]||"default"),null,2));
