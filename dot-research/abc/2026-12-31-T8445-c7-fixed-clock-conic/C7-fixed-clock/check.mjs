// All arithmetic is BigInt. A Gram certificate uses integer factor vectors;
// all principal minors and the independently reconstructed coefficients are checked.
let A=0, banks=0, gramCount=0, minorCount=0, evalCount=0;
function ck(z,m){A++;if(!z)throw Error(m)}
const Z=0n,O=1n, X=[Z,O], ONE=[O];
function trim(a){while(a.length>1&&a.at(-1)===Z)a.pop();return a}
function add(a,b){return trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??Z)+(b[i]??Z)))}
function sc(a,k){return trim(a.map(x=>x*k))}
function mul(a,b){let c=Array(a.length+b.length-1).fill(Z);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return trim(c)}
function pow(a,k){let p=ONE;for(let i=0;i<k;i++)p=mul(p,a);return p}
function sub(a,b){return add(a,sc(b,-O))}
function eq(a,b){return trim(a.slice()).join()===trim(b.slice()).join()}
function comp(p,y){let q=[Z];for(let i=p.length-1;i>=0;i--)q=add(mul(q,y),[p[i]]);return q}
function val(p,a,b){let z=Z,D=p.length-1;for(let i=0;i<=D;i++)z+=p[i]*a**BigInt(i)*b**BigInt(D-i);return z}
function evalCheck(p,a,b,strict=false){evalCount++;const z=val(p,a,b);ck(strict?z>Z:z>=Z,"sign")}
function det(M){let n=M.length;if(!n)return O;let s=Z;for(let j=0;j<n;j++)s+=(j%2?-O:O)*M[0][j]*det(M.slice(1).map(r=>r.filter((_,i)=>i!==j)));return s}
function gram(fs,k){let G=Array.from({length:k},()=>Array(k).fill(Z));
 for(let f of fs){ck(f.length<=k,"SOS degree");for(let i=0;i<k;i++)for(let j=0;j<k;j++)G[i][j]+=(f[i]??Z)*(f[j]??Z)}
 for(let mask=1;mask<(1<<k);mask++){let ids=Array.from({length:k},(_,i)=>i).filter(i=>mask>>i&1);minorCount++;ck(det(ids.map(i=>ids.map(j=>G[i][j])))>=Z,"PSD minor")}
 let q=Array(2*k-1).fill(Z);for(let i=0;i<k;i++)for(let j=0;j<k;j++)q[i+j]+=G[i][j];q=trim(q);
 ck(eq(q,fs.reduce((s,f)=>add(s,mul(f,f)),[Z])),"independent factor identity");gramCount++;return q
}
let seed=1779813;function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
function factors(k){if(!k)return [];return Array.from({length:1+rng()%4},()=>Array.from({length:k},()=>BigInt(rng()%11)-5n))}
function runGrid(p,kind,h=1n){for(let b=1n;b<=5n;b++){let L=kind==="line"?-9n*b:Z,R=kind==="interval"?h*b:9n*b;for(let a=L;a<=R;a++)evalCheck(p,a,b)}}
// All-degree classical positivity certificates in normalized finite/ray coordinates.
for(let d=1;d<=7;d++)for(let j=0;j<21;j++){
 let h=BigInt(1+rng()%5),k=Math.floor(d/2)+1,rho=mul(X,[h,-O]),f0=factors(k),q0=gram(f0,k),p;
 if(d%2){let q1=gram(factors(k),k);p=add(mul(X,q0),mul([h,-O],q1))}
 else{let q1=gram(factors(k-1),k-1);p=add(q0,mul(rho,q1))}
 ck(p.length<=d+1,"interval deg");runGrid(p,"interval",h);banks++;
 let kr=Math.floor((d-1)/2)+1,ray=add(q0,mul(X,gram(factors(kr),kr)));
 ck(ray.length<=d+1,"ray deg");runGrid(ray,"right");
 let s=BigInt(rng()%9)-4n,reflected=comp(ray,[s,-O]);
 for(let a=-10n;a<=0n;a++)evalCheck(reflected,s+a,O);banks++;
 runGrid(q0,"line");banks++;
}
// Literal strict winner word ABAB, actual switches -1,0,1.
let q=[Z,O,Z,-O], h=O, rho=[Z,O,-O], u=[O,-O], v=[Z,O];
let two=[ [O], [O] ];
let ray=add(gram([[Z,O],[Z,O],[Z,O]],2),mul(X,gram([[Z,O],...two],2)));
ck(eq(ray,[Z,2n,3n,O]),"tail polynomial");
let leftB=add(mul(X,gram([u,u],2)),mul(u,gram([v],2)));
let rightA=add(mul(X,gram([u],2)),mul(u,gram([v,v],2)));
ck(eq(comp(q,[-O,-O]),ray),"left tail reflection");
ck(eq(comp(sc(q,-O),[O,O]),ray),"right tail translation");
ck(eq(comp(sc(q,-O),[-O,O]),leftB),"B middle");
ck(eq(q,rightA),"A middle");
for(let p of [leftB,rightA]){
 ck(val(p,Z,O)===Z&&val(p,O,O)===Z,"switch endpoint");
 for(let a=1n;a<5n;a++)evalCheck(p,a,5n,true);
 // Four probes; polynomial degree exactly 3 and common denominator 5^3.
 let sum=Z;for(let a=1n;a<5n;a++)sum+=val(p,a,5n);ck(sum>=125n,"probe normalization");
}
let tailSum=Z;for(let a=1n;a<=4n;a++){evalCheck(ray,a,O,true);tailSum+=val(ray,a,O)}
ck(tailSum>=O,"tail probes");
ck(eq(q,sc(mul(mul([O,O],X),[-O,O]),-O)),"exact three simple roots");
// Strict barrier degree six, direct identities with integer Gram matrices.
// A common positive multiplier 4 is used for two rational Gram certificates.
let R3=pow(rho,3);
let F=gram([[Z,Z,-3n,2n],[Z,Z,O],[Z,Z,O],[Z,Z,O]],4);
ck(eq(sc(sub(pow(X,3),R3),4n),F),"x^3 endpoint barrier");
ck(eq(sc(sub(pow(u,3),R3),4n),comp(F,u)),"reflected endpoint barrier");
let f=[[ -O,2n],[O],[O],[O]], base=gram(f,2);
let H0=gram([...f,...f.map(g=>mul(g,rho))],4),H1=gram(f,3);
ck(eq(sc(sub(ONE,R3),4n),add(H0,mul(rho,H1))),"constant interval barrier");
ck(eq(base,sc(sub(ONE,rho),4n)),"factor 4");
let rayBarrier=p=>sub(mul(add(ONE,pow(X,3)),p),pow(X,3));
ck(eq(rayBarrier(pow(X,3)),gram([[Z,Z,Z,O]],4)),"ray cubic barrier");
let T0=gram([mul(X,u),pow(X,2)],4),T1=gram([mul(X,u)],3);
ck(eq(rayBarrier(pow(X,2)),add(T0,mul(X,T1))),"ray quadratic barrier");
ck(eq(rayBarrier(ONE),gram([ONE],4)),"ray constant barrier");
ck(eq(sub([O,Z,O],ONE),gram([X],2)),"full-line strict");
let weak=gram([X],2);ck(val(weak,Z,O)===Z,"isolated tie in weak word");
let centered=[O,-2n];
let wp=add(mul(X,gram([centered],2)),mul(u,gram([centered],2)));
ck(eq(wp,[O,-4n,4n]),"isolated interior zero weak Gram");
ck(val(wp,O,2n)===Z,"zero at half");
ck(val(sub(wp,R3),O,2n)<Z,"strict barrier correctly excludes isolated tie");
// Negative cubic Bernstein middle coefficients -1/3 despite positive cone.
ck(3n*wp[0]+wp[1]===-O&&3n*wp[0]+2n*wp[1]+wp[2]===-O,"negative Bernstein middle");
console.log(JSON.stringify({banks,gramCount,minorCount,evalCount,assertions:A,ABAB:{finiteProbeNumerators:[1,2].map((_,i)=>{let s=Z;for(let a=1n;a<5n;a++)s+=val([leftB,rightA][i],a,5n);return String(s)}),tailSum:String(tailSum)},status:"PASS"}))
