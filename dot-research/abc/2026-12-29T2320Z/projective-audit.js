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
function projAudit(Praw){
 let P=Praw.map(p=>p.map(BigInt)),V=Array.from({length:16},(_,i)=>i),choose=k=>{let R=[];function f(i,S){if(S.length===k){R.push(S.slice());return}for(let j=i;j<=16-(k-S.length);j++){S.push(j);f(j+1,S);S.pop()}}f(0,[]);return R},bit=A=>A.reduce((m,i)=>m|(1<<i),0),pc=m=>{let c=0;for(;m;m&=m-1)c++;return c},sub=(a,b)=>a.map((x,i)=>x-b[i]),det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),ori=(a,b,c,d)=>det(sub(b,a),sub(c,a),sub(d,a)),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let q=a%b;a=b;b=q}return a},N=P.map(p=>dot(p,p)),C=choose(5).map(Q=>({Q,L:Q.map((_,i)=>(i%2?-1n:1n)*ori(...Q.filter((_,j)=>j!==i).map(j=>P[j])))})),out=[];
 let mx=P.flat().reduce((m,x)=>abs(x)>m?abs(x):m,0n),vlist=[{tag:"positive",v:[1n,0n,0n],K:2n*mx+1n},{tag:"mixed-x",v:[1n,0n,0n],K:mx/4n+7n},{tag:"mixed-y",v:[0n,1n,0n],K:-mx/5n-13n},{tag:"mixed-general",v:[2n,-3n,1n],K:mx/3n+11n}];
 for(let item of vlist){let w=P.map(p=>item.K+dot(item.v,p));if(w.some(x=>!x))throw Error("pole");let common=w.reduce((a,b)=>a/gcd(a,b)*abs(b),1n),Y=P.map((p,i)=>p.map(x=>x*(common/w[i]))),YN=Y.map(p=>dot(p,p)),families=new Map(),checks=0;
 for(let c of C){let L=c.L.map((v,i)=>v*w[c.Q[i]]);if(L.reduce((a,b)=>a+b,0n)||[0,1,2].some(k=>L.reduce((s,x,i)=>s+x*Y[c.Q[i]][k],0n)))throw Error("projective relation");
 let num=c.L.reduce((s,x,i)=>{let a=x*N[c.Q[i]];for(let k=0;k<5;k++)if(k!==i)a*=w[c.Q[k]];return s+a},0n),prod=c.Q.reduce((s,j)=>s*w[j],1n),D=L.reduce((s,x,i)=>s+x*YN[c.Q[i]],0n);if(D*prod!==common*common*num||!D)throw Error("projective moment");
 let S=bit(c.Q.filter((_,i)=>L[i]*D>0n)),B=bit(c.Q)^S;families.has(S)||families.set(S,[]);families.get(S).push(B);checks++;
 }
 let Ystr=Y.map(p=>p.map(String)),A=sphereCatalog(Ystr);if(A.stats.zeroD||A.stats.zeroP)throw Error("transformed nongp");
 let pairs=new Set(A.pairs),triples=new Set(A.triples),count=0;for(let k of [2,3])for(let t of choose(k).map(bit)){let obs=false;for(let m=t;m;m=(m-1)&t)if((families.get(m)||[]).some(b=>!(t&b))){obs=true;break;}if(obs===(k===2?pairs:triples).has(t))throw Error("projective trace mismatch");count++;}
 out.push({key:item.tag,v:item.v.map(String),K:String(item.K),negativeDenominators:w.map((x,i)=>x<0n?i:-1).filter(i=>i>=0),maxIntegerDigits:Math.max(...Y.flat().map(x=>abs(x).toString().length)),circuits:checks,traceChecks:count,hull:A.hull.length,truePairs:A.pairs.length,trueTriples:A.triples.length,safe5:A.safe.length});
 }
 return out;
}
const fs=require("fs");console.log(JSON.stringify(projAudit(JSON.parse(fs.readFileSync(process.argv[2],"utf8"))),null,2));
