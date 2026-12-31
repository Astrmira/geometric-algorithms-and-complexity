
"use strict";
let stats={asserts:0,banks:0,steps:0,upperInsert:0,upperDecrease:0,lowerInsert:0,lowerIncrease:0,queryRefines:0,baselineIncreases:0,upperChanged:0,lowerChanged:0,upperEdgeScans:0,lowerEdgeScans:0,lowerMetadataScans:0,seedIncreases:0,heapPushes:0,stalePops:0,tournamentUpdates:0,endpointChecks:0};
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

function bank(n,steps){let P=ids(n+1).map(i=>[i*50+rand(10),rand(30)]),d=(i,j)=>Math.abs(P[i][0]-P[j][0])+Math.abs(P[i][1]-P[j][1]),f=ids(n).map(i=>d(i,n)),u=f.map(x=>x+10+rand(200)),l=f.map(x=>Math.max(0,x-10-rand(200))),a0=1;
 let up=new Map(),low=new Map(),key=(i,j)=>i<j?i+":"+j:j+":"+i,parse=s=>s.split(":").map(Number);
 for(let i=1;i<n;i++){let j=rand(i);up.set(key(i,j),d(i,j)+100+rand(100))}
 const list=m=>[...m].map(([key,w])=>parse(key).concat(w));
 let G=edges(n,list(up)),H=edges(n,list(low)),U=Array(n).fill(Infinity);prop(G,U,u.map((x,i)=>[i,x]),1,false);
 let seed=l.map((x,i)=>Math.max(0,x,...H[i].map(([j,w])=>w-U[j]))),L=Array(n).fill(0);prop(G,L,seed.map((x,i)=>[i,x]),-1,false);let T=new Tournament(U);
 function check(){let D=fw(n,list(up)),A=ids(n).map(i=>ids(n).map(j=>i===j?0:Math.max(a0,low.get(key(i,j))||0)));ass(D.every((r,i)=>r.every((x,j)=>A[i][j]<=d(i,j)&&d(i,j)<=x)),"true pair bounds");let C=explicit(D,A,l,u);for(let i=0;i<n;i++){let lo=Math.max(L[i],0,a0-T.excluding(i));ass(U[i]===C.U[i]&&lo===C.L[i]&&lo<=f[i]&&f[i]<=U[i],"exact refinement");stats.endpointChecks++}}
 check();stats.banks++;
 for(let t=0;t<steps;t++){
  let oldU=[...U],oldL=[...L],upChanged=[],lowChanged=[],upSeeds=[],lowerSeeds=new Set(),lChanged=new Set();
  for(let k=0;k<1+rand(3);k++){
   let type=rand(5),i=rand(n),j=rand(n-1);if(j>=i)j++;
   if(type===0||type===1){let s=key(i,j),w=up.get(s),v=w===undefined?d(i,j)+rand(100):d(i,j)+rand(w-d(i,j)+1);if(w===undefined||v<w){up.set(s,v);upChanged.push([i,j,v]);upSeeds.push([i,oldU[j]+v],[j,oldU[i]+v]);if(w===undefined)stats.upperInsert++;else stats.upperDecrease++;}}
   else if(type===2){let s=key(i,j),w=low.get(s)||0,v=Math.max(w,d(i,j)-rand(80));if(v>w){low.set(s,v);lowChanged.push([i,j,v]);if(!w)stats.lowerInsert++;else stats.lowerIncrease++;}}
   else if(type===3){let lo=f[i]-rand(f[i]-l[i]+1),hi=f[i]+rand(u[i]-f[i]+1);if(lo>l[i]){l[i]=lo;lChanged.add(i)}if(hi<u[i]){u[i]=hi;upSeeds.push([i,hi]);}stats.queryRefines++;}
   else{let cap=Math.min(...ids(n-1).map(i=>Math.min(...ids(n).slice(i+1).map(j=>d(i,j))))),v=a0+rand(cap-a0+1);if(v>a0){a0=v;stats.baselineIncreases++;}}
  }
  G=edges(n,list(up));H=edges(n,list(low));let p=prop(G,U,upSeeds,1,true);for(let j of p)T.update(j,U[j]);stats.upperChanged+=p.length;
  function raise(i,v){if(v>seed[i]){seed[i]=v;lowerSeeds.add(i);stats.seedIncreases++}}
  for(let i of lChanged)raise(i,l[i]);for(let j of p)for(let [i,w] of H[j]){stats.lowerMetadataScans++;raise(i,w-U[j])}
  for(let [i,j,w] of lowChanged){let v=low.get(key(i,j));raise(i,v-U[j]);raise(j,v-U[i]);stats.lowerMetadataScans+=2}
  let seeds=[...lowerSeeds].map(i=>[i,seed[i]]);
  for(let [i,j,w] of upChanged){let v=up.get(key(i,j));seeds.push([i,Math.max(0,oldL[j]-v)],[j,Math.max(0,oldL[i]-v)])}
  let q=prop(G,L,seeds,-1,true);stats.lowerChanged+=q.length;ass(p.length===U.filter((v,i)=>v<oldU[i]).length&&q.length===L.filter((v,i)=>v>oldL[i]).length,"affected exact");check();stats.steps++;
 }
}
for(let t=0;t<160;t++)bank(3+rand(6),18);
console.log(JSON.stringify({stats},null,2));
