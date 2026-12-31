function main(){
let stats={asserts:0,metricBanks:0,stockTriangleChecks:0,allCompletions:0,intervalFamilies:0,feasibleFamilies:0,infeasibleFamilies:0,coordinateExtrema:0,extremizerChecks:0,readUpdateChecks:0,certificateSubsets:0,certificateCompletionTrials:0,coverRequirementChecks:0,greedyAdversaryReads:0,oneReadCertChecks:0,doublingBallChecks:0};
const ass=(p,m)=>{stats.asserts++;if(!p)throw Error(m)};
function closure(D,l,u){
 let n=l.length,U=l.map((_,i)=>Math.min(...u.map((v,j)=>v+D[i][j]))),L=l.map((_,i)=>Math.max(0,...l.map((v,j)=>v-D[i][j]),...u.map((v,j)=>D[i][j]-v)));
 let possible=U.every((v,i)=>v>=l[i]&&v>=0&&v<=u[i]&&U.every((w,j)=>v+w>=D[i][j]&&Math.abs(v-w)<=D[i][j]));
 return{L,U,possible}
}
function metric(D){for(let i=0;i<D.length;i++)for(let j=0;j<D.length;j++)for(let k=0;k<D.length;k++){ass(D[i][j]===D[j][i]&&(D[i][j]===0)===(i===j)&&D[i][j]<=D[i][k]+D[k][j],"bad stock metric");stats.stockTriangleChecks++}}
function valid(D,l,u,f){return f.every((v,i)=>l[i]<=v&&v<=u[i]&&v>=0&&f.every((w,j)=>Math.abs(v-w)<=D[i][j]&&D[i][j]<=v+w))}
function enumVec(n,M,cb){let a=Array(n);function go(i){if(i===n){cb(a.slice());return}for(let x=0;x<=M;x++){a[i]=x;go(i+1)}}go(0)}
function key(a,b,i,j){return a-b||i-j}
function winners(f,k){return f.map((_,i)=>i).sort((i,j)=>key(f[i],f[j],i,j)).slice(0,k)}
function same(f,g,k){let a=winners(f,k),b=winners(g,k);return a.every((v,i)=>v===b[i]&&f[v]===g[v])}
let seed=123456789,rand=()=>seed=(Math.imul(seed,1664525)+1013904223)>>>0;
function bank(name,D,M,all){
 metric(D);let n=D.length,ps=[];enumVec(n,M,f=>{if(valid(D,Array(n).fill(0),Array(n).fill(M),f))ps.push(f)});stats.allCompletions+=ps.length;
 let I=[];for(let l=0;l<=M;l++)for(let u=l;u<=M;u++)I.push([l,u]);let fam=0,feas=0,infeas=0,certs=0,updates=0,ext=0;
 function run(l,u){
  fam++;stats.intervalFamilies++;let C=closure(D,l,u),P=ps.filter(f=>f.every((v,i)=>l[i]<=v&&v<=u[i]));
  ass(C.possible===(P.length>0),"feasibility not exact");
  if(!P.length){infeas++;stats.infeasibleFamilies++;return}
  feas++;stats.feasibleFamilies++;
  ass(valid(D,l,u,C.U),"upper vector not feasible");
  for(let i=0;i<n;i++){let lo=Math.min(...P.map(f=>f[i])),hi=Math.max(...P.map(f=>f[i]));ass(lo===C.L[i]&&hi===C.U[i],"coordinate extrema differ");stats.coordinateExtrema++;
   let V=C.U.map((v,j)=>Math.min(v,C.L[i]+D[i][j]));ass(V[i]===C.L[i]&&valid(D,l,u,V),"lower attained vector invalid");stats.extremizerChecks++;ext++
  }
  if(fam%7===0||all&&n===3&&fam%3===0){
   let f=P[rand()%P.length];
   for(let a=0;a<n;a++){let l1=l.slice(),u1=u.slice();l1[a]=u1[a]=f[a];let Q=closure(D,l1,u1),actual=P.filter(g=>g[a]===f[a]);ass(Q.possible,"read eliminated truth");
    for(let i=0;i<n;i++){ass(Q.L[i]===Math.max(C.L[i],Math.abs(f[a]-D[i][a]))&&Q.U[i]===Math.min(C.U[i],f[a]+D[i][a]),"direct closure update wrong");
     ass(Q.L[i]===Math.min(...actual.map(g=>g[i]))&&Q.U[i]===Math.max(...actual.map(g=>g[i])),"updated closure not actual extrema");stats.readUpdateChecks++;updates++}
   }
   for(let k=1;k<=n;k++){let W=winners(f,k),set=new Set(W),t=W.at(-1),requirements=[];
    for(let i=0;i<n;i++){
     if(set.has(i)){if(C.L[i]!==f[i])requirements.push({i,type:0});if(C.U[i]!==f[i])requirements.push({i,type:1})}
     else if(key(C.L[i],f[t],i,t)<0)requirements.push({i,type:2})
    }
    for(let mask=0;mask<(1<<n);mask++){
      let obs=[];for(let i=0;i<n;i++)if(mask&(1<<i))obs.push(i);
      let l1=l.slice(),u1=u.slice();for(let a of obs)l1[a]=u1[a]=f[a];
      let Z=closure(D,l1,u1),P1=P.filter(g=>obs.every(a=>g[a]===f[a])),brute=P1.every(g=>same(f,g,k));stats.certificateCompletionTrials+=P1.length;
      let pred=W.every(i=>Z.L[i]===f[i]&&Z.U[i]===f[i])&&f.every((_,i)=>set.has(i)||key(Z.L[i],f[t],i,t)>=0);
      ass(brute===pred,"metric exact certificate criterion");stats.certificateSubsets++;certs++;
      let cover=requirements.every(r=>obs.some(a=>r.type===0?Math.abs(f[a]-D[r.i][a])===f[r.i]:r.type===1?f[a]+D[r.i][a]===f[r.i]:key(Math.abs(f[a]-D[r.i][a]),f[t],r.i,t)>=0));
      ass(cover===pred,"metric cover characterization");stats.coverRequirementChecks++
    }
   }
  }
 }
 if(all){let L=Array(n),U=Array(n);function go(i){if(i===n){run(L.slice(),U.slice());return}for(let [l,u] of I){L[i]=l;U[i]=u;go(i+1)}}go(0)}
 else for(let t=0;t<3500;t++){let L=[],U=[];for(let i=0;i<n;i++){let [l,u]=I[rand()%I.length];L.push(l);U.push(u)}run(L,U)}
 stats.metricBanks++;return{name,n,M,all,completions:ps.length,families:fam,feasible:feas,infeasible:infeas,extremizerChecks:ext,readUpdateChecks:updates,certificates:certs}
}
let line=a=>a.map(x=>a.map(y=>Math.abs(x-y))),banks=[
 bank("unit-line-3",line([0,1,2]),5,true),
 bank("spread-line-3",line([0,1,4]),6,true),
 bank("equilateral-3",[[0,2,2],[2,0,2],[2,2,0]],5,true),
 bank("weighted-tree-4",[[0,2,3,5],[2,0,5,7],[3,5,0,2],[5,7,2,0]],8,false),
 bank("cycle-4",[[0,1,2,1],[1,0,1,2],[2,1,0,1],[1,2,1,0]],5,false)
];
let adversaries=[];
for(let n of [2,4,8,16,32,64]){
 let H=Array.from({length:n},(_,i)=>i===n-1?0n:2n**BigInt(n-2-i)),diam=H[0],f=H,stock=H.map((a,i)=>H.map((b,j)=>i===j?0n:a>b?a:b));
 // Genuine closed data balls at every change scale; either singleton
 // or one height prefix. A radius-R/2 cover uses center q and at most
 // one higher power-of-two singleton.
 let radii=[...H.filter(z=>z>0n),...H.filter(z=>z>0n).map(z=>z/2n),1n];
 for(let i=0;i<n;i++)for(let R of radii){let ball=H.map((_,j)=>j).filter(j=>stock[i][j]<=R);
  let centers=ball.length===1?ball:[n-1,...ball.filter(j=>2n*H[j]>R)];
  ass(centers.length<=2&&ball.every(j=>centers.some(c=>2n*stock[c][j]<=R)),"bounded doubling control");stats.doublingBallChecks++}
 let L=Array(n).fill(0n),U=Array(n).fill(diam),reads=[];
 function read(a,L,U){for(let i=0;i<n;i++){let d=stock[i][a],t=f[a]-d,v=t<0n?-t:t;if(v>L[i])L[i]=v;if(f[a]+d<U[i])U[i]=f[a]+d}}
 for(let j=0;j<n;j++){
  let unresolved=H.map((_,i)=>i).filter(i=>L[i]!==U[i]).sort((a,b)=>L[a]<L[b]?-1:L[a]>L[b]?1:a-b);
  ass(unresolved.length&&unresolved[0]===j&&L[j]===0n,"metric optimistic order not bad");read(j,L,U);reads.push(j);stats.greedyAdversaryReads++
 }
 ass(L.every((x,i)=>x===f[i]&&U[i]===f[i]),"all scores not forced");
 let LB=Array(n).fill(0n),UB=Array(n).fill(diam);read(n-1,LB,UB);for(let i=0;i<n;i++){ass(LB[i]===f[i]&&UB[i]===f[i],"one zero read not all scores");stats.oneReadCertChecks++}
 adversaries.push({n,greedyReads:reads.length,optimalCertificateReads:1,diameter:String(diam)})
}
return{stats,banks,adversaries}
}
console.log(JSON.stringify(main(),null,2));