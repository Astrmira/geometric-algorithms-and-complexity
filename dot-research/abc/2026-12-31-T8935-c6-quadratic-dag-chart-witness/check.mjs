const Z=BigInt,abs=x=>x<0n?-x:x,sg=x=>x>0n?1:x<0n?-1:0,dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det=(a,b,c)=>dot(cross(a,b),c),det2=(a,b)=>a[0]*b[1]-a[1]*b[0],add=(a,b)=>a.map((x,i)=>x+b[i]);function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
const norm=a=>{let g=a.reduce((s,x)=>gcd(s,x),0n)||1n;return a.map(x=>x/g)},half=a=>a[1]>0n||a[1]===0n&&a[0]>=0n?0:1;
function Q(a,b=1n){if(!b)throw Error("zero denominator");let g=gcd(a,b);if(b<0n)g=-g;return [a/g,b/g]}
const qadd=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),qsub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),qmul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),qdiv=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>sg(a[0]*b[1]-b[0]*a[1]),qfmt=a=>a.map(String);
let checks=0;function ck(x,m){checks++;if(!x)throw Error(m)}
function generic(V){for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)for(let k=j+1;k<V.length;k++)if(!det(V[i],V[j],V[k]))return false;return true}
function sectors(V,i){let v=V[i],k=v.findIndex(x=>x!==0n),[a,b]=[0,1,2].filter(j=>j!==k),
 raw=(x,y)=>{let z=[0n,0n,0n];z[a]=v[k]*x;z[b]=v[k]*y;z[k]=-v[a]*x-v[b]*y;return z},R=new Map;
 for(let j=0;j<V.length;j++)if(j!==i){let h=[dot(raw(1n,0n),V[j]),dot(raw(0n,1n),V[j])];ck(h.some(x=>x),"nonparallel");for(let t of [1n,-1n]){let r=norm([-t*h[1],t*h[0]]);R.set(r.join(),r)}}
 let rays=[...R.values()].sort((x,y)=>half(x)-half(y)||-sg(det2(x,y)));ck(rays.length===2*(V.length-1),"generic ray count");return rays.map((x,j)=>{let y=rays[(j+1)%rays.length];ck(det2(x,y)>0n,"adjacent strict sector");let l=norm(raw(...add(x,y)));ck(dot(l,v)===0n&&V.every((w,k)=>k===i||dot(l,w)!==0n),"strict row");return l})
}
function solve2sat(n,clauses){
 let A=Array.from({length:2*n},()=>[]),B=Array.from({length:2*n},()=>[]);function edge(i,j){A[i].push(j);B[j].push(i)}for(let [a,b] of clauses){edge(a^1,b);edge(b^1,a)}
 let seen=new Uint8Array(2*n),order=[];for(let i=0;i<2*n;i++)if(!seen[i]){let S=[[i,0]];seen[i]=1;while(S.length){let z=S.at(-1),j=z[0];if(z[1]<A[j].length){let k=A[j][z[1]++];if(!seen[k]){seen[k]=1;S.push([k,0])}}else{S.pop();order.push(j)}}}
 let comp=new Int32Array(2*n).fill(-1),next=0;for(let i of order.reverse())if(comp[i]<0){let S=[i];comp[i]=next;while(S.length){let j=S.pop();for(let k of B[j])if(comp[k]<0){comp[k]=next;S.push(k)}}next++}
 function path(a,b){let prev=new Int32Array(2*n).fill(-1),Q=[a];prev[a]=a;for(let t=0;t<Q.length;t++){let j=Q[t];if(j===b)break;for(let k of A[j])if(comp[k]===comp[a]&&prev[k]<0){prev[k]=j;Q.push(k)}}ck(prev[b]>=0,"SCC implication path");let p=[b];while(p.at(-1)!==a)p.push(prev[p.at(-1)]);p.reverse();for(let k=1;k<p.length;k++)ck(A[p[k-1]].includes(p[k]),"actual implication edge");return p}
 for(let i=0;i<n;i++)if(comp[2*i]===comp[2*i+1])return {sat:false,variable:i,paths:[path(2*i,2*i+1),path(2*i+1,2*i)],components:next}
 let assignment=Array.from({length:n},(_,i)=>comp[2*i+1]>comp[2*i]);for(let [a,b] of clauses)ck(assignment[a>>1]===(!!(a&1))||assignment[b>>1]===(!!(b&1)),"2SAT clause verified");return {sat:true,assignment,components:next}
}
function chart(V,L,full=false){
 let Y=V[0],X=cross(Y,L),m=V.length-1,pts=V.slice(1).map(v=>{let l=dot(L,v);ck(l!==0n,"finite affine chart");return {x:Q(dot(X,v),l),y:Q(dot(Y,v),l),ori:sg(l)}}),
 vars=Array.from({length:m},()=>Array(m).fill(-1)),thresholds=Array.from({length:m},()=>[]),clauses=[],names=[];let nv=0;
 for(let i=0;i<m;i++)for(let j=0;j<m;j++)if(i!==j){vars[i][j]=nv++;names.push([i+1,j+1])}
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){let dx=qsub(pts[j].x,pts[i].x);ck(dx[0]!==0n,"generic distinct x");let s=qdiv(qsub(pts[j].y,pts[i].y),dx),a=vars[i][j],b=vars[j][i];thresholds[i].push({j,s,v:a});thresholds[j].push({j:i,s,v:b});clauses.push([2*a+1,2*b+1],[2*a,2*b])}
 for(let i=0;i<m;i++){let row=thresholds[i].sort((a,b)=>cmp(a.s,b.s));for(let k=1;k<row.length;k++){let a=row[k-1],b=row[k],z=cmp(a.s,b.s);clauses.push([2*b.v,2*a.v+1]);if(z===0)clauses.push([2*a.v,2*b.v+1]);else ck(z<0,"threshold strict by triple GP")}}
 let r=solve2sat(nv,clauses),basic={L:L.map(String),sat:r.sat,variables:nv,clauses:clauses.length,components:r.components};
 if(!r.sat)return {...basic,variable:names[r.variable],paths:r.paths.map(p=>p.map(x=>[...names[x>>1],x&1]))}
 let slopes=thresholds.map(row=>{let firstFalse=row.findIndex(x=>!r.assignment[x.v]);if(firstFalse<0)return qadd(row.at(-1).s,Q(1n));if(firstFalse===0)return qsub(row[0].s,Q(1n));return qdiv(qadd(row[firstFalse-1].s,row[firstFalse].s),Q(2n))});
 let ell=[L];for(let i=0;i<m;i++){let a=slopes[i],b=qsub(pts[i].y,qmul(a,pts[i].x)),den=a[1]*b[1],l=norm(Y.map((y,k)=>Z(pts[i].ori)*(den*y-a[0]*b[1]*X[k]-b[0]*a[1]*L[k])));ck(dot(l,V[i+1])===0n,"recovered row orthogonality");for(let e of thresholds[i])ck((cmp(a,e.s)>0)===r.assignment[e.v]&&cmp(a,e.s)!==0,"strict slope threshold");ell.push(l)}
 for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){let a=sg(dot(ell[i],V[j])),b=sg(dot(ell[j],V[i]));ck(a&&a===b,"actual strict compatible covectors");if(i>0){let switched=a*sg(dot(L,V[i]))*sg(dot(L,V[j])),u=cmp(pts[j-1].x,pts[i-1].x)*cmp(slopes[j-1],slopes[i-1]);ck(switched===u,"canonical graph = slope-x inversions")}}
 let xOrder=Array.from({length:m},(_,i)=>i+1).sort((i,j)=>cmp(pts[i-1].x,pts[j-1].x)),slopeOrder=Array.from({length:m},(_,i)=>i+1).sort((i,j)=>cmp(slopes[i-1],slopes[j-1]));
 return {...basic,ell:ell.map(x=>x.map(String)),xOrder,slopeOrder,...(full?{points:pts.map(p=>[qfmt(p.x),qfmt(p.y),p.ori]),slopes:slopes.map(qfmt)}:{})}
}
function classify2(V,all=false){let results=[],sat=false;for(let L of sectors(V,0)){let r=chart(V,L,true);results.push(r);if(r.sat){sat=true;if(!all)break}}return {sat,results}}
function classifyEx(V){let R=V.map((_,i)=>sectors(V,i).map(l=>({l,s:V.map(v=>sg(dot(l,v)))}))),A=[],vis=0;function dfs(k){vis++;if(k===V.length)return true;for(let p of R[k])if(A.every((q,j)=>q.s[k]===p.s[j])){A.push(p);if(dfs(k+1))return true;A.pop()}return false}let sat=dfs(0);return {sat,vis}}
function comb(n,k){let out=[];function rec(a,j){if(a.length===k){out.push(a);return}for(let i=j;i<=n-k+a.length;i++)rec([...a,i],i+1)}rec([],0);return out}
function pruneClassify(V,fullAll=true){
 let v=V[0],k=v.findIndex(x=>x!==0n),[a,b]=[0,1,2].filter(j=>j!==k),
 raw=(x,y)=>{let z=[0n,0n,0n];z[a]=v[k]*x;z[b]=v[k]*y;z[k]=-v[a]*x-v[b]*y;return z},B=[];
 for(let j=1;j<V.length;j++){let h=[dot(raw(1n,0n),V[j]),dot(raw(0n,1n),V[j])],r=norm([-h[1],h[0]]);if(half(r)===1)r=r.map(x=>-x);B.push({j,r})}
 B.sort((x,y)=>-sg(det2(x.r,y.r)));for(let j=1;j<B.length;j++)ck(det2(B[j-1].r,B[j].r)>0n,"distinct projective boundaries in order");
 let L=([a,b])=>{let x=B[a].r,y=B[b].r,q=add(x,a<b?y:y.map(t=>-t));ck(q.some(z=>z),"nonzero projective sector representative");return norm(raw(...q))};
 let active=[[0,1],[1,2],[2,3],[3,0]],prunes=[],fiveCalls=0;
 function prune(step){ck(active.length===4,"four candidate arcs");active.sort((a,b)=>a[0]-b[0]);let ids=[0,...active.map(x=>B[x[0]].j)],W=ids.map(j=>V[j]),result=[];
 for(let x of active){let r=chart(W,L(x),false);fiveCalls++;result.push({arc:x,sat:r.sat,...(!r.sat?{L:r.L,variable:r.variable,paths:r.paths}:{})})}
 ck(result.filter(x=>!x.sat).length===1,"five projective sectors have exactly one bad");prunes.push({step,ids,result});active=active.filter((_,i)=>result[i].sat);ck(active.length===3,"pruned to three arcs")}
 prune(3);
 for(let j=4;j<B.length;j++){let i=active.findIndex(x=>x[0]===j-1&&x[1]===0);if(i>=0){active.splice(i,1,[j-1,j],[j,0]);if(active.length===4)prune(j)}ck(active.length<=3,"at most three candidates")}
 let results=[],sat=false;
 for(let arc of active){let r=chart(V,L(arc),true);results.push({arc,...r});if(r.sat){sat=true;if(!fullAll)break}}
 return {sat,fiveCalls,fullCalls:results.length,boundaries:B.map(x=>x.j),active,prunes,results}
}
function dagChart(V,L,verifyWitness=false){
 let Y=V[0],X=cross(Y,L),m=V.length-1,P=V.slice(1).map((v,i)=>{let z=dot(L,v);ck(z!==0n,"finite chart");return {id:i+1,x:Q(dot(X,v),z),y:Q(dot(Y,v),z),ori:sg(z)}}).sort((a,b)=>cmp(a.x,b.x));
 for(let k=1;k<m;k++)ck(cmp(P[k-1].x,P[k].x)<0,"distinct sorted chart x");
 let S=Array.from({length:m},()=>Array(m)),G=Array.from({length:m},()=>new Uint8Array(m)),adj=Array.from({length:m},()=>[]),W=Array.from({length:m},()=>Array(m)),indeg=new Int32Array(m);
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)S[i][j]=S[j][i]=qdiv(qsub(P[j].y,P[i].y),qsub(P[j].x,P[i].x));
 function fail(kind,ids,more){
 let witness=[0,...[...new Set(ids)].sort((a,b)=>a-b).map(x=>P[x].id)];ck(witness.length<=6,"chart witness at most six including root");
 if(verifyWitness)ck(!chart(witness.map(i=>V[i]),L).sat,"independent 2SAT verifies restricted witness");
 return {sat:false,L:L.map(String),kind,witness,...more}
 }
 for(let i=0;i<m;i++){let lo=-1,hi=-1;for(let k=i+1;k<m;k++){
 if(lo>=0){let a=cmp(S[i][lo],S[i][k]),b=cmp(S[i][hi],S[i][k]);ck(a!==0&&b!==0,"generic distinct secants");
 if(a<0&&b>0)return fail("mixed",[i,k,lo,hi],{endpoints:[P[i].id,P[k].id],middle:[P[lo].id,P[hi].id],slopes:[qfmt(S[i][lo]),qfmt(S[i][k]),qfmt(S[i][hi])]});
 let [u,v]=b<0?[i,k]:[k,i];G[u][v]=1;adj[u].push(v);indeg[v]++;W[u][v]=lo}
 if(lo<0||cmp(S[i][k],S[i][lo])<0)lo=k;if(hi<0||cmp(S[i][k],S[i][hi])>0)hi=k
 }}
 let order=[];for(let i=0;i<m;i++)if(indeg[i]===0)order.push(i);for(let k=0;k<order.length;k++)for(let j of adj[order[k]])if(--indeg[j]===0)order.push(j);
 if(order.length!==m){
 let seen=new Uint8Array(m),stack=[],C=null;function dfs(i){seen[i]=1;stack.push(i);for(let j of adj[i]){if(seen[j]===1){C=stack.slice(stack.indexOf(j));return true}if(!seen[j]&&dfs(j))return true}stack.pop();seen[i]=2;return false}
 for(let i=0;i<m&&!C;i++)if(!seen[i])dfs(i);ck(C!==null,"directed cycle exists");
 // Shorten by a chord: for length≥6 first vertex must have a chord among first three nonneighbors on the cycle.
 let initial=C.length;while(C.length>3){let k=C.length,pick=null;
 for(let a=0;a<(k>=6?1:k)&&!pick;a++)for(let b=a+2;b<k;b++){if(a===0&&b===k-1)continue;let u=C[a],v=C[b];if(G[u][v]||G[v][u]){pick=[a,b,G[u][v]===1];break}}
 if(!pick){ck(k<=4,"chordless complement-of-path cycle max4");break}
 let [a,b,forward]=pick;C=forward?[C[a],...C.slice(b),...C.slice(0,a)]:C.slice(a,b+1);
 }
 ck(C.length===3||C.length===4,"short cycle");for(let k=0;k<C.length;k++)ck(G[C[k]][C[(k+1)%C.length]],"actual cycle edge");
 let D=C.slice().sort((a,b)=>a-b),extra=[];
 if(C.length===3){let [a,b,c]=D;ck(b-a>=2&&c-b>=2,"triangle nonadjacent endpoint gaps");extra=[a+1,b+1]}
 else{let [a,b,c,d]=D;ck(b===a+1&&d===c+1&&c>=b+2,"four chordless cycle missing adjacent pair blocks");ck(!G[a][b]&&!G[b][a]&&!G[c][d]&&!G[d][c],"four cycle missing diagonals");extra=[b+1]}
 let witnessIds=[...new Set([...D,...extra])].sort((a,b)=>a-b),cmpWitness=[];
 for(let k=0;k<C.length;k++){let u=C[k],v=C[(k+1)%C.length],lo=Math.min(u,v),hi=Math.max(u,v),w=witnessIds.find(x=>lo<x&&x<hi);ck(w!==undefined,"all comparators have middle witness");let z=cmp(S[lo][w],S[lo][hi]);ck((u<v&&z<0)||(u>v&&z>0),"middle witness proves oriented cycle edge");cmpWitness.push({u:P[u].id,v:P[v].id,middle:P[w].id})}
 return fail("cycle",witnessIds,{cycle:C.map(x=>P[x].id),initialCycleLength:initial,comparators:cmpWitness})
 }
 let rank=Array(m);for(let i=0;i<m;i++)rank[order[i]]=i;
 let a=P.map((p,i)=>{let lo=null,hi=null;for(let j=0;j<m;j++)if(i!==j){let s=S[i][j];if(rank[j]<rank[i]){if(lo===null||cmp(lo,s)<0)lo=s}else if(hi===null||cmp(hi,s)>0)hi=s}
 if(lo!==null&&hi!==null){ck(cmp(lo,hi)<0,"topological order gives feasible slope interval");return qdiv(qadd(lo,hi),Q(2n))}
 return lo!==null?qadd(lo,Q(1n)):hi!==null?qsub(hi,Q(1n)):Q(0n)});
 let ell=[L];for(let i=0;i<m;i++){let p=P[i],b=qsub(p.y,qmul(a[i],p.x)),den=a[i][1]*b[1],l=norm(Y.map((y,k)=>Z(p.ori)*(den*y-a[i][0]*b[1]*X[k]-b[0]*a[i][1]*L[k])));ell[p.id]=l;ck(dot(l,V[p.id])===0n,"recovered own-direction zero")}
 for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){let u=sg(dot(ell[i],V[j])),v=sg(dot(ell[j],V[i]));ck(u!==0&&u===v,"actual strict reciprocal after DAG")}
 return {sat:true,L:L.map(String),ell:ell.map(x=>x.map(String)),xOrder:P.map(x=>x.id),slopeOrder:order.map(i=>P[i].id)}
}
function allDag(V){return sectors(V,0).map(L=>dagChart(V,L,true))}
function pruneDAG(V,fullAll=true){
 let v=V[0],k=v.findIndex(x=>x!==0n),[a,b]=[0,1,2].filter(j=>j!==k),
 raw=(x,y)=>{let z=[0n,0n,0n];z[a]=v[k]*x;z[b]=v[k]*y;z[k]=-v[a]*x-v[b]*y;return z},B=[];
 for(let j=1;j<V.length;j++){let h=[dot(raw(1n,0n),V[j]),dot(raw(0n,1n),V[j])],r=norm([-h[1],h[0]]);if(half(r)===1)r=r.map(x=>-x);B.push({j,r})}
 B.sort((x,y)=>-sg(det2(x.r,y.r)));for(let j=1;j<B.length;j++)ck(det2(B[j-1].r,B[j].r)>0n,"distinct projective boundaries in order");
 let L=([a,b])=>{let x=B[a].r,y=B[b].r,q=add(x,a<b?y:y.map(t=>-t));ck(q.some(z=>z),"nonzero projective sector representative");return norm(raw(...q))};
 let active=[[0,1],[1,2],[2,3],[3,0]],prunes=[],fiveCalls=0;
 function prune(step){ck(active.length===4,"four candidate arcs");active.sort((a,b)=>a[0]-b[0]);let ids=[0,...active.map(x=>B[x[0]].j)],W=ids.map(j=>V[j]),result=[];
 for(let x of active){let r=dagChart(W,L(x),false);fiveCalls++;result.push({arc:x,sat:r.sat,...(!r.sat?{L:r.L,kind:r.kind,witness:r.witness}:{})})}
 ck(result.filter(x=>!x.sat).length===1,"five projective sectors have exactly one bad");prunes.push({step,ids,result});active=active.filter((_,i)=>result[i].sat);ck(active.length===3,"pruned to three arcs")}
 prune(3);
 for(let j=4;j<B.length;j++){let i=active.findIndex(x=>x[0]===j-1&&x[1]===0);if(i>=0){active.splice(i,1,[j-1,j],[j,0]);if(active.length===4)prune(j)}ck(active.length<=3,"at most three candidates")}
 let results=[],sat=false;
 for(let arc of active){let r=dagChart(V,L(arc),false);results.push({arc,...r});if(r.sat){sat=true;if(!fullAll)break}}
 return {sat,fiveCalls,fullCalls:results.length,boundaries:B.map(x=>x.j),active,prunes,results}
}

let V=[["10000","-31","-16"],["-15","9976","38"],["10011","9994","16"],["-38","-15","9963"],["10041","38","9997"],["32","10021","10042"],["9990","9987","9965"]].map(r=>r.map(Z)),hist={},witnessExamples={},subsets=[];
function cmpAll(W){let A=allDag(W),B=classify2(W,true).results;ck(A.length===B.length&&A.every((r,i)=>r.sat===B[i].sat),"all chart DAG and SAT parity");for(let r of A)if(!r.sat){let k=r.kind+(r.cycle?String(r.cycle.length):"")+"-"+r.witness.length;hist[k]=(hist[k]||0)+1;if(!witnessExamples[k])witnessExamples[k]={V:W.map(x=>x.map(String)),...r}}
 return {sat:A.some(x=>x.sat),positive:A.filter(x=>x.sat).length,negative:A.filter(x=>!x.sat).length}
}
for(let k=3;k<=7;k++)for(let ids of comb(7,k)){let W=ids.map(i=>V[i]),r=cmpAll(W);subsets.push({ids,...r})}
let seed=198423;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Z(seed%201-100)}
let random=[];
for(let n=3;n<=12;n++)for(let k=0;k<30;k++){let W;do{W=Array.from({length:n},()=>Array.from({length:3},rnd))}while(!generic(W));let r=cmpAll(W);random.push({n,V:W.map(x=>x.map(String)),...r})}
let large=[];
for(let n of [16,64,128,256,512]){let W=Array.from({length:n},(_,i)=>[1n,Z(i),Z(i*i)]),a=pruneDAG(W,n<=64);ck(a.sat,"large conic DAG yes");large.push({n,kind:"positive",fiveCalls:a.fiveCalls,fullCalls:a.fullCalls,success:a.results.find(x=>x.sat)})}
for(let n of [16,64,128,256]){let W=V.slice(0,6);while(W.length<n){let v=Array.from({length:3},rnd);if(v.some(x=>x)&&W.every((a,i)=>W.slice(i+1).every(b=>det(a,b,v)!==0n)))W.push(v)}let a=pruneDAG(W);ck(!a.sat,"bad-six extension DAG no");large.push({n,kind:"negative",V:W.map(x=>x.map(String)),fiveCalls:a.fiveCalls,fullCalls:a.fullCalls,results:a.results})}
console.log(JSON.stringify({subsets,random,hist,witnessExamples,large,checks}));