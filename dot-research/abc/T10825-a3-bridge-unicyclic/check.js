const P=[[30,12],[24,22],[29,0],[5,1],[20,27],[2,3],[16,19]],n=P.length;
const assert=x=>{if(!x)throw Error("assertion failed")};
const d=(a,b)=>(P[a][0]-P[b][0])**2+(P[a][1]-P[b][1])**2;
const o=(a,b,c)=>(P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0]);
const x=(e,f)=>o(...e,f[0])*o(...e,f[1])<0&&o(...f,e[0])*o(...f,e[1])<0;
let E=[],rows=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)assert(o(a,b,c)!==0);
assert(new Set(E.map(e=>d(...e))).size===E.length);
let all=0n;for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){all|=1n<<BigInt(rows.length);rows.push([s,t]);}
const pay=(e,r)=>e.includes(r[0])&&d(e[0]===r[0]?e[1]:e[0],r[1])<d(...r);
let C=E.map(e=>rows.reduce((m,r,k)=>pay(e,r)?m|1n<<BigInt(k):m,0n));
let F=rows.filter(r=>E.filter(e=>pay(e,r)).length===1).map(r=>E.findIndex(e=>pay(e,r)));
F=[...new Set(F)].sort((a,b)=>a-b);assert(F.map(i=>E[i].join("")).join(",")==="01,02,14,16,35");
let fixed=F.reduce((m,i)=>m|C[i],0n);
let residual=rows.map((r,k)=>({row:r.join(""),h:E.filter(e=>pay(e,r)).map(e=>e.join(""))})).filter((q,k)=>!((fixed>>BigInt(k))&1n));
const S=1000000000n;
function isqrt(x){let lo=0n,hi=x+1n;while(hi-lo>1n){let m=(lo+hi)/2n;if(m*m<=x)lo=m;else hi=m;}return lo;}
let L=E.map(e=>isqrt(BigInt(d(...e))*S*S)),U=E.map((e,i)=>L[i]*L[i]===BigInt(d(...e))*S*S?L[i]:L[i]+1n);
function bounds(es){return es.reduce(([l,h],i)=>[l+L[i],h+U[i]],[0n,0n]);}
const ids=a=>a.map(s=>E.findIndex(e=>e.join("")===s));
let uids=ids(["01","02","14","16","35","36","25"]),cids=ids(["01","02","14","16","35","36","26","56"]);
let ub=bounds(uids),cb=bounds(cids);assert(ub[1]<cb[0]);
let rem=E.map((_,i)=>i).filter(i=>!F.includes(i)),un=0,pl=0,unOpt=0,plOpt=0,unNext=null,plNext=null;
let fset=new Set(F),allF=F.reduce((m,i)=>m|C[i],0n);
function same(A,B){return A.length===B.length&&A.every(v=>B.includes(v));}
for(let m=0;m<1<<rem.length;m++){let es=F.slice(),h=allF;for(let k=0;k<rem.length;k++)if((m>>k)&1){es.push(rem[k]);h|=C[rem[k]];}
if(h!==all)continue;un++;let b=bounds(es);if(same(es,uids)){unOpt++;}else{assert(b[0]>ub[1]);if(unNext===null||b[0]<unNext)unNext=b[0];}
if(es.some((i,k)=>es.slice(0,k).some(j=>x(E[i],E[j]))))continue;
pl++;if(same(es,cids)){plOpt++;}else{assert(b[0]>cb[1]);if(plNext===null||b[0]<plNext)plNext=b[0];}}
assert(unOpt===1&&plOpt===1);
let cross=[];for(let i of uids)for(let j of uids)if(i<j&&x(E[i],E[j]))cross.push([E[i].join(""),E[j].join("")]);
let res={P,residual,forced:F.map(i=>E[i].join("")),maskCount:1<<rem.length,un,pl,unOpt,plOpt,Uinterval:ub.map(String),Cinterval:cb.map(String),unNext:String(unNext),plNext:String(plNext),cross,denominator:String(S)};
console.log(JSON.stringify(res,null,2));