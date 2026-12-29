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
function residualAudit(item,C,R){
 let {h,x,P}=item,pc=m=>{let p=0;for(;m;m&=m-1)p++;return p},pairs=new Set(C.pairs),bit=A=>A.reduce((r,i)=>r|(1<<i),0),H=(1<<h)-1;
 if(R.missing.length!==2)return null;
 if(h===10&&R.rows.length===1&&R.rows[0].u===5&&R.rows[0].s===5){let U=R.rows[0].union,V=Array.from({length:h},(_,i)=>i).filter(i=>!(U&(1<<i))),A=Array.from({length:16},(_,i)=>i).filter(i=>i>=h&&i!==x);
  let found=null;for(let u=0;u<h;u++)if(U&(1<<u)){let W=V.filter(v=>!pairs.has(bit([v,u])));if(W.length>=2){let [v,w]=W,common=Array.from({length:16},(_,i)=>i).filter(i=>i!==v&&i!==w&&!pairs.has(bit([v,i]))&&!pairs.has(bit([w,i])));if(common.length<6)throw Error("h10 common neighbor count");let t=C.safe.find(t=>(t&bit([v,w]))===bit([v,w])&&(t&~bit(common.concat([v,w])))===0);if(t===undefined)throw Error("h10 missing safe");found={u,pair:[v,w],common,safe:t};break}}
  if(!found)throw Error("h10 planar cross-edge argument failed on actual residual");
  return {type:"h10",...found};
 }
 if(h===13&&R.rows.length===2&&R.rows.every(r=>r.u===4&&r.s===1)&&(R.rows[0].union&R.rows[1].union)===0){
  let [A,B]=R.rows,findY=g=>R.assign.find(([y,j])=>j===g)[0],y=findY(A.group),z=findY(B.group),V=Array.from({length:h},(_,i)=>i).filter(i=>!((A.union|B.union)&(1<<i)));let found=null;
  for(let [G,a,b] of [[A,y,z],[B,z,y]])for(let u=0;u<h;u++)if(G.union&(1<<u)){let W=V.filter(v=>!pairs.has(bit([v,u])));if(W.length>=2){let [v,w]=W,t=bit([a,b,u,v,w]),ids=[a,b,u,v,w];if(ids.some(i=>C.pairs.filter(e=>(t&e)===e&&(e&(1<<i))).length>1)||!C.safe.includes(t))throw Error("h13 dissociation failure");found={u,inner:[a,b],outside:[v,w],safe:t};break;}}if(!found)throw Error("h13 cross-edge bound failed");return {type:"h13",...found};
 }
 if(h===15){for(let t of C.safe)if(!(t&(1<<x))){let A=Array.from({length:h},(_,i)=>i).filter(i=>t&(1<<i));if(A.every(i=>C.pairs.filter(e=>(t&e)===e&&(e&(1<<i))).length<=1))return {type:"h15",dissociation:t,extraEdges:R.extra};}throw Error("h15 dissociation absent")}
 return null;
}
function wheelAudit(){
const pc=m=>{let p=0;for(;m;m&=m-1)p++;return p},choose=(m,k)=>{let out=[];function rec(i,A){if(A.length===k){out.push(A.slice());return}for(let j=i;j<=m-(k-A.length);j++){A.push(j);rec(j+1,A);A.pop()}}rec(0,[]);return out},pairs=n=>choose(n,2),add=(G,a,b)=>{G[a]|=1<<b;G[b]|=1<<a},clique=(G,S)=>{for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++)add(G,S[i],S[j])},hasWheel=G=>{for(let c=0;c<G.length;c++){let N=G[c];for(let p=N;p;p&=p-1){let a=Math.log2(p&-p);for(let q=p&(p-1);q;q&=q-1){let b=Math.log2(q&-q),z=G[a]&G[b]&N;if(z&&(z&(z-1)))return true;}}}return false},counts={fiveGraphs:0,wheelFree5:0,max4OutsideChecks:0,intersectionOne:0,join2Regular:0,joinWheelFree:0,threeBlockTests:0,threeBlockWheelFree:0,extensionMasks:0,extensionsWheelFree:0,cliqueDPatterns:0,DWheelFree:0};
let E5=pairs(5);for(let m=0;m<1<<10;m++){let G=Array(5).fill(0);for(let i=0;i<E5.length;i++)if(m&(1<<i))add(G,...E5[i]);let w=hasWheel(G);counts.fiveGraphs++;if(w!==G.every(t=>pc(t)>=3))throw Error("W5 min degree discrepancy");if(!w){counts.wheelFree5++;let d=G.map(pc),v=Math.min(...d);for(let i=0;i<5;i++)if(d[i]===v){counts.max4OutsideChecks++;if(d[i]>2)throw Error("densest4 violation");}}}
let T=choose(4,2).map(A=>A.reduce((m,i)=>m|(1<<i),0));for(let a of T)for(let b of T)if(pc(a&b)===1){let G=Array(6).fill(0);clique(G,[0,1,2,3]);add(G,4,5);for(let i=0;i<4;i++){if(a&(1<<i))add(G,4,i);if(b&(1<<i))add(G,5,i)}counts.intersectionOne++;if(!hasWheel(G))throw Error("intersect1 no wheel");}
function join(G,a,b,R){for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(R[i]&(1<<j))add(G,a+i,b+j)}
let joins=[];for(let i of T)for(let j of T)for(let k of T)for(let l of T){let R=[i,j,k,l];if(Array.from({length:4},(_,a)=>R.filter(t=>t&(1<<a)).length).some(x=>x!==2))continue;counts.join2Regular++;let G=Array(8).fill(0);clique(G,[0,1,2,3]);clique(G,[4,5,6,7]);join(G,0,4,R);if(hasWheel(G))continue;counts.joinWheelFree++;if(new Set(R).size!==2||((R[0]^R.find(t=>t!==R[0]))!==15))throw Error("join not two blocks");joins.push(R);}
let base=null,side=null;for(let AB of joins)for(let AC of joins)for(let BC of joins){let G=Array(12).fill(0);for(let a of [0,4,8])clique(G,[a,a+1,a+2,a+3]);join(G,0,4,AB);join(G,0,8,AC);join(G,4,8,BC);counts.threeBlockTests++;if(hasWheel(G))continue;counts.threeBlockWheelFree++;
 // Detect full bipartition by connected components of complement, independently
 let c=[],seen=0,all=(1<<12)-1;for(let i=0;i<12;i++)if(!(seen&(1<<i))){let S=1<<i,front=S;while(front){let v=Math.log2(front&-front);front&=front-1;let a=(all^G[v])&~S;S|=a;front|=a;}seen|=S;c.push(S);}
 if(c.length!==2||c.some(s=>pc(s)!==6))throw Error("not two six-sides");for(let s of c)for(let i=0;i<12;i++)if(s&(1<<i)){if(pc(G[i]&s)!==1)throw Error("not matching inside side");}
 if(!base){base=G;side=c;}
}
if(!base)throw Error("no canonical structure");
let ext=[];for(let a of T)for(let b of T)for(let c of T){let G=base.concat([0]),M=a|(b<<4)|(c<<8);for(let i=0;i<12;i++)if(M&(1<<i))add(G,i,12);counts.extensionMasks++;if(hasWheel(G))continue;counts.extensionsWheelFree++;if(!side.includes(M))throw Error("extension not one side");ext.push(M)}
for(let a of ext)for(let b of ext)for(let c of ext){let G=base.concat([0,0,0]),A=[a,b,c];clique(G,[12,13,14]);for(let j=0;j<3;j++)for(let i=0;i<12;i++)if(A[j]&(1<<i))add(G,i,12+j);counts.cliqueDPatterns++;if(hasWheel(G))continue;counts.DWheelFree++;let S=side[0],T0=side[1];for(let j=0;j<3;j++){if(A[j]===side[0])T0|=1<<(12+j);else if(A[j]===side[1])S|=1<<(12+j);else throw Error("bad side")}
 for(let i=0;i<15;i++)if(S&(1<<i)){if((G[i]&T0)!==T0)throw Error("missing complete cross");}
}
return counts;}
const data=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));let stocks=[];for(let item of data){let C=sphereCatalog(item.P);if(C.stats.zeroD||C.stats.zeroP)throw Error("non GP");let R=capacityAudit(item,C),Z=residualAudit(item,C,R);stocks.push({stats:C.stats,...R,components:R.components.filter(q=>q.size>0),residual:Z})}console.log(JSON.stringify({table:partitionTable(),wheel:wheelAudit(),stocks}));