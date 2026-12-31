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
let five=Array.from({length:5},(_,i)=>[1n,Z(i),Z(i*i)]),standard=pruneClassify(five),standardAll=classify2(five,true);ck(standardAll.results.filter(x=>x.sat).length===6,"standard five exact table");
let V=[["10000","-31","-16"],["-15","9976","38"],["10011","9994","16"],["-38","-15","9963"],["10041","38","9997"],["32","10021","10042"],["9990","9987","9965"]].map(r=>r.map(Z)),subsets=[];
for(let n=5;n<=7;n++)for(let ids of comb(7,n)){let W=ids.map(i=>V[i]),a=pruneClassify(W),b=classify2(W,true);ck(a.sat===b.sat,"subset all-chart matches prune");ck(a.results.filter(x=>x.sat).length*2===b.results.filter(x=>x.sat).length,"every positive root sector retained");subsets.push({ids,sat:a.sat,fiveCalls:a.fiveCalls,fullCalls:a.fullCalls,satCharts:a.results.filter(x=>x.sat).length,prunes:a.prunes})}
let seed=198423;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Z(seed%201-100)}
let random=[];
for(let n=3;n<=10;n++)for(let k=0;k<30;k++){let W;do{W=Array.from({length:n},()=>Array.from({length:3},rnd))}while(!generic(W));if(n<5)continue;let a=pruneClassify(W),b=classify2(W,true);ck(a.sat===b.sat,"random all-chart agrees");ck(a.results.filter(x=>x.sat).length*2===b.results.filter(x=>x.sat).length,"all viable projective sectors retained");random.push({n,V:W.map(x=>x.map(String)),sat:a.sat,fiveCalls:a.fiveCalls,fullCalls:a.fullCalls,satCharts:a.results.filter(x=>x.sat).length})}
let large=[];
for(let n of [16,32,64,128,256]){let W=Array.from({length:n},(_,i)=>[1n,Z(i),Z(i*i)]),a=pruneClassify(W,n<=64);ck(a.sat,"large positive conic");if(n<=64){ck(a.results.filter(x=>x.sat).length===3,"exact three conic projective sectors");let b=classify2(W,true);ck(b.results.filter(x=>x.sat).length===6,"all-chart control")}large.push({n,kind:"positive",sat:a.sat,fiveCalls:a.fiveCalls,fullCalls:a.fullCalls,pruneCount:a.prunes.length,success:a.results.find(x=>x.sat)})}
for(let n of [16,32,64,128]){let W=V.slice(0,6);while(W.length<n){let v=Array.from({length:3},rnd);if(v.some(x=>x)&&W.every((a,i)=>W.slice(i+1).every(b=>det(a,b,v)!==0n)))W.push(v)}let a=pruneClassify(W);ck(!a.sat,"bad six extension remains no");large.push({n,kind:"negative",V:W.map(x=>x.map(String)),fiveCalls:a.fiveCalls,fullCalls:a.fullCalls,pruneCount:a.prunes.length,prunes:a.prunes,results:a.results})}
console.log(JSON.stringify({standard,standardAll,subsets,random,large,checks}));