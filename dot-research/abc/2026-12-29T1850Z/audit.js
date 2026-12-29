// Run: node audit.js input.json
const fs=require('fs');
function sphereCatalog(P){
const n=P.length, all=(1<<n)-1, norm=p=>p.reduce((a,x)=>a+x*x,0n), choose=(n,k)=>{let A=[];function f(i,a){if(a.length===k){A.push(a.slice());return}for(let j=i;j<=n-(k-a.length);j++){a.push(j);f(j+1,a);a.pop()}}f(0,[]);return A}, bit=a=>a.reduce((m,i)=>m|(1<<i),0),pc=m=>{let r=0;while(m){m&=m-1;r++}return r},det3=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]); P=P.map(x=>x.map(BigInt));
const norms=P.map(norm), tr=new Set(),pa=new Set(), hull=new Set(), stats={orient:0,pow:0,zeroD:0,zeroP:0};
for(const Q of choose(n,4)){
 let [i,j,k,l]=Q, U=Q.slice(1).map(q=>P[q].map((x,t)=>x-P[i][t])), rhs=Q.slice(1).map(q=>norms[q]-norms[i]), D=det3(...U);stats.orient++;if(!D){stats.zeroD++;continue}
 let C=[0,1,2].map(t=>det3(...U.map((u,j)=>u.map((x,s)=>s===t?rhs[j]:x)))), neg=0, M=bit(Q);
 for(let q=0;q<n;q++)if(!(M&(1<<q))){const power=(norms[q]-norms[i])*D-C.reduce((a,x,t)=>a+x*(P[q][t]-P[i][t]),0n);stats.pow++;if(!power)stats.zeroP++;else if(power*D<0n)neg|=1<<q;}
 for(let x=M; ; x=(x-1)&M){let r=pc(neg|x);if(r===3)tr.add(neg|x);if(r===2)pa.add(neg|x);if(!x)break;}
}
for (const Q of choose(n,3)){let [i,j,k]=Q,U=P[j].map((x,t)=>x-P[i][t]),V=P[k].map((x,t)=>x-P[i][t]),s=0,ok=true;for(let l=0;l<n;l++)if(!Q.includes(l)){let D=det3(U,V,P[l].map((x,t)=>x-P[i][t]));if(!D){ok=false;break;}let z=D>0n?1:-1;if(s&&s!==z){ok=false;break} s=z}if(ok)Q.forEach(i=>hull.add(i));}
let triples=[...tr].sort((a,b)=>a-b),pairs=[...pa].sort((a,b)=>a-b),safe=[],h=[0,0,0,0,0];let H=bit([...hull]);for(let Q of choose(n,5)){let M=bit(Q);if(!triples.some(t=>(M&t)===t)){safe.push(M);h[pc(M&H)]++}}
return {stats,pairs,triples,safe,h,hull:[...hull].sort((a,b)=>a-b)};
}
function capacityAudit(item,C){
 const {h,x,P}=item,Q=P.map(p=>p.map(BigInt)),n=P.length,pc=m=>{let p=0;for(;m;m&=m-1)p++;return p},choose=(m,k)=>{let out=[];function rec(i,A){if(A.length===k){out.push(A.slice());return}for(let j=i;j<=m-(k-A.length);j++){A.push(j);rec(j+1,A);A.pop()}}rec(0,[]);return out},det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),diff=(a,b)=>a.map((u,i)=>u-b[i]),orient=A=>det(diff(A[1],A[0]),diff(A[2],A[0]),diff(A[3],A[0])),bit=A=>A.reduce((a,i)=>a|(1<<i),0),pairs=new Set(C.pairs),tri=new Set(C.triples),faces=[],edges=new Map(),cnt={supportSigns:0,sectorDet:0,crossPairs:0,crossTriples:0,outsidePairs:0,outsideTriples:0,degreeBound:0,capacityExclusions:0};
 if(C.hull.join()!==Array.from({length:h},(_,i)=>i).join())throw Error("hull mismatch");for(let F of choose(h,3)){let signs=[];for(let k=0;k<n;k++)if(!F.includes(k)){let u=orient(F.concat([k]).map(i=>Q[i]));if(!u)throw Error("non GP");signs.push(u>0n?1:-1);cnt.supportSigns++}if(signs.every(a=>a===signs[0])){let j=faces.length;faces.push(F);for(let [i,k] of [[0,1],[0,2],[1,2]]){let e=bit([F[i],F[k]]);if(!edges.has(e))edges.set(e,[]);edges.get(e).push(j)}}}
 if(faces.length!==2*h-4||edges.size!==3*h-6)throw Error("hull combinatorics");
 const F=faces.map((_,j)=>j),root=j=>F[j]===j?j:root(F[j]),miss=[];for(let [e,[i,j]] of edges)if(!tri.has(e|(1<<x))){miss.push(e);F[root(i)]=root(j)}let groups=F.map((_,j)=>root(j)),U=new Map(),sizeFace=new Map();for(let j=0;j<faces.length;j++){let k=groups[j];U.set(k,(U.get(k)||0)|bit(faces[j]));sizeFace.set(k,(sizeFace.get(k)||0)+1)}
 let extra=C.pairs.filter(t=>!(t&~((1<<h)-1))&&!edges.has(t));if(extra.some(t=>![...U.values()].some(u=>(u&t)===t)))throw Error("extra hull pair outside components");
 const sector=new Map();for(let y=h;y<n;y++)if(y!==x){let S=[];for(let j=0;j<faces.length;j++){let V=[x,...faces[j]].map(i=>Q[i]),D=orient(V),ok=true;for(let t=0;t<4;t++){let U0=V.map((v,i)=>i===t?Q[y]:v),d=orient(U0);cnt.sectorDet++;if(d*D<=0n)ok=false}if(ok)S.push(j)}if(S.length!==1)throw Error("not unique sector");sector.set(y,groups[S[0]]);}
 let counts=new Map(),deg=Array.from({length:n},(_,i)=>C.pairs.filter(t=>t&(1<<i)).length),H=(1<<h)-1,rows=[],Fmin=q=>q<=2?q:q<=5?2:q<=10?3:4;
 for(let [y,j] of sector){counts.set(j,(counts.get(j)||0)+1)}
 for(let [y,j] of sector){let F0=U.get(j);cnt.degreeBound++;if(deg[y]>counts.get(j)+pc(F0))throw Error("component degree");for(let v=0;v<h;v++)if(!(F0&(1<<v))){cnt.outsidePairs++;if(pairs.has(bit([y,v])))throw Error("outside pair");for(let w=0;w<n;w++)if(w!==x&&w!==v&&w!==y&&!(F0&(1<<w))){cnt.outsideTriples++;if(tri.has(bit([y,v,w])))throw Error("outside mixed triple")}}
 for(let [z,k] of sector)if(z>y&&j!==k){cnt.crossPairs++;if(pairs.has(bit([y,z])))throw Error("cross pair");for(let w of sector.keys())if(w!==y&&w!==z){cnt.crossTriples++;if(tri.has(bit([y,z,w])))throw Error("cross triple")}}}
 for(let [j,s] of counts){let U0=U.get(j),u=pc(U0),q=15-s-u,capacity=Fmin(s)+Fmin(q),safe=null;
 if(u>sizeFace.get(j)+2)throw Error("face vertex capacity");
 if(capacity>4){cnt.capacityExclusions++;let both=((1<<n)-1)^((1<<x)|U0);safe=C.safe.find(t=>(t&both)===t);if(safe===undefined)throw Error("capacity safe-five witness missing");}
 if(s+u<5&&[...sector].filter(([y,k])=>k===j).some(([y])=>deg[y]>4))throw Error("degree violation");
 rows.push({group:j,faces:sizeFace.get(j),s,u,outside:q,capacity,safe:safe??null,union:U0});
 }
 let high=null;if(h===14&&miss.length===2){let y=x===14?15:14,j=sector.get(y),U0=U.get(j),V=Array.from({length:h},(_,i)=>i).filter(i=>!(U0&(1<<i)));if(V.length>=9){let E=C.pairs.filter(t=>(t&bit(V))===t);for(let F0 of choose(V.length,4)){let T=bit(F0.map(i=>V[i]));if(F0.every(i=>E.filter(e=>(T&e)===e&&(e&(1<<V[i]))).length<=1)){high=T|(1<<y);if(!C.safe.includes(high))throw Error("h14 C4 witness");break}}if(high===null)throw Error("missing h14 C4 witness")}}
 return {key:item.key??"stock",h,x,missing:miss,components:[...U].map(([j,u])=>({j,faces:sizeFace.get(j),union:u,size:counts.get(j)||0})),rows,assign:[...sector],extra,high,cnt,safe:C.safe.length,minDegree:Math.min(...deg)};
}
function partitionTable(){const u=s=>s===1?4:s<=5?10-s:s<=10?14-s:15-s,rows=[];for(let h=4;h<=15;h++){let n=15-h,dp=Array(n+1).fill(Infinity);dp[0]=0;for(let k=1;k<=n;k++)for(let s=1;s<=k;s++)if(u(s)<=h)dp[k]=Math.min(dp[k],dp[k-s]+u(s)-3);
 let best=Infinity,parts=[],check=0;function rec(rem,min,A){if(!rem){check++;let cost=A.reduce((t,s)=>t+u(s)-3,0);if(cost<best){best=cost;parts=[A.slice()]}else if(cost===best)parts.push(A.slice());return}for(let s=min;s<=rem;s++)if(u(s)<=h){A.push(s);rec(rem-s,s,A);A.pop()}}rec(n,1,[]);if(best!==dp[n])throw Error("partition recurrence mismatch");rows.push({h,n,minimum:best,minimizers:parts,checked:check});}return rows;}
function h6Audit(item,C){
const n=16,h=6,x=6,pc=m=>{let r=0;for(;m;m&=m-1)r++;return r},G=Array.from({length:n},(_,i)=>C.pairs.filter(t=>t&(1<<i)).reduce((r,t)=>r|(t^(1<<i)),0)),H=G.map((t,i)=>65535^(t|(1<<i))),tri=new Set(C.triples),mandatoryMissing=[],commonViol=[],completionViol=[],deg=G.map(pc),safe4=[],hist={};
let R=capacityAudit(item,C);if(R.missing.length!==2||R.rows.length!==1||R.rows[0].u!==5||R.rows[0].s!==9||R.rows[0].union!==31)throw Error("residual row geometry mismatch");
for(let a=7;a<16;a++)for(let b=a+1;b<16;b++)for(let c=b+1;c<16;c++)for(let d=c+1;d<16;d++){let t=(1<<a)|(1<<b)|(1<<c)|(1<<d);if(!C.triples.some(e=>(e&t)===e))safe4.push(t)}
if(safe4.length)throw Error("inner safe4 exists");for(let i=7;i<16;i++)if(G[5]&(1<<i))throw Error("outside v pair");
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let N=H[i]&H[j],q=pc(N),v=Array.from({length:n},(_,i)=>i).filter(i=>N&(1<<i)),baddeg=v.some(u=>pc(H[u]&N)>1),edges=v.reduce((s,u)=>s+pc(H[u]&N),0)/2;if(q>5||baddeg||(q===5&&edges>1))commonViol.push({i,j,q,baddeg,edges});for(let k=j+1;k<n;k++){let S=N&H[k],t=(1<<i)|(1<<j)|(1<<k);if(pc(S)>=2&&!tri.has(t)){let V=Array.from({length:n},(_,i)=>i).filter(i=>S&(1<<i)),safe=t|(1<<V[0])|(1<<V[1]);if(!C.safe.includes(safe))throw Error("mandatory geometric contradiction missing safe5");mandatoryMissing.push({i,j,k,S,safe,types:[i,j,k].map(u=>u<6?"H":u===6?"x":"A").join("")});}}
 if(H[i]&(1<<j)){let comp=C.triples.filter(t=>(t&((1<<i)|(1<<j)))===((1<<i)|(1<<j))).map(t=>Math.log2(t^((1<<i)|(1<<j))));if(comp.length>3)completionViol.push([i,j,comp]);}}
 for(let t of C.safe){let key=pc(t&63)+"h "+((t&64)?1:0)+"x "+pc(t&~127)+"a "+((t&32)?1:0)+"v";hist[key]=(hist[key]||0)+1}
 return {key:item.key,stats:C.stats,pairs:C.pairs.length,triples:C.triples.length,safe:C.safe.length,fullPairMasks:C.pairs,fullTripleMasks:C.triples,safeMasks:C.safe,deg,minDegree:Math.min(...deg),commonViol,mandatoryMissing,completionViol,safe4:safe4.length,safe5Types:hist,rows:R.rows,missing:R.missing,extraHull:R.extra};
}
function innerBankAudit(source){
 const choose=(n,k)=>{let R=[];function f(i,A){if(A.length===k){R.push(A.slice());return}for(let j=i;j<=n-(k-A.length);j++){A.push(j);f(j+1,A);A.pop()}}f(0,[]);return R},F=choose(9,4).map(A=>A.reduce((m,i)=>m|(1<<i),0)),hist={},good=[],tests={orientation:0,power:0,quadruples:0};
 for(let S of choose(15,9)){let R=sphereCatalog(S.map(i=>source[i]));if(R.stats.zeroD||R.stats.zeroP)throw Error("source GP");tests.orientation+=R.stats.orient;tests.power+=R.stats.pow;let safe=0;for(let T of F){tests.quadruples++;if(!R.triples.some(e=>(T&e)===e))safe++}if(!safe){hist[R.pairs.length]=(hist[R.pairs.length]||0)+1;good.push({S,pairs:R.pairs.length,triples:R.triples.length})}}
 return {count:good.length,hist,tests,good};
}
function extraH6(item,C,R){
 const n=16,pc=m=>{let r=0;for(;m;m&=m-1)r++;return r},pairs=new Set(C.pairs),G=Array.from({length:n},(_,i)=>C.pairs.filter(t=>t&(1<<i)).reduce((r,t)=>r|(t^(1<<i)),0)),H=G.map((t,i)=>65535^(t|(1<<i))),viol=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let S=H[i]&H[j];if(pc(S)===5){let e=10-C.pairs.filter(t=>(t&S)===t).length;if(e!==1)viol.push({i,j,S,missingEdges:e});}}
 let octa=null;if(item.key.includes("octa")){let labels=[4,7,8,9,10,11,12,13,14,15],sfB=[];for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)for(let k=j+1;k<10;k++)for(let l=k+1;l<10;l++){let t=(1<<labels[i])|(1<<labels[j])|(1<<labels[k])|(1<<labels[l]);if(!C.triples.some(e=>(t&e)===e))sfB.push(t)}
 if(sfB.length)throw Error("B10 residual safe4");if(pairs.has(48))throw Error("v-w pair");let B=[0,1,2,3,6],W=H[4]&~127,forced=B.filter(u=>pc(W&H[u]&~127)>=2),actual=C.triples.filter(t=>(t&48)===48).map(t=>Math.log2(t^48));octa={B10safe4:sfB.length,forcedVWCompletions:forced,actualVWCompletions:actual,commonMissingB:pc((H[5]&H[4])&~127)};}
 return {common5ExactViol:viol,octa};
}
function tightBank(source){let C=sphereCatalog(source),safe=[],n=source.length;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++){let t=(1<<i)|(1<<j)|(1<<k)|(1<<l);if(!C.triples.some(e=>(t&e)===e))safe.push(t)}if(safe.join()!==String((1<<3)|(1<<6)|(1<<8)|(1<<9)))throw Error("TIGHT unique safe4");let rows=[];for(let d of [3,6,8,9]){let P=source.filter((_,i)=>i!==d),R=sphereCatalog(P),sf=0;for(let a=0;a<10;a++)for(let b=a+1;b<10;b++)for(let c=b+1;c<10;c++)for(let e=c+1;e<10;e++){let t=(1<<a)|(1<<b)|(1<<c)|(1<<e);if(!R.triples.some(u=>(t&u)===u))sf++}if(sf)throw Error("TIGHT derived 10 not extremal");rows.push({deleted:d,hull:R.hull.length,pairs:R.pairs.length,triples:R.triples.length,safe4:sf})}return {stats:C.stats,uniqueSafe4:safe[0],derived:rows};}
const I=JSON.parse(fs.readFileSync(process.argv[2],'utf8')),result={bank:innerBankAudit(I.source),tight:tightBank(I.tight),stocks:I.stocks.map(item=>{let C=sphereCatalog(item.P),R=h6Audit(item,C);return {...R,...extraH6(item,C,R)}}),numericalHistory:I.numericalHistory};console.log(JSON.stringify(result));