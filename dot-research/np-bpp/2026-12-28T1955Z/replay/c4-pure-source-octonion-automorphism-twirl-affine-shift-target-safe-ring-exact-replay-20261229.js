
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
let twchecks=0;
function w(a,S){return a?4n:S}
for(let S of[0n,1n])for(let yi=0;yi<8;yi++)for(let yj=0;yj<8;yj++)for(let c=0;c<8;c++){
let bi=3,bj=6,A=zero(8),B=zero(8);
for(let a=0;a<8;a++)A=add(A,unit(8,a,w(a,S)*(par(BigInt(yi&(a^bi)))?-1n:1n)));
for(let b=0;b<8;b++)B=add(B,bar(unit(8,b^c,w(b,S)*(par(BigInt(yj&(b^bj)))?-1n:1n))));
let avg=zero(8);for(let h=0;h<8;h++)avg=add(avg,mul(dact(A,h),dact(B,h)));
let sca=0n;for(let a=0;a<8;a++){let b=a^c;sca+=w(a,S)*w(b,S)*(par(BigInt(yi&(a^bi)))^par(BigInt(yj&(b^bj)))?-1n:1n)}
ok(eq(avg,unit(8,0,8n*sca)),"actual automorphism twirl");twchecks++}
let out=[];
for(let r of[3,4,6]){let n=3*r,R=[],bad=[];for(let i=0;i<r;i++){R.push([r+2*i,r+2*i+1,i],[r+2*i,r+2*i+1,(i+1)%r]);bad.push((3*i+1)%8,(5*i+6)%8)}
for(let S of[0n,1n]){
let Z=0n,Zfixed=0n,ST=0,choices=0;for(let x=0;x<1<<n;x++){let z=1n,good=true,one=true;for(let i=0;i<r;i++){
let a=rowscope(x,R[2*i])^bad[2*i],b=rowscope(x,R[2*i+1])^bad[2*i+1];z*=w(a,S)*w(b,S);if(!a||!b)good=false;let c=a^b,low=(bad[2*i]^bad[2*i+1])&3;ok((c&3)===low,"actual pair unique affine intertwiner");choices++;if(i===0&&c==(low^1)){}else if(i===0)one=false;}Z+=z;if(good)ST++;if(one)Zfixed+=z}
ok(Zfixed===0n,"wrong offset restricted partition zero");
let Y=0n;for(let h=0;h<1<<r;h++){let z=1n;for(let i=0;i<r;i++){let sum=0n,low=(bad[2*i]^bad[2*i+1])&3;for(let c of[low,low|4])for(let a=0;a<8;a++){let b=a^c,u=a^bad[2*i],v=b^bad[2*i+1];let pc=((u>>2&1)&(h>>i&1))^((v>>2&1)&(h>>((i+1)%r)&1));sum+=w(a,S)*w(b,S)*(pc?-1n:1n)}z*=sum}Y+=z}
ok(Y===Z*(1n<<BigInt(r)),"projected twirl source scalar partition scale");
out.push({r,n,m:2*r,badAmplitude:S.toString(),degree2:true,D:3*r,W:r,distinctRowScopes:new Set(R.map(a=>a.slice().sort((a,b)=>a-b).join(","))).size,sourceZ:Z.toString(),twirlBeforeScale:Y.toString(),actualSAT:ST,wrongOffsetZ:Zfixed.toString(),uniqueShiftChecks:choices})}}
return{twchecks,controls:out}
}

console.log(JSON.stringify(run(),null,2));
