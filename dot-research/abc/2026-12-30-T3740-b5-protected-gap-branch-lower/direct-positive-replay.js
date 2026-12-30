'use strict';const assert=require('assert/strict'),K=(a,b)=>a<b?a+','+b:b+','+a;
let T={localStars:0,localCliques:0,localPairChecks:0,tree:0,cycle:0,random:0,seams:0,oldRoots:0,paid:0,actualPairs:0,abstractPairs:0,unaryChecks:0,unaryStocks:0,unaryRoots:0,treePairs:0,splitChecks:0,rankOneSplits:0,emptySplits:0,contiguousSplits:0,rotationDarts:0,faces:0,maxOld:0,maxPaid:0,positiveCycles:0,negativeCycles:0,cycleFormulaPairs:0,cycleFormulaUnary:0,contracted:0,contractedSeams:0,contractedClique:0,contractedProjection:0,contractedUnary:0,reducedTrees:0,reducedBoundChecks:0,maxReducedOld:0,maxReducedPaid:0,doubleEndCliques:0,doubleEndSavings:0};
let seed=923401;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>7)%n;}
function shuffle(A){A=A.slice();for(let i=0;i<A.length;i++){let j=i+rnd(A.length-i);[A[i],A[j]]=[A[j],A[i]];}return A;}
function closure(n,N,E,checkPhysical=true){
 let adj=Array.from({length:N},()=>[]),mate=x=>2*n+((x-2*n)^1);for(let[a,b,t]of E)if(t==='C'){adj[a].push(b);adj[b].push(a);}else if(t==='M')assert(a>=2*n&&b>=2*n&&mate(a)===b);
 let U=[],self=[],direct=[];for(let a=0;a<n;a++){let L=adj[a].filter(p=>p>=2*n),S=new Set(L);if(checkPhysical)assert.equal(L.length,adj[a].length);let D=new Set(adj[a].filter(p=>p<n));for(let j=0;j<L.length;j++)for(let p of adj[mate(L[j])])if(p>=2*n&&!S.has(p)){S.add(p);L.push(p);}U.push(S);self.push(L.some(p=>S.has(mate(p))));direct.push(D);}
 const has=(a,b)=>a!==b&&(direct[a].has(b)||[...U[a]].some(p=>U[b].has(mate(p))));return{has,self};
}
function plane(n,E,R){let N=R.length,D=new Map(E.map(e=>[K(e[0],e[1]),e[2]]));assert.equal(D.size,E.length);let seen=new Set,F=0;for(let a=0;a<N;a++)for(let b of R[a]){assert(R[b].includes(a)&&D.has(K(a,b)));let st=a+','+b;if(seen.has(st))continue;F++;let u=a,v=b;do{let k=u+','+v;assert(!seen.has(k));seen.add(k);let L=R[v],j=L.indexOf(u);[u,v]=[v,L[(j+1)%L.length]];}while(u+','+v!==st);}assert.equal(seen.size,2*E.length);assert.equal(N-E.length+F,2);let Q=[0],S=new Set(Q);for(let a of Q)for(let b of R[a])if(!S.has(b)){S.add(b);Q.push(b);}assert.equal(S.size,N);T.rotationDarts+=seen.size;T.faces+=F;}
function frame(n,R,E){for(let a=0;a<n;a++){E.push([a,n+a,'F'],[n+a,(a+1)%n,'F']);R[n+a]=[(a+1)%n,a];}}
function stock(n,kind,center=0,start=0,end=(start+n-1)%n){let paid=kind==='star'?1:n-1,N=2*n+2*paid,R=Array.from({length:N},()=>[]),E=[],dem=[],p=i=>2*n+2*i,q=i=>p(i)+1;frame(n,R,E);
 if(kind==='star'){E.push([p(0),q(0),'M']);let L=Array.from({length:n-1},(_,i)=>(center+i+1)%n);R[p(0)]=[q(0),...L];R[q(0)]=[p(0),center];for(let a=0;a<n;a++){let x=a===center?q(0):p(0);E.push([a,x,'C']);R[a]=[n+a,x,n+(a+n-1)%n];if(a!==center)dem.push([a,center]);}T.localStars++;}
 else{let A=[],B=[];for(let v=(start+1)%n;v!==end;v=(v+1)%n)A.push(v);for(let v=(start+n-1)%n;v!==end;v=(v+n-1)%n)B.push(v);let order=[start,...A,...B,end],top=i=>i>A.length&&i<n-1;assert.equal(new Set(order).size,n);for(let i=0;i<paid;i++){E.push([p(i),q(i),'M']);if(i+1<paid)E.push([q(i),p(i+1),'C']);R[p(i)]=[q(i),...(i?(top(i)?[i,q(i-1)]:[q(i-1),i]):[i])];R[q(i)]=[p(i),...(i+1<paid?(top(i+1)?[p(i+1),i+1]:[i+1,p(i+1)]):[i+1])];}
  for(let a=0;a<n;a++){let L=[...(a<paid?[p(a)]:[]),...(a?[q(a-1)]:[])];for(let x of L)E.push([a,x,'C']);R[a]=[n+a,...(top(a)?L.slice().reverse():L),n+(a+n-1)%n];for(let b=a+1;b<n;b++)dem.push([a,b]);}
  const f=v=>v<n?order[v]:v,RR=R.map(()=>[]),EE=E.filter(e=>e[2]!=='F').map(([a,b,t])=>[f(a),f(b),t]);frame(n,RR,EE);for(let a=0;a<n;a++){let v=f(a);RR[v]=[n+v,...R[a].filter(x=>x>=2*n).map(f),n+(v+n-1)%n];}for(let a=2*n;a<R.length;a++)RR[a]=R[a].map(f);R=RR;E=EE;dem=dem.map(([a,b])=>[f(a),f(b)]);T.localCliques++;}
 let D=new Set(dem.map(e=>K(...e))),need=(a,b)=>a!==b&&D.has(K(a,b)),C=closure(n,N,E);assert(C.self.every(x=>!x));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){assert.equal(C.has(a,b),need(a,b));T.localPairChecks++;}plane(n,E,R);return{n,paid,E,R,dem,has:need,center,kind,start,end};
}
function compose(S,seams,outer=null){
 let ports=S.map(()=>new Map);for(let i=0;i<seams.length;i++){let[[u,a],[v,b]]=seams[i];assert(!ports[u].has(a)&&!ports[v].has(b));ports[u].set(a,{i,v,b,end:0});ports[v].set(b,{i,v:u,b:a,end:1});}
 let priv=[];for(let i=0;i<S.length;i++)for(let a=0;a<S[i].n;a++)if(!ports[i].has(a))priv.push([i,a]);if(!outer)outer=priv;assert.equal(outer.length,priv.length);assert.deepEqual(outer.map(x=>x.join(',')).sort(),priv.map(x=>x.join(',')).sort());let n=outer.length,paid=seams.length+S.reduce((s,x)=>s+x.paid,0),N=2*n+2*paid,map=S.map(s=>Array(s.R.length).fill(-1)),E=[],R=Array.from({length:N},()=>[]),EA=[];
 for(let a=0;a<n;a++){let[i,x]=outer[a];map[i][x]=a;}for(let i=0;i<seams.length;i++){let [[u,a],[v,b]]=seams[i],p=2*n+2*i,q=p+1;map[u][a]=p;map[v][b]=q;E.push([p,q,'M']);EA.push([p,q,'M']);}
 let h=2*n+2*seams.length;for(let i=0;i<S.length;i++)for(let a=2*S[i].n;a<S[i].R.length;a++)map[i][a]=h++;assert.equal(h,N);frame(n,R,E);
 for(let i=0;i<S.length;i++){let s=S[i],M=map[i];for(let[a,b,t]of s.E)if(t!=='F'){assert(M[a]>=0&&M[b]>=0);E.push([M[a],M[b],t]);}for(let[a,b]of s.dem)EA.push([M[a],M[b],'C']);
  for(let a=0;a<s.n;a++){let x=M[a],L=s.R[a].filter(v=>v>=2*s.n).map(v=>M[v]);R[x]=x<n?[n+x,...L,n+(x+n-1)%n]:[2*n+((x-2*n)^1),...L];}
  for(let a=2*s.n;a<s.R.length;a++){R[M[a]]=s.R[a].map(x=>M[x]);assert(R[M[a]].every(x=>x>=0));}}
 let C=closure(n,N,E),A=closure(n,2*n+2*seams.length,EA,false);assert.deepEqual(C.self,A.self);T.unaryChecks+=n;if(C.self.some(Boolean)){T.unaryStocks++;T.unaryRoots+=C.self.filter(Boolean).length;}
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){assert.equal(C.has(a,b),A.has(a,b));T.actualPairs++;T.abstractPairs++;}
 T.seams+=seams.length;T.oldRoots+=n;T.paid+=paid;T.maxOld=Math.max(T.maxOld,n);T.maxPaid=Math.max(T.maxPaid,paid);
 return{C,A,n,E,R,outer,map,ports,paid};
}
const U={words:0,compressed:0,expanded:0,splitColors:0,regions:0,emptyTwoRegions:0,gateSuppressions:0,emptyExtra:0,seamSuppressions:0,priceChecks:0,compressedPathExact:0,consecutiveExact:0,paidBefore:0,paidAfter:0,proxyPaid:0,freeLong:0,actualPairChecks:0,unary:0,rotationDarts:0,maxOld:0,maxPaid:0,expandedPatterns:0,suppressionProjection:0,suppressionUnary:0,matchingLowerUpper:0,leafExact:0,longPathExact:0,maxLeaves:0,explicitLarge:0};
function diamond(){let n=4,paid=2,N=12,R=Array.from({length:N},()=>[]),E=[],p=8,q=9,z=10,w=11;frame(n,R,E);E.push([p,q,'M'],[z,w,'M'],[0,p,'C'],[0,z,'C'],[2,p,'C'],[2,z,'C'],[p,z,'C'],[1,w,'C'],[3,q,'C']);
 R[0]=[4,z,p,7];R[1]=[5,w,4];R[2]=[6,p,z,5];R[3]=[7,q,6];R[p]=[z,2,q,0];R[q]=[p,3];R[z]=[w,2,p,0];R[w]=[z,1];
 let dem=[[0,1],[0,3],[1,2],[1,3],[2,3]],D=new Set(dem.map(e=>K(...e))),C=closure(n,N,E);assert(C.self.every(x=>!x));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)assert.equal(C.has(a,b),D.has(K(a,b)));plane(n,E,R);return{n,paid,E,R,dem,has:(a,b)=>a!==b&&D.has(K(a,b)),kind:'diamond'};}
const DD=diamond();
function caseWord(W,mults){
 let S=[],seams=[],outer=Array(W.length),regions=[],M=W.map((c,i)=>({kind:'run',color:c,i,long:mults[i]>1,m:mults[i]})),k=new Set(W).size,split=Array.from(new Set(W)).filter(c=>W.filter(x=>x===c).length===2),splitSet=new Set(split),lSplit=W.reduce((s,c,i)=>s+(splitSet.has(c)&&mults[i]>1),0),free=new Set;
 function add(seq){let a=-1,b=-1;for(let i=0;i<seq.length;i++)if(seq[i].kind==='run'){let j=seq.findIndex((x,j)=>j>i&&x.kind==='run'&&x.color===seq[i].color);if(j>=0){a=i;b=j;break;}}
  if(a<0){let n=seq.length,id=S.length;assert(n>=2);let valuable=seq.flatMap((x,i)=>x.kind==='gate'||x.long?[i]:[]),start=valuable.length?valuable[0]:0,end=valuable.length>=2?valuable[1]:(start+n-1)%n,d=seq.filter(x=>x.kind==='gate').length,ell=seq.filter(x=>x.kind==='run'&&x.long).length;assert(n>=2);S.push(stock(n,'clique',0,start,end));let selected=[start,end];for(let i of selected)if(seq[i].kind==='run'&&seq[i].long){free.add(seq[i].i);}
   regions.push({id,seq,start,end,d,ell,empty:n===2&&d===2});assert.equal(selected.filter(i=>seq[i].kind==='gate'||seq[i].long).length,Math.min(2,d+ell));for(let i=0;i<n;i++){let x=seq[i];if(x.kind==='run'){assert(outer[x.i]===undefined);outer[x.i]=[id,i];}else{seams.push([[x.diamond,x.port],[id,i]]);}}return;
  }
  let id=S.length,A=seq[a],B=seq[b];assert(A.color===B.color);S.push(DD);assert(outer[A.i]===undefined&&outer[B.i]===undefined);outer[A.i]=[id,0];outer[B.i]=[id,2];let L=seq.slice(a+1,b),R=seq.slice(b+1).concat(seq.slice(0,a));assert(L.length&&R.length);add(L.concat([{kind:'gate',diamond:id,port:1}]));add(R.concat([{kind:'gate',diamond:id,port:3}]));
 }
 add(M);assert(outer.every(Boolean));assert.equal(seams.length,2*split.length);assert.equal(regions.length,split.length+1);assert.equal(regions.reduce((s,x)=>s+x.d,0),2*split.length);let Z=compose(S,seams,outer);plane(Z.n,Z.E,Z.R);assert(Z.C.self.every(x=>!x));for(let a=0;a<W.length;a++)for(let b=a+1;b<W.length;b++)assert.equal(Z.C.has(a,b),W[a]!==W[b]);
 let E=Z.E.map(e=>e.slice()),R=Z.R.map(L=>L.slice()),n=Z.n,removed=0;
 function compact(){let map=Array(R.length).fill(-1),Q=[];for(let i=0;i<R.length;i++)if(R[i]!==null){map[i]=Q.length;Q.push(R[i]);}return{EE:E.map(([a,b,t])=>[map[a],map[b],t]),RR:Q.map(L=>L.map(v=>map[v]))};}
 function suppress(l,m){assert(R[l]&&R[m]&&R[l].length===2&&R[l].includes(m));let p=R[l].find(x=>x!==m),q=2*n+((p-2*n)^1);assert(p>=2*n&&q!==l&&q!==m&&R[p].includes(q));let pos=R[m].indexOf(l);assert(pos>=0);let L=R[m].slice(pos+1).concat(R[m].slice(0,pos)),j=R[p].indexOf(l);assert(j>=0);assert(!L.some(x=>x===p||R[p].includes(x)));R[p].splice(j,1,...L);for(let x of L){let k=R[x].indexOf(m);assert(k>=0);R[x][k]=p;}R[l]=null;R[m]=null;E=E.filter(([a,b])=>K(a,b)!==K(p,l)&&K(a,b)!==K(l,m)).map(([a,b,t])=>[a===m?p:a,b===m?p:b,t]);let{EE,RR}=compact(),C=closure(n,RR.length,EE);assert(C.self.every(x=>!x));U.suppressionUnary+=n;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){assert.equal(C.has(a,b),W[a]!==W[b]);U.suppressionProjection++;}plane(n,EE,RR);removed++;}
 for(let i=0;i<seams.length;i++){let l=2*n+2*i;suppress(l,l+1);U.seamSuppressions++;}
 for(let P of regions){let id=P.id,s=S[id],a=P.start,b=P.end;if(P.seq[a].kind==='gate'){let l=Z.map[id][2*s.n];suppress(l,l+1);U.gateSuppressions++;}if(P.seq[b].kind==='gate'&&!P.empty){let l=Z.map[id][2*s.n+2*s.paid-1];suppress(l,l-1);U.gateSuppressions++;}}
 for(let P of regions)if(P.empty){let x=P.seq[P.end],l=Z.map[x.diamond][x.port===1?11:9],m=2*n+((l-2*n)^1);suppress(l,m);U.emptyExtra++;U.emptyTwoRegions++;}
 let {EE,RR}=compact(),oldPaid=(RR.length-2*n)/2;assert.equal(oldPaid,Z.paid-removed);assert.equal(oldPaid,k-1+2*split.length-regions.reduce((s,x)=>s+Math.min(2,x.d+x.ell),0)+free.size);U.compressed++;U.paidBefore+=oldPaid;
 // Expand each long run, either at its degree-one old fan for no charge or via a new proxy pair.
 let n2=mults.reduce((s,x)=>s+x,0),clone=Array.from({length:n},()=>[]),m0=0,proxy=Array(n).fill(-1),proxyCount=0,MH=Array(RR.length).fill(-1),E2=[],R2=[];
 for(let a=0;a<n;a++){for(let j=0;j<mults[a];j++)clone[a].push(m0++);if(mults[a]===1)MH[a]=clone[a][0];else if(!free.has(a)){proxy[a]=2*n2+2*proxyCount++;MH[a]=proxy[a];}}
 let h=2*n2+2*proxyCount;for(let p=2*n;p<RR.length;p++)MH[p]=h++;R2=Array.from({length:h},()=>[]);frame(n2,R2,E2);
 for(let a=0;a<n;a++){let L=RR[a].filter(x=>x>=2*n).map(x=>MH[x]);if(mults[a]===1){let v=clone[a][0];R2[v]=[n2+v,...L,n2+(v+n2-1)%n2];}else if(free.has(a)){assert.equal(L.length,1);for(let v of clone[a])R2[v]=[n2+v,L[0],n2+(v+n2-1)%n2];}else{let z=proxy[a],w=z+1;R2[z]=[w,...L];R2[w]=[z,...clone[a]];E2.push([z,w,'M']);for(let v of clone[a]){E2.push([v,w,'C']);R2[v]=[n2+v,w,n2+(v+n2-1)%n2];}}}
 for(let p=2*n;p<RR.length;p++)R2[MH[p]]=RR[p].flatMap(v=>v<n&&mults[v]>1&&free.has(v)?clone[v]:[MH[v]]);
 for(let[a,b,t]of EE)if(t!=='F'){assert(a>=2*n||b>=2*n);if(a<n&&mults[a]>1&&free.has(a)){for(let u of clone[a])E2.push([u,MH[b],t]);}else if(b<n&&mults[b]>1&&free.has(b)){for(let v of clone[b])E2.push([MH[a],v,t]);}else E2.push([MH[a],MH[b],t]);}
 plane(n2,E2,R2);let C2=closure(n2,R2.length,E2),V=clone.flatMap((L,a)=>L.map(v=>W[a]));assert(C2.self.every(x=>!x));U.unary+=n2;for(let a=0;a<n2;a++)for(let b=a+1;b<n2;b++){assert.equal(C2.has(a,b),V[a]!==V[b]);U.actualPairChecks++;}
 let price=(R2.length-2*n2)/2,pred=k-1+lSplit+regions.reduce((s,x)=>s+Math.max(0,x.d+x.ell-2),0);assert.equal(price,pred);let Lcolor=new Set(W.filter((c,i)=>mults[i]>1)).size,lower=k-1+Math.max(0,Lcolor-2),both=split.filter(c=>W.filter((x,i)=>x===c&&mults[i]>1).length===2).length,D=regions.filter(x=>x.d===1&&x.ell===0).length,leaves=regions.filter(x=>x.d===1).length;if(split.length){assert.equal(price,k-3+Lcolor+both+D);U.maxLeaves=Math.max(U.maxLeaves,leaves);if(Lcolor>=2&&both===0&&D===0){assert.equal(price,lower);U.leafExact++;}if(regions.every(x=>x.d<=2)&&lSplit===0&&Lcolor===1&&D===1){assert.equal(price,lower);U.longPathExact++;}}assert(price>=lower);if(price===lower)U.matchingLowerUpper++;U.priceChecks++;U.expanded++;U.paidAfter+=price;U.proxyPaid+=proxyCount;U.freeLong+=free.size;U.maxOld=Math.max(U.maxOld,n2);U.maxPaid=Math.max(U.maxPaid,price);if(mults.every(a=>a===1)&&regions.every(x=>x.d<=2)){assert.equal(price,k-1);U.compressedPathExact++;}if(split.length===0){assert.equal(price,k-1+Math.max(0,mults.filter(x=>x>1).length-2));U.consecutiveExact++;}U.splitColors+=split.length;U.regions+=regions.length;return{n:n2,E:E2,R:R2,price,V};
}
function valid(W){let occ=new Map;for(let i=0;i<W.length;i++){if(W[i]===W[(i+1)%W.length])return false;if(!occ.has(W[i]))occ.set(W[i],[]);occ.get(W[i]).push(i);}if(occ.size<3)return false;let P=[...occ.values()].filter(L=>L.length===2);for(let i=0;i<P.length;i++)for(let j=0;j<i;j++){let[a,b]=P[i],[c,d]=P[j];if((a<c&&c<b)!==(a<d&&d<b))return false;}return true;}
function words(n){let W=[],C=[];function dfs(i,max){if(i===n){if(valid(W))yieldCase(W.slice());return;}for(let c=0;c<=max+1;c++){if(C[c]===2||i>0&&W.at(-1)===c)continue;C[c]=(C[c]||0)+1;W.push(c);dfs(i+1,Math.max(max,c));W.pop();C[c]--;}}dfs(0,-1);}
function yieldCase(W){U.words++;caseWord(W,W.map(()=>1));if(W.length<=9){caseWord(W,W.map(()=>2));caseWord(W,W.map(()=>1+rnd(3)));U.expandedPatterns+=2;}else if(rnd(5)===0){caseWord(W,W.map(()=>1+rnd(3)));U.expandedPatterns++;}}

let J={positive:0,twoSideControl:0,pairChecks:0,unary:0,directDarts:0,maxOld:0,maxPrice:0};
function directStock(x,y,both){
 let W=[0],M=[1],side=[],color=1;
 // Each selected direct duplicate is represented first as one long class.
 for(let i=0;i<x-(both?1:0);i++){W.push(color++);M.push(both&&i===0?2:1);side.push('X');}W.push(0);M.push(1);
 for(let i=0;i<y-1;i++){W.push(color++);M.push(i===0?2:1);side.push('Y');}
 let Z=caseWord(W,M),R=Z.R.map(a=>a.slice()),E=Z.E.map(e=>e.slice()),V=Z.V.slice(),n=Z.n,next=color,added=[],d=0;
 for(let i=0;i<W.length;i++){if(M[i]===2){let a=d,b=d+1;V[b]=next++;added.push([a,b]);E.push([a,b,'D']);assert(R[a][0]===n+a&&R[b].at(-1)===n+a);R[a].splice(1,0,b);R[b].splice(R[b].length-1,0,a);}d+=M[i];}
 let before=T.rotationDarts;plane(n,E,R);J.directDarts+=T.rotationDarts-before;let C=closure(n,R.length,E.filter(e=>e[2]!=='D')),D=new Set(added.map(e=>K(...e))),k=next;assert(C.self.every(v=>!v));J.unary+=n;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){assert.equal(C.has(a,b)||D.has(K(a,b)),V[a]!==V[b]);J.pairChecks++;}
 assert.equal(k,x+y+1);assert.equal(Z.price,k-(both?3:2));J.maxOld=Math.max(J.maxOld,n);J.maxPrice=Math.max(J.maxPrice,Z.price);if(both)J.twoSideControl++;else J.positive++;
}
for(let k=4;k<=20;k++)for(let x=1;x<=k-3;x++){let y=k-1-x;directStock(x,y,false);if(x>=2)directStock(x,y,true);}
console.log(JSON.stringify({J,U,T}));