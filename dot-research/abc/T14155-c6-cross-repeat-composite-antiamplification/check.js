
"use strict";
function ck(x,m=""){if(!x)throw Error(m)}
function det(A){let a=A.map(r=>r.map(BigInt)),n=a.length,s=1n,p0=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&!a[j][i])j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];s=-s}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/p0;for(let j=i+1;j<n;j++)a[j][i]=0n;p0=p}return s*a[n-1][n-1]}
function comb(A,k){let out=[];function rec(i,b){if(b.length===k){out.push(b.slice());return}for(let j=i;j<=A.length-k+b.length;j++){b.push(A[j]);rec(j+1,b);b.pop()}}rec(0,[]);return out}
function range(n){return Array.from({length:n},(_,i)=>i)}
function sign(z){return z<0n?-1:z>0n?1:0}
function key(a){return a.join(",")}
function parity(x){return x%2?-1:1}

function facetCatalog(H,d){let n=H.length,all=range(n),B=comb(all,d+1),C=new Map(),ct=0;for(let I of B){let s=sign(det(I.map(i=>H[i])));ck(s!==0,"not GP");C.set(key(I),s);ct++}let F=[],tests=0;for(let I of comb(all,d)){let sg=0,good=true;for(let j of all)if(!I.includes(j)){let J=I.concat(j).sort((a,b)=>a-b),z=C.get(key(J))*parity(I.filter(x=>x>j).length);tests++;if(sg&&sg!==z)good=false;else sg=z}if(good)F.push(I)}return {F,ct,tests}}

function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
function sub(a,b){return a.map((x,i)=>x-b[i])}
function neg(a){return a.map(x=>-x)}
function abs(x){return x<0n?-x:x}
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function norm(a){let g=a.reduce((s,x)=>gcd(s,x),0n);return a.map(x=>x/g)}
function perp(r){return [r[1],-r[0]]}
function det2(a,b){return a[0]*b[1]-a[1]*b[0]}
function lin(W,c){return W[0].map((x,i)=>c[0]*x+c[1]*W[1][i])}
function supportGraph(P,W,weights){let n=P.length,res=P.map((p,i)=>P.map(q=>W[i].map(w=>dot(w,sub(q,p))))),cones=[],graph=Array.from({length:n},()=>new Set()),endpointUnion=[];
function feasible(i,c){return (c[0]!==0n||c[1]!==0n)&&res[i].every(r=>dot(r,c)<=0n)}
for(let i=0;i<n;i++){let S=new Map;for(let r of res[i])if(r.some(x=>x!==0n))for(let c of [perp(r),neg(perp(r))])if(feasible(i,c)){c=norm(c);S.set(key(c),c)}let dirs=[...S.values()];ck(dirs.length<=2,"pointed cone rays");let active=dirs.map(c=>range(n).filter(j=>dot(res[i][j],c)===0n));cones.push({rays:dirs.map(c=>c.map(String)),active});endpointUnion.push(new Set(active.flat().filter(j=>j!==i)))}
let checks=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let rows=[res[i][j]];for(let I of comb(range(4),3))rows.push(W[i].map(w=>det([I.map(k=>w[k]),I.map(k=>W[j][0][k]),I.map(k=>W[j][1][k])])));
let z=rows.find(r=>r.some(x=>x!==0n)),cs;if(!z)cs=cones[i].rays.map(r=>r.map(BigInt));else if(rows.some(r=>det2(r,z)!==0n))cs=[];else cs=[perp(z),neg(perp(z))];if(cs.some(c=>feasible(i,c))){graph[i].add(j);graph[j].add(i);ck(endpointUnion[i].has(j)&&endpointUnion[j].has(i),"endpoint coverage")}checks++}
let E=graph.flatMap((G,i)=>[...G].filter(j=>j>i).map(j=>[i,j])),max=Math.max(...graph.map(g=>g.size)),col=Array(n).fill(-1);for(let i=0;i<n;i++){let used=new Set([...graph[i]].map(j=>col[j]));let c=0;while(used.has(c))c++;col[i]=c}let colorCount=1+Math.max(...col),mass=range(colorCount).map(c=>weights.reduce((s,w,i)=>s+(col[i]===c?w:0),0)),b=mass.indexOf(Math.max(...mass));return {cones,edges:E,maxDegree:max,colorCount,colors:col,selected:range(n).filter(i=>col[i]===b),weight:mass[b],totalWeight:weights.reduce((s,w)=>s+w,0),checks,endpointUnion:endpointUnion.map(s=>[...s])}}
function polyRoots(R){let a=[1n];for(let t of R.map(BigInt)){let q=Array(a.length+1).fill(0n);for(let i=0;i<a.length;i++){q[i]-=t*a[i];q[i+1]+=a[i]}a=q}return a}
function graphCyclic(){let P=range(7).map(t=>range(4).map(j=>BigInt(t)**BigInt(j+1))),N1=neg(polyRoots([0,1,2,3]).slice(1)),N2=polyRoots([0,4,5,6]).slice(1),e=[1n,0n,0n,0n],W=P.map((p,i)=>i===0?[N1,N2]:i<=3?[N1,e]:[N2,e]),weights=[5,2,7,8,3,11,4],C=supportGraph(P,W,weights),F=facetCatalog(P.map(p=>[1n,...p]),4);ck(C.maxDegree===6&&C.edges.filter(e=>e[0]===0).length===6&&C.colorCount<=7&&C.weight*7>=C.totalWeight);return {P:P.map(x=>x.map(String)),W:W.map(w=>w.map(x=>x.map(String))),weights,facets:F.F.length,gp:F.ct,graph:C}}
function graphDiagonal(){let U=[[0,0],[0,3],[1,5],[2,1],[3,-2],[4,6],[5,2],[7,4]],P=U.map(([u,v])=>[u,v,u*u,v*v].map(BigInt)),W=U.map(([u,v])=>[[-2n*BigInt(u),0n,1n,0n],[0n,-2n*BigInt(v),0n,1n]]),weights=[5,7,3,2,6,9,4,8],C=supportGraph(P,W,weights),F=facetCatalog(P.map(p=>[1n,...p]),4);ck(C.maxDegree<=6&&C.colorCount<=7&&C.weight*7>=C.totalWeight);return {U,weights,gp:F.ct,facets:F.F.length,graph:C}}
function graphProduct(){let A=[[1,1],[-1,1],[-1,-1]],P=A.flatMap(a=>A.map(b=>[...a,...b].map(BigInt))),W=P.map(p=>[[p[0],p[1],0n,0n],[0n,0n,p[2],p[3]]]),weights=P.map(()=>1),C=supportGraph(P,W,weights);ck(C.cones.every(c=>c.rays.length===2&&c.active.every(a=>a.length===3)));return {P:P.map(x=>x.map(String)),graph:C}}

function tangent(W){let [r,s]=W;let idx=comb(range(4),2).find(([i,j])=>r[i]*s[j]-r[j]*s[i]!==0n),[i,j]=idx,d=r[i]*s[j]-r[j]*s[i];return range(4).filter(k=>!idx.includes(k)).map(k=>{let x=Array(4).fill(0n);x[k]=d;x[i]=-r[k]*s[j]+r[j]*s[k];x[j]=-r[i]*s[k]+r[k]*s[i];ck(W.every(w=>dot(w,x)===0n));return norm(x)})}
function skeleton2(P,feat){let H=P.map(([u,v])=>feat(BigInt(u),BigInt(v))),d=H[0].length-1,F=facetCatalog(H,d),E=new Set;for(let T of F.F)for(let I of comb(T,2))E.add(key(I));return E}
function patchBank(C,thin,q){let P=C.P.map(x=>x.map(BigInt)),W=C.W.map(w=>w.map(x=>x.map(BigInt))),T=W.map(tangent),offsets=[],graphs=[],k=4,n=P.length*k,H=[];
let seed=781383;function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
for(let i=0;i<P.length;i++){for(let tt=0;;tt++){ck(tt<1000);let a=range(k).map(()=>[(rnd()%31)-15,(rnd()%31)-15]);if(new Set(a.map(x=>x[0])).size!==k)continue;try{let g=skeleton2(a,(u,v)=>thin?[1n,u,v,u*u]:[1n,u,v]);offsets.push(a);graphs.push(g);break}catch(e){}}}
for(let i=0;i<P.length;i++)for(let [u,v] of offsets[i].map(r=>r.map(BigInt))){let D=q*q,s=q*u,t=thin?v:q*v;let p=P[i],w=W[i],a=T[i],Y=p.map((x,j)=>D*D*x+D*s*a[0][j]+D*t*a[1][j]+s*s*w[0][j]+t*t*w[1][j]);H.push([D*D,...Y])}
let F=facetCatalog(H,4),E=new Set(C.graph.edges.map(key)),ct={N:n,gp:F.ct,sides:F.tests,facets:F.F.length,twoTwo:0,pureParentAdjacent:0,nonadjacentChecked:0,selectedParentChecked:0};
for(let I of F.F){let M=new Map;for(let l of I){let i=Math.floor(l/k),j=l%k;if(!M.has(i))M.set(i,[]);M.get(i).push(j)}if(M.size!==2||[...M.values()].some(a=>a.length!==2))continue;ct.twoTwo++;let [i,j]=[...M.keys()];if(E.has(key([i,j])))ct.pureParentAdjacent++;else{ct.nonadjacentChecked++;ck([i,j].some(h=>graphs[h].has(key(M.get(h)))),"nonadjacent local edge miss")}if([i,j].every(h=>C.graph.selected.includes(h)))ct.selectedParentChecked++}
return {thin,q:String(q),offsets,T:T.map(t=>t.map(x=>x.map(String))),ct}}

function sphereEndpointBank(q){let circleA=[[1,1],[-1,1]],circleB=[[1,1],[-1,1],[-1,-1]],M=circleA.flatMap(a=>circleB.map(b=>[a,b])),n=M.length,k=5,offsets=[],E=[],H=[],P=M.map(([a,b])=>[...a,...b].map(BigInt)),W=P.map(p=>[[p[0],p[1],0n,0n],[0n,0n,p[2],p[3]]]),C=supportGraph(P,W,M.map(()=>k));
let seed=58754;function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
for(let i=0;i<n;i++)for(let tt=0;;tt++){ck(tt<1000);let a=range(k).map(j=>[((rnd()%1001)-500)*100+i*k+j,((rnd()%1001)-500)*100+i*k+j]);if(new Set(a.map(key)).size!==k)continue;try{let ep=C.cones[i].rays.map(r=>r.map(BigInt)),G=ep.map(([s,t])=>skeleton2(a,(u,v)=>[1n,u,v,s*u*u+t*v*v]));offsets.push(a);E.push(new Set(G.flatMap(g=>[...g])));break}catch(e){}}
for(let i=0;i<n;i++){let [a,b]=M[i].map(r=>r.map(BigInt));for(let [u,v] of offsets[i].map(x=>x.map(BigInt))){let U=q*q+u*u,V=q*q+v*v,D=2n*U*V,row=[D,V*((q*q-u*u)*a[0]-2n*q*u*a[1]),V*((q*q-u*u)*a[1]+2n*q*u*a[0]),U*((q*q-v*v)*b[0]-2n*q*v*b[1]),U*((q*q-v*v)*b[1]+2n*q*v*b[0])];ck(D*D===row.slice(1).reduce((s,x)=>s+x*x,0n));H.push(row)}}
let F=facetCatalog(H,4),ct={N:n*k,gp:F.ct,sideTests:F.tests,facets:F.F.length,twoTwo:0,endpointMiss:0};for(let I of F.F){let T=new Map;for(let l of I){let i=Math.floor(l/k),j=l%k;if(!T.has(i))T.set(i,[]);T.get(i).push(j)}if(T.size!==2||[...T.values()].some(x=>x.length!==2))continue;ct.twoTwo++;ck([...T.keys()].some(i=>E[i].has(key(T.get(i)))),"endpoint miss")}
return {M,offsets,q:String(q),C,ct,endpointGraphEdges:E.map(g=>g.size)}}

function circNum(t,d){return [(d*d-t*t-2n*t*d),(d*d-t*t+2n*t*d),2n*(d*d+t*t)]}
function genericMacro(UV,d){let R=UV.map(([u,v])=>{let [ax,ay,A]=circNum(BigInt(u),d),[bx,by,B]=circNum(BigInt(v),d);return [A*B,ax*B,ay*B,bx*A,by*A]});let l=R.reduce((s,x)=>s/gcd(s,x[0])*x[0],1n),P=R.map(x=>x.slice(1).map(y=>y*(l/x[0])));return {R,P}}
function rotateMacro(row,u,v,D){let [h,ax,ay,bx,by]=row,U=D*D+u*u,V=D*D+v*v,DD=D*D,A0=(DD-u*u)*ax-2n*D*u*ay,A1=(DD-u*u)*ay+2n*D*u*ax,B0=(DD-v*v)*bx-2n*D*v*by,B1=(DD-v*v)*by+2n*D*v*bx,Q=[h*U*V,V*A0,V*A1,U*B0,U*B1];ck(Q[0]*Q[0]===Q.slice(1).reduce((s,x)=>s+x*x,0n));return Q}
function endpointComposite(UV,q,thin){let d=10n,{R,P}=genericMacro(UV,d),m=P.length,k=5,n=m*k,W=P.map(p=>[[p[0],p[1],0n,0n],[0n,0n,p[2],p[3]]]),C=supportGraph(P,W,P.map(()=>k)),macro=facetCatalog(R,4),MF=new Set(macro.F.map(key)),offsets=[],graphs=[],seed=110033;function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
for(let i=0;i<m;i++)for(let tries=0;;tries++){ck(tries<1000);let P=range(k).map(j=>[((rnd()%1001)-500)*100+i*k+j,((rnd()%1001)-500)*100+i*k+j]);try{let G=thin?[skeleton2(P,(b,c)=>[1n,b,c,b*b])]:C.cones[i].rays.map(r=>{let [a,b]=r.map(BigInt);return skeleton2(P,(u,v)=>[1n,u,v,a*u*u+b*v*v])});if(thin)ck(C.cones[i].rays.every(([a,b])=>BigInt(a)+BigInt(b)!==0n),"generic thin along diag");offsets.push(P);graphs.push(new Set(G.flatMap(x=>[...x])));break}catch(e){}}
let H=[];for(let i=0;i<m;i++)for(let [u,v] of offsets[i].map(r=>r.map(BigInt))){if(thin)H.push(rotateMacro(R[i],q*u+v,q*u-v,q*q));else H.push(rotateMacro(R[i],u,v,q))}
let X=facetCatalog(H,4),ct={N:n,macroBases:macro.ct,macroFacets:macro.F.length,gp:X.ct,sides:X.tests,facets:X.F.length,contained:0,repeatCross:0,transversal:0,byType:{}},used=new Set;
for(let F of X.F){let A=new Map;for(let a of F){let i=Math.floor(a/k),j=a%k;if(!A.has(i))A.set(i,[]);A.get(i).push(j)}let typ=[...A.values()].map(r=>r.length).sort((a,b)=>b-a).join("+");ct.byType[typ]=(ct.byType[typ]||0)+1;if(A.size===1){ct.contained++;continue}if(A.size===4){ct.transversal++;let h=key([...A.keys()]);ck(MF.has(h)&&!used.has(h),"transversal unique macro facet");used.add(h);continue}ct.repeatCross++;ck([...A.keys()].some(i=>comb(A.get(i),2).some(e=>graphs[i].has(key(e)))),"repeat cross miss")}
return {UV,q:String(q),thin,offsets,C,ct}}

let UV=[[-17,3],[-5,14],[2,-8],[9,7],[15,-15],[20,19]];console.log(JSON.stringify([endpointComposite(UV,100000000n,false),endpointComposite(UV,100000000n,true)],null,2));
