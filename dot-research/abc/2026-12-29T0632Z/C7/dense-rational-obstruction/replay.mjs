// Exact constructive audit, Node 18+, no packages. Does not assume floating-point root positions.
const assert=(v,s)=>{if(!v)throw Error(s)};
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}
function inv(a,m){let [r,rr,s,ss]=[a,m,1n,0n];while(rr){let q=r/rr;[r,rr]=[rr,r-q*rr];[s,ss]=[ss,s-q*ss];}assert(r===1n,"inverse");return (s%m+m)%m}
const mod=(x,m)=>(x%m+m)%m;
function disc([a,b,c,d]){return b*b*c*c-4n*a*c**3n-4n*b**3n*d-27n*a*a*d*d+18n*a*b*c*d}
function fmtfrac(a,b){if(b<0n){a=-a;b=-b}let g=gcd(a,b);return (a/g)+"/"+(b/g)}
const sub=(p,q)=>p.map((v,i)=>v-q[i]);
function primes(start,count){let a=[];for(let i=start;a.length<count;i++){let good=i>1;for(let j=2;j*j<=i;j++)if(i%j===0){good=false;break}if(good)a.push(BigInt(i))}return a}
const val=([a,b,c,d],x)=>((a*x+b)*x+c)*x+d;
function gen(N){const edges=[];for(let j=1;j<N;j++)for(let i=0;i<j;i++)edges.push([i,j]);const ps=primes(4*N+27,2*edges.length);
 let M=1n,B=Array.from({length:N},()=>[0n,0n,0n,0n]);
 function add(Q,m){const im=inv(M%m,m);for(let i=0;i<N;i++)for(let k=0;k<4;k++)B[i][k]+=M*mod((Q[i][k]-B[i][k])*im,m);M*=m;}
 for(let e=0;e<edges.length;e++){const [i,j]=edges[e],p=ps[e],l=ps[edges.length+e];let R=Array.from({length:N},()=>[0n,0n,0n,0n]);let found=false;
   for(let c=0n;c<l&&!found;c++)for(let d=1n;d<l&&!found;d++){let f=[1n,0n,c,d],noRoot=true;for(let t=0n;t<l;t++)if(mod(val(f,t),l)===0n){noRoot=false;break}if(noRoot){R[j]=f;found=true;}}
   assert(found,"irreducible");add(R,l);let Q=Array.from({length:N},()=>[0n,0n,0n,0n]);Q[j]=[1n,-1n,0n,p];let s=1n;
   for(let h=0;h<N;h++)if(h!==i&&h!==j){let f;do{s++;assert(s<p,"scalar range");f=[s,0n,0n,s];}while(mod(disc(sub(f,Q[j])),p)===0n);Q[h]=f;}
   add(Q,p*p);
 }
 const D=M*10n**12n*BigInt(N)**4n;let P,signs,signaturesValid=false;
 for(let trial=1;trial<=100&&!signaturesValid;trial++){let x=BigInt(trial);function jitter(){x=(x*1664525n+1013904223n)%4294967296n;return x%1003n;}
   P=B.map((r,i)=>r.map((z,h)=>z+M*jitter()+(h===2?BigInt(i)*D:h===3?-BigInt(i*(i+1)/2)*D:0n)));
   signs=edges.map(([i,j])=>{const [a,b,c,d]=sub(P[j],P[i]);assert(a!==0n,"coinciding leading term");return [fmtfrac(-b,a),fmtfrac(2n*b*b-6n*a*c,3n*a*a)];});signaturesValid=[0,1].every(k=>new Set(signs.map(s=>s[k])).size===edges.length);
 }assert(signaturesValid,"trace/norm collision");
 let unitChecks=0,rootChecks=0;for(let e=0;e<edges.length;e++){const [i,j]=edges[e],p=ps[e],l=ps[edges.length+e],f=sub(P[j],P[i]);assert(mod(f[0],l)!==0n,"degree loss");
   for(let t=0n;t<l;t++){assert(mod(val(f,t),l)!==0n,"root modulo ell");rootChecks++;}
   const discf=disc(f);assert(discf%p===0n&&discf%(p*p)!==0n,"ramification");for(let a=0;a<edges.length;a++)if(a!==e){assert(discf%ps[a]!==0n,"clashing squareclass tag");unitChecks++;}
 }
 let orderChecks=0;for(const [i,j] of edges){const f=sub(P[j],P[i]);const abs=x=>x<0n?-x:x;assert(f[2]-3n*abs(f[0])*BigInt(N*N)-2n*abs(f[1])*BigInt(N)>0n,"nonmonotonic");orderChecks++;}
 function rat(f,num,den){return f[0]*num**3n+f[1]*num*num*den+f[2]*num*den*den+f[3]*den**3n;}
 let switches=0;for(let j=1;j<N;j++){const f=sub(P[j],P[j-1]);assert(rat(f,BigInt(4*j-1),4n)<0n&&rat(f,BigInt(4*j+1),4n)>0n,"root brackets");switches++;}
 return {N,pairsOfLabels:edges.length,irreducibilityExhaustiveResidues:rootChecks,ramificationUnitChecks:unitChecks,distinctTraceAndNormEach:signs.length,monotonicityChecks:orderChecks,orderedSwitches:switches,denominatorDigits:String(D).length,guaranteedRealPairs:Math.ceil((N-2)/2),rationalPairs:0};}
console.log(JSON.stringify([3,4,5,8,10].map(gen),null,2));