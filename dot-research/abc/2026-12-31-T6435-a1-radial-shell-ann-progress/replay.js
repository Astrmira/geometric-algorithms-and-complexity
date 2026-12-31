function main(){
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denom");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},ad=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),su=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mu=(a,b)=>R(a[0]*b[0],a[1]*b[1]),dv=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{let s=a[0]*b[1]-b[0]*a[1];return s<0n?-1:s>0n?1:0},dot=(a,b)=>a.reduce((s,x,i)=>ad(s,mu(x,b[i])),R(0)),sub=(a,b)=>a.map((x,i)=>su(x,b[i])),add=(a,b)=>a.map((x,i)=>ad(x,b[i])),mul=(a,t)=>a.map(x=>mu(x,t)),d2=(a,b)=>dot(sub(a,b),sub(a,b)),cross=(a,b)=>su(mu(a[0],b[1]),mu(a[1],b[0])),v=p=>p.map(x=>R(x)),ZERO=[R(0),R(0)];
const stats={banks:0,rows:0,shells:0,certificates:0,apolloniusChecks:0,feasibilityChecks:0,arcsBefore:0,arcsAfter:0,queries:0,paths:0,badSteps:0,neighborChecks:0,asserts:0,lowerControls:0,lowerComparisons:0,bandChecks:0,bandArcs:0,fullScanArcs:0,bandBadSteps:0,bandEarlySinks:0};
const ass=(x,s)=>{stats.asserts++;if(!x)throw Error(s)};
function certified(U,S,alpha){
 stats.certificates++;const h=S.map(i=>dv(dot(U[i],U[i]),R(2))),feas=q=>{stats.feasibilityChecks++;return S.every((i,j)=>cmp(dot(q,U[i]),h[j])<=0)};
 let V=[];for(let a=0;a<S.length;a++)for(let b=a+1;b<S.length;b++){let u=U[S[a]],w=U[S[b]],D=cross(u,w);if(!D[0])continue;let q=[dv(su(mu(h[a],w[1]),mu(u[1],h[b])),D),dv(su(mu(u[0],h[b]),mu(h[a],w[0])),D)];if(feas(q))V.push(q)}
 for(let p of U){stats.apolloniusChecks++;let c=mul(p,dv(R(1),alpha)),rsq=mu(dot(p,p),dv(su(R(1),alpha),mu(alpha,alpha)));
  if(feas(c))return false;let min=null;for(let q of V){let d=d2(q,c);if(min===null||cmp(d,min)<0)min=d}
  for(let [a,i] of S.entries()){let u=U[i],q=sub(c,mul(u,dv(su(dot(c,u),h[a]),dot(u,u))));if(feas(q)){let d=d2(q,c);if(min===null||cmp(d,min)<0)min=d}}
  if(min===null)throw Error("missing projection");if(cmp(min,rsq)<0)return false
 }
 return true
}
function build(P,L2){
 let alpha=su(R(1),dv(R(1),L2)),alpha0=dv(alpha,R(2)),n=P.length,rows=[],minDelta=null,diam=R(0),arcB=0,arcA=0;
 for(let i=0;i<n;i++){stats.rows++;let U=P.map(p=>sub(p,P[i])),J=Array.from({length:n},(_,j)=>j).filter(j=>j!==i).map(j=>({j,r:dot(U[j],U[j])})).sort((a,b)=>cmp(a.r,b.r));
  ass(J.every(x=>x.r[0]>0n),"duplicate sites");if(minDelta===null||cmp(J[0].r,minDelta)<0)minDelta=J[0].r;if(cmp(J.at(-1).r,diam)>0)diam=J.at(-1).r;
  let groups=[],lo=J[0].r,hi=mu(lo,R(4)),g=[];
  for(let x of J){while(cmp(x.r,hi)>=0){if(g.length)groups.push(g),g=[];lo=hi;hi=mu(hi,R(4))}g.push(x.j)}if(g.length)groups.push(g);
  let row=[],shellFor=new Map(),shells=[];
  for(let A of groups){stats.shells++;let B=A.map(j=>U[j]),S=Array.from({length:A.length},(_,j)=>j);ass(certified(B,S,alpha0),"full shell not cert");
   for(let j of S.slice()){let T=S.filter(x=>x!==j);if(T.length&&certified(B,T,alpha0))S=T}
   ass(certified(B,S,alpha0),"bad emitted shell");
   for(let j of A)shellFor.set(j,shells.length);
   let labels=S.map(j=>A[j]);shells.push({A,labels,minR:dot(U[A[0]],U[A[0]]),maxR:dot(U[A.at(-1)],U[A.at(-1)])});row.push(...labels);
   arcB+=A.length;arcA+=labels.length
  }
  rows.push({row,shellFor,shells})
 }
 stats.arcsBefore+=arcB;stats.arcsAfter+=arcA;
 return {rows,alpha0,minDelta,diam,arcB,arcA}
}
// Exact radial query band: [d(1−1/λ),d(1+1/λ)].
function band(T,D,L2){
 if(!D[0])return [];
 const within=X=>{const Z=ad(dv(X,D),su(R(1),dv(R(1),L2)));return cmp(mu(Z,Z),mu(R(4),dv(X,D)))<=0};
 return T.filter(s=>{stats.bandChecks++;return (cmp(s.minR,D)<=0||within(s.minR))&&(cmp(s.maxR,D)>=0||within(s.maxR));}).flatMap(s=>s.labels)
}
function check(P,L2,Qbank){
 let B=build(P,L2),n=P.length,maxSteps=0,localBad=0,exactStops=0;
 for(let q of Qbank){stats.queries++;let D=P.map(p=>d2(p,q)),r2=D.reduce((a,b)=>cmp(a,b)<=0?a:b),p=D.findIndex(d=>cmp(d,r2)===0);
  for(let start=0;start<n;start++){
   stats.paths++;let i=start,steps=0,seen=new Set;
   let init=band(B.rows[i].shells,D[i],L2);if(!init.some(j=>cmp(D[j],D[i])<0)){stats.bandEarlySinks++;ass(cmp(D[i],mu(L2,r2))<=0,"band false sink")}
   while(cmp(D[i],mu(L2,r2))>0){
    stats.badSteps++;localBad++;steps++;ass(!seen.has(i),"cycle");seen.add(i);
    let G=su(D[i],r2),L=dot(sub(P[p],P[i]),sub(P[p],P[i])),rho=dv(G,L),a=dv(R(1),ad(R(1),dv(rho,R(2)))),qp=add(P[i],mul(sub(q,P[i]),a)),src=d2(qp,P[i]),pr=d2(qp,P[p]),L02=dv(R(1),su(R(1),B.alpha0)),J=B.rows[i].shells[B.rows[i].shellFor.get(p)].labels;
    ass(cmp(src,mu(L02,pr))>0,"rescaled query not bad");
    let witness=J.find(j=>cmp(d2(qp,P[j]),src)<0);ass(witness!==undefined,"no rescaled witness");
    let bound=mu(R(1,8),G);ass(cmp(su(D[i],D[witness]),bound)>0,"shell improvement failed");
    let scan=band(B.rows[i].shells,D[i],L2);stats.bandBadSteps++;stats.bandArcs+=scan.length;stats.fullScanArcs+=B.rows[i].row.length;ass(scan.includes(witness),"bad shell escaped band");let j=scan.reduce((j,k)=>{stats.neighborChecks++;return cmp(D[j],D[k])<=0?j:k});
    ass(cmp(su(D[i],D[j]),bound)>0,"greedy fails contraction");
    ass(cmp(su(D[j],r2),mu(R(7,8),G))<0,"excess did not shrink");i=j;if(steps>n)throw Error("step cap")
   }
   if(!r2[0]){ass(D[i][0]===0n,"zero-rank query missed");exactStops++}
   maxSteps=Math.max(maxSteps,steps)
  }
 }
 stats.banks++;return {n,L2:L2.map(String),queries:Qbank.length,arcsBefore:B.arcB,arcsAfter:B.arcA,maxDeg:Math.max(...B.rows.map(x=>x.row.length)),shells:B.rows.map(x=>x.shells.length),minDelta:B.minDelta.map(String),diam:B.diam.map(String),maxSteps,localBad,exactStops,selected:B.rows.map(x=>x.row)}
}
let raw=[
 {P:[[0,0],[1,0],[2,0],[4,0],[8,0],[16,0],[32,0],[-1,0],[-8,0]],L:[101,100]},
 {P:[[0,0],[1,0],[2,1],[3,4],[10,0],[10,1],[100,0],[101,2],[-20,4],[-3,-2],[0,10],[10,10]],L:[9,8]},
 {P:[[0,0],[65,0],[63,16],[33,56],[0,65],[-33,56],[-63,16],[-65,0],[-63,-16],[-33,-56],[0,-65],[33,-56],[63,-16],[1,0]],L:[2,1]},
 {P:[[0,0],[1,0],[3,0],[6,0],[7,1],[14,0],[29,1],[64,0],[130,3]],L:[1000001,1000000]}
];
let seed=197384,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Number(seed%101)-50};
for(let k=0;k<3;k++){let P=[[0,0]];while(P.length<10+k*2){let v=[rand(),rand()];if(!P.some(p=>p[0]===v[0]&&p[1]===v[1]))P.push(v)}raw.push({P,L:[[4,1],[9,8],[101,100]][k]})}
let banks=[];
for(let [b,S] of raw.entries()){
 let P=S.P.map(v),Q=P.slice();
 for(let p of P){Q.push(add(p,[R(1,100),R(-1,100)]))}
 for(let i=0;i<P.length;i++)for(let j=0;j<P.length;j++)if(i!==j&&(i*13+j)%4===0){let t=[R(501,1000),R(3,5),R(6,5),R(10)][(i+j)%4];Q.push(add(P[i],mul(sub(P[j],P[i]),t)))}
 for(let j=0;j<12;j++)Q.push([R(rand(),3),R(rand(),3)]);
 Q.push([R(10000),R(-10000)],[R(1000000),R(0)]);
 banks.push(check(P,R(...S.L),Q))
}
// Multiplicative lower: each scale and direction gives an individually mandatory neighbor.
const lower=[];
for(let m of [4,8,16])for(let layers of [2,3,4]){
 let epsilon=R(1,BigInt(m*m)),lambda=ad(R(1),epsilon),lamP=ad(R(1),mu(R(2),epsilon)),t=dv(lamP,ad(R(1),lamP)),gamma=R(1,8),K=BigInt(64*m*m),directions=[];
 for(let j=-Math.floor(m/2);j<=Math.floor(m/2);j++){let s=R(j,m),ss=mu(s,s),D=ad(R(1),ss);directions.push([dv(su(R(1),ss),D),dv(mu(R(2),s),D)])}
 let P=[];for(let j=0;j<layers;j++)for(let u of directions)P.push(mul(u,R(K**BigInt(j))));
 for(let [i,p] of P.entries()){
  let q=mul(p,t),d=dot(q,q),r=d2(q,p),G=su(d,r);ass(cmp(d,mu(mu(lambda,lambda),r))>0,"lower query not bad");
  for(let [j,x] of P.entries())if(i!==j){stats.lowerComparisons++;ass(cmp(su(d,d2(q,x)),mu(gamma,G))<0,"foreign label can meet progress")}
 }
 stats.lowerControls++;lower.push({m,layers,K:String(K),aspect:String(K**BigInt(layers-1)),directions:directions.length,mandatory:P.length,lambda:lambda.map(String),gamma:gamma.map(String)})
}
return {stats,banks,lower}
}
console.log(JSON.stringify(main(),null,2));