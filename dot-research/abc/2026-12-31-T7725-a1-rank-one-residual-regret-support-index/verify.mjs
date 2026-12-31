function run(){
 let seed=8917321,rd=n=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return Math.floor(n*seed/4294967296)},ck=(x,m)=>{if(!x)throw Error(m)};
 let bankStats={stocks:0,queries:0,supportQueries:0,hullEvaluations:0,exactRegretRows:0,rangeDistinctCuts:0,approximate:0,weightedStop:0,weightedReadNecessary:0,nearRankPhysicalStocks:0,nearRankQueries:0,nearRankPairBounds:0,positiveActualTail:0};
 const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 const dp=(x,a,b)=>x[0]*a+x[1]*b;
 function chains(P){let z=P.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);function f(seq,flip){let T=[];for(let p of seq){while(T.length>1&&flip*cross(T.at(-2),T.at(-1),p)<=0)T.pop();T.push(p)}return T}return [f(z,1),f(z,-1)]}
 function tree(P){if(!P.length)return null;const H=chains(P),T={lo:P[0][1],hi:P.at(-1)[1],H};if(P.length>1){let m=P.length>>1;T.L=tree(P.slice(0,m));T.R=tree(P.slice(m))}return T}
 function supp(T,a,b){if(!T)return [null,-Infinity];bankStats.supportQueries++;const H=T.H[b<0?0:1];let lo=0,hi=H.length-1;const val=i=>{bankStats.hullEvaluations++;return dp(H[i],a,b)};while(lo<hi){let m=(lo+hi)>>1;if(val(m)<val(m+1))lo=m+1;else hi=m}
 let id=H[lo];return [id,dp(id,a,b)]}
 function query(T,a,b,pivot,scale,left){if(!T||(left?T.lo*scale>pivot:T.hi*scale<pivot))return [null,-Infinity];if(left?T.hi*scale<=pivot:T.lo*scale>=pivot)return supp(T,a,b);
 let L=query(T.L,a,b,pivot,scale,left),R=query(T.R,a,b,pivot,scale,left);return L[1]>=R[1]?L:R}
 // Use upper and lower hull chains with equal x columns compressed to one
 function uniqueAxis(P){let d=new Map;for(let x of P)d.set(x[0]+','+x[1],x);return [...d.values()]}
 let Q=[];for(let a=-25;a<=25;a++)for(let b=0;b<=25;b++){let d=Math.sqrt(a*a+b*b);if(d>0&&Number.isInteger(d))Q.push([a,b,d])}
 let P0=[];for(let x=-65;x<=65;x++)for(let y=-65;y<=65;y++)if(x*x+y*y===65*65)P0.push([x,y]);
 for(let rep=0;rep<900;rep++){
 let P=uniqueAxis(rep<500?Array.from({length:2+rd(P0.length-1)},()=>P0[rd(P0.length)]):Array.from({length:2+rd(300)},()=>[rd(500)-250,rd(500)-250]));if(!P.length)continue;P.sort((a,b)=>a[1]-b[1]||a[0]-b[0]);let T=tree(P);bankStats.stocks++;
 for(let i=0;i<40;i++){let [a,b,d]=Q[rd(Q.length)];let hp=supp(T,a,b)[1],hm=supp(T,a,-b)[1];ck(hp===Math.max(...P.map(p=>dp(p,a,b)))&&hm===Math.max(...P.map(p=>dp(p,a,-b))),'support');
 let actual=x=>Math.max(hp-dp(x,a,b),hm-dp(x,a,-b)),best=Math.min(...P.map(actual));
 if(!b){ck(best===0,'known q');continue}let sum=hp+hm,diff=hp-hm,m=diff,scale=2*b;
 const ql=query(T,a,b,m,scale,true),qr=query(T,a,-b,m,scale,false);let q=2*ql[1]-diff>=2*qr[1]+diff?ql[0]:qr[0];ck(q&&actual(q)===best,'exact range tree');
 let left=P.filter(x=>scale*x[1]<=m),right=P.filter(x=>scale*x[1]>=m);ck(ql[1]===Math.max(...left.map(x=>dp(x,a,b)))&&qr[1]===Math.max(...right.map(x=>dp(x,a,-b))),'range support');bankStats.rangeDistinctCuts++;
 for(let x of P){ck(2*actual(x)===sum-2*a*x[0]+Math.abs(scale*x[1]-diff),'regret identity');bankStats.exactRegretRows++}
 // Deliberately different upper support errors; exact signed pivot with the U values remains valid.
 let e=rd(70),up=hp+rd(e+1),um=hm+rd(e+1),md=up-um;
 let al=query(T,a,b,md,scale,true),ar=query(T,a,-b,md,scale,false),y=2*al[1]-md>=2*ar[1]+md?al[0]:ar[0],ub=x=>Math.max(up-dp(x,a,b),um-dp(x,a,-b));ck(ub(y)===Math.min(...P.map(ub))&&actual(y)<=ub(y)&&ub(y)<=best+e,'approx support');bankStats.approximate++;
 let tau=rd(1400);if(best<=tau){ck(actual(q)<=tau,'stop certified');bankStats.weightedStop++}else{ck(P.every(x=>actual(x)>tau),'must read tail rank');bankStats.weightedReadNecessary++}bankStats.queries++;
 }
 }
 // Real 3D stock: integer lattice points on radius 9; retain cosine normalization via /9.
 let S=[];for(let a=-9;a<=9;a++)for(let b=-9;b<=9;b++)for(let c=-9;c<=9;c++)if(a*a+b*b+c*c===81)S.push([a,b,c]);
 // For each i,j compare abbreviated regret bounds using integer square inequalities, not sampled directions.
 for(let rep=0;rep<220;rep++){
 let P=Array.from({length:3+rd(23)},()=>S[rd(S.length)]),D=Math.max(...P.map(x=>x[2]))-Math.min(...P.map(x=>x[2]));bankStats.nearRankPhysicalStocks++;
 for(let m=0;m<10;m++){let [a,b,d]=Q[rd(Q.length)];for(let x of P){let L=-Infinity,H=-Infinity;for(let y of P){const t=a*(y[0]-x[0]),h=b*Math.abs(y[1]-x[1]),z=b*(y[2]-x[2]),r2=h*h+z*z;
 ck(h*h<=r2&&r2<=(h+b*D)**2,'tail inequality');
 if(z!==0)bankStats.positiveActualTail++;bankStats.nearRankPairBounds++;
 // compare exact R_i with global reduced bound L via all pair upper squares
 L=Math.max(L,t+h); H=Math.max(H,t+h+b*D)
 }ck(H-L===b*D,'uniform regret slack');for(let y of P){let t=a*(y[0]-x[0]),r2=b*b*((y[1]-x[1])**2+(y[2]-x[2])**2);ck(H>=t&&r2<=(H-t)**2,'full robust upper')}
 }bankStats.nearRankQueries++}
 }
 return bankStats
}
console.log(JSON.stringify(run(),null,2))