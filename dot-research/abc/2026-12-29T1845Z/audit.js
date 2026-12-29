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
function stackedAudit(I){
 const CATALOG=null; // sphereCatalog defined in bundled source
 let bit=A=>A.reduce((m,i)=>m|(1<<i),0),ids=(M,n=6)=>Array.from({length:n},(_,i)=>i).filter(i=>M&(1<<i)),pc=m=>{let c=0;for(;m;m&=m-1)c++;return c},det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),diff=(a,b)=>a.map((x,i)=>x-b[i]),ori=(a,b,c,d)=>det(diff(b,a),diff(c,a),diff(d,a));
 let F=[];for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)for(let c=b+1;c<6;c++)F.push(bit([a,b,c]));let stats={faceBanks:0,closed:0,spheres:0,octa:0,stacked:0,patchesByDegree:{},stacked4:0};
 function topology(S){let ed=new Map(),adj=Array(6).fill(0);for(let m of S){let Q=ids(m);for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let e=bit([Q[i],Q[j]]);ed.set(e,(ed.get(e)||0)+1);adj[Q[i]]|=1<<Q[j];adj[Q[j]]|=1<<Q[i]}}
 if(ed.size!==12||[...ed.values()].some(n=>n!==2)||adj.some(m=>pc(m)<3))return;stats.closed++;
 // Closed links: every vertex must have one connected cycle.
 for(let v=0;v<6;v++){let L=S.filter(m=>m&(1<<v)).map(m=>m^(1<<v)),N=adj[v],todo=N&-N,vis=0;while(todo){let u=todo&-todo;todo^=u;if(vis&u)continue;vis|=u;for(let l of L)if(l&u)todo|=l&~vis&~u}if(vis!==N)return}
 let reach=1,old=0;while(old!==reach){old=reach;for(let v=0;v<6;v++)if(reach&(1<<v))reach|=adj[v]}if(reach!==63)return;
 stats.spheres++;let d=adj.map(pc),ds=d.slice().sort((a,b)=>a-b).join();if(ds==="4,4,4,4,4,4")stats.octa++;else if(ds==="3,3,4,4,5,5")stats.stacked++;else throw Error("new hull type");let E=[...ed.keys()];
 for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){let a=E[i],b=E[j],M=S.filter(m=>(m&a)===a||(m&b)===b);if(M.length!==3||pc(M.reduce((m,q)=>m|q,0))!==5)continue;let v=Math.log2(63^M.reduce((m,q)=>m|q,0));let k=d[v];stats.patchesByDegree[k]=(stats.patchesByDegree[k]||0)+1;
 if(ds==="3,3,4,4,5,5"&&k===4){stats.stacked4++;let w=Math.log2((63^(1<<v))&~adj[v]),f=[a,b].find(m=>m&(1<<w)),g=[a,b].find(m=>!(m&(1<<w)));if(d[w]!==3||!f||!g||pc(f&g)!==1)throw Error("stacked shape");let B=Math.log2(f^(1<<w)),A=Math.log2(g^(1<<B)),D=ids(adj[w]).find(i=>i!==A&&i!==B),Ee=ids(adj[v]).find(i=>![A,B,D].includes(i));
 if(d[A]!==5||d[B]!==5||d[D]!==4||d[Ee]!==3||!M.includes(bit([A,B,w]))||!M.includes(bit([B,D,w]))||!M.includes(bit([A,B,Ee])))throw Error("stacked names");
 }}
 }
 function rec(i,S){if(S.length===8){stats.faceBanks++;topology(S);return}for(let j=i;j<=F.length-(8-S.length);j++){S.push(F[j]);rec(j+1,S);S.pop()}}
 rec(0,[]);let stocks=[];
 for(let item of I){let C=sphereCatalog(item.P),P=item.P.map(p=>p.map(BigInt)),v=item.v,x=item.x,T=new Set(C.triples),B=new Set(C.pairs);if(C.stats.zeroD||C.stats.zeroP||C.hull.join()!=="0,1,2,3,4,5")throw Error("non GP");
 let faces=F.filter(m=>{let Q=ids(m).map(i=>P[i]),s=0;for(let i=0;i<16;i++)if(!(m&(1<<i))){let d=ori(...Q,P[i]),q=d>0n?1:d<0n?-1:0;if(!q||s&&s!==q)return false;s=q}return true});
 let ed=[...new Set(faces.flatMap(m=>{let [a,b,c]=ids(m);return [bit([a,b]),bit([b,c]),bit([a,c])]}))],miss=ed.filter(m=>!T.has(m|(1<<x))),M=faces.filter(m=>miss.some(e=>(m&e)===e)),V=ed.filter(m=>m&(1<<v)).map(m=>Math.log2(m^(1<<v))),w=Math.log2((63^(1<<v))&~bit(V));
 if(miss.length!==2||M.length!==3||M.reduce((a,b)=>a|b,0)!==(63^(1<<v))||V.length!==4||ed.filter(m=>m&(1<<w)).length!==3)throw Error("wrong shell");
 let f=miss.find(m=>m&(1<<w)),g=miss.find(m=>!(m&(1<<w))),b=Math.log2(f^(1<<w)),a=Math.log2(g^(1<<b)),d=ed.filter(m=>m&(1<<w)).map(m=>Math.log2(m^(1<<w))).find(i=>i!==a&&i!==b),e=V.find(i=>![a,b,d].includes(i));
 const same=(A,B)=>A.slice().sort((a,b)=>a-b).join()===B.slice().sort((a,b)=>a-b).join(),A=Array.from({length:9},(_,i)=>i+7),vx=C.pairs.filter(m=>m&(1<<v)).map(m=>Math.log2(m^(1<<v)));
 if(!same(vx,V.concat([x])))throw Error("v exact fan");
 let inTet=(q,m)=>{let P4=[x,...ids(m)].map(i=>P[i]),D=ori(...P4);return P4.every((_,i)=>{let Q=P4.slice();Q[i]=P[q];return ori(...Q)*D>0n})};
 let occupied=A.map(q=>M.filter(m=>inTet(q,m)));if(occupied.some(L=>L.length!==1))throw Error("component occupancy");
 let FLink=C.tets.filter(m=>m&(1<<v)).map(m=>m^(1<<v)),LE=new Map();for(let m of FLink){let [a,b,c]=ids(m,16);for(let E of [bit([a,b]),bit([a,c]),bit([b,c])])LE.set(E,(LE.get(E)||0)+1)}
 if(!same([...LE].filter(([,k])=>k===1).map(([m])=>m),faces.filter(m=>m&(1<<v)).map(m=>m^(1<<v))))throw Error("link boundary");
 if(T.has(bit([v,a,b]))||!B.has(bit([x,a]))||!B.has(bit([x,d]))||!B.has(bit([x,e])))throw Error("stacked theorem");
 if(B.has(bit([x,b]))!==!LE.has(bit([d,e])))throw Error("link chord equivalence");
 let S=u=>A.filter(y=>!B.has(bit([u,y]))),overlap=(u,z)=>S(u).filter(y=>S(z).includes(y)),Sab=overlap(a,b),cap=V.concat([x]).map(u=>({u,n:overlap(w,u).length,actual:T.has(bit([v,w,u]))}));
 let W=[w,...A],safe4=[];for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)for(let k=j+1;k<10;k++)for(let l=k+1;l<10;l++){let m=bit([W[i],W[j],W[k],W[l]]);if(!C.triples.some(t=>(t&m)===t))safe4.push(m)}
 if(Sab.length>=2&&!C.safe.includes(bit([v,a,b,Sab[0],Sab[1]])))throw Error("safe five overlap");
 stocks.push({key:item.key,stats:C.stats,labels:{a,b,d,e,w,v,x},truePairs:C.pairs.length,trueTriples:C.triples.length,safe5:C.safe.length,safe4B10:safe4.length,occupancy:occupied.map(k=>k[0]),exactXB:B.has(bit([x,b])),linkTets:FLink,missingRow:miss,overlapAB:Sab,cap});
 }
 return {stats,stocks};
}
const fs=require('fs'); const I=JSON.parse(fs.readFileSync(process.argv[2],'utf8')); const R=stackedAudit(I); console.log(JSON.stringify(R,null,2));
