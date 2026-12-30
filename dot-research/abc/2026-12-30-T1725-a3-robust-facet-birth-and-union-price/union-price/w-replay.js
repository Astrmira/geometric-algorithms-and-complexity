/* Complete robust exact union from arbitrarily small disks; sharp nominal length ratios. */
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},R=(a,b)=>{let g=gcd(a,b);return [a/g,b/g]},sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1],sq=a=>dot(a,a),d2=(a,b)=>sq(sub(a,b)),cr=(a,b)=>a[0]*b[1]-a[1]*b[0],ori=(a,b,c)=>cr(sub(b,a),sub(c,a));
function incircle(a,b,c,d){let u=sub(a,d),v=sub(b,d),w=sub(c,d);return cr(u,v)*sq(w)-cr(u,w)*sq(v)+cr(v,w)*sq(u)}
function edgesOf(F){let E=new Map();for(let f of F)for(let i=0;i<3;i++){let a=f[i],b=f[(i+1)%3],key=a<b?a+","+b:b+","+a;E.set(key,(E.get(key)??0)+1)}return E}
function targetTriang(n,a){let F=[];for(let i=1;i<a-1;i++)F.push([0,i,i+1]);for(let j=a+1;j<n-1;j++)F.push([a,j,j+1]);if(a===1)F.push([0,1,n-1]);else if(a===n-1)F.push([0,a-1,n-1]);else{F.push([0,a-1,a]);F.push([0,a,n-1])}assert(F.length===n-2);return F}
let seed=794;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function run(n,a,h,etaH){let b=n-a,Z=BigInt(n)*(1n<<BigInt(h)),d=Array.from({length:n},(_,i)=>Z*Z+BigInt(i<a?i+1:i-a+1)**2n);
let L=d.reduce((s,x)=>s*x,1n),P=d.map((dd,i)=>{let j=BigInt(i<a?i+1:i-a+1),sign=i<a?1n:-1n;return [sign*(Z*Z-j*j)*(L/dd),sign*2n*Z*j*(L/dd)]}),F=targetTriang(n,a),E=edgesOf(F),H=Array.from({length:n},(_,i)=>[...E].filter(([_,c])=>c===2).reduce((s,[key])=>{let [u,v]=key.split(",").map(Number),o=ori(P[u],P[v],P[i]);return s+(o>0n?o:0n)},0n)),maxH=H.reduce((a,b)=>a>b?a:b,0n);
for(let i=0;i<n;i++){assert(sq(P[i])===L*L);for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)assert(ori(P[i],P[j],P[k])>0n)}
let M=(maxH+1n)*Z*(1n<<BigInt(etaH+12)),Q=null,scale=null,inc=0;for(let attempt=0;attempt<16;attempt++){let J=1n<<20n,QQ=P.map((p,i)=>p.map(x=>x*(M+H[i])*J+BigInt(rnd(2001)-1000))),ok=true,dist=new Set();
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let q=d2(QQ[i],QQ[j]);if(dist.has(String(q)))ok=false;dist.add(String(q));for(let k=j+1;k<n;k++){if(ori(QQ[i],QQ[j],QQ[k])<=0n)ok=false;for(let l=k+1;l<n;l++)if(incircle(QQ[i],QQ[j],QQ[k],QQ[l])===0n)ok=false}}
for(let [i,j,k] of F)for(let l=0;l<n;l++)if(l!==i&&l!==j&&l!==k){if(incircle(QQ[i],QQ[j],QQ[k],QQ[l])>=0n)ok=false}
if(ok){Q=QQ;scale=L*M*J;break}M*=2n}
assert(Q,"strict Delaunay perturb fails");let D=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let yes=true;for(let l=0;l<n;l++)if(l!==i&&l!==j&&l!==k){let q=incircle(Q[i],Q[j],Q[k],Q[l]);assert(q!==0n);inc++;if(q>0n)yes=false}if(yes)D.push([i,j,k])}
assert(D.length===F.length&&D.every(f=>F.some(g=>String(f)===String(g))));let cross=[...E.keys()].filter(key=>{let [i,j]=key.split(",").map(Number);return i<a&&j>=a}).length;assert(cross===(a===1||b===1?2:3));
// movement delta=1/(Z*2^etaH), witness chosen endpoints are moved inward by delta/2 from the base circle.
let dd=Z*(1n<<BigInt(etaH)),baseScale=scale/L,deltaNum=1n,deltaDen=dd,small=0;
for(let i=0;i<n;i++){let v=sub(Q[i],P[i].map(x=>x*baseScale));assert(sq(v)*16n*dd*dd<=scale*scale);small++}
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)assert(d2(Q[i],Q[j])*dd*dd>(1n<<BigInt(2*(etaH-2)))*scale*scale);
let orderChecks=0;for(let [Y,S] of [[P,L],[Q,scale]])for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let o=ori(Y[i],Y[j],Y[k]),D2=[d2(Y[i],Y[j]),d2(Y[i],Y[k]),d2(Y[j],Y[k])].reduce((a,b)=>a>b?a:b);assert(o*o*dd*dd>4n*D2*S*S,"order radius exceeded");orderChecks++}
let witnesses=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){for(let k of [i,j]){let den=scale*2n*dd,actual=P[k].map(x=>x*baseScale*(2n*dd-1n)),nom=Q[k].map(x=>x*2n*dd),v=sub(actual,nom);assert(sq(v)*dd*dd<=den*den);assert(sq(actual)===rsqInt(scale*(2n*dd-1n)));}witnesses++}
function rsqInt(a){return a*a}
function lengthBounds(P,E){let lower=0n;for(let i=0;i<a;i++)for(let j=a;j<n;j++)lower+=abs(P[i][0]-P[j][0]);let upper=[...E].reduce((s,key)=>{let [i,j]=key.split(",").map(Number);return s+abs(P[i][0]-P[j][0])+abs(P[i][1]-P[j][1])},0n);return R(lower,upper).map(String)}
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)assert(d2(P[i],P[j])*dd*dd>4n*L*L);
let mod=(1n<<127n)-1n,digest=0n;for(let p of Q)for(let x of p)digest=(digest*1000003n+(x%mod+mod)%mod)%mod;
let rim=new Set(Array.from({length:n},(_,i)=>i===n-1?"0,"+(n-1):i+","+(i+1)));
return {n,a,h,etaH,cross,inc,witnesses,orderChecks,baseRatioLower:lengthBounds(P,rim),gpRatioLower:lengthBounds(Q,new Set(E.keys())),delta:serR([1n,dd]),scaleDigits:String(scale).length,coordinateDigest:String(digest),nominal:(h===4&&n<=6)?Q.map(p=>p.map(String)):undefined,triangles:F}}
function serR(a){return a.map(String)}
let cases=[];for(let n of [3,4,5,6,9,14])for(let a of [...new Set([1,Math.floor(n/2)])])for(let h of [4,32,96])cases.push(run(n,a,h,128));
let result={cases};if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("A3RobustCompletePriceData",result);text({cases:cases.length,inc:cases.reduce((s,r)=>s+r.inc,0),witnesses:cases.reduce((s,r)=>s+r.witnesses,0),length:JSON.stringify(result).length})}