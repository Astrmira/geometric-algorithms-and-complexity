
"use strict";
let stats={asserts:0,banks:0,reads:0,upperChanged:0,lowerChanged:0,upperEdgeScans:0,lowerEdgeScans:0,lowerMetadataScans:0,seedIncreases:0,heapPushes:0,stalePops:0,tournamentUpdates:0,endpointChecks:0,localizedReads:0,cascadeReads:0};
const ass=(x,s)=>{stats.asserts++;if(!x)throw Error(s)},ids=n=>Array.from({length:n},(_,i)=>i);
let seed=2967739;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
class Heap{constructor(){this.a=[]}push(x){stats.heapPushes++;let a=this.a,i=a.length;a.push(x);while(i){let p=(i-1)>>1;if(a[p][0]<=a[i][0])break;[a[p],a[i]]=[a[i],a[p]];i=p}}pop(){let a=this.a;if(!a.length)return null;let x=a[0],b=a.pop();if(a.length){a[0]=b;let i=0;for(;;){let j=i*2+1;if(j>=a.length)break;if(j+1<a.length&&a[j+1][0]<a[j][0])j++;if(a[i][0]<=a[j][0])break;[a[i],a[j]]=[a[j],a[i]];i=j}}return x}}
class Tournament{constructor(v){this.n=1;while(this.n<v.length)this.n*=2;this.a=Array.from({length:2*this.n},()=>[]);for(let i=0;i<v.length;i++)this.a[this.n+i]=[[v[i],i]];for(let i=this.n-1;i>=1;i--)this.join(i)}join(i){this.a[i]=[...this.a[2*i],...this.a[2*i+1]].sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,2)}update(j,v){let i=this.n+j;this.a[i]=[[v,j]];while(i>1){i>>=1;this.join(i);stats.tournamentUpdates++}}excluding(j){let a=this.a[1];return a[0][1]===j?a[1]?.[0]??Infinity:a[0][0]}}
function edges(n,P){let A=Array.from({length:n},()=>[]);for(let [i,j,w] of P){A[i].push([j,w]);A[j].push([i,w])}return A}
function prop(A,x,seeds,sgn,increment){let h=new Heap(),settled=new Set(),changed=[];function offer(i,v){if(sgn*v<sgn*x[i]){x[i]=v;h.push([sgn*v,i])}}
 for(let [i,v] of seeds)offer(i,v);
 while(h.a.length){let [q,i]=h.pop();if(q!==sgn*x[i]||settled.has(i)){stats.stalePops++;continue}settled.add(i);changed.push(i);for(let [j,w] of A[i]){if(increment){if(sgn===1)stats.upperEdgeScans++;else stats.lowerEdgeScans++}let v=x[i]+sgn*w;if(sgn===-1)v=Math.max(0,v);if(settled.has(j))ass(sgn*v>=sgn*x[j],"settled optimal");offer(j,v)}}
 return changed}
function fw(n,U){let D=ids(n).map(i=>ids(n).map(j=>i===j?0:Infinity));for(let [i,j,w] of U)D[i][j]=D[j][i]=Math.min(D[i][j],w);for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)D[i][j]=Math.min(D[i][j],D[i][k]+D[k][j]);return D}
function explicit(D,A,l,u){let n=D.length,I=ids(n),U=I.map(i=>Math.min(...I.map(j=>u[j]+D[i][j]))),M=I.map(i=>I.map(j=>Math.max(0,...I.flatMap(a=>I.map(b=>A[a][b]-D[i][a]-D[j][b]))))),L=I.map(i=>Math.max(0,...I.map(j=>l[j]-D[i][j]),...I.map(j=>M[i][j]-U[j])));return {U,L}}
function bank(n,upper,lower,a0,l0,u0,f,order,tag,large=false){
 let G=edges(n,upper),H=edges(n,lower),l=[...l0],u=[...u0],A=ids(n).map(i=>ids(n).map(j=>i===j?0:a0));for(let [i,j,w] of lower)A[i][j]=A[j][i]=w;
 let D=fw(n,upper),U=Array(n).fill(Infinity);ass(D.every((r,i)=>r.every((x,j)=>x>=A[i][j]&&Number.isFinite(x))),"metadata feasible");
 prop(G,U,u.map((x,i)=>[i,x]),1,false);let h=l.map((x,i)=>Math.max(0,x,...H[i].map(([j,w])=>w-U[j]))),L=Array(n).fill(0);prop(G,L,h.map((x,i)=>[i,x]),-1,false);let T=new Tournament(U);
 function check(){let b;if(!large){b=explicit(D,A,l,u)}else{let V=ids(n).map(i=>Math.min(...ids(n).map(j=>u[j]+D[i][j]))),h0=l.map((x,i)=>Math.max(0,x,...H[i].map(([j,w])=>w-V[j])));b={U:V,L:ids(n).map(i=>Math.max(0,...ids(n).map(j=>h0[j]-D[i][j]),a0-Math.min(...V.filter((_,j)=>j!==i))))}}
 for(let i=0;i<n;i++){let ll=Math.max(0,L[i],a0-T.excluding(i));ass(U[i]===b.U[i]&&ll===b.L[i]&&ll<=f[i]&&f[i]<=U[i],"exact sparse closure");ass(T.excluding(i)===Math.min(...U.filter((_,j)=>j!==i)),"two min");stats.endpointChecks++}}
 check();stats.banks++;
 for(let a of order){let oldU=[...U],oldL=[...L];ass(f[a]>=l[a]&&f[a]<=u[a],"actual read");l[a]=u[a]=f[a];
 let p=prop(G,U,[[a,f[a]]],1,true),changes=new Set();stats.upperChanged+=p.length;
 let seed=(i,v)=>{if(v>h[i]){h[i]=v;changes.add(i);stats.seedIncreases++}};seed(a,f[a]);
 for(let j of p){T.update(j,U[j]);for(let [i,w] of H[j]){stats.lowerMetadataScans++;seed(i,w-U[j])}}
 let q=prop(G,L,[...changes].map(i=>[i,h[i]]),-1,true);stats.lowerChanged+=q.length;stats.reads++;
 ass(p.length===U.filter((v,i)=>v<oldU[i]).length&&q.length===L.filter((v,i)=>v>oldL[i]).length,"changes exact");check();
 if(tag==="local"){ass(p.length===1&&q.length===1,"localized");stats.localizedReads++}if(tag==="cascade"){ass(p.length===n&&q.length===n-1,"cascade");stats.cascadeReads++}
 }
}
for(let b=0;b<180;b++){let n=3+rand(6),P=ids(n+1).map(()=>[rand(31),rand(31)]).map((p,i)=>[p[0]+100*i,p[1]]),d=(i,j)=>Math.abs(P[i][0]-P[j][0])+Math.abs(P[i][1]-P[j][1]),f=ids(n).map(i=>d(i,n)),upper=[],lower=[],a0=1+rand(6),seen=new Set();
 for(let j=1;j<n;j++){let i=rand(j);upper.push([i,j,d(i,j)+rand(20)]);seen.add(i+":"+j)}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(!seen.has(i+":"+j)&&rand(3)===0)upper.push([i,j,d(i,j)+rand(20)]);if(rand(3)===0)lower.push([i,j,Math.max(a0,d(i,j)-rand(20))])}
 let l=f.map(x=>Math.max(0,x-rand(400))),u=f.map(x=>x+rand(400));let order=ids(n);for(let j=n-1;j;j--){let i=rand(j+1);[order[i],order[j]]=[order[j],order[i]]}bank(n,upper,lower,a0,l,u,f,order)}
for(let n of [16,32,64,128,256]){let upper=ids(n-1).map(i=>[i,i+1,10]),lower=upper.map(x=>[...x]),f=Array(n).fill(10*n),l=f.map(x=>x-1),u=f.map(x=>x+1);bank(n,upper,lower,1,l,u,f,[0,n>>1,n-1],"local",true)}
for(let n of [8,16,32,64]){let upper=ids(n-1).map(i=>[i,i+1,1]),f=ids(n),l=f.map(()=>0),u=f.map(()=>2*n);bank(n,upper,[[0,n-1,n-1]],1,l,u,f,[0],"cascade",true)}
console.log(JSON.stringify({stats},null,2));
