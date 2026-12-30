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
function contractTree(Z,S,seams,reduced){
 let E=Z.E.map(e=>e.slice()),R=Z.R.map(a=>a.slice()),n=Z.n,removed=0;
 function compact(){let M=Array(R.length).fill(-1),Q=[];for(let i=0;i<R.length;i++)if(R[i]!==null){M[i]=Q.length;Q.push(R[i]);}let RR=Q.map(a=>a.map(v=>M[v])),EE=E.map(([a,b,t])=>[M[a],M[b],t]);assert(RR.every(a=>a.every(v=>v>=0))&&EE.every(e=>e[0]>=0&&e[1]>=0));return{EE,RR};}
 function suppress(l,m){assert(R[l]&&R[m]&&R[l].length===2&&R[l].includes(m));let p=R[l].find(x=>x!==m),q=2*n+((p-2*n)^1);assert(p>=2*n&&q!==l&&q!==m&&R[p].includes(q));let pos=R[m].indexOf(l);assert(pos>=0);let L=R[m].slice(pos+1).concat(R[m].slice(0,pos)),j=R[p].indexOf(l);assert(j>=0);assert(!L.some(x=>x===p||R[p].includes(x)));R[p].splice(j,1,...L);for(let x of L){let k=R[x].indexOf(m);assert(k>=0);R[x][k]=p;}R[l]=null;R[m]=null;E=E.filter(([a,b])=>K(a,b)!==K(p,l)&&K(a,b)!==K(l,m)).map(([a,b,t])=>[a===m?p:a,b===m?p:b,t]);
  let{EE,RR}=compact();plane(n,EE,RR);let C=closure(n,RR.length,EE);assert(C.self.every(x=>!x));T.contractedUnary+=n;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){assert.equal(C.has(a,b),Z.C.has(a,b));T.contractedProjection++;}removed++;T.contracted++;
 }
 for(let i=0;i<seams.length;i++){let[[u,a],[v,b]]=seams[i],end=S[u].kind==='star'?0:S[v].kind==='star'?1:-1;if(end<0)continue;let l=2*n+2*i+end,m=2*n+2*i+(end^1);suppress(l,m);T.contractedSeams++;}
 if(reduced){assert.equal(removed,seams.length);let C=S.filter(x=>x.kind==='clique').reduce((s,x)=>s+x.n-2,0),W=S.filter(x=>x.kind==='star').reduce((s,x)=>s+x.n-2,0),c=S.filter(x=>x.kind==='clique').length,b=S.filter(x=>x.kind==='star').length;assert.equal(C+W,n-2);assert(c<=C&&b<=W&&c<=2*W+1);
  let extra=0;
  if(S.length>1)for(let i=0;i<S.length;i++)if(S[i].kind==='clique'){let l=Z.map[i][2*S[i].n],m=l+1,degree=seams.filter(([A,B])=>A[0]===i||B[0]===i).length;assert(seams.some(([A,B])=>A[0]===i&&A[1]===S[i].start&&S[B[0]].kind==='star'||B[0]===i&&B[1]===S[i].start&&S[A[0]].kind==='star'));suppress(l,m);T.contractedClique++;extra++;
   if(degree>=2){assert(seams.some(([A,B])=>A[0]===i&&A[1]===S[i].end&&S[B[0]].kind==='star'||B[0]===i&&B[1]===S[i].end&&S[A[0]].kind==='star'));let v=Z.map[i][2*S[i].n+2*S[i].paid-1];suppress(v,v-1);T.contractedClique++;T.doubleEndCliques++;T.doubleEndSavings++;extra++;}
  }
  let price=Z.paid-removed;assert.equal(price,C+c+b-extra);assert(price<=(S.length>1?n-2:n-1));if(S.length>1)assert.equal(price,C+b-(extra-c));T.reducedTrees++;T.reducedBoundChecks++;T.maxReducedOld=Math.max(T.maxReducedOld,n);T.maxReducedPaid=Math.max(T.maxReducedPaid,price);}
}
function treeControl(s,reduced){
 let links=Array.from({length:s},()=>[]);for(let i=1;i<s;i++){let j=rnd(i);links[i].push(j);links[j].push(i);}let S=[],spec=[],seams=[],marker=links.map((L,i)=>new Map);
 for(let i=0;i<s;i++){let n=Math.max(reduced?3:2,links[i].length+1+rnd(4)),P=shuffle(Array.from({length:n},(_,i)=>i));for(let j=0;j<links[i].length;j++)marker[i].set(links[i][j],P[j]);let kind=rnd(2)?'star':'clique';if(reduced&&links[i].some(j=>j<i&&spec[j].kind==='clique'))kind='star';spec.push({n,kind,center:rnd(n)});}
 S=spec.map((W,i)=>{let Q=reduced&&W.kind==='clique'?links[i].filter(j=>spec[j].kind==='star'):[],start=Q.length?marker[i].get(Q[0]):0,end=Q.length>=2?marker[i].get(Q[1]):(start+W.n-1)%W.n;return stock(W.n,W.kind,W.center,start,end);});
 for(let i=0;i<s;i++)for(let j of links[i])if(j>i)seams.push([[i,marker[i].get(j)],[j,marker[j].get(i)]]);
 function contour(i,parent,from){let s0=S[i],out=[];for(let h=0;h<s0.n;h++){let a=(from+h)%s0.n,j=links[i].find(j=>marker[i].get(j)===a);if(j===parent)continue;if(j===undefined)out.push([i,a]);else out.push(...contour(j,i,(marker[j].get(i)+1)%S[j].n));}return out;}
 let outer=contour(0,-1,0),Z=compose(S,seams,outer);plane(Z.n,Z.E,Z.R);assert(Z.C.self.every(x=>!x));
 function path(u,v){let A=[u],p=Array(s).fill(-1);p[u]=u;for(let i of A)for(let j of links[i])if(p[j]===-1){p[j]=i;A.push(j);}let Q=[v];while(Q.at(-1)!==u)Q.push(p[Q.at(-1)]);return Q.reverse();}
 for(let a=0;a<Z.n;a++)for(let b=a+1;b<Z.n;b++){let[i,x]=outer[a],[j,y]=outer[b],L=path(i,j),ok;if(i===j)ok=S[i].has(x,y);else{ok=true;for(let h=0;h<L.length;h++){let k=L[h],p0=h===0?x:marker[k].get(L[h-1]),p1=h+1===L.length?y:marker[k].get(L[h+1]);ok=ok&&S[k].has(p0,p1);}}assert.equal(Z.C.has(a,b),ok);T.treePairs++;}
 for(let[[i,p],[j,q]]of seams){let V=[i],V0=new Set(V);for(let a of V)for(let b of links[a])if(!(a===i&&b===j)&&!(a===j&&b===i)&&!V0.has(b)){V.push(b);V0.add(b);}let X=[],Y=[];for(let a=0;a<Z.n;a++)(V0.has(outer[a][0])?X:Y).push(a);
  let switches=0;for(let a=0;a<Z.n;a++)if(V0.has(outer[a][0])!==V0.has(outer[(a+1)%Z.n][0]))switches++;assert.equal(switches,2);T.contiguousSplits++;let U=X.filter(x=>Y.some(y=>Z.C.has(x,y))),W=Y.filter(y=>X.some(x=>Z.C.has(x,y)));for(let a of X)for(let b of Y){assert.equal(Z.C.has(a,b),U.includes(a)&&W.includes(b));T.splitChecks++;}if(U.length){assert(W.length);T.rankOneSplits++;}else{assert.equal(W.length,0);T.emptySplits++;}
 }
 contractTree(Z,S,seams,reduced);T.tree++;
}
for(let j=0;j<160;j++)treeControl(1+rnd(13),j%2===0);
for(let j=0;j<160;j++){let s=3+rnd(7),S=Array.from({length:s},()=>{let n=3+rnd(5);return stock(n,rnd(3)?'star':'clique',rnd(n));}),seams=[],outer=[];for(let i=0;i<s;i++){let b=S[i].n-1;seams.push([[i,b],[(i+1)%s,0]]);for(let a=1;a<b;a++)outer.push([i,a]);}let Z=compose(S,seams,outer);plane(Z.n,Z.E,Z.R);
 const through=(i,j,dir)=>{for(let k=(i+dir+s)%s;k!==j;k=(k+dir+s)%s)if(!S[k].has(0,S[k].n-1))return false;return true;},ports=(i,x,dir)=>S[i].has(x,dir===1?S[i].n-1:0);
 for(let a=0;a<Z.n;a++){let[i,x]=outer[a],u=ports(i,x,1)&&ports(i,x,-1)&&through(i,i,1);assert.equal(Z.C.self[a],u);T.cycleFormulaUnary++;
 for(let b=a+1;b<Z.n;b++){let[j,y]=outer[b],ok=i===j&&S[i].has(x,y);for(let dir of[1,-1])ok=ok||ports(i,x,dir)&&ports(j,y,-dir)&&through(i,j,dir);assert.equal(Z.C.has(a,b),ok);T.cycleFormulaPairs++;}}
 if(Z.C.self.some(Boolean))T.negativeCycles++;else T.positiveCycles++;T.cycle++;}
for(let j=0;j<300;j++){let s=1+rnd(8),S=Array.from({length:s},()=>{let n=2+rnd(6);return stock(n,rnd(2)?'star':'clique',rnd(n));}),choices=[];for(let i=0;i<s;i++)for(let a=1;a<S[i].n;a++)if(rnd(4))choices.push([i,a]);choices=shuffle(choices);let seams=[];for(let k=0;k+1<choices.length;k+=2)seams.push([choices[k],choices[k+1]]);compose(S,seams);T.random++;}
assert(T.positiveCycles>0&&T.negativeCycles>0);console.log(JSON.stringify(T));