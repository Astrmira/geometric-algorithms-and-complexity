'use strict';const assert=require('assert/strict'),H=require('crypto').createHash('sha256');
function alt(a,b,c,d){if(new Set([a,b,c,d]).size<4)return false;if(a>b)[a,b]=[b,a];return (a<c&&c<b)!==(a<d&&d<b);}
function cycles(R){let seen=new Set,F=[];for(let a=0;a<R.length;a++)for(let b of R[a])if(!seen.has(a+','+b)){let u=a,v=b,L=[];do{let key=u+','+v;assert(!seen.has(key));seen.add(key);L.push(u);let j=R[v].indexOf(u);assert(j>=0);[u,v]=[v,R[v][(j+R[v].length-1)%R[v].length]];}while(u!==a||v!==b);F.push(L);}assert.equal(R.length-R.reduce((s,x)=>s+x.length,0)/2+F.length,2);return F;}
function outer(F,n){return F.length===2*n&&F.every((a,j)=>a<2*n&&F[(j+1)%F.length]===(a<n?n+(a+n-1)%n:a-n));}
function addOp(R,op,n){let Fs=cycles(R),out=[];for(let F of Fs){if(outer(F,n))continue;for(let i=0;i<F.length;i++)if(F[i]===op.a){let js=op.b===null?[-1]:F.flatMap((v,j)=>v===op.b?[j]:[]);for(let j of js){let Q=R.map(r=>r.slice()),path=[op.a,...op.mid,...(op.b===null?[]:[op.b])];while(Q.length<=Math.max(...path))Q.push([]);let insert=(k,v)=>{let root=F[k],u=F[(k+F.length-1)%F.length],z=Q[root].indexOf(u);assert(z>=0);if(Q[root].includes(v))return false;Q[root].splice(z,0,v);return true;};if(!insert(i,path[1]))continue;if(j>=0&&!insert(j,path.at(-2)))continue;for(let l=1;l<path.length-(j>=0?1:0);l++){let v=path[l];assert(!Q[v].length);Q[v]=[path[l-1],...(l+1<path.length?[path[l+1]]:[])];}let F2=cycles(Q);assert(F2.some(f=>outer(f,n)));out.push(Q);}}}return out;}
function banks(R,n){let N=2*n,K=(R.length-N)/2,E=[],W=R.slice(0,n).map(L=>L.filter(x=>x>=N).map(x=>x-N));for(let a=N;a<R.length;a++)for(let b of R[a])if(b>a&&((a-N)>>1)!==((b-N)>>1))E.push([a-N,b-N]);let rows=[],sub=Array.from({length:n},()=>[]),mask=[];
for(let r=0;r<1<<K;r++){let yes=h=>(r>>(h>>1)&1)===(h&1?0:1);if(!E.every(([a,b])=>yes(a)||yes(b)))continue;rows.push(r);let m=0;for(let i=0;i<n;i++)if(W[i].every(yes)){sub[i].push(r);m|=1<<i;}mask.push(m);}
if(!rows.length||sub.some(L=>!L.length))return null;
let H=Array.from({length:n},()=>Array(n).fill(false)),force=sub.map(L=>new Set(Array.from({length:2*K},(_,h)=>h).filter(h=>L.every(r=>(r>>(h>>1)&1)===(h&1?0:1)))));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)H[a][b]=H[b][a]=R[a].includes(b)||!sub[a].some(r=>sub[b].includes(r));
let req=force;return{K,W,E,rows,sub,H,force,mask};}

let seed=942015;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
function rim(n){let R=Array.from({length:2*n},()=>[]);for(let i=0;i<n;i++){R[i]=[n+i,n+(i+n-1)%n];R[n+i]=[(i+1)%n,i];}return R;}
let T={stocks:0,originalPaid:0,originalCmp:0,pruneCmp:0,pruneSite:0,initialMatches:0,sccMerge:0,redundant:0,degreeMerge:0,equalMerge:0,oldMerge:0,loops:0,duplicates:0,steps:0,reachChecks:0,rotationChecks:0,reducedHidden:0,extraSplit:0,splitSitesMulti:0,maxRuns:0,directConverted:0,outputPaid:0,faces:0,triangleFaces:0,pathBoundChecks:0,pairRelations:0,fullRelations:0,rejected:0,maxN:0,maxK:0,allRim:0,designedRings:0,equalStrict:0,equalFirst:process.argv.includes('--equal-first'),outerBoundComponents:0,outerLength:0,outerBreaks:0,innerTriangles:0,zeroHiddenPaths:0,tightCapSum:0,directBridgeCount:0,outerDirectDarts:0,strongCapSum:0,strongPieceChecks:0},hh=require('crypto').createHash('sha256');
function reduce(R,n,H){let N=2*n,K=(R.length-N)/2,ed=[],lookup=new Map,D=Array.from({length:R.length},()=>[]),live=Array(R.length).fill(true);
for(let a=0;a<R.length;a++)for(let b of R[a])if(a<b){let type=a>=n&&a<N||b>=n&&b<N?'R':a>=N&&b>=N&&((a-N)>>1)===((b-N)>>1)?'M':'C',i=ed.length;ed.push({a,b,sa:a>=N?(a-N)&1:0,sb:b>=N?(b-N)&1:0,on:true,type});lookup.set(a+','+b,2*i);lookup.set(b+','+a,2*i+1);}
for(let a=0;a<R.length;a++)D[a]=R[a].map(b=>lookup.get(a+','+b));T.originalCmp+=ed.filter(e=>e.type==='C').length;
const E=d=>ed[d>>1],at=d=>d&1?E(d).b:E(d).a,to=d=>d&1?E(d).a:E(d).b,sg=d=>d&1?E(d).sb:E(d).sa;
function set(d,v,s){if(d&1){E(d).b=v;E(d).sb=s;}else{E(d).a=v;E(d).sa=s;}}
function erase(i){let e=ed[i];if(!e.on)return;for(let v of new Set([e.a,e.b]))D[v]=D[v].filter(d=>d!==(2*i)&&d!==(2*i+1));e.on=false;}
function merge(i,keep,flip){let e=ed[i],w=e.a===keep?e.b:e.a,du=e.a===keep?2*i:2*i+1,dw=du^1;assert(w>=N&&keep!==w&&e.on);let x=D[keep].indexOf(du),y=D[w].indexOf(dw);assert(x>=0&&y>=0);let A=D[keep].slice(x+1).concat(D[keep].slice(0,x)),B=D[w].slice(y+1).concat(D[w].slice(0,y));for(let d of B)set(d,keep,sg(d)^flip);D[keep]=A.concat(B);D[w]=[];live[w]=false;e.on=false;}
for(let i=0;i<ed.length;i++)if(ed[i].type==='M'){merge(i,ed[i].a,0);T.initialMatches++;}
function clean(){let M=new Map;for(let i=0;i<ed.length;i++){let e=ed[i];if(!e.on||e.type!=='C')continue;if(e.a===e.b){assert.notEqual(e.sa,e.sb,'productive same-sign loop');erase(i);T.loops++;continue;}let a=2*e.a+e.sa,b=2*e.b+e.sb,key=Math.min(a,b)+','+Math.max(a,b);if(M.has(key)){erase(i);T.duplicates++;}else M.set(key,i);}}
function graph(skip=-1){let L=Array.from({length:2*D.length},()=>[]),in0=Array.from({length:2*D.length},()=>[]),arcs=[];for(let i=0;i<ed.length;i++)if(ed[i].on&&ed[i].type==='C'&&i!==skip){let {a,b,sa,sb}=ed[i],u=2*a+sa,v=2*b+(sb^1);for(let[x,y]of [[u,v],[v^1,u^1]]){L[x].push({y,e:i});in0[y].push({y:x,e:i});arcs.push({x,y,e:i});}}
let live=Array(L.length).fill(false),reach=Array(L.length).fill(null); // compute closures for all states incident to arcs and old states
for(let i=0;i<2*n;i++)live[i]=true;for(let {x,y}of arcs)live[x]=live[y]=true;
for(let u=0;u<L.length;u++)if(live[u]){let U=new Set([u]),Q=[u];for(let i=0;i<Q.length;i++)for(let{y}of L[Q[i]])if(!U.has(y)){U.add(y);Q.push(y);}reach[u]=U;}
return{L,in0,arcs,reach,live};}
function check(){let G=graph(),{L,in0,reach,arcs}=G;for(let i=0;i<n;i++){assert(!in0[2*i].length&&!L[2*i+1].length);for(let j=0;j<n;j++)assert.equal(reach[2*i].has(2*j+1),H[i][j]);}for(let{x,y}of arcs){assert(!reach[x].has(x^1));assert(!reach[y].has(y^1));}
T.reachChecks++;return G;}
function planar(){let Q=[],vis=new Set;for(let v=0;v<D.length;v++)if(live[v])for(let d of D[v]){assert(ed[d>>1].on&&at(d)===v);if(vis.has(d))continue;let L=[],x=d;do{assert(!vis.has(x));vis.add(x);L.push(at(x));let w=to(x),j=D[w].indexOf(x^1);assert(j>=0);x=D[w][(j+D[w].length-1)%D[w].length];}while(x!==d);Q.push(L);}
assert.equal(live.filter(Boolean).length-ed.filter(e=>e.on).length+Q.length,2);assert(Q.some(f=>outer(f,n)));T.rotationChecks++;}
function prune(){let G=graph(),P=Array(G.L.length).fill(false),Q=Array(G.L.length).fill(false);for(let i=0;i<n;i++)for(let v of G.reach[2*i])P[v]=true;for(let v=0;v<G.L.length;v++)if(G.reach[v])for(let i=0;i<n;i++)if(G.reach[v].has(2*i+1))Q[v]=true;
for(let i=0;i<ed.length;i++){let e=ed[i];if(e.on&&e.type==='C'){let u=2*e.a+e.sa,v=2*e.b+(e.sb^1);if(!P[u]||!Q[v]){assert(!P[v^1]||!Q[u^1]);erase(i);T.pruneCmp++;}}}
for(let v=N;v<D.length;v++)if(live[v]&&!D[v].length){live[v]=false;T.pruneSite++;}
}
prune();clean();check();planar();
function mergeArc(x,y,i,kind){let u=x>>1,v=y>>1;assert.notEqual(u,v);assert(u>=N||v>=N);let keep=u<n?u:v<n?v:u,flip=(x^y)&1;if(keep<n)T.oldMerge++;merge(i,keep,flip);clean();prune();T[kind]++;T.steps++;check();planar();}
let changed=true;while(changed){changed=false;let G=check();
let arc=G.arcs.find(({x,y})=>G.reach[y].has(x));if(arc){mergeArc(arc.x,arc.y,arc.e,'sccMerge');changed=true;continue;}
for(let{x,y,e}of G.arcs)if(graph(e).reach[x]?.has(y)){erase(e);T.redundant++;T.steps++;check();planar();changed=true;break;}if(changed)continue;
let pick=null,kind=null;
function equality(){let P=Array(G.L.length).fill(0),Q=Array(G.L.length).fill(0);for(let i=0;i<n;i++)for(let v of G.reach[2*i])P[v]|=1<<i;for(let v=0;v<G.L.length;v++)if(G.reach[v])for(let i=0;i<n;i++)if(G.reach[v].has(2*i+1))Q[v]|=1<<i;return G.arcs.find(({x,y})=>(x>>1)>=N&&(y>>1)>=N&&(P[x]===P[y]||Q[x]===Q[y]));}
function degree(){for(let x=2*N;x<G.L.length;x++)if(live[x>>1]&&G.L[x].length){if(G.in0[x].length===1)return{x:G.in0[x][0].y,y:x,e:G.in0[x][0].e};if(G.L[x].length===1)return{x,y:G.L[x][0].y,e:G.L[x][0].e};}return null;}
if(T.equalFirst){pick=equality();kind='equalMerge';if(!pick){pick=degree();kind='degreeMerge';}}else{pick=degree();kind='degreeMerge';if(!pick){pick=equality();kind='equalMerge';}}if(pick&&kind==='equalMerge'&&[pick.x,pick.y].every(x=>G.L[x].length>=2&&G.in0[x].length>=2))T.equalStrict++;
if(pick){mergeArc(pick.x,pick.y,pick.e,kind);changed=true;continue;}}
let G=check(),hs=Array.from({length:D.length},(_,i)=>i).filter(v=>v>=N&&live[v]);T.reducedHidden+=hs.length;
// For refined accounting only, remove each actual direct old-old bridge from the comparison-only graph.
let bridges=new Set;
for(let i=0;i<ed.length;i++){let e=ed[i];if(!e.on||e.type!=='C'||e.a>=n||e.b>=n)continue;let U=new Set([e.a]),Q=[e.a];for(let j=0;j<Q.length;j++)for(let d of D[Q[j]])if(E(d).type==='C'&&(d>>1)!==i&&!U.has(to(d))){U.add(to(d));Q.push(to(d));}if(!U.has(e.b))bridges.add(i);}
T.directBridgeCount+=bridges.size;
const good=d=>E(d).type==='C'&&!bridges.has(d>>1);
const cap=l=>l<=4?[0,0,1,3,6][l]:Math.floor((3*l*l-7*l+2)/4);
let capSum=bridges.size;
// Componentwise old-face break identity and path-count upper on comparison-only rotation.
let compSeen=new Set,comp=Array(D.length).fill(-1),cc=[];for(let v=0;v<D.length;v++)if(live[v]&&(v<n||v>=N)&&!compSeen.has(v)){let Q=[v];compSeen.add(v);for(let i=0;i<Q.length;i++)for(let d of D[Q[i]])if(good(d)){let w=to(d);if(!compSeen.has(w)){compSeen.add(w);Q.push(w);}}Q.forEach(v=>comp[v]=cc.length);cc.push(Q);}
for(let L of cc){let l=L.filter(v=>v<n).length,h=L.length-l;if(!h){let d=L.reduce((z,v)=>z+D[v].filter(good).length,0)/2;assert(d<=cap(l));capSum+=cap(l);T.strongPieceChecks++;continue;}assert(l>=2&&L.length>=3);let faces=[],seen=new Set,rot=v=>D[v].filter(good);for(let v of L)for(let d of rot(v))if(!seen.has(d)){let F=[],x=d;do{assert(!seen.has(x));seen.add(x);F.push(x);let w=to(x),A=rot(w),j=A.indexOf(x^1);assert(j>=0);x=A[(j+A.length-1)%A.length];}while(x!==d);faces.push(F);}
let e=seen.size/2,br=faces.map(F=>F.filter((d,j)=>sg(d^1)===sg(F[(j+1)%F.length])).length),as=L.filter(v=>v>=N).map(v=>{let A=rot(v);return A.filter((d,j)=>sg(d)!==sg(A[(j+1)%A.length])).length;});assert.equal(L.length-e+faces.length,2);assert(br.every(s=>s>=2)&&as.every(s=>s>=2&&s%2===0));assert.equal(br.reduce((a,s)=>a+s-2,0)+as.reduce((a,s)=>a+s-2,0),2*l-4);let tri=faces.filter(F=>F.length===3).length;assert(tri<=2*l-4);assert(faces.every(F=>F.length>=3));assert(2*e-4*h<=6*l-12);
let paths=0;for(let v of L)if(v<n)paths+=rot(v).length;else{let a=G.L[2*v].length,b=G.in0[2*v].length;assert(a>=2&&b>=2&&G.L[2*v+1].length===b&&G.in0[2*v+1].length===a);paths+=Math.abs(a-b);}
assert(paths<=6*l-12);let P=Array(G.L.length).fill(0);for(let i=0;i<n;i++)for(let x of G.reach[2*i])P[x]|=1<<i;for(let{x,y}of G.arcs)if((x>>1)>=N&&(y>>1)>=N&&comp[x>>1]===comp[L[0]])assert(P[x]!==P[y]&&(P[x]&P[y])===P[x]);

assert(4*h<=(6*l-12)*l);assert(as.reduce((a,s)=>a+s/2,0)<=2*l*l);T.pathBoundChecks++;T.faces+=faces.length;T.triangleFaces+=tri;
let outIds=new Set;for(let v of L.filter(v=>v<n)){let R=D[v],a=R.find(d=>to(d)===n+v);assert(a!==undefined);let j=R.indexOf(a),X=R.slice(j+1).concat(R.slice(0,j)),b=X.find(d=>to(d)===n+(v+n-1)%n),k=X.indexOf(b);assert.equal(k,X.length-1);let fan=X.slice(0,-1).filter(good);assert(fan.length);let q=fan[0]^1,last=fan.at(-1),ids=faces.flatMap((F,i)=>F.some((d,j)=>d===q&&F[(j+1)%F.length]===last)?[i]:[]);assert.equal(ids.length,1);outIds.add(ids[0]);}
assert.equal(outIds.size,1);let oi=[...outIds][0],out=faces[oi],sout=br[oi],lout=out.length,ti=tri-(lout===3?1:0),d=ed.filter((e,i)=>e.on&&e.type==='C'&&!bridges.has(i)&&e.a<n&&e.b<n&&comp[e.a]===comp[L[0]]).length;assert(lout>=l&&sout>=l);assert(ti<=l-2);assert(2*e-4*h<=4*l-6);assert(4*h<=(4*l-6-2*d)*(l-1));assert(as.reduce((z,a)=>z+a/2-1,0)<=(l-2)/2);assert(as.reduce((z,a)=>z+a/2,0)+d<=l*(l-2));T.outerBoundComponents++;T.outerLength+=lout;T.outerBreaks+=sout;T.innerTriangles+=ti;T.zeroHiddenPaths+=2*d;T.tightCapSum+=l*(l-2);
let O=out.filter(d=>at(d)<n).length,dd=out.filter(d=>at(d)<n&&to(d)<n).length;
assert(O>=l&&lout>=2*O-dd&&dd<=d);assert(paths<=3*l-6+dd);assert(4*h<=(3*l-6-d)*(l-1));assert(as.reduce((z,a)=>z+a/2,0)+d<=cap(l));T.outerDirectDarts+=dd;capSum+=cap(l);T.strongPieceChecks++;
}
assert(capSum<=cap(n));T.strongCapSum+=capSum;
// Expand sign blocks on actual relative-rim contracted rotations.
let out=Array.from({length:N},()=>[]),dmap=new Map,groups=[];for(let v=0;v<N;v++)for(let d of D[v])dmap.set(d,v);
for(let v of hs){let A=D[v],i=A.findIndex((d,j)=>sg(d)===0&&sg(A[(j+A.length-1)%A.length])===1);assert(i>=0);A=A.slice(i).concat(A.slice(0,i));let B=[];for(let d of A){if(!B.length||sg(B.at(-1)[0])!==sg(d))B.push([]);B.at(-1).push(d);}assert(B.length%2===0);let j=B.length/2,p=out.length;for(let k=0;k<2*j;k++){assert.equal(sg(B[k][0]),k&1);out.push([]);for(let d of B[k])dmap.set(d,p+k);}groups.push({p,j,B});T.extraSplit+=j-1;if(j>1)T.splitSitesMulti++;T.maxRuns=Math.max(T.maxRuns,j);}
for(let v=0;v<N;v++)out[v]=D[v].map(d=>dmap.get(d^1));for(let{p,j,B}of groups)for(let k=0;k<2*j;k++){let F=B[k].map(d=>dmap.get(d^1));assert(F.every(v=>v!==undefined));if(j===1)out[p+k]=[p+(k^1),...F];else out[p+k]=[p+(k+1)%(2*j),p+(k+2*j-1)%(2*j),...F];}
assert(cycles(out).some(f=>outer(f,n)));
let DC=[];for(let u=0;u<n;u++)for(let v of out[u])if(v<n&&v>u)DC.push([u,v]);for(let[u,v]of DC){let p=out.length,q=p+1;out[u][out[u].indexOf(v)]=p;out[v][out[v].indexOf(u)]=q;out.push([q,u],[p,v]);T.directConverted++;}
assert(cycles(out).some(f=>outer(f,n)));T.allRim++;let KK=(out.length-N)/2;assert(KK<=cap(n));T.outputPaid+=KK;
let W=out.slice(0,n).map(L=>L.filter(h=>h>=N).map(h=>h-N)),A=Array.from({length:2*KK},()=>[]);for(let a=N;a<out.length;a++)for(let b of out[a])if(b>a&&((a-N)>>1)!==((b-N)>>1)){A[(a-N)^1].push(b-N);A[(b-N)^1].push(a-N);}
let C=W.map(L=>{let U=new Set(L),S=[...U];for(let i=0;i<S.length;i++)for(let h of A[S[i]])if(!U.has(h)){U.add(h);S.push(h);}assert(S.every(h=>!U.has(h^1)));return U;});for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){assert.equal(W[i].some(h=>C[j].has(h^1)),H[i][j]);T.pairRelations++;}
if(KK<=12){let Q=banks(out,n);assert(Q);assert.deepEqual(Q.H,H);T.fullRelations+=n*(n-1)/2;}
hh.update(JSON.stringify({n,R,output:out}));return out;}

// Explicit arbitrary alternating sign-block SCC rings, every pole has its own old rim leaf.
for(let k=2;k<=9;k++){let n=2*k,N=2*n,R=Array.from({length:N+2*k},()=>[]);for(let i=0;i<n;i++){R[i]=[n+i,N+i,n+(i+n-1)%n];R[n+i]=[(i+1)%n,i];R[N+i]=[N+(i+1)%n,N+(i+n-1)%n,i];}assert(cycles(R).some(f=>outer(f,n)));let BK=banks(R,n);assert(BK);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)assert.equal(BK.H[a][b],(a&1)!==(b&1));T.stocks++;T.designedRings++;T.originalPaid+=k;T.maxN=Math.max(T.maxN,n);T.maxK=Math.max(T.maxK,k);let prev=T.extraSplit,rr=reduce(R,n,BK.H);assert.equal((rr.length-N)/2,k);assert.equal(T.extraSplit-prev,k-1);}

for(let z=0;z<600;z++){let n=4+rand(7),k=2+rand(8),R=rim(n),N=2*n;for(let i=0;i<k;i++){let A=Array.from({length:R.length},(_,j)=>j).filter(j=>j<n||j>=N),a=A[rand(A.length)],p=R.length;let L=addOp(R,{a,b:null,mid:[p,p+1]},n);R=L[rand(L.length)];assert(banks(R,n));}
for(let j=0;j<10+4*k;j++){let F=cycles(R).filter(f=>!outer(f,n)),L=[...new Set(F[rand(F.length)].filter(v=>v<n||v>=N))];if(L.length<2)continue;let a=L[rand(L.length)],b=L[rand(L.length)];if(a===b||a<n&&b<n&&rand(4)||R[a].includes(b))continue;let Q=addOp(R,{a,b,mid:[]},n);if(!Q.length)continue;let X=Q[rand(Q.length)];if(banks(X,n))R=X;else T.rejected++;}
let BK=banks(R,n);assert(BK);T.stocks++;T.originalPaid+=k;T.maxN=Math.max(T.maxN,n);T.maxK=Math.max(T.maxK,k);reduce(R,n,BK.H);}
console.log(JSON.stringify({...T,sha:hh.digest('hex')}));