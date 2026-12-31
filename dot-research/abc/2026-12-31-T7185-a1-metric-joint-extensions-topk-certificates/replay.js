
"use strict";
function assert(b,m="assert"){if(!b)throw Error(m);stats.asserts++}
const stats={asserts:0,banks:0,fullCompletions:0,subsetProjectionAssignments:0,readSubsets:0,coordinateExtrema:0,pairExtrema:0,scoredCertificateChecks:0,idCertificateChecks:0,weightedOptima:0,inferredWinnerCertificates:0,rankPairSynergy:0,tiedActualRanks:0,zeroQueryControls:0};
let state=0x7b657a19;
function rand(n){state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n}
function ids(n){return Array.from({length:n},(_,i)=>i)}
function keycmp(a,b){return a[0]-b[0]||a[1]-b[1]}
function rank(F,v,k,score){return [...F].sort((a,b)=>v[a]-v[b]||a-b).slice(0,k).map(i=>score?[i,v[i]]:i)}
function equal(a,b){return JSON.stringify(a)===JSON.stringify(b)}
function metric(n,randw){let D=Array.from({length:n},(_,i)=>ids(n).map(j=>i==j?0:1e9));for(let i=0;i<n;i++)for(let j=0;j<i;j++)D[i][j]=D[j][i]=randw(i,j);for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)D[i][j]=Math.min(D[i][j],D[i][k]+D[k][j]);return D}
function close(D,l,u){let n=D.length,A=ids(n);return {L:A.map(i=>Math.max(0,...A.map(j=>l[j]-D[i][j]),...A.map(j=>D[i][j]-u[j]))),U:A.map(i=>Math.min(...A.map(j=>u[j]+D[i][j])))}}
function after(D,b,S,f){let A=ids(D.length);return {L:A.map(i=>Math.max(b.L[i],...S.map(j=>Math.abs(f[j]-D[i][j])))),U:A.map(i=>Math.min(b.U[i],...S.map(j=>f[j]+D[i][j])))}}
function enumerate(D,l,u,A=ids(D.length)){let out=[],v=[];function dfs(t){if(t==A.length){out.push([...v]);return}let i=A[t];for(let z=l[i];z<=u[i];z++){let ok=true;for(let p=0;p<t;p++){let d=D[i][A[p]];if(Math.abs(z-v[p])>d||z+v[p]<d){ok=false;break}}if(ok){v.push(z);dfs(t+1);v.pop()}}}dfs(0);return out}
function extend(D,b,A,z){return ids(D.length).map(i=>Math.min(b.U[i],...A.map((j,t)=>z[t]+D[i][j])))}
function valid(D,l,u,v){return v.every((x,i)=>x>=l[i]&&x<=u[i]&&v.every((y,j)=>Math.abs(x-y)<=D[i][j]&&x+y>=D[i][j]))}
function exclude(i,L,theta){return keycmp([L,i],theta)>0}
function cost(S,c){return S.reduce((s,i)=>s+c[i],0)}
function bank(D,l,u,f,F,k,c,project=true){let n=D.length,A=ids(n),b=close(D,l,u),C=enumerate(D,l,u),W=rank(F,f,k,false),theta=[f[W[k-1]],W[k-1]],losers=F.filter(i=>!W.includes(i)),pairs=W.slice(1).map((j,t)=>[W[t],j]).concat(losers.map(j=>[W[k-1],j])),demand=[];
assert(C.length>0&&C.some(v=>equal(v,f))&&valid(D,l,u,b.U),"feasible");
for(let i of W){if(b.L[i]<f[i])demand.push(["lower",i]);if(b.U[i]>f[i])demand.push(["upper",i]);}
for(let i of losers)if(!exclude(i,b.L[i],theta))demand.push(["loser",i]);
let covers=A.map(j=>demand.map(([t,i])=>t=="lower"?Math.abs(f[j]-D[i][j])==f[i]:t=="upper"?f[j]+D[i][j]==f[i]:exclude(i,Math.abs(f[j]-D[i][j]),theta)));
let actualScore=rank(F,f,k,true),actualId=rank(F,f,k,false),bestS=Infinity,bestCover=Infinity,bestID=Infinity,bestPair=Infinity;
let pairTerms=pairs.map(([i,j])=>{let es=[-1,...A],ls=[-1,...A],uv=a=>a<0?b.U[i]:f[a]+D[i][a],lv=a=>a<0?b.L[j]:Math.abs(f[a]-D[j][a]);return es.flatMap(a=>ls.filter(a2=>keycmp([uv(a),i],[lv(a2),j])<0).map(a2=>[a,a2]))});
stats.banks++;stats.fullCompletions+=C.length;if(F.some((i,t)=>F.slice(0,t).some(j=>f[i]===f[j])))stats.tiedActualRanks++;if(f.includes(0))stats.zeroQueryControls++;
for(let mask=0;mask<(1<<n);mask++){let S=A.filter(i=>mask>>i&1);if(project){let P=enumerate(D,b.L,b.U,S),actual=new Set(C.map(v=>S.map(i=>v[i]).join(",")));assert(P.length==actual.size,"projection count");for(let z of P){assert(actual.has(z.join(",")),"projection");let v=extend(D,b,S,z);assert(valid(D,l,u,v)&&S.every((i,t)=>v[i]===z[t]),"explicit extension");stats.subsetProjectionAssignments++}}
 let C0=C.filter(v=>S.every(i=>v[i]==f[i])),a=after(D,b,S,f);
 assert(C0.length>0&&valid(D,l,u,a.U),"read feasibility");
 for(let i of A){let min=Math.min(...C0.map(v=>v[i])),max=Math.max(...C0.map(v=>v[i]));assert(a.L[i]==min&&a.U[i]==max,"read extrema");stats.coordinateExtrema++;
 for(let j of A){let dif=Math.max(...C0.map(v=>v[i]-v[j]));assert(dif==Math.min(D[i][j],a.U[i]-a.L[j]),"difference extrema");stats.pairExtrema++}}
 let scoreOK=C0.every(v=>equal(rank(F,v,k,true),actualScore)),idOK=C0.every(v=>equal(rank(F,v,k,false),actualId));
 let covOK=demand.every((_,b)=>S.some(j=>covers[j][b])),scoreBounds=W.every(i=>a.L[i]==f[i]&&a.U[i]==f[i])&&losers.every(i=>exclude(i,a.L[i],theta));
 let idBounds=pairs.every(([i,j])=>keycmp([a.U[i],i],[a.L[j],j])<0),pairOK=pairTerms.every(E=>E.some(([a,b])=>(a<0||S.includes(a))&&(b<0||S.includes(b))));
 assert(scoreOK==covOK&&scoreOK==scoreBounds,"scored certificate");assert(idOK==idBounds&&idOK==pairOK,"ID certificate");
 if(scoreOK){bestS=Math.min(bestS,cost(S,c));if(W.some(i=>!S.includes(i)&&b.L[i]<b.U[i]))stats.inferredWinnerCertificates++}
 if(covOK)bestCover=Math.min(bestCover,cost(S,c));if(idOK)bestID=Math.min(bestID,cost(S,c));if(pairOK)bestPair=Math.min(bestPair,cost(S,c));stats.readSubsets++;stats.scoredCertificateChecks++;stats.idCertificateChecks++;
}
assert(bestS==bestCover&&bestID==bestPair,"weighted opt");stats.weightedOptima++;return {bestS,bestID,W,b}}
function main(){
for(let t=0;t<180;t++){let n=3+rand(3),E=metric(n+1,()=>1+rand(9)),D=E.slice(0,n).map(v=>v.slice(0,n)),f=E[n].slice(0,n),l=f.map(x=>Math.max(0,x-rand(5))),u=f.map(x=>x+rand(5));let F=ids(n).filter(()=>rand(3)!=0);if(!F.length)F=[rand(n)];let k=1+rand(F.length),c=ids(n).map(()=>1+rand(8));bank(D,l,u,f,F,k,c)}
let X=[0,8,1,9],D=X.map(x=>X.map(y=>Math.abs(x-y))),f=[5,6,4,7],l=[0,0,0,0],u=[16,16,16,16];
let b=bank(D,l,u,f,[0,1],1,[4,4,1,1],false);assert(b.bestID==2,"two anchors cheap");for(let j=0;j<4;j++){let a=after(D,b.b,[j],f);assert(keycmp([a.U[0],0],[a.L[1],1])>=0,"no one read")};let a=after(D,b.b,[2,3],f);assert(a.U[0]==5&&a.L[1]==6,"two anchor synergy");stats.rankPairSynergy++;
let Y=[0,6,-1,1],E=Y.map(x=>Y.map(y=>Math.abs(x-y))),g=Y.map(x=>Math.abs(x+2));let d=bank(E,[0,0,0,0],[10,10,10,10],g,[0,1],1,[10,10,1,1],false);let h=after(E,d.b,[2,3],g);assert(d.bestS==2&&h.L[0]==2&&h.U[0]==2&&h.L[1]>2,"score winner inferred"); 
// Actual zero query on station, distance identified from an external anchor read.
let Z=[0,3,7],K=Z.map(x=>Z.map(y=>Math.abs(x-y))),z=[3,0,4],p=bank(K,[0,0,0],[9,9,9],z,[0,2],1,[8,1,8]);assert(p.bestS==1&&p.bestID==1,"zero anchor");
return {stats,synergy:{coordinates:X,queryDistances:f,eligible:[0,1],readAnchors:[2,3],upperWinner:a.U[0],lowerLoser:a.L[1],bestIdCost:b.bestID},inference:{coordinates:Y,queryDistances:g,eligible:[0,1],readAnchors:[2,3],exactWinner:h.L[0],lowerLoser:h.L[1],bestScoreCost:d.bestS},zero:{coordinates:Z,queryDistances:z,bestScoreCost:p.bestS}}}
console.log(JSON.stringify(main(),null,2));
