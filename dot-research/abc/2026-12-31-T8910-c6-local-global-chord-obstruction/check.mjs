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
const scale=(a,t)=>a.map(x=>x*t),sub=(a,b)=>a.map((x,i)=>x-b[i]);
let baseV=Array.from({length:5},(_,i)=>[1n,Z(i),Z(i*i)]),baseL=Array.from({length:5},(_,i)=>[Z(i*i),-2n*Z(i),1n]),baseQ=baseV.map((v,i)=>cross(v,baseL[i])),M=100n;
let fixedDen=100000n,eta=1n,root=Array.from({length:4},(_,i)=>[Z(i)*fixedDen,0n,0n]),fixed=[...root],lines=[[0,1,2,3]],stars=[];
for(let star of [1,2]){
 let W=baseV.map((v,i)=>i===0?[1n,0n,0n]:star===1?[200n,200n*Z(i*i)-500n*Z(i),Z(i)]:[200n,Z(i),200n*Z(i*i)-500n*Z(i)]);
 ck(generic(W),"full generic five directions");let rows=Array.from({length:4},(_,i)=>{let w=W[i+1],q=norm([-w[2],w[1]]);return [q,q.map(x=>-x)]}).flat().sort((a,b)=>half(a)-half(b)||-sg(det2(a,b))),sectorsR=[];
 for(let i=0;i<rows.length;i++){let a=rows[i],b=rows[(i+1)%rows.length],q=add(a,b),r=chart(W,[0n,...q],true);if(r.sat){let k=star===1?1:0,j=1-k;for(let u of [a,b])ck(M*abs(u[j])<=abs(u[k]),"actual feasible boundary cone");ck(sg(a[k])===sg(b[k])&&a[k]&&b[k],"same cone branch across sector")}
 sectorsR.push({a:a.map(String),b:b.map(String),sat:r.sat,L:r.L,...(!r.sat?{paths:r.paths}:{ell:r.ell})})}
 ck(sectorsR.filter(x=>x.sat).length===6,"six oriented feasible sectors");
 let p=root[star];for(let j=1;j<5;j++){let e=[];for(let t of [-1n,0n,1n,2n]){if(t===0n)e.push(star);else{e.push(fixed.length);fixed.push(add(p,scale(W[j],t*eta)))}}lines.push(e)}
 // Actual independent local thickening in exact standard coordinates before T transformation.
 // Root parameters are integers; others k/500, as 200*T V is W and eta=1/100000.
 let td=500n,E=10000n,S=E*E*td**3n,local=[];
 for(let j=0;j<5;j++){let tnum=j===0?Array.from({length:4},(_,k)=>Z(k-star)*td):[-1n,0n,1n,2n];let P=tnum.map(t=>add(add(scale(baseV[j],E*E*td*td*t),scale(baseQ[j],E*td*t*t)),scale(baseL[j],t*t*t)));local.push(P);let vol=det(sub(P[1],P[0]),sub(P[2],P[0]),sub(P[3],P[0]));ck(vol!==0n,"local full rational tet")}
 let localPairs=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){let n=cross(baseV[i],baseV[j]),g=local[i].filter(x=>x.some(y=>y)).map(x=>dot(n,x)).concat(local[j].filter(x=>x.some(y=>y)).map(x=>-dot(n,x)));ck(g.every(x=>x>0n),"actual local full star separator");localPairs.push({i,j,n:n.map(String),min:String(g.reduce((a,b)=>a<b?a:b))})}
 // T1(x,y,z)=(x,z−5y/2,y/200), T2 swaps last two.
 let actual=local.map(P=>P.map(([x,y,z])=>star===1?[200n*x+200n*S*Z(star),200n*z-500n*y,y]:[200n*x+200n*S*Z(star),y,200n*z-500n*y]));
 for(let i=0;i<5;i++){let P=actual[i];ck(det(sub(P[1],P[0]),sub(P[2],P[0]),sub(P[3],P[0]))!==0n,"transformed full physical local tet")}
 let physicalPairs=[];let pp=[200n*S*Z(star),0n,0n];for(let {i,j,n} of localPairs){let [x,y,z]=n.map(Z),h=star===1?[x,z,200n*y+500n*z]:[x,200n*y+500n*z,z],g=actual[i].filter(P=>P.some((u,k)=>u!==pp[k])).map(P=>dot(h,sub(P,pp))).concat(actual[j].filter(P=>P.some((u,k)=>u!==pp[k])).map(P=>-dot(h,sub(P,pp))));ck(g.every(x=>x>0n),"actual transformed local strict pair separator");physicalPairs.push({i,j,n:h.map(String),min:String(g.reduce((a,b)=>a<b?a:b))})}
stars.push({star,W:W.map(x=>x.map(String)),sectors:sectorsR,localDen:String(200n*S),localVertices:actual.map(P=>P.map(x=>x.map(String))),pairs:physicalPairs,standardPairs:localPairs})
}
 // exact unperturbed segment incidence from line directions and longitudinal intervals.
let incidence=0;for(let i=0;i<lines.length;i++)for(let j=i+1;j<lines.length;j++){let common=lines[i].filter(v=>lines[j].includes(v)),A=lines[i].map(v=>fixed[v]),B=lines[j].map(v=>fixed[v]),U=sub(A[3],A[0]),V=sub(B[3],B[0]);if(common.length){ck(common.length===1&&cross(U,V).some(x=>x),"distinct intersecting lines only shared point");incidence++}else{let aa=A.map(x=>x[0]),bb=B.map(x=>x[0]);ck(aa.every(x=>bb.every(y=>x<y))||bb.every(x=>aa.every(y=>x<y)),"disjoint longitudinal intervals")}}
ck(incidence===20,"two complete five-star pair sets");ck(fixed.length===28&&lines.length===9,"fixed stock exact counts");
ck(99n*99n>36n*100n,"narrow cone contradiction rational bound");
console.log(JSON.stringify({fixedDen:String(fixedDen),fixed:fixed.map(x=>x.map(String)),lines,stars,incidence,checks}));