// d-wise exact projections and face-line worst-ratio threshold controls.
let seed=937512,assertions=0;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function ck(x,m){assertions++;if(!x)throw Error(m)}
let stats={banks:0,d2:0,d3:0,d4:0,d5:0,projections:0,kkt:0,groupsVisited:0,groupsCertified:0,leafExact:0,prunedMembers:0,directLeafChecks:0,witnessReplays:0,reuseChecks:0,maxGroup:0,coarseRejectedButAllSafe:0,allRowsSafe:0,dualChecks:0,zeroGroup:0,equalityThresholds:0};
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n}
function q(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]}
const Z=q(0),O=q(1);
function add(a,b){return q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}function neg(a){return[-a[0],a[1]]}function sub(a,b){return add(a,neg(b))}function mul(a,b){return q(a[0]*b[0],a[1]*b[1])}function div(a,b){return q(a[0]*b[1],a[1]*b[0])}function cmp(a,b){let x=a[0]*b[1]-b[0]*a[1];return x>0n?1:x<0n?-1:0}function eq(a,b){return cmp(a,b)===0}
function dot(a,b){return a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z)}function vadd(a,b){return a.map((x,i)=>add(x,b[i]))}function vsub(a,b){return a.map((x,i)=>sub(x,b[i]))}function scale(a,t){return a.map(x=>mul(x,t))}function zero(n){return Array(n).fill(Z)}function feasible(C,x){return C.every(c=>cmp(dot(c.u,x),c.b)<=0)}
function solve(A,b){let n=A.length;if(!n)return[];let T=A.map((a,i)=>a.slice().concat([b[i]]));for(let i=0;i<n;i++){let j=T.findIndex((a,k)=>k>=i&&!eq(a[i],Z));if(j<0)return null;[T[i],T[j]]=[T[j],T[i]];let p=T[i][i];T[i]=T[i].map(x=>div(x,p));for(let k=0;k<n;k++)if(k!==i){let c=T[k][i];if(!eq(c,Z))T[k]=T[k].map((x,t)=>sub(x,mul(c,T[i][t])))} }return T.map(a=>a[n])}
function gram(A){return A.map(a=>A.map(b=>dot(a.u,b.u)))}
function combo(A,c,d){let z=zero(d);for(let i=0;i<A.length;i++)z=vadd(z,scale(A[i].u,c[i]));return z}
function subsets(C){let out=[];for(let mask=0;mask<(1<<C.length);mask++)out.push(C.filter((_,i)=>mask&(1<<i)));return out}
function project(C,a){
 stats.projections++;if(feasible(C,a))return{d2:Z,size:0,x:a,A:[],lam:[]};
 let d=a.length;
 for(let A of subsets(C)){if(!A.length||A.length>d)continue;let G=gram(A),rhs=A.map(c=>sub(dot(c.u,a),c.b)),lam=solve(G,rhs);if(!lam||lam.some(x=>cmp(x,Z)<0))continue;
 let x=vsub(a,combo(A,lam,d));if(!feasible(C,x))continue;
 ck(A.every(c=>eq(dot(c.u,x),c.b)),"active equality");ck(vsub(a,x).every((u,i)=>eq(u,combo(A,lam,d)[i])),"KKT");stats.kkt++;
 return {d2:dot(vsub(a,x),vsub(a,x)),size:A.length,x,A,lam}
 }
 throw Error("no projection active witness")
}
function halfspace(v,eta=Z){return{u:scale(v,q(2)),b:add(dot(v,v),eta)}}
function disk(p,r){let a=scale(p,div(r,sub(r,O))),r2=mul(div(r,mul(sub(r,O),sub(r,O))),dot(p,p));return{a,r2}}
function dotThreshold(C,p,r){let D=disk(p,r),v=project(C,D.a).d2;if(eq(v,D.r2))stats.equalityThresholds++;return cmp(v,D.r2)<0}


seed=61931;
let I={stocks:0,rounds:0,d2:0,d3:0,extremeReductions:0,graphEdges:0,capChecks:0,nonemptyCaps:0,dispensable:0,independentChecks:0,blockChecks:0,weightedBatches:0,deleted:0,colorWeightChecks:0,actualTargets:0,degenerateStop:0,cycleCounterexample:0};
function inv(w){return scale(w,div(O,dot(w,w)))}
function cross(a,b){return[sub(mul(a[1],b[2]),mul(a[2],b[1])),sub(mul(a[2],b[0]),mul(a[0],b[2])),sub(mul(a[0],b[1]),mul(a[1],b[0]))]}
function rank(V,d){let A=V.map(v=>v.slice()),r=0;for(let j=0;j<d;j++){let i=A.findIndex((v,i)=>i>=r&&!eq(v[j],Z));if(i<0)continue;[A[r],A[i]]=[A[i],A[r]];let p=A[r][j];for(let h=r+1;h<A.length;h++){let c=A[h][j];if(!eq(c,Z))A[h]=vsub(scale(A[h],p),scale(A[r],c))}if(++r===d)break}return r}
function* combos(n,k,start=0,A=[]){if(!k){yield A;return}for(let i=start;i<=n-k;i++)yield* combos(n,k-1,i+1,A.concat(i))}
function graph(W){let d=W[0].length,P=W.concat([zero(d)]),n=P.length;if(rank(P.slice(0,-1),d)<d)return null;let faces=[];
 for(let J of combos(n,d)){let a=P[J[0]],N;if(d===2){let t=vsub(P[J[1]],a);N=[neg(t[1]),t[0]]}else N=cross(vsub(P[J[1]],a),vsub(P[J[2]],a));if(eq(dot(N,N),Z))continue;let h=dot(N,a),s=P.map(p=>cmp(dot(N,p),h));if(s.some(x=>x>0)&&s.some(x=>x<0))continue;if(s.some(x=>x>0)){N=N.map(neg);h=neg(h)}faces.push({N,h})}
 let active=P.map(p=>faces.filter(f=>eq(dot(f.N,p),f.h))),V=P.map((_,i)=>i).filter(i=>rank(active[i].map(f=>f.N),d)===d),S=V.filter(i=>i<W.length),adj=S.map(()=>[]);
 for(let i=0;i<S.length;i++)for(let j=0;j<i;j++){let a=S[i],b=S[j],F=active[a].filter(f=>eq(dot(f.N,P[b]),f.h));if(rank(F.map(f=>f.N),d)>=d-1){adj[i].push(j);adj[j].push(i);I.graphEdges++}}
 return {S:S.map(i=>W[i]),adj}
}
function safe(P,S,lambda){let C=S.map(w=>({u:scale(w,q(2)),b:O})),r=mul(lambda,lambda);for(let p of P){I.actualTargets++;if(dotThreshold(C,p,r))return false}return true}
function color(adj,V){let A=new Set(V),order=[];while(A.size){let best=null,v=-1;for(let i of A){let c=adj[i].filter(j=>A.has(j)).length;if(best===null||c<best){best=c;v=i}}ck(best<=5,"planar induced degeneracy");order.push(v);A.delete(v)}let col=new Map();for(let i of order.reverse()){let bad=new Set(adj[i].filter(x=>col.has(x)).map(x=>col.get(x))),c=0;while(bad.has(c))c++;ck(c<6,"six colors");col.set(i,c)}return col}
function run(W,lambda,b,cycle=false){let P=W.map(inv),S=W.slice(),totalDeleted=0,nr=0;
 for(let iter=0;iter<3;iter++){let G=graph(S);if(!G){I.degenerateStop++;break}I.extremeReductions+=S.length-G.S.length;S=G.S;let adj=G.adj,n=S.length;ck(safe(P,S,lambda),"current true hull coverage");I.rounds++;nr++;
 for(let qx=0;qx<60;qx++){let Q=Array.from({length:W[0].length},()=>q(rnd(31)-15,3)),acc=Array.from({length:n},(_,i)=>i).filter(i=>cmp(mul(q(2),dot(Q,S[i])),O)>0);I.capChecks++;if(!acc.length)continue;I.nonemptyCaps++;let seen=new Set([acc[0]]),todo=[acc[0]],A=new Set(acc);while(todo.length)for(let j of adj[todo.pop()])if(A.has(j)&&!seen.has(j)){seen.add(j);todo.push(j)}ck(seen.size===acc.length,"exact linear cap induced connectivity")}
 let D=[];for(let i=0;i<n;i++)if(safe(P,S.filter((_,j)=>i!==j),lambda))D.push(i);I.dispensable+=D.length;if(!D.length)break;
 for(let m=1;m<(1<<D.length);m++){let I0=D.filter((_,i)=>m&(1<<i)),A=new Set(I0);if(I0.some(i=>adj[i].some(j=>A.has(j))))continue;ck(safe(P,S.filter((_,j)=>!A.has(j)),lambda),"independent batch exact full coverage");I.independentChecks++}
 // Additional block examples independently safe, nonconnected to each other.
 let blocks=D.map(i=>[i]);for(let i=0;i<D.length;i++)for(let j=0;j<i;j++){let B=[D[i],D[j]];if(safe(P,S.filter((_,k)=>!B.includes(k)),lambda))blocks.push(B)}
 for(let i=0;i<blocks.length;i++)for(let j=0;j<i;j++){let A=blocks[i],B=blocks[j];if(A.some(x=>B.includes(x)||adj[x].some(y=>B.includes(y))))continue;ck(safe(P,S.filter((_,x)=>!A.includes(x)&&!B.includes(x)),lambda),"noninterfering safe blocks union");I.blockChecks++}
 if(cycle&&iter===0){let pair=D.slice(0,2);ck(D.length===3&&pair.length===2&&!safe(P,S.filter((_,j)=>!pair.includes(j)),lambda),"unrestricted dispensable pair fails cycle");I.cycleCounterexample++}
 let C=color(adj,D),weights=S.map(()=>1+rnd(19)),sum=D.reduce((s,i)=>s+weights[i],0),best=[],bw=0;for(let k=0;k<6;k++){let V=D.filter(i=>C.get(i)===k),w=V.reduce((s,i)=>s+weights[i],0);if(w>bw){best=V;bw=w}}ck(6*bw>=sum,"weighted color deletion >=1/6");I.colorWeightChecks++;
 let A=new Set(best);ck(best.length>0&&best.every(i=>adj[i].every(j=>!A.has(j))),"weighted independent");S=S.filter((_,j)=>!A.has(j));ck(safe(P,S,lambda),"weighted batch exact full coverage");I.weightedBatches++;I.deleted+=best.length;totalDeleted+=best.length;
 }
 I.stocks++;I[W[0].length===2?"d2":"d3"]++;return{b,cycle,n:W.length,final:S.length,rounds:nr,deleted:totalDeleted}
}
let records=[];
for(let d of [2,3])for(let b=0;b<20;b++){let W=[];while(W.length<7+b%3){let a=Array.from({length:d},()=>q(rnd(35)-17,7));if(eq(dot(a,a),Z)||W.some(w=>w.every((x,i)=>eq(x,a[i]))))continue;W.push(a)}records.push(run(W,[q(5,4),q(2),q(5)][b%3],b))}
let X=[[q(7,20),Z],[q(-7,40),q(303,1000)],[q(-7,40),q(-303,1000)]],e=q(1,20),E=mul(e,e),b=q(39,100),W=X.map(x=>scale(x,e).concat([O])).concat(X.map(x=>scale(x,mul(q(2),e)).concat([sub(O,mul(b,E))])));records.push(run(W,add(O,div(E,q(2))),100,true));
console.log(JSON.stringify({I,stats,assertions,records},null,2));
