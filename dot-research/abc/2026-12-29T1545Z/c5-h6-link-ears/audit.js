// Run: node audit.js input.json
const fs=require('fs');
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
function linkAudit(item,C){const {P,h,x,v}=item,Q=P.map(p=>p.map(BigInt)),n=P.length,pc=m=>{let p=0;for(;m;m&=m-1)p++;return p},bit=A=>A.reduce((m,i)=>m|(1<<i),0),ids=M=>Array.from({length:n},(_,i)=>i).filter(i=>M&(1<<i)),det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),diff=(a,b)=>a.map((u,i)=>u-b[i]),ori=A=>det(diff(A[1],A[0]),diff(A[2],A[0]),diff(A[3],A[0])),pairs=new Set(C.pairs),tri=new Set(C.triples),faces=[],edges=new Set(); 
 if(h!==6||x!==6||v!==5||C.hull.join()!=="0,1,2,3,4,5")throw Error("hull labeling");
 for(let a=0;a<h;a++)for(let b=a+1;b<h;b++)for(let c=b+1;c<h;c++){let F=[a,b,c],s=0,ok=true;for(let i=0;i<n;i++)if(!F.includes(i)){let d=ori(F.concat([i]).map(j=>Q[j])),t=d>0n?1:d<0n?-1:0;if(!t||s&&s!==t){ok=false;break}s=t}if(ok){faces.push(F);[[a,b],[a,c],[b,c]].forEach(e=>edges.add(bit(e)))}}
 let miss=[...edges].filter(e=>!tri.has(e|(1<<x)));if(miss.length!==2)throw Error("not two missing");
 let merged=faces.filter(F=>miss.some(e=>(bit(F)&e)===e));if(merged.length!==3||merged.reduce((m,F)=>m|bit(F),0)!==31)throw Error("not required merged component");
 let VN=[...edges].filter(e=>e&(1<<v)).map(e=>Math.log2(e^(1<<v))),VNactual=C.pairs.filter(e=>e&(1<<v)).map(e=>Math.log2(e^(1<<v))).sort((a,b)=>a-b),expect=VN.concat([x]).sort((a,b)=>a-b);
 if(VNactual.join()!==expect.join())throw Error("link neighbor set");
 let LT=C.tets.filter(t=>t&(1<<v)).map(t=>t^(1<<v)),LE=new Map();for(let T of LT){let [a,b,c]=ids(T);for(let e of [[a,b],[a,c],[b,c]].map(bit))LE.set(e,(LE.get(e)||0)+1)}
 let LV=[...new Set(LT.flatMap(ids))].sort((a,b)=>a-b);if(LV.join()!==expect.join())throw Error("empty tetra link vertex set");
 let LEboundary=[...LE].filter(([e,c])=>c===1).map(([e])=>e).sort((a,b)=>a-b),outer=faces.filter(F=>F.includes(v)).map(F=>bit(F.filter(i=>i!==v))).sort((a,b)=>a-b);
 if(LEboundary.join()!==outer.join()||[...LE.values()].some(c=>c>2))throw Error("link boundary cycle");
 for(let u of VN){let spoke=(1<<u)|(1<<x);if(!tri.has(spoke|(1<<v))||!!LE.has(spoke)!==pairs.has(spoke))throw Error("spoke criterion")}
 let report={key:item.key,vHullDegree:VN.length,linkVertexCount:LV.length,linkEdgeCount:LE.size,linkTriangles:LT.length,linkBoundary:LEboundary,linkSpokes:VN.filter(u=>LE.has(bit([x,u]))),missing:miss,actualSafe:C.safe.length,exactPairs:C.pairs.length,exactTriples:C.triples.length};
 if(VN.length===5){let a=Math.log2(miss[0]&miss[1]),b=Math.log2(miss[0]^(1<<a)),c=Math.log2(miss[1]^(1<<a)),d=merged.find(F=>F.includes(a)&&F.includes(b)&&!F.includes(c)).find(i=>i!==a&&i!==b),e=merged.find(F=>F.includes(a)&&F.includes(c)&&!F.includes(b)).find(i=>i!==a&&i!==c);
  if(!pairs.has(bit([x,d]))||!pairs.has(bit([x,e]))||miss.some(t=>tri.has(t|(1<<v))))throw Error("universal apex theorem");
  const S=u=>[7,8,9,10,11,12,13,14,15].filter(i=>!pairs.has(bit([u,i])));let S0=S(a),S1=S(b),S2=S(c),I1=S0.filter(i=>S1.includes(i)),I2=S0.filter(i=>S2.includes(i)),viol=[];for(let [B,I] of [[b,I1],[c,I2]])if(I.length>=2){let T=bit([v,a,B,I[0],I[1]]);if(!C.safe.includes(T))throw Error("overlap forced missing safe");viol.push(T)}
  report.universal={a,b,c,d,e,earPairs:[true,true],counterpartTriples:[false,false],overlapSizes:[I1.length,I2.length],safeViolations:viol};
 }else if(VN.length===4&&Array.from({length:6},(_,i)=>[...edges].filter(e=>e&(1<<i)).length).every(d=>d===4)){let w=[0,1,2,3,4].find(i=>!VN.includes(i)),[b,c]=miss.map(t=>Math.log2(t^(1<<w))),other=VN.filter(i=>i!==b&&i!==c);
 if(other.some(u=>!pairs.has(bit([x,u])))||(!pairs.has(bit([x,b]))&&!pairs.has(bit([x,c]))))throw Error("octa spoke theorem");
 let S=u=>[7,8,9,10,11,12,13,14,15].filter(i=>!pairs.has(bit([u,i]))),W=S(w),B=VN.concat([x]),I=B.map(u=>({u,n:W.filter(i=>S(u).includes(i)).length})),forced=I.filter(t=>t.n>=2),actual=C.triples.filter(t=>(t&bit([v,w]))===bit([v,w])).map(t=>ids(t^bit([v,w]))[0]);
 report.octa={w,b,c,other,spokes:VN.map(u=>[u,pairs.has(bit([x,u]))]),intersectionSizes:I,forcedCompletions:forced.length,actualCompletions:actual};}
 return report;
}
const I=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));let R=[];for(let item of I){let C=sphereCatalog(item.P);if(C.stats.zeroD||C.stats.zeroP)throw Error("non GP");R.push({stats:C.stats,...linkAudit(item,C)})}console.log(JSON.stringify(R));