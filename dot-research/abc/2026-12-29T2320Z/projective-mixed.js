function sphereCatalog(P){
const n=P.length, all=(1<<n)-1, norm=p=>p.reduce((a,x)=>a+x*x,0n), choose=(n,k)=>{let A=[];function f(i,a){if(a.length===k){A.push(a.slice());return}for(let j=i;j<=n-(k-a.length);j++){a.push(j);f(j+1,a);a.pop()}}f(0,[]);return A}, bit=a=>a.reduce((m,i)=>m|(1<<i),0),pc=m=>{let r=0;while(m){m&=m-1;r++}return r},det3=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]); P=P.map(x=>x.map(BigInt));
const norms=P.map(norm), tr=new Set(),pa=new Set(),tets=[], hull=new Set(), stats={orient:0,pow:0,zeroD:0,zeroP:0};
for(const Q of choose(n,4)){
 let [i,j,k,l]=Q, U=Q.slice(1).map(q=>P[q].map((x,t)=>x-P[i][t])), rhs=Q.slice(1).map(q=>norms[q]-norms[i]), D=det3(...U);stats.orient++;if(!D){stats.zeroD++;continue}
 let C=[0,1,2].map(t=>det3(...U.map((u,j)=>u.map((x,s)=>s===t?rhs[j]:x)))), neg=0, M=bit(Q);
 for(let q=0;q<n;q++)if(!(M&(1<<q))){const power=(norms[q]-norms[i])*D-C.reduce((a,x,t)=>a+x*(P[q][t]-P[i][t]),0n);stats.pow++;if(!power)stats.zeroP++;else if(power*D<0n)neg|=1<<q;}
 if(neg===0)tets.push(M);for(let x=M; ; x=(x-1)&M){let r=pc(neg|x);if(r===3)tr.add(neg|x);if(r===2)pa.add(neg|x);if(!x)break;}
}
for (const Q of choose(n,3)){let [i,j,k]=Q,U=P[j].map((x,t)=>x-P[i][t]),V=P[k].map((x,t)=>x-P[i][t]),s=0,ok=true;for(let l=0;l<n;l++)if(!Q.includes(l)){let D=det3(U,V,P[l].map((x,t)=>x-P[i][t]));if(!D){ok=false;break;}let z=D>0n?1:-1;if(s&&s!==z){ok=false;break} s=z}if(ok)Q.forEach(i=>hull.add(i));}
let triples=[...tr].sort((a,b)=>a-b),pairs=[...pa].sort((a,b)=>a-b),safe=[],h=[0,0,0,0,0];let H=bit([...hull]);for(let Q of choose(n,5)){let M=bit(Q);if(!triples.some(t=>(M&t)===t)){safe.push(M);h[pc(M&H)]++}}
return {stats,pairs,triples,safe,h,tets,hull:[...hull].sort((a,b)=>a-b)};
}
function projectiveReorient(Praw,holes){
 let P=Praw.map(p=>p.map(BigInt)),V=Array.from({length:16},(_,i)=>i),choose=k=>{let R=[];function f(i,S){if(S.length===k){R.push(S.slice());return}for(let j=i;j<=16-(k-S.length);j++){S.push(j);f(j+1,S);S.pop()}}f(0,[]);return R},bit=A=>A.reduce((m,i)=>m|(1<<i),0),pc=m=>{let c=0;for(;m;m&=m-1)c++;return c},sub=(a,b)=>a.map((x,i)=>x-b[i]),det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),ori=(a,b,c,d)=>det(sub(b,a),sub(c,a),sub(d,a)),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a},N=P.map(p=>dot(p,p)),Tri=choose(3).map(bit),five=choose(5).map(Q=>{let M=bit(Q),T=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)T.push(M^(1<<Q[i])^(1<<Q[j]));return T});
 let Cir=choose(5).map(Q=>{let L=Q.map((_,i)=>(i%2?-1n:1n)*ori(...Q.filter((_,j)=>j!==i).map(j=>P[j]))),S=bit(Q.filter((_,i)=>L[i]>0n)),M=bit(Q),coeff=L.map((v,i)=>v*N[Q[i]]),scale=Math.max(...coeff.map(v=>Math.abs(Number(v)))),f=coeff.map(v=>Number(v)/scale);return {Q,S,M,coeff,f,map:new Map(),outside:V.filter(i=>!(M&(1<<i)))}});
 function affected(C,t){let a=C.map.get(t);if(a)return a;let k=pc(t);a=k===3?[t]:k===2?C.outside.map(i=>t|(1<<i)):[];C.map.set(t,a);return a}
 let blocked=new Uint8Array(65536);
 function evaluate(w,exact=false){blocked.fill(0);let neg=0;for(let i=0;i<16;i++){if(!w[i])return null;if(w[i]<0)neg|=1<<i}
 for(let C of Cir){let z,S=C.S^(C.M&neg);if(exact){z=0n;for(let i=0;i<5;i++){let a=C.coeff[i];for(let j=0;j<5;j++)if(j!==i)a*=w[C.Q[j]];z+=a;}if(pc(C.M&neg)%2)z=-z;if(!z)return null}
 else{z=0;for(let i=0;i<5;i++)z+=C.f[i]/w[C.Q[i]];if(Math.abs(z)<1e-12)return null}
 for(let t of affected(C,z>0?S:C.M^S))blocked[t]=1;
 }
 let holes=0,triples=0;for(let t of Tri)if(!blocked[t])triples++;for(let T of five)if(T.every(t=>blocked[t]))holes++;return {holes,triples,neg};
 }
 let dirs=new Map();function addDir(v,tag){let d=v.reduce((a,b)=>gcd(a,b),0n);if(!d)return;v=v.map(x=>x/d);if(v.find(x=>x)<0n)v=v.map(x=>-x);dirs.has(v.join())||dirs.set(v.join(),{v,tag})}
 let targets=new Set();for(let H of holes)for(let i=0;i<16;i++)if(H&(1<<i))for(let j=i+1;j<16;j++)if(H&(1<<j))targets.add(H^(1<<i)^(1<<j));
 for(let T of targets){let [i,j,k]=V.filter(i=>T&(1<<i)),a=sub(P[j],P[i]),b=sub(P[k],P[i]);addDir([a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],"hole-normal-"+T)}
 for(let p of P)addDir(p,"radial");for(let i=0;i<3;i++)addDir(Array.from({length:3},(_,j)=>i===j?1n:0n),"axis");let seed=123891;let rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296};for(let i=0;i<40;i++)addDir(Array.from({length:3},()=>BigInt(Math.round(1000*(2*rand()-1)))),"random");
 let cmp=(a,b)=>{let x=a.n*b.d-b.n*a.d;return x<0n?-1:x>0n?1:0},between=(a,b,p,q)=>({n:(q-p)*a.n*b.d+p*b.n*a.d,d:q*a.d*b.d}),better=(a,b)=>a.holes<b.holes||a.holes===b.holes&&a.triples>b.triples;
 let base=evaluate(Array(16).fill(1n),true),best={...base,w:Array(16).fill("1"),tag:"identity"},history=[best],stats={dirs:dirs.size,samples:0,numericalDegenerate:0,exactPromising:0,exactMismatch:0,negMasks:new Set()},candidates=[];
 for(let {v,tag} of dirs.values()){let a=P.map(p=>dot(v,p)),D=a.reduce((m,v)=>abs(v)>m?abs(v):m,0n);if(!D)continue;let poles=a.filter(x=>x).map(x=>({n:x>0n?-1n:1n,d:abs(x)})).sort(cmp);poles=poles.filter((r,i)=>!i||cmp(r,poles[i-1])!==0);let ts=[];
 for(let i=0;i+1<poles.length;i++)for(let [p,q] of [[1n,2n],[1n,10n],[9n,10n]])ts.push(between(poles[i],poles[i+1],p,q));
 for(let [end,s] of [[poles[0],-1n],[poles[poles.length-1],1n]])for(let [p,q] of [[1n,10n],[1n,1n],[10n,1n],[100n,1n]])ts.push({n:end.n*q*D+s*p*end.d,d:end.d*q*D});
 for(let t of ts){let w=a.map(v=>t.d+t.n*v);if(w.some(x=>!x)||w.every(x=>x>0n))continue;let max=w.reduce((m,x)=>abs(x)>m?abs(x):m,0n),scaled=w.map(x=>Number(x)/Number(max));let r=evaluate(scaled);stats.samples++;if(!r){stats.numericalDegenerate++;continue}stats.negMasks.add(r.neg);
 if(better(r,best)){let E=evaluate(w,true);stats.exactPromising++;if(!E||E.holes!==r.holes||E.triples!==r.triples){stats.exactMismatch++;continue}best={...E,w:w.map(String),v:v.map(String),t:[String(t.n),String(t.d)],tag};history.push(best);notify({holes:best.holes,triples:best.triples,tag,neg:E.neg});if(!best.holes)return {stats:{...stats,negMasks:stats.negMasks.size},best,history}}
 if(r.holes<=30)candidates.push({holes:r.holes,triples:r.triples,neg:r.neg,tag,w:w.map(String),v:v.map(String),t:[String(t.n),String(t.d)]});
 }
 }
 candidates.sort((a,b)=>a.holes-b.holes||b.triples-a.triples);return {stats:{...stats,negMasks:stats.negMasks.size},best,history,candidates:candidates.slice(0,40)};
}
const fs=require("fs");const notify=()=>{};let P=JSON.parse(fs.readFileSync(process.argv[2],"utf8"));console.log(JSON.stringify(projectiveReorient(P,sphereCatalog(P).safe),null,2));
