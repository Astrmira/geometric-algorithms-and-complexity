/* Exact output-size lower families for true d-dimensional query paths. */
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},d2=(a,b)=>a.reduce((s,x,i)=>s+(x-b[i])**2n,0n);
function choose(P,N,q,s,rank){let A=[s,...N[s]],best=A[0];for(let j of A){let a=d2(P[j],q),b=d2(P[best],q),pi=j===s?-1:rank[j],pb=best===s?-1:rank[best];if(a<b||a===b&&pi<pb)best=j}return best}
function walk(P,N,q,start,rank,T){let path=[start],s=start;while(true){let u=choose(P,N,q,s,rank);if(u===s)break;let ds=d2(P[s],q),du=d2(P[u],q);assert(du<ds);T.strict++;for(let v of N[s])if(v!==u){let gap=d2(P[v],q)-du;assert(gap>0n,"nonunique chosen neighbor");T.unique++;if(T.minGap===null||gap<T.minGap)T.minGap=gap}assert(!path.includes(u));path.push(u);s=u}return path}
function makeD(d,k){let S=BigInt(k+1),H=10n*S,P=[],N=[];function add(p){let i=P.length;P.push(p);N.push([]);return i}
let G=[],B=[];for(let i=0;i<d;i++){let y=Array.from({length:d},(_,j)=>j===d-1?BigInt(20+10*(d-1-i))*S:j<i?0n:H),g=add(y);G.push(g);let a=[];for(let j=1;j<=k;j++){let p=y.slice();p[i]=BigInt(j);if(i<d-1)p[d-1]-=5n*S;a.push(add(p))}B.push(a);N[g]=a}
for(let i=0;i<d-1;i++)for(let b of B[i])N[b]=[G[i+1]];
let seen=new Set(),T={strict:0,unique:0,minGap:null},rank=P.map((_,i)=>i),queries=0;
function rec(q,J){if(q.length===d){let a=walk(P,N,q,G[0],rank,T);assert(a.length===2*d&&a.every((x,i)=>i%2===0?x===G[i>>1]:x===B[i>>1][J[i>>1]-1]));seen.add(a.join(","));queries++;return}
for(let j=1;j<=k;j++)rec(q.concat(BigInt(j)),J.concat(j))}
rec([],[]);assert(seen.size===k**d&&P.length===d*(k+1)&&N.reduce((s,a)=>s+a.length,0)===(2*d-1)*k);
return {d,k,n:P.length,m:N.reduce((s,a)=>s+a.length,0),queries,distinctPaths:seen.size,steps:2*d-1,strict:T.strict,unique:T.unique,minGap:String(T.minGap??0n)}}
function make3(k){let S=4n*BigInt(k+1),P=[],N=[],G=[],D=[],A=[],C=[],U=[];function add(p){let i=P.length;P.push(p);N.push([]);return i}
let ZH=BigInt(10*k+40)*S,Y=10n*S;
G.push(add([0n,Y,ZH+BigInt(10*(k+1))*S]));
for(let i=1;i<=k;i++){let th=4n*BigInt(k+1-i),z=ZH+BigInt(10*(k+1-i))*S;G.push(add([th-S/4n,Y,z]));D.push(add([th+S/4n,Y,z]));N[G[i-1]]=[G[i],D[i-1]]}
let H=add([0n,Y,ZH]);N[G[k]]=[H];for(let d of D)N[d]=[H];
for(let j=1;j<=k;j++){let t=4n*BigInt(j);A.push(add([0n,t,ZH-10n*S]));C.push(add([0n,0n,ZH-BigInt(20+10*(j-1))*S]))}
N[H]=A;for(let j=0;j<k;j++){N[A[j]]=[C[j]];if(j+1<k)N[C[j]]=[C[j+1]]}
let Tgate=add([0n,0n,20n*S]);N[C[k-1]]=[Tgate];for(let l=1;l<=k;l++)U.push(add([0n,0n,4n*BigInt(l)]));N[Tgate]=U;
let stats={strict:0,unique:0,minGap:null},rank=P.map((_,i)=>i),nom=walk(P,N,[0n,4n,4n],G[0],rank,stats),seen=new Set(),checks=0;assert(String(nom)===String([...G,H,A[0],...C,Tgate,U[0]]));
for(let i=1;i<=k;i++)for(let j=1;j<=k;j++)for(let l=1;l<=k;l++){let th=4n*BigInt(k+1-i),prev=4n*BigInt(k+2-i),x=(th+prev)/2n,q=[x,4n*BigInt(j),4n*BigInt(l)],p=walk(P,N,q,G[0],rank,stats);let expected=[...G.slice(0,i),D[i-1],H,A[j-1],...C.slice(j-1),Tgate,U[l-1]];assert(String(p)===String(expected));let d=0;while(d<Math.min(p.length,nom.length)&&p[d]===nom[d])d++;assert(d-1===i-1&&p.length-1===i+k-j+5&&p.at(-1)===U[l-1]);seen.add([d-1,p.length-1,p.at(-1)].join(","));checks++}
assert(seen.size===k**3&&P.length===5*k+3&&N.reduce((s,a)=>s+a.length,0)===7*k+1);
return {k,n:P.length,m:N.reduce((s,a)=>s+a.length,0),queries:checks,distinctJointTuples:seen.size,strict:stats.strict,unique:stats.unique,minGap:String(stats.minGap??0n),nominalSteps:nom.length-1}}
let families=[];for(let d of [2,3,4,5,6])for(let k of [2,3,5])families.push(makeD(d,k));
let triples=[];for(let k of [2,3,5,8,13,20])triples.push(make3(k));
let result={families,triples};if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("A1PathOutputLowerData",result);text({families:families.length,triples:triples.length,paths:families.reduce((s,r)=>s+r.queries,0),tupleQueries:triples.reduce((s,r)=>s+r.queries,0),strict:families.concat(triples).reduce((s,r)=>s+r.strict,0),unique:families.concat(triples).reduce((s,r)=>s+r.unique,0)})}