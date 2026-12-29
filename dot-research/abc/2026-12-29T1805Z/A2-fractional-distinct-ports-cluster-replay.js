const PROFILES=[{"Z":["0","100000000","inf","-100000000"],"probe":null},{"Z":["98095954","-358213487","-69899159"],"probe":[2,0,66000000]},{"Z":["281360854","-72895860","-9123591"],"probe":[2,0,35000000]},{"Z":["137182002","1096059703","-35541547"],"probe":[1,2,35000000]},{"Z":["-101941004","27916313","143063239"],"probe":[2,0,66000000]},{"Z":["-35541547","137182002","1096059703"],"probe":[2,0,35000000]},{"Z":["47556232","-637894651","-120079118"],"probe":[2,0,35000000]},{"Z":["458985927","-806390112","-15491767"],"probe":[2,0,40000000]},{"Z":["25508641","-719034855","-28865462"],"probe":[0,1,45000000]},{"Z":["74796792","-369425628","-5378580"],"probe":[1,2,10000000]},{"Z":["14488998","705803807","-785697710"],"probe":[2,0,15000000]},{"Z":["57400000","174600000","-1395200000"],"probe":null},{"Z":["0","100000000","inf","-100000000"],"probe":[3,0,50000000]},{"Z":["20936137","21147877","-430044251"],"probe":[1,2,2000000]},{"Z":["0","100000000","inf","-100000000"],"probe":[1,2,42000000]},{"Z":["17100586","25590223","-344366182"],"probe":[1,2,2000000]},{"Z":["10403946111","-56352223","17716887"],"probe":[2,0,66000000]},{"Z":["15676570","83278427","-210277381"],"probe":[1,2,35000000]},{"Z":["-210277381","15676570","83278427"],"probe":[2,0,35000000]},{"Z":["-961174","177455288","-564433252"],"probe":[2,0,66000000]},{"Z":["0","100000000","inf","-100000000"],"probe":[1,2,54000000]},{"Z":["91419893","-295459582","-39996234"],"probe":[0,1,6000000]},{"Z":["39188040","152687857","-159857380"],"probe":[2,0,30000000]},{"Z":["26978518","490337475","-114661775"],"probe":[2,0,80000000]}];
'use strict';
function gcd(a,b){a=a<0n?-a:a;while(b){let t=a%b;a=b;b=t}return a;}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const z=R(0),one=R(1),two=R(2);
const A=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),N=a=>R(-a[0],a[1]),S=(a,b)=>A(a,N(b)),M=(a,b)=>R(a[0]*b[0],a[1]*b[1]),D=(a,b)=>R(a[0]*b[1],a[1]*b[0]),pow=(a,k)=>R(a[0]**BigInt(k),a[1]**BigInt(k));
const C=(a,b)=>{let t=a[0]*b[1]-b[0]*a[1];return t>0n?1:t<0n?-1:0;};
const dot=(a,b)=>a.reduce((s,x,i)=>A(s,M(x,b[i])),z),scale=(a,r)=>a.map(x=>M(x,r)),add=(a,b)=>a.map((x,i)=>A(x,b[i])),sub=(a,b)=>a.map((x,i)=>S(x,b[i])),eq=(a,b)=>a.length===b.length&&a.every((x,i)=>C(x,b[i])===0),f=a=>a.map(String),vec=a=>a.map(x=>R(x)),num=a=>Number(a[0])/Number(a[1]);
function chk(v,s){if(!v)throw Error(s);}

function cone(t){if(t==="inf")return[R(-1),z];let p=R(BigInt(t),100000000);return[D(S(one,M(p,p)),A(one,M(p,p))),D(M(two,p),A(one,M(p,p)))];}
function perms(a){if(!a.length)return[[]];let out=[];for(let i=0;i<a.length;i++)for(let p of perms(a.slice(0,i).concat(a.slice(i+1))))out.push([a[i],...p]);return out;}
function subsets(n,k){let out=[];function rec(a,i){if(a.length===k){out.push(a.slice());return;}for(let j=i;j<=n-(k-a.length);j++){a.push(j);rec(a,j+1);a.pop();}}rec([],0);return out;}
function solveEq(M0,b){let a=M0.map((x,i)=>x.map(y=>Array.isArray(y)?y:R(y)).concat([Array.isArray(b[i])?b[i]:R(b[i])])),k=a.length;
 for(let j=0;j<k;j++){let i=j;while(i<k&&C(a[i][j],z)===0)i++;if(i===k)return null;[a[i],a[j]]=[a[j],a[i]];let p=a[j][j];a[j]=a[j].map(u=>D(u,p));for(let i=0;i<k;i++)if(i!==j&&C(a[i][j],z)!==0){let c=a[i][j];a[i]=a[i].map((v,l)=>S(v,M(c,a[j][l])));}}
 return a.map(a=>a[k]);}
function solveLP(rows,k,dual=false){if(k===0)return{v:z,x:[],bases:0};
 let A0=rows.map(mask=>Array.from({length:k},(_,i)=>(mask>>i)&1)),S0=A0.concat(Array.from({length:k},(_,i)=>Array.from({length:k},(_,j)=>i===j?1:0))),b=A0.map(()=>1).concat(Array(k).fill(0)),best=null,xBest=[],bases=0;
 for(let I of subsets(S0.length,k)){let x=solveEq(I.map(i=>S0[i]),I.map(i=>b[i]));bases++;if(!x||x.some(v=>C(v,z)<0)||A0.some(v=>C(dot(v.map(u=>R(u)),x),one)<0))continue;let obj=x.reduce(A,z);if(!best||C(obj,best)<0){best=obj;xBest=x;}}
 chk(best!==null,'primal finite');return{v:best,x:xBest,bases};}
function dual(rows,k){let r=rows.length;if(r===0)return{v:z,cert:[],bases:0};let CC=Array.from({length:k},(_,j)=>rows.map(x=>(x>>j)&1)),A0=CC.concat(Array.from({length:r},(_,i)=>Array.from({length:r},(_,j)=>i===j?1:0))),b=CC.map(()=>1).concat(Array(r).fill(0)),best=z,cert=Array(r).fill(z),bases=0;
 for(let I of subsets(A0.length,r)){let x=solveEq(I.map(i=>A0[i]),I.map(i=>b[i]));bases++;if(!x||x.some(q=>C(q,z)<0)||CC.some(v=>C(dot(v.map(u=>R(u)),x),one)>0))continue;let obj=x.reduce(A,z);if(C(obj,best)>0){best=obj;cert=x;}}
 return{v:best,cert,bases};}
function minRows(a){let u=[...new Set(a)];return u.filter(x=>!u.some(y=>x!==y&&(x&y)===y)).sort((a,b)=>a-b);}
function oneOrder(n,pairs,rank){let E=(i,j)=>{if(i===j)return -1;if(i>j)[i,j]=[j,i];return pairs.findIndex(p=>p[0]===i&&p[1]===j);},rs=[];
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){let mask=1<<E(i,j);for(let u=0;u<n;u++)if(u!==i&&u!==j&&rank[E(u,j)]<rank[E(i,j)])mask|=1<<E(i,u);rs.push(mask);}
 let all=minRows(rs),F0=all.filter(x=>(x&(x-1))===0).reduce((s,x)=>s|x,0),r=all.filter(x=>!(x&F0)),cols=[];for(let j=0;j<pairs.length;j++)if(r.some(x=>x&(1<<j)))cols.push(j);
 let rem=r.map(x=>cols.reduce((s,j,k)=>s|((x>>j&1)<<k),0)),p=solveLP(rem,cols.length),d=dual(rem,cols.length);chk(C(p.v,d.v)===0,'dual equality');
 const count=x=>x.toString(2).split('1').length-1;let ints=pairs.length;
 for(let mask=0;mask<2**cols.length;mask++)if(rem.every(r=>r&mask))ints=Math.min(ints,count(mask));
 return{LP:f(A(R(count(F0)),p.v)),int:count(F0)+ints,forced:count(F0),rows:r.length,cols:cols.length,primalBases:p.bases,dualBases:d.bases,residualRows:rem,columns:cols,primal:p.x.map(f),dual:d.cert.map(f),mandatory:F0};
}
function profile(q,idx){let P=q.Z.map(cone);if(q.probe){let[i,j,t]=q.probe,l=R(t,100000000);P.push(add(scale(P[i],S(one,l)),scale(P[j],l)));}let n=P.length,pairs=subsets(n,2),D0=pairs.map(([i,j])=>dot(sub(P[i],P[j]),sub(P[i],P[j]))),groups=[];
 for(let i of pairs.map((_,i)=>i).sort((i,j)=>C(D0[i],D0[j]))){if(!groups.length||C(D0[groups.at(-1)[0]],D0[i])!==0)groups.push([i]);else groups.at(-1).push(i);}
 let ord=[[]];for(let g of groups)ord=ord.flatMap(v=>perms(g).map(p=>v.concat(p)));let types={};let values={};let tally={primalBases:0,dualBases:0,forcedHistogram:{}};for(let p of ord){let rank=[];p.forEach((v,i)=>rank[v]=i);let x=oneOrder(n,pairs,rank);tally.primalBases+=x.primalBases;tally.dualBases+=x.dualBases;tally.forcedHistogram[x.forced]=(tally.forcedHistogram[x.forced]??0)+1;let k=x.LP.join('/')+';'+x.int;values[k]=(values[k]??0)+1;if(!(k in types))types[k]={order:p,...x};}
 return{idx,n,pairs,groups,orders:ord.length,values,types,tally};
}
const data={profiles:PROFILES.map(profile)};if(typeof console!=='undefined')console.log(JSON.stringify(data));data;