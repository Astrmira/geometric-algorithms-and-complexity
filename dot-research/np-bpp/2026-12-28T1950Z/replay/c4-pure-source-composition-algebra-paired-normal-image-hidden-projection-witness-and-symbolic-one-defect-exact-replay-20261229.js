
function ok(x,m){if(!x)throw Error(m)}
let seed=3175829;function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)/4294967296}
function par(x){let p=0;while(x){p^=1;x&=x-1n}return p}
function qs(a,b){return ((a&1)*(b&1)+(a>>1&1)*(b>>1&1)+(a>>1&1)*(b&1))%2?-1n:1n}
function os(a,b){let i=a&3,j=b&3,ca=i? -1n:1n,cb=j?-1n:1n;return !(a&4)&&!(b&4)?qs(i,j):!(a&4)&&(b&4)?qs(j,i):(a&4)&&!(b&4)?cb*qs(i,j):-cb*qs(j,i)}
function zero(d){return Array(d).fill(0n)}function unit(d,i=0,c=1n){let a=zero(d);a[i]=c;return a}
const add=(a,b)=>a.map((v,i)=>v+b[i]),sc=(a,c)=>a.map(v=>c*v),norm=a=>a.reduce((s,v)=>s+v*v,0n),eq=(a,b)=>a.every((v,i)=>v===b[i]),nz=a=>a.some(v=>v!==0n),bar=a=>a.map((v,i)=>i?-v:v);
function mul(a,b){let d=a.length,r=zero(d);for(let i=0;i<d;i++)if(a[i])for(let j=0;j<d;j++)if(b[j])r[i^j]+=a[i]*b[j]*(d===4?qs(i,j):os(i,j));return r}
function prod(A,d,balanced=false){if(!A.length)return unit(d);if(A.length===1)return A[0];if(!balanced)return A.reduce(mul);let k=Math.floor(A.length/2);return mul(prod(A.slice(0,k),d,true),prod(A.slice(k),d,true))}
function dact(a,y){return a.map((v,i)=>par(BigInt(i&y))?-v:v)}
function rowscope(x,R){return R.reduce((s,j,i)=>s|((x>>j&1)<<i),0)}
function str(a){return a.map(x=>x.toString())}

function rref(A,D){A=A.slice();let r=0,p=[];for(let i=0;i<D;i++){let j=A.findIndex((a,j)=>j>=r&&(a>>BigInt(i)&1n));if(j<0)continue;[A[r],A[j]]=[A[j],A[r]];for(let j=0;j<A.length;j++)if(j!==r&&(A[j]>>BigInt(i)&1n))A[j]^=A[r];p.push(i);r++}return[A,p]}
function kernel(A,D){let [M,p]=rref(A,D),B=[];for(let f=0;f<D;f++)if(!p.includes(f)){let v=1n<<BigInt(f);for(let i=0;i<p.length;i++)if(M[i]>>BigInt(f)&1n)v|=1n<<BigInt(p[i]);B.push(v)}return B}
function bank(n,R,d){let C=Array(n).fill(0n),m=R.length;R.forEach((r,i)=>r.forEach((v,j)=>C[v]|=1n<<BigInt(3*i+j)));if(d===4)for(let i=0;i<m;i++)C.push(7n<<BigInt(3*i));let K=kernel(C,3*m),D=K.length;let N=R.map((r,i)=>Array.from({length:d},(_,a)=>K.reduce((s,z,j)=>s|(BigInt(par(z&(BigInt(a)<<BigInt(3*i))))<<BigInt(j)),0n)));let images=N.map(v=>[...new Set(v.map(String))].sort().join(","));let groups=new Map;images.forEach((k,i)=>{if(!groups.has(k))groups.set(k,[]);groups.get(k).push(i)});let pairs=[],sing=[],perm=N.map(()=>Array.from({length:d},(_,a)=>a)),negate=N.map(()=>false);
for(let V of groups.values()){let j=0;while(j+1<V.length){let i=V[j++],k=V[j++],r=Math.log2(d),T=null;function go(B){if(T)return;if(B.length===r){let C=Array.from({length:d},(_,a)=>B.reduce((s,v,j)=>s^((a>>j&1)?v:0),0));if(new Set(C).size===d)T=C;return}for(let b=1;b<d;b++)if(N[k][b]===N[i][1<<B.length])go([...B,b])}go([]);ok(T,"intertwining iso");for(let a=0;a<d;a++){ok(N[i][a]===N[k][T[a]],"exact normal intertwine");perm[k][T[a]]=a}negate[k]=true;pairs.push([i,k])}if(j<V.length)sing.push(V[j])}
return {n,R,d,K,D,N,pairs,sing,perm,negate,images}}
function Bspace(X,D){let M=new Map,B=[];function red(v){let code=0n;for(let i=D-1;i>=0;i--)if(v>>BigInt(i)&1n&&M.has(i)){let j=M.get(i);v^=B[j];code^=1n<<BigInt(j)}return[v,code]}for(let v of X){let [w,c]=red(v);if(w){let p=w.toString(2).length-1;M.set(p,B.length);B.push(w)}}return {B,coord:v=>{let[w,c]=red(v);return w?null:c}}}
function unitrow(M,i,a){let u=M.perm[i][a];return unit(M.d,u,M.negate[i]&&u?-1n:1n)}
function rowvalue(M,bad,F,i,character){let d=M.d,z=zero(d);for(let a=1;a<d;a++)if(F[i]<0||F[i]===a)z=add(z,sc(unitrow(M,i,a),character(M.N[i][a^bad[i]])?-1n:1n));return z}
function directHidden(M,bad,F){let Z=zero(M.d);for(let u=0;u<1<<M.D;u++){let s=z=>par(z&BigInt(u));let A=M.pairs.map(([i,j])=>mul(rowvalue(M,bad,F,i,s),rowvalue(M,bad,F,j,s)));A.push(...M.sing.map(i=>rowvalue(M,bad,F,i,s)));Z=add(Z,prod(A,M.d))}return Z}
function projected(M,bad,F,H){let tau=0n,A=[];for(let [i,j] of M.pairs){ok((F[i]<0)===(F[j]<0),"no half fixed pair");if(F[i]<0){tau^=M.N[i][bad[i]]^M.N[j][bad[j]];A.push(unit(M.d,0,BigInt(M.d-1)))}else{tau^=M.N[i][F[i]^bad[i]]^M.N[j][F[j]^bad[j]];A.push(mul(unitrow(M,i,F[i]),unitrow(M,j,F[j])))}}let c=H.coord(tau);if(c===null)return zero(M.d);let Z=zero(M.d);for(let u=0;u<1<<H.B.length;u++){let s=z=>{let t=H.coord(z);ok(t!==null,"residual normal inside H");return par(t&BigInt(u))};let row=[...A,...M.sing.map(i=>rowvalue(M,bad,F,i,s))];Z=add(Z,sc(prod(row,M.d),par(c&BigInt(u))?-1n:1n))}return sc(Z,1n<<BigInt(M.D-H.B.length))}
function origSum(M,bad,F){let Z=zero(M.d);for(let x=0;x<1<<M.n;x++){let modes=M.R.map((r,i)=>{let a=rowscope(x,r);if(M.d===4)a=(a&3)^((a>>2&1)?3:0);return a^bad[i]});if(modes.some((a,i)=>!a||F[i]>=0&&F[i]!==a))continue;let A=M.pairs.map(([i,j])=>mul(unitrow(M,i,modes[i]),unitrow(M,j,modes[j])));A.push(...M.sing.map(i=>unitrow(M,i,modes[i])));Z=add(Z,prod(A,M.d))}return Z}
function reconstruct(M,bad,F){let A=[];for(let i=0;i<M.R.length;i++){let r=M.R[i],u=F[i]^bad[i];if(M.d===8)for(let j=0;j<3;j++)A.push((1n<<BigInt(r[j]))|(BigInt(u>>j&1)<<BigInt(M.n)));else for(let j=0;j<2;j++)A.push((1n<<BigInt(r[j]))^(1n<<BigInt(r[2]))^(BigInt(u>>j&1)<<BigInt(M.n)))}let [Q,p]=rref(A,M.n),mask=(1n<<BigInt(M.n))-1n;ok(Q.every(z=>(z&mask)||!(z>>BigInt(M.n)&1n)),"nonzero coefficient reconstruct consistency");let x=0;for(let i=0;i<p.length;i++)if(Q[i]>>BigInt(M.n)&1n)x|=1<<p[i];for(let i=0;i<M.R.length;i++){let a=rowscope(x,M.R[i]);if(M.d===4)a=(a&3)^((a>>2&1)?3:0);ok((a^bad[i])===F[i]&&F[i]>0,"actual good row")}return x}
function theta(){let R=Array.from({length:14},()=>[]),n=0;function e(a,b){R[a].push(n);R[b].push(n++)}for(let i=0;i<3;i++){let c=2+i,p=5+3*i,a=p+1,b=p+2;e(0,c);e(c,1);e(p,a);e(p,b);e(a,b);e(a,b);e(c,p)}return[n,R]}
function run(){let [nT,RT]=theta();let C=[
["3sat-identical",3,[[0,1,2],[0,1,2]],[0,0],8],
["3sat-offset-cancel-SAT",3,[[0,1,2],[0,1,2]],[0,1],8],
["3sat-rank2-permuted-private",4,[[0,1,2],[1,0,3]],[0,4],8],
["3sat-pair-plus-residual",7,[[0,1,2],[0,1,2],[3,4,5],[3,5,6],[4,5,6]],[0,0,0,0,0],8],
["NAE-connected-theta-bridge-alias",nT,RT,Array(RT.length).fill(0),4]
];let out=[],totalCalls=0,partChecks=0;
for(let [name,n,R,bad,d]of C){let M=bank(n,R,d),H=Bspace(M.sing.flatMap(i=>M.N[i]),M.D),F=R.map(()=>-1);let calls=0;function evalF(){let a=projected(M,bad,F,H),b=directHidden(M,bad,F);ok(eq(a,b),"paired projected vs direct hidden");calls++;if(n<=8){let o=origSum(M,bad,F),k=(d===4?2:3)*R.length-n;ok(eq(a,sc(o,1n<<BigInt(k))),"paired physical source amplitude")};return a}
let v=evalF(),init=str(v),x=null,chosen=[];if(nz(v)){
for(let I of[...M.pairs,...M.sing.map(i=>[i])]){let keep=null,S=zero(d);for(let a=1;a<d;a++)for(let b=1;b<(I.length===2?d:2);b++){F[I[0]]=a;if(I.length===2)F[I[1]]=b;let w=evalF();S=add(S,w);if(!keep&&nz(w))keep={a,b,w}}ok(eq(S,v)&&keep,"exact partition self-reduction");partChecks++;F[I[0]]=keep.a;if(I.length===2)F[I[1]]=keep.b;v=keep.w;chosen.push([I,keep.a, I.length===2?keep.b:null])}x=reconstruct(M,bad,F)
}totalCalls+=calls;out.push({name,n,m:R.length,D:M.D,rankUnpaired:H.B.length,pairs:M.pairs,unpaired:M.sing,initial:init,calls,x,chosen,distinctEndpointAlias:name.startsWith("NAE")&&M.images[0]===M.images[1]&&R[0].every(v=>!R[1].includes(v))})}
let T=[];for(let a=1;a<=4&&T.length<10;a++)for(let b=a+1;b<=5&&T.length<10;b++){let S=[0,a,b];T.push(S,[0,1,2,3,4,5].filter(v=>!S.includes(v)))}let M=bank(6,T,8);ok(T.length===10&&Array.from({length:6},(_,v)=>T.filter(r=>r.includes(v)).length).every(x=>x===5)&&M.pairs.length===0,"exact5 parser decline");out.push({name:"exact5-all-positive-parser-only",n:6,m:T.length,D:M.D,pairs:M.pairs,unpaired:M.sing,distinctScopes:new Set(T.map(r=>r.join(","))).size,knownSAT:true});
return {totalCalls,partChecks,controls:out}
}

function softRun(){
let n=6,R=[[0,1,2],[0,1,2],[3,4,5],[3,4,5],[3,4,5],[3,4,5]],bad=[0,0,0,1,2,3],d=4,k=1,M=bank(n,R,d),H=Bspace(M.sing.flatMap(i=>M.N[i]),M.D),F=R.map(()=>-1);M.negate[2]=true; // fixed declared flip resolves a cancellation in the residual core
const zp=()=>Array.from({length:k+1},()=>zero(d));function pmul(A,B){let C=zp();for(let i=0;i<=k;i++)for(let j=0;i+j<=k;j++)C[i+j]=add(C[i+j],mul(A[i],B[j]));return C}
function pprod(A){let z=zp();z[0]=unit(d);return A.reduce(pmul,z)}
function rowP(i,ch){let z=zp();for(let a=0;a<d;a++)if(F[i]<0||F[i]===a){let j=+(a===0);z[j]=add(z[j],sc(unitrow(M,i,a),ch(M.N[i][a^bad[i]])?-1n:1n))}return z}
let calls=0;function P(){let tau=0n,A=[];for(let[i,j]of M.pairs){let p=zp();if(F[i]<0){tau^=M.N[i][bad[i]]^M.N[j][bad[j]];p[0]=unit(d,0,BigInt(d-1))}else{let e=+(F[i]===0)+ +(F[j]===0);tau^=M.N[i][F[i]^bad[i]]^M.N[j][F[j]^bad[j]];if(e<=k)p[e]=mul(unitrow(M,i,F[i]),unitrow(M,j,F[j]))}A.push(p)}let c=H.coord(tau),Z=zp();if(c!==null)for(let u=0;u<1<<H.B.length;u++){let ch=z=>par(H.coord(z)&BigInt(u)),p=pprod([...A,...M.sing.map(i=>rowP(i,ch))]);for(let j=0;j<=k;j++)Z[j]=add(Z[j],sc(p[j],par(c&BigInt(u))?-1n:1n))}Z=Z.map(v=>sc(v,1n<<BigInt(M.D-H.B.length)));
let O=zp();for(let x=0;x<1<<n;x++){let a=R.map((r,i)=>{let u=rowscope(x,r);return (u&3)^((u>>2&1)?3:0)^bad[i]});if(a.some((v,i)=>F[i]>=0&&F[i]!==v))continue;let e=a.filter(v=>!v).length;if(e>k)continue;let q=prod([...M.pairs.map(([i,j])=>mul(unitrow(M,i,a[i]),unitrow(M,j,a[j]))),...M.sing.map(i=>unitrow(M,i,a[i]))],d);O[e]=add(O[e],q)}let scale=1n<<BigInt(2*R.length-n);ok(Z.every((v,j)=>eq(v,sc(O[j],scale))),"symbolic projected exact physical coefficients");calls++;return Z}
let init=P(),v=init[k],subChecks=0;ok(!nz(init[0])&&nz(v),"strict soft-only coefficient");for(let I of[...M.pairs,...M.sing.map(i=>[i])]){let keep=null,W=zero(d);for(let a=0;a<d;a++)for(let b=0;b<(I.length===2?d:1);b++){F[I[0]]=a;if(I.length===2)F[I[1]]=b;let w=P()[k];W=add(W,w);if(!keep&&nz(w))keep={a,b,w}}ok(keep&&eq(W,v),"symbolic coefficient partition");F[I[0]]=keep.a;if(I.length===2)F[I[1]]=keep.b;v=keep.w;subChecks++}
let x=null;for(let w=0;w<1<<n;w++)if(R.every((r,i)=>{let u=rowscope(w,r);return ((u&3)^((u>>2&1)?3:0)^bad[i])===F[i]})){x=w;break}ok(x!==null&&F.filter(a=>!a).length===1,"actual single-defect reconstruct");return{n,m:R.length,D:M.D,rankUnpaired:H.B.length,pairs:M.pairs,unpaired:M.sing,init:init.map(str),calls,subChecks,x,violations:F.filter(a=>!a).length,actualAlwaysAtLeastOne:true}
}

// Standalone exact BigInt replay.
console.log(JSON.stringify({hard:run(),soft:softRun()},null,2));
