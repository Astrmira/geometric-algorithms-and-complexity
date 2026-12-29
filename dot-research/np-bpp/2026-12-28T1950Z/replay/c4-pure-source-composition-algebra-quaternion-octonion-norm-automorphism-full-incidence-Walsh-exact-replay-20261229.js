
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

function run(){
let alg=0,aut=0,flat=0;
for(let d of[4,8]){
for(let t=0;t<180;t++){let a=Array.from({length:d},()=>BigInt(Math.floor(rnd()*7)-3)),b=Array.from({length:d},()=>BigInt(Math.floor(rnd()*7)-3));ok(norm(mul(a,b))===norm(a)*norm(b),"composition norm");ok(eq(mul(a,bar(a)),unit(d,0,norm(a))),"conjugate norm");alg+=2;for(let y=0;y<d;y++){ok(eq(dact(mul(a,b),y),mul(dact(a,y),dact(b,y))),"diagonal automorphism");aut++}}
for(let bad=0;bad<d;bad++)for(let S of[0n,1n,4n]){let Q=[];for(let y=0;y<d;y++){let a=zero(d);for(let x=0;x<d;x++)a=add(a,unit(d,x^bad,(x===bad?S:4n)*(par(BigInt(x&y))?-1n:1n)));let b=dact([S,...Array(d-1).fill(4n)],y);b=sc(b,par(BigInt(bad&y))?-1n:1n);ok(eq(a,b)&&norm(a)===S*S+BigInt(d-1)*16n,"flat Walsh");Q.push(sc(a,par(BigInt(bad&y))?-1n:1n));flat++}for(let y=0;y<d;y++)for(let z=y+1;z<d;z++)ok(mul(Q[y],bar(Q[z]))[0]===S*S-16n,"flat pair real part")}}
let A=unit(8,1),B=unit(8,2),C=unit(8,4);let left=mul(mul(A,B),C),right=mul(A,mul(B,C));ok(!eq(left,right)&&norm(left)===norm(right),"nonassociative norm tree");
let out=[],hatchecks=0;
for(let [n,R,bad] of[[4,[[0,1,2],[1,2,3],[0,2,3]],[0,3,5]],[6,[[0,1,2],[1,3,4],[2,4,5],[0,3,5]],[0,4,3,7]]]){
let m=R.length;for(let [mode,d] of[["3SAT",8],["NAE",4]])for(let S of[0n,1n])for(let bal of[false,true]){
let X=[];for(let x=0;x<1<<n;x++){let U=R.map((r,i)=>{let u=rowscope(x,r);if(d===4)u=(u&3)^((u>>2&1)?3:0);return unit(d,u^ (bad[i]&(d-1)),u===(bad[i]&(d-1))?S:4n)});let z=prod(U,d,bal),e=U.reduce((s,v)=>s+ +(v[0]===S),0);ok(norm(z)===U.reduce((s,a)=>s*norm(a),1n),"actual source norm");X.push(z)}
let direct=Array.from({length:1<<n},(_,h)=>X.reduce((s,a,x)=>add(s,sc(a,par(BigInt(h&x))?-1n:1n)),zero(d)));
let got=Array.from({length:1<<n},()=>zero(d));
for(let y=0;y<1<<(3*m);y++){let h=0,rows=[];for(let i=0;i<m;i++){let v=y>>(3*i)&7;for(let j=0;j<3;j++)if(v>>j&1)h^=1<<R[i][j];if(d===4&&par(BigInt(v))){rows=null;break}let u=v&(d-1),b=bad[i]&(d-1);let f=dact([S,...Array(d-1).fill(4n)],u);f=sc(f,(par(BigInt(b&u))?-1n:1n)*(d===4?2n:1n));rows.push(f)}if(rows)got[h]=add(got[h],prod(rows,d,bal))}
let scale=1n<<BigInt(3*m-n);for(let h=0;h<direct.length;h++){ok(eq(got[h],sc(direct[h],scale)),"full incidence Fourier contraction");hatchecks++}
let Z=X.reduce((s,a)=>s+norm(a),0n),W=direct.reduce((s,a)=>s+norm(a),0n);ok(W===(1n<<BigInt(n))*Z,"vector Parseval");out.push({n,m,mode,bad:S.toString(),balanced:bal,rawNorm:Z.toString(),fourierNorm:W.toString(),nonzero:direct.filter(nz).length});
}}
return {alg,aut,flat,hatchecks,nonassoc:{left:str(left),right:str(right)},controls:out}
}

// Standalone exact BigInt replay.
console.log(JSON.stringify(run(),null,2));
