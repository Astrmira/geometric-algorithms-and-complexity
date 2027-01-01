"use strict";
function ck(x,s=""){if(!x)throw Error(s);}
const pc=x=>{let s=0;while(x){s++;x&=x-1}return s}
function ids(m){let z=[];for(let k=0;m;m>>>=1,k++)if(m&1)z.push(k);return z}
function sub(m,r){let a=[];for(let t=m;t;t=(t-1)&m)if(pc(t)===r)a.push(t);return a}
function det(A){let a=A.map(r=>r.map(BigInt)),n=a.length,sg=1n,prev=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&a[j][i]===0n)j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];sg=-sg}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/prev;for(let j=i+1;j<n;j++)a[j][i]=0n;prev=p}return sg*a[n-1][n-1]}
let seed=1762382;function rnd(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k}
const stats={stocks:0,gpDet:0,polytopeMasks:0,facetSides:0,vertexDeletion:0,visibleTet:0,interiorFaces:0,faceRepairSets:0,positiveCircuitTests:0,repairMatches:0,retainedFaceChecks:0,persistenceChecks:0,sharp:[],edgeStarCycles:0,cycleBasisRank:0,cycleIntersections:0,bridgeSectionSigns:0,bridgeCuts:0,coreCounts:{},coreTypes:{}};
function bank(P,tag,strict=true){let n=P.length,d=P[0].length,N=(1<<n)-1,sg=new Int8Array(N+1);for(let t of sub(N,d+1)){stats.gpDet++;let v=det(ids(t).map(i=>[1,...P[i]]));if(!v){if(strict)throw Error("degenerate "+tag+" "+ids(t));return false}sg[t]=v>0n?1:-1}
function side(t,w){let high=t&~((w<<1)-1);return sg[t|w]*(pc(high)&1?-1:1)}
let cache=new Map;
function hull(S){if(cache.has(S))return cache.get(S);stats.polytopeMasks++;let facets=[],faces=new Set;
for(let F of sub(S,d)){let v=0,good=true;for(let O=S^F;O;O&=O-1){let w=O&-O,u=side(F,w);stats.facetSides++;if(!v)v=u;else if(v!==u){good=false;break}}if(good){facets.push(F);for(let A=F;A;A=(A-1)&F)faces.add(A)}}
for(let w=S;w;w&=w-1)ck(faces.has(w&-w),"nonextreme "+tag);let res={facets,faces};cache.set(S,res);return res}
const H=hull(N),I=[];
for(let V=1;V<=N;V*=2){const Q=hull(N^V),visible=[];for(let F of Q.facets){let w=(N^V^F)&-(N^V^F);if(side(F,w)!==side(F,V))visible.push(F)}stats.vertexDeletion++;stats.visibleTet+=visible.length;let count=new Map,all=new Set;for(let F of visible){for(let R of sub(F,d-1))count.set(R,(count.get(R)||0)+1);for(let A=F;A;A=(A-1)&F)all.add(A)}
let bd=new Set;for(let [R,c] of count){ck(c===1||c===2,"ridge");if(c===1)for(let A=R;A;A=(A-1)&R)bd.add(A)}
let inner=Array.from(all).filter(A=>!bd.has(A));let repaired=Array.from(Q.faces).filter(A=>!H.faces.has(A));stats.interiorFaces+=inner.length;ck(inner.length===repaired.length&&inner.every(A=>repaired.includes(A)),"visible identity "+tag);ck(inner.every(A=>pc(A)>=2),"inner vertex");I.push(inner.filter(A=>pc(A)===2).length);
let iid=new Array(d+1).fill(0);inner.forEach(A=>iid[pc(A)]++);let J=iid[d-1],T=visible.length,beta=J-T+1;
let alt=0;for(let r=1;r<=d-2;r++)alt+=(d+r)%2?-iid[r]:iid[r];ck(beta===alt,"Euler");if(d===4){
let adj=Array.from({length:T},()=>[]),edges=[],emap=new Map;
for(let [R,c] of count)if(c===2){let x=[];visible.forEach((F,i)=>{if((F&R)===R)x.push(i)});ck(x.length===2,"dual adjacency");let id=edges.length;edges.push({ends:x,R});for(let k=0;k<2;k++)adj[x[k]].push([x[1-k],id]);}
function reachable(start,cut=-1,allowed=null){let set=new Set([start]),todo=[start];while(todo.length){let v=todo.pop();for(let [w,e] of adj[v])if(e!==cut&&(!allowed||allowed.has(w))&&!set.has(w)){set.add(w);todo.push(w)}}return set}
ck(reachable(0).size===T,"dual disconnected");
let loops=[],basis=[],union=0n;for(let E of inner.filter(A=>pc(A)===2)){let vertices=[];visible.forEach((F,i)=>{if((F&E)===E)vertices.push(i)});let Vset=new Set(vertices),ed=0n;
for(let i of vertices){let A=adj[i].filter(([j,id])=>Vset.has(j));ck(A.length===2,"induced edge cycle degree");for(let [j,id] of A){ck((edges[id].R&E)===E,"common edge");ed|=1n<<BigInt(id)}}
ck(vertices.length>=3&&reachable(vertices[0],-1,Vset).size===vertices.length,"edge star circle");loops.push({E,vertices:Vset,ed});stats.edgeStarCycles++;union|=ed;let x=ed;while(x){let k=x.toString(2).length-1;if(basis[k])x^=basis[k];else{basis[k]=x;break}}ck(x!==0n,"cycle dependent");}
let rank=basis.filter(Boolean).length;stats.cycleBasisRank+=rank;ck(rank===beta,"cycle rank");
combPairs:for(let i=0;i<loops.length;i++)for(let j=i+1;j<loops.length;j++){let a=loops[i],b=loops[j],num=Array.from(a.vertices).filter(x=>b.vertices.has(x)).length,s=a.ed&b.ed;stats.cycleIntersections++;
if(a.E&b.E){ck((num===0&&s===0n)||(num===2&&s>0n&&(s&(s-1n))===0n),"incident cycle intersection")}else ck(num<=1&&s===0n,"disjoint cycle intersections")}
let bridges=0;for(let i=0;i<edges.length;i++){let e=edges[i],C=reachable(e.ends[0],i),bridge=C.size<T;ck(bridge===((union&(1n<<BigInt(i)))===0n),"bridge basis");if(bridge){bridges++;stats.bridgeCuts++;let orient=[0,0];for(let j=0;j<T;j++)for(let w=visible[j]&~e.R;w;w&=w-1){let id=C.has(j)?0:1,z=w&-w,sign=side(e.R|V,z);stats.bridgeSectionSigns++;if(!orient[id])orient[id]=sign;else ck(orient[id]===sign,"bridge convex side")}
ck(orient[0]*orient[1]===-1,"bridge opposing sides");}}
let active=new Set(Array.from({length:T},(_,i)=>i)),degreeAt=i=>adj[i].filter(([j])=>active.has(j)).length;
while(active.size){let leaf=Array.from(active).find(i=>degreeAt(i)<=1);if(leaf===undefined)break;active.delete(leaf)}
stats.coreCounts[beta]=(stats.coreCounts[beta]||0)+1;if(beta===0)ck(active.size===0,"tree core");
if(beta===1){ck(active.size===loops[0].vertices.size&&Array.from(active).every(x=>loops[0].vertices.has(x))&&Array.from(active).every(x=>degreeAt(x)===2),"single edge core");stats.coreTypes.cycle=(stats.coreTypes.cycle||0)+1}
if(beta===2){let a=loops[0],b=loops[1],shared=Array.from(a.vertices).filter(x=>b.vertices.has(x)).length,coreVerts=new Set([...a.vertices,...b.vertices]),kind=shared===0?"barbell":shared===1?"figure8":"theta";stats.coreTypes[kind]=(stats.coreTypes[kind]||0)+1;
ck(Array.from(coreVerts).every(x=>active.has(x)),"lost cycles");let deg=Array.from(active).map(degreeAt).sort((a,b)=>a-b),extra=deg.filter(x=>x!==2);if(kind==="figure8")ck(extra.join(",")==="4"&&active.size===coreVerts.size,"figure8");else ck(extra.join(",")==="3,3","theta/barbell");if(kind==="theta")ck(active.size===coreVerts.size,"theta");}
let degree=0;for(let W=N^V;W;W&=W-1)if(H.faces.has(V|(W&-W)))degree++;ck(beta===iid[2]&&T===degree-3+beta,"cycle rank")}
}
let nmiss=0,rs=0,sharpA=(1<<2)-1,repairSharp=null,sharpPersist=[];
for(let r=2;r<=d;r++)for(let A of sub(N,r)){let q=d-r+1,missing=!H.faces.has(A),inter=N^A,cts=0;for(let C of sub(N^A,q+1)){stats.positiveCircuitTests++;let U=A|C,first=0,ok=true;for(let x=C;x;x&=x-1){let w=x&-x,coeff=sg[U^w]*(pc(U&(w-1))%2?-1:1);if(!first)first=coeff;else if(coeff!==first){ok=false;break}}if(ok){cts++;inter&=C}}
ck(missing===(cts>0),"positive circuit");if(!missing)continue;stats.faceRepairSets++;let rep=0;for(let w=N^A;w;w&=w-1){let V=w&-w;if(hull(N^V).faces.has(A))rep|=V}ck(inter===rep,"repair intersection");stats.repairMatches++;ck(pc(rep)<=q+(n===d+2?1:0),"repair bound");
if(r===2){nmiss++;rs+=pc(rep)}
for(let k=d+2;k<=n;k++){let cnt=0,keep=0;for(let S of sub(N,k))if((S&A)===A){cnt++;stats.retainedFaceChecks++;if(!hull(S).faces.has(A))keep++}
let num=1n,den=1n;for(let j=0;j<q;j++){num*=BigInt(k-r-j);den*=BigInt(n-r-j)}ck(BigInt(keep)*den>=BigInt(cnt)*num,"persistence");stats.persistenceChecks++;if(tag.startsWith("sharp")&&A===sharpA){repairSharp=ids(rep);sharpPersist.push([k,cnt,keep]);ck(BigInt(keep)*den===BigInt(cnt)*num,"sharp persistence");}}
}
if(d===4)ck(I.reduce((a,b)=>a+b,0)===rs&&rs<=(n===6?4:3)*nmiss,"global budget");
if(tag.startsWith("sharp"))stats.sharp.push({tag,n,d,repair:repairSharp,persistence:sharpPersist,missingPairs:nmiss,edgeCavityBudget:rs});
stats.stocks++;return true}
for(let d=2;d<=6;d++)for(let j=0;j<7;j++){let n=d+2+(j%4);for(;;){let P=[];for(let i=0;i<n;i++){let x=Array.from({length:d-1},()=>rnd(2001)-1000);P.push([...x,x.reduce((a,b)=>a+b*b,0)])}if(bank(P,"paraboloid-"+d+"-"+j,false))break}}
let P6=[[2,0,0,0],[-2,0,0,0],[0,1,1,1],[0,1,-1,-1],[0,-1,1,-1],[0,-1,-1,1]];bank(P6,"sharp-six");
let P7=P6.map(p=>p.map(x=>4010*x));P7.push([401,3590,4390,4010]);bank(P7,"sharp-seven");
for(let n=6;n<=11;n++){let P=Array.from({length:n},(_,i)=>[i,i*i,i*i*i,i*i*i*i]);bank(P,"cyclic-"+n)}

function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function diff(a,b){return a.map((x,i)=>x-b[i])}function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
function hull3(P){let F=[];for(let t of sub((1<<P.length)-1,3)){let I=ids(t),sg=0,ok=true;for(let i=0;i<P.length;i++)if(!(t&(1<<i))){let z=det([...I.map(j=>[1n,...P[j]]),[1n,...P[i]]]);if(!z){ok=false;break}let s=z>0n?1:-1;if(sg&&s!==sg){ok=false;break}sg=s}if(ok)F.push(t)}return F}
function stack(P,T){let a=ids(T),n=cross(diff(P[a[1]],P[a[0]]),diff(P[a[2]],P[a[0]])),w=ids(((1<<P.length)-1)^T)[0];if(dot(n,diff(P[w],P[a[0]]))>0n)n=n.map(x=>-x);for(let L=30n;L<300000000000n;L*=10n){let A=P.map(p=>p.map(x=>L*x)),sum=A[a[0]].map((x,i)=>(x+A[a[1]][i]+A[a[2]][i])/3n),y=sum.map((x,i)=>x+n[i]+BigInt([1,2,1][i]));let vis=[];for(let f of hull3(A)){let I=ids(f),w=ids(((1<<P.length)-1)^f)[0],z=det([...I.map(j=>[1n,...A[j]]),[1n,...y]]),s=det([...I.map(j=>[1n,...A[j]]),[1n,...A[w]]]);if(z*s<0n)vis.push(f)}let Q=[...A,y],gp=sub((1<<Q.length)-1,4).every(m=>det(ids(m).map(i=>[1n,...Q[i]]))!==0n);if(gp&&vis.length===1&&vis[0]===T)return Q;}throw Error("stack fail")}
function barbell(){let P=[[0n,0n,0n],[3n,0n,0n],[0n,3n,0n],[1n,1n,1n],[1n,1n,-1n]],T=(1<<0)|(1<<1)|(1<<3);P=stack(P,T);let F=(1<<0)|(1<<3)|(1<<5);P=stack(P,F);
let blocks=[[3,4,0,1],[3,4,1,2],[3,4,2,0],[1,6,0,3],[1,6,3,5],[1,6,5,0]].map(a=>a.reduce((m,i)=>m|(1<<i),0));
let n=cross(diff(P[1],P[0]),diff(P[3],P[0]));if(dot(n,diff(P[5],P[0]))<0n)n=n.map(x=>-x);
let base=[0n,0n,0n,-1n,-1n,0n,-100n],h=null,Q=null;
function lower(Q,t){let I=ids(t),s=det(I.map(i=>[1n,...Q[i].slice(0,3)]));for(let j=0;j<Q.length;j++)if(!(t&(1<<j))){let z=det([...I.map(i=>[1n,...Q[i]]),[1n,...Q[j]]]);if(s*z<=0n)return false}return true}
for(let M=1n;M<10000000000n;M*=10n){h=base.map((x,i)=>x+(i>=5?M*dot(n,diff(P[i],P[0])):0n));Q=P.map((a,i)=>[...a,h[i]]);if(blocks.every(t=>lower(Q,t)))break;Q=null}
ck(Q,"regular block glue");for(let M=100n;M<100000000n;M*=10n){let q=Q.map((p,i)=>[...p.slice(0,3),p[3]*M+BigInt(i**4+3*i+1)]);if(sub(127,5).every(t=>det(ids(t).map(i=>[1n,...q[i]])))&&blocks.every(t=>lower(q,t))){Q=q;break}}
ck(sub(127,5).every(t=>det(ids(t).map(i=>[1n,...Q[i]]))),"GP height");
let v=Array.from({length:3},(_,j)=>P.reduce((s,p)=>s+p[j],0n));Q=Q.map(p=>[...p.slice(0,3).map(x=>7n*x),p[3]]);
let all=[...Q,[...v,-1n]],good=false;for(let M=10n;M<10n**60n;M*=10n){all[7][3]=-M;let flags=[];for(let t of sub(127,4)){let I=ids(t),s=0,ok=true;for(let j=0;j<7;j++)if(!(t&(1<<j))){let z=det([...I.map(i=>[1n,...Q[i]]),[1n,...Q[j]]]),u=z>0n?1:z<0n?-1:0;if(!u||(s&&s!==u)){ok=false;break}s=u}if(ok){let z=det([...I.map(i=>[1n,...Q[i]]),[1n,...all[7]]]);if(z*BigInt(s)<0n)flags.push(t);}}
if(flags.length===blocks.length&&flags.every(z=>blocks.includes(z))&&sub(255,5).every(t=>det(ids(t).map(i=>[1n,...all[i]])))){good=true;break}}
ck(good,"barbell visible");return all}
const BB=barbell();bank(BB,"barbell-explicit");
stats.barbellCoords=BB.map(p=>p.map(String));
console.log(JSON.stringify(stats,null,2));
