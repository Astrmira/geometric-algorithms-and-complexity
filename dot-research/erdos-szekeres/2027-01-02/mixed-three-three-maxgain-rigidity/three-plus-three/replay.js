
const assert=(v,m="assert")=>{if(!v)throw Error(m)},check=assert;
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],cross=(a,b)=>a[0]*b[1]-a[1]*b[0],cmpSlope=(a,b)=>cross(a,b)>0n?-1:cross(a,b)<0n?1:0,cmp=cmpSlope;
let rseed=0x7be119;function rand(m){rseed^=rseed<<13;rseed^=rseed>>>17;rseed^=rseed<<5;rseed>>>=0;return rseed%m;}
function binom(a,b){if(a<b||b<0)return 0;let r=1;for(let i=1;i<=b;i++)r=r*(a-i+1)/i;return Math.round(r);}
function events(P,l,h){
 let n=P.length,E=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  assert(P[i][0]<P[j][0]);
  for(let k=j+1;k<n;k++)assert(cross(sub(P[j],P[i]),sub(P[k],P[i]))!==0n);
  let e=sub(P[j],P[i]);assert(cmpSlope(e,l)!==0&&cmpSlope(e,h)!==0);let s=cmpSlope(e,l)<0?0:cmpSlope(e,h)>0?2:1;E.push({i,j,e,s});
 }
 E.sort((a,b)=>cmpSlope(a.e,b.e));
 const S=Array.from({length:6},(_,s)=>E.filter(q=>q.s===s%3).map(q=>s<3?[q.i,q.j]:[q.j,q.i]));
 return {E,S};
}
function ranks(P,S){
 function scan(start,len){
  let D=Array(P.length).fill(0),T=Array.from({length:P.length},()=>[]);
  for(let k=0;k<len;k++)for(let[i,j]of S[(start+k)%6])if(D[j]<D[i]+1){D[j]=D[i]+1;T[j]=T[i].concat([[i,j,(start+k)%6]])}
  let m=Math.max(...D);return{rank:m,path:T[D.indexOf(m)]};
 }
 return[scan(0,3),scan(2,3),scan(4,3),scan(0,1),scan(2,1),scan(4,1)]
}


function construct(b,mode){
 let M=1000000n,P=[[0n,0n],[1000n,-10n]],meta=["U0","U1"],V=[[0,0],[1,0],[2,1],[4,-10],[5,-10],[6,-11]];
 for(let i=0;i<6;i++){let[x,y]=V[i].map(BigInt);P.push([10n*M+1000n*x,10n*M+y-50n*x]);meta.push("V"+i);}
 P.push([11n*M,-M]);meta.push("p");
 let r=mode==="sparse"?b-1:b-3,W=[[0,0],[1,1],[2,4],[3,9],...V.map(([x,y])=>[x+10,y-100])];
 for(let i=1;i<=r;i++){
  let B=mode==="sparse"?[[0,0]]:i===r&&mode==="equality"?W:V;
  for(let j=0;j<B.length;j++){let[x,y]=B[j].map(BigInt);P.push([M*1000n*8n**BigInt(i)+1000n*x,M*BigInt(20+i)+y-50n*x]);meta.push("C"+i+":"+j);}
 }
 return{P,meta,r,L:[1n,-1n],H:[1n,0n]};
}
function compute(P,l,h,b,pre=null){
 let n=P.length,{E,S}=pre||events(P,l,h),rr=ranks(P,S).map(q=>q.rank),make=()=>Array.from({length:n},(_,u)=>Array.from({length:n},(_,v)=>u===v?0:-99999));
 let U=make(),D=make(),LM=make(),MC=make(),H=make(),HC=make(),alpha=Array(n).fill(0),beta=alpha.slice(),Lout=alpha.slice(),Hin=alpha.slice();
 function relax(A,i,j){for(let u=0;u<=i;u++)if(A[u][i]>=0)A[u][j]=Math.max(A[u][j],A[u][i]+1);}
 for(let {i,j,s}of E){relax(U,i,j);if(s>0)beta[i]=Math.max(beta[i],beta[j]+1);if(s===2)Hin[j]=1;}
 for(let {i,j,s}of E.slice().reverse()){relax(D,i,j);if(s<2){relax(LM,i,j);alpha[j]=Math.max(alpha[j],alpha[i]+1);}if(s===0)Lout[i]=Math.max(Lout[i],Lout[j]+1);if(s===1)relax(MC,i,j);if(s===2)relax(HC,i,j);}
 let HEs=E.filter(e=>e.s===2).sort((a,b)=>a.i-b.i||a.j-b.j);for(let{i,j}of HEs)relax(H,i,j);assert(String(H)===String(HC));
 let C=0,pairs=[],sources=new Set(),targets=new Set(),K=b+2;
 for(let u=0;u<n;u++)for(let z=u+1;z<n;z++)C=Math.max(C,U[u][z]+D[u][z]);
 for(let u=0;u<n;u++)for(let w=u;w<n;w++)if(H[u][w]>=0){
  let q=-99999;for(let z=w;z<n;z++)if(U[u][z]>=0&&LM[w][z]>=0)q=Math.max(q,U[u][z]+LM[w][z]);
  if(H[u][w]+q===K){pairs.push([u,w,"max"]);sources.add(u);targets.add(w);}
  if(H[u][w]+Math.max(...MC[w])+Lout[u]===b){pairs.push([u,w,"rank"]);sources.add(u);targets.add(w);}
 }
 assert(Math.max(...beta.map((v,j)=>v+Lout[j]))===rr[2]&&Math.max(...alpha.map((v,j)=>v+Hin[j]))===rr[1]);
 return{rr,C,H,U,D,LM,MC,Lout,Hin,alpha,beta,pairs,sources:[...sources],targets:[...targets]};
}

function hybrid(b){
 let Q=construct(b,"equality"),r=Q.r,M=1000000n,D=10n**15n*8n**BigInt(b),P=[],meta=[];
 for(let j=0;j<Q.P.length;j++)if(!Q.meta[j].startsWith("C"+r+":")){P.push(Q.P[j].map(x=>x*(D/M)));meta.push(Q.meta[j]);}
 let V=[[0,0],[1,0],[2,1],[4,-10],[5,-10],[6,-11]].map(([x,y])=>[x,1000*(y-50*x)]),W=[...V,[10,10000],[1000,-400000],[1001,-400405],[1002,-400809]];
 for(let i=0;i<W.length;i++){let[x,y]=W[i].map(BigInt);P.push([D*1000n*8n**BigInt(r)+x*(D/M),D*BigInt(20+r)+y]);meta.push("T"+i);}
 return{P,meta,L:Q.L,H:Q.H};
}


function phaseStock(m){
 let B=8n,L=8*m+60,centers=[];
 const add=(name,r,s,type,k)=>centers.push({name,r:10+r,s:10+s,type,k});
 add("X",-6,-1,"single",1);add("Btop",-4,7,"single",1);add("XA",2,5,"deepcup",3);
 for(let i=0;i<=m;i++){add("A"+i,4*i+6,4*i+6,i===m?"endCup":i===0?"A0mid":"cap",i===0?2:i===m-1?1:3);add("B"+i,4*i,4*i+8,i===m?"terminal":i===0?"Lcap":"cup",3);}
 let P=centers.map(q=>({...q,p:[B**BigInt(q.r),-(B**BigInt(L-q.s))]}));let Z=1n+P.flatMap(q=>q.p).reduce((x,y)=>x>(y<0n?-y:y)?x:(y<0n?-y:y)),S=100n*Z,Q=10000n*Z**3n,local=[];let pa=P.find(q=>q.name==="A0").p,pb=P.find(q=>q.name==="B0").p,pc=P.find(q=>q.name==="B1").p,e=sub(pa,pc),f=sub(pa,pb),ym=(e[1]*f[0]+f[1]*e[0])*Q/(2n*e[0]*f[0]);
 for(let q of P){
   let v=[];
   for(let j=0;j<q.k;j++){let k=BigInt(j),y=-16n*k+(q.type==="cap"?-1n:1n)*k*k;
     if(q.type==="A0mid")y=ym*k;if(q.type==="deepcup")y=-S*Q*k+k*k;if(q.type==="Lcap")y=-3n*S*Q*k-k*k;
     if(q.type==="terminal")y=j===0?0n:j===1?-S*Q:-5n*S*Q;if(q.type==="endCup")y=j===0?0n:j===1?-4n*S*Q:-4n*S*Q-16n;
     v.push([Q*k,y]);}
   local.push(v);
 }
 let M=1n+local.flat(2).reduce((x,y)=>x>(y<0n?-y:y)?x:(y<0n?-y:y)),C=1000000n*(Z+1n)**6n*(M+1n)**2n*(S+1n)**2n;
 let Y=[];for(let i=0;i<P.length;i++)for(let j=0;j<local[i].length;j++)Y.push({p:P[i].p.map((x,u)=>C*x+local[i][j][u]),name:P[i].name+":"+j});
 Y.sort((a,b)=>a.p[0]<b.p[0]?-1:1);
 return{A:3,a:3,b:m+3,d:2,P:Y.map(v=>v.p.map(String)),l:["1",String(-2n*S)],h:["1","0"],meta:Y.map(v=>v.name),m};
}


const dot=(a,b)=>a[0]*b[0]+a[1]*b[1];function rays(K){let U=[];for(let s=0;s<K;s++)U.push([BigInt(K-2*s),1n]);return U.concat(U.map(u=>u.map(x=>-x)));}
function canonicalLarge(b,shuffle=true){
 let A=3,a=3,d=2,K=b+2,s0=(K-A)&1,dl=A+a-2,dr=A+b-2,sL=(s0+dl)%(2*K),sR=(s0-dr+2*K)%(2*K),I=[s0,sL,sR],R=[A,a,b],C=[];
 for(let s=0;s<2*K;s++)C.push(Array.from({length:K},(_,i)=>Number((i>=s%K)!==(s>=K))));
 const dist=(v,w)=>v.reduce((z,x,i)=>z+Number(x!==w[i]),0),W=[];
 function rec(pos,rem,w){if(!rem){if(w.reduce((a,b)=>a+b,0)%2===0&&I.every((i,j)=>dist(w,C[i])<=R[j]))W.push(w.slice());return;}for(let j=pos;j<=K-rem;j++){w[j]^=1;rec(j+1,rem-1,w);w[j]^=1;}}
 for(let t=0;t<=A;t++)rec(0,t,C[s0].slice());assert(W.length===6*b-5);
 let U=rays(K),X=W.map(w=>Array.from({length:K},(_,i)=>(dist(w,C[i])+i-K)/2)),T=[];
 for(let s=0;s<K;s++){let lo=Math.min(...X.map(x=>x[s])),hi=Math.max(...X.map(x=>x[s])),m=hi-lo;for(let k=1;k<=m;k++)T.push({s,j:lo+k,v:U[s].map((u,t)=>BigInt(m+1-k)*u+BigInt(k)*U[s+1][t])});}
 if(shuffle)for(let i=T.length-1;i>0;i--){let j=rand(i+1);[T[i],T[j]]=[T[j],T[i]];}let H=T.flatMap(t=>t.v).concat(U.flat()).map(x=>x<0n?-x:x).reduce((a,b)=>a>b?a:b)+1n,B=10n*H*H;
 let p=1n;for(let t of T){t.w=t.v.map(x=>p*x);p*=B;}
 let P=X.map(x=>{let p=[0n,0n];for(let t of T)if(x[t.s]>=t.j)p=p.map((q,j)=>q+t.w[j]);return p;});
 let u0=U[s0],B0=P.map(p=>[cross(p,u0),dot(p,u0)]).sort((a,b)=>a[0]<b[0]?-1:1),uL=[cross(U[sL],u0),dot(U[sL],u0)],uR=[cross(U[sR],u0),dot(U[sR],u0)];if(uL[0]>0n){[uL,uR]=[uR,uL];[a,b]=[b,a]}
 let l=uR,h=uL.map(x=>-x);return{A,a,b,K,d,original:B0.length,P:B0.map(p=>p.map(String)),l:l.map(String),h:h.map(String)};
}

function setupGeneral(Q){let P=Q.P.map(p=>p.map(BigInt)),l=Q.l.map(BigInt),h=Q.h.map(BigInt),b=Q.b,ev=events(P,l,h),D=compute(P,l,h,b,ev);return{Q,P,l,h,b,ev,D,n:P.length};}

function actualCritical(F){let {D,n}=F,V=new Set(),E=new Map(),forced1=new Set(),forced0=new Set(),paths=0;for(let[u,w,k]of D.pairs){let h=D.H[u][w];assert(h>=0);forced1.add(2*w);forced0.add(2*u+1);
 for(let v=0;v<n;v++)if(D.H[u][v]>=0&&D.H[v][w]>=0&&D.H[u][v]+D.H[v][w]===h)V.add(v);
 for(let e of F.ev.E)if(e.s===2&&D.H[u][e.i]>=0&&D.H[e.j][w]>=0&&D.H[u][e.i]+1+D.H[e.j][w]===h){E.set(e.i+","+e.j,[e.i,e.j]);paths++;}}
 return{V:[...V].sort((a,b)=>a-b),E:[...E.values()],forced1,forced0,paths};
}
function convexDual(F,K,allowed,weights=null,anti=false){let{D,n}=F,{V,E,forced1,forced0}=K,ss=2*n,tt=ss+1,g=Array.from({length:tt+1},()=>[]),w=v=>weights?weights[v]:1,total=V.reduce((s,v)=>s+(allowed(v)?w(v):0),0),INF=total+1,arcs=[];
 function arc(u,v,c,kind){let a={v,c,orig:c,r:g[v].length,kind,u},b={v:u,c:0,orig:0,r:g[u].length,kind:"residual",u:v};g[u].push(a);g[v].push(b);arcs.push(a);}
 for(let v of V){arc(2*v+1,2*v,INF,"local");arc(2*v,2*v+1,allowed(v)?w(v):INF,allowed(v)?"paid":"forbidden");}
 for(let p of V)for(let q of V)if(D.H[p][q]>=1){if(anti)arc(2*p,2*q+1,INF,"H");else{arc(2*p,2*q,INF,"H-a");arc(2*p+1,2*q+1,INF,"H-b");}}
 for(let[p,q]of E)arc(2*q+1,2*p,INF,"critical-back");for(let v of forced1)arc(ss,v,INF,"true");for(let v of forced0)arc(v,tt,INF,"false");
 // First find any hard-only contradiction. No paid arc may be used.
 let T0=new Set([ss]),Q0=[ss],pred=new Map();for(let u of Q0)for(let a of g[u])if(a.kind!=="paid"&&a.orig===INF&&!T0.has(a.v)){T0.add(a.v);Q0.push(a.v);pred.set(a.v,a);}
 if(T0.has(tt)){let C=[];for(let v=tt;v!==ss;){let a=pred.get(v);C.push([a.u,a.v,a.kind]);v=a.u;}C.reverse();return{ok:false,certificate:C};}
 let flow=0;while(true){let lev=Array(tt+1).fill(-1),Q=[ss];lev[ss]=0;for(let u of Q)for(let a of g[u])if(a.c>0&&lev[a.v]<0){lev[a.v]=lev[u]+1;Q.push(a.v);}if(lev[tt]<0)break;let I=Array(tt+1).fill(0);function dfs(u,x){if(u===tt)return x;for(;I[u]<g[u].length;I[u]++){let a=g[u][I[u]];if(a.c>0&&lev[a.v]===lev[u]+1){let y=dfs(a.v,Math.min(x,a.c));if(y){a.c-=y;g[a.v][a.r].c+=y;return y;}}}return 0;}for(let x=dfs(ss,INF);x;x=dfs(ss,INF))flow+=x;}
 let T=new Set([ss]),Q=[ss];for(let u of Q)for(let a of g[u])if(a.c>0&&!T.has(a.v)){T.add(a.v);Q.push(a.v);}assert(!T.has(tt)&&flow<=total);let C=V.filter(v=>T.has(2*v)&&!T.has(2*v+1)),S=new Set(C),cost=C.reduce((s,v)=>s+w(v),0);assert(flow===cost&&C.every(allowed));for(let a of arcs)if(a.kind!=="paid")assert(!T.has(a.u)||T.has(a.v));
 for(let p of C)for(let q of C)if(D.H[p][q]>=1){assert(!anti);for(let v of V)if(D.H[p][v]>=1&&D.H[v][q]>=1)assert(S.has(v));}
 // Independent fresh longest H-distance test after the physical deletion.
 let H=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j&&!S.has(i)?0:-99999));for(let a of F.ev.E.filter(e=>e.s===2).sort((a,b)=>a.i-b.i||a.j-b.j))if(!S.has(a.i)&&!S.has(a.j))for(let u=0;u<=a.i;u++)if(H[u][a.i]>=0)H[u][a.j]=Math.max(H[u][a.j],H[u][a.i]+1);assert(D.pairs.every(([u,v])=>H[u][v]<D.H[u][v]));
 // Integral decomposition of *direct* mincut/maxflow, not raw residual capacities.
 let rem=arcs.map(a=>a.orig-a.c),AD=Array.from({length:tt+1},()=>[]);for(let i=0;i<arcs.length;i++)if(rem[i]>0)AD[arcs[i].u].push(i);let pack=[],used=new Map();
 function path(){let seen=new Set([ss]),prev=new Map(),L=[ss];for(let u of L)for(let i of AD[u])if(rem[i]>0&&!seen.has(arcs[i].v)){let v=arcs[i].v;seen.add(v);prev.set(v,i);L.push(v);}assert(seen.has(tt));let W=[];for(let u=tt;u!==ss;){let i=prev.get(u);W.push(i);u=arcs[i].u;}return W.reverse();}
 for(let k=0;k<flow;k++){let idx=path(),P=idx.map(i=>arcs[i]);for(let i of idx)rem[i]--;let paid=P.filter(a=>a.kind==="paid").map(a=>a.u>>1);assert(paid.length&&paid.some(v=>S.has(v))&&new Set(paid).size===paid.length);for(let v of paid){used.set(v,(used.get(v)||0)+1);assert(used.get(v)<=w(v));}
 let pathData=P.map(a=>[a.u,a.v,a.kind]);pack.push({paid,path:pathData});}
 assert(pack.length===cost);
 // Brute all physical subsets for small active domains independently.
 let brute=null;if(V.length<=16){let b0=Infinity,all=Infinity;for(let mask=0;mask<1<<V.length;mask++){let Q=V.filter((v,i)=>mask>>i&1),cost=Q.reduce((s,v)=>s+w(v),0);if(Q.some(v=>!allowed(v)))continue;let SS=new Set(Q),ok=true;for(let[u,v]of D.pairs){if(SS.has(u)||SS.has(v))continue;let h=Array(n).fill(-99999);h[u]=0;for(let p=u;p<n;p++)if(h[p]>=0)for(let q=p+1;q<n;q++)if(D.H[p][q]>=1&&!SS.has(q))h[q]=Math.max(h[q],h[p]+1);if(h[v]===D.H[u][v]){ok=false;break;}}if(!ok)continue;all=Math.min(all,cost);
 for(let p of Q)for(let q of Q)if(D.H[p][q]>=1){if(anti||V.some(v=>D.H[p][v]>=1&&D.H[v][q]>=1&&!SS.has(v)))ok=false;}if(ok)b0=Math.min(b0,cost);}
 assert(b0===flow);brute={convex:b0,unrestricted:all};}
 let P=F.P.filter((_,i)=>!S.has(i)),D0=compute(P,F.l,F.h,F.b-1);assert(D0.rr[2]<=F.b-1&&D0.C<=F.b+1);let covered=pack.reduce((s,p)=>s+p.paid.length,0);
 return{ok:true,cost,cut:C,pack,covered,minPaid:Math.min(...pack.map(p=>p.paid.length)),maxPaid:Math.max(...pack.map(p=>p.paid.length)),brute,reduced:[D0.rr[2],D0.C]};
}
function sparseJump(a,t){let p=[[12,1721],[112,1278],[216,4217],[315,-4500],[415,2903],[519,3425],[603,2371],[706,3571]],D=10n**16n,P=[],meta=[];
 for(let i=0;i<p.length;i++){let m=i<2?a:i===2||i===5?t:0,S=i<2?100000n:i===2?5000n:3200n;for(let j=0;j<=m;j++){let k=BigInt(j);P.push([D*BigInt(p[i][0])+1000n*k,D*BigInt(p[i][1])+S*k-k*k]);meta.push(i+":"+j);}}
 return{P,l:[1n,-100n],h:[1n,3n],b:3+a+t,meta};}
function targetStocks(t){let base=[
 {name:"target2-tail2-after",P:[[0,0],[2,-3],[3,10],[5,8],[7,-1],[1000,11],[1000000,12]],l:[1n,-5n]},
 {name:"target2-tail3-after",P:[[0,0],[3,10],[5,9],[7,5],[10,-5],[1000,11],[1000000,12]],l:[1n,-3n]},
 {name:"target2-tail3-before",P:[[0,0],[2,-100],[3,10],[5,9],[7,5],[1000,11],[1000000,12],[1000000000,-10000000000]],l:[1999999991n,-19999999905n]}
 ];return base.map(Q=>{let D=10n**16n,P=Array.from({length:t+1},(_,i)=>[1000n*BigInt(i),100000n*BigInt(i)-BigInt(i)*BigInt(i)]).concat(Q.P.slice(1).map(p=>p.map(x=>BigInt(x)*D))),h=[1n,0n],b=ranks(P,events(P,Q.l,h).S)[2].rank;assert(b===(Q.name.endsWith("before")?4:3)+t);return{P,l:Q.l,h,b,name:Q.name};});}
function subsets(V,H,max=30){let out=[],seen=new Set();if(V.length<=6){for(let z=1;z<(1<<V.length);z++){let a=V.filter((v,i)=>z>>i&1);if(a.every(u=>a.every(v=>u===v||H[u][v]<0&&H[v][u]<0)))out.push(a);}}else{for(let t=0;t<max;t++){let A=V.slice();for(let i=A.length-1;i>0;i--){let j=rand(i+1);[A[i],A[j]]=[A[j],A[i]];}let Q=[];for(let u of A)if(Q.every(v=>H[u][v]<0&&H[v][u]<0))Q.push(u);Q.sort((a,b)=>a-b);let k=Q.join(",");if(!seen.has(k)){seen.add(k);out.push(Q);}}}return out;}
function offCheck(F){let{D,n}=F,H=D.H,Pairs=D.pairs.filter(([u,w])=>H[u][w]>=1),S=[...new Set(Pairs.map(x=>x[0]))],T=[...new Set(Pairs.map(x=>x[1]))],st={families:0,pairs:0,verts:0,edge:0,skip:0,inexact:0,gain1:0,origCycles:0,cutCases:0,centralCases:0,fullCases:0,comparableCut:0,maxCut:0,refinedCases:0,maxRefined:0,saved:0,bothMandatory:0,mandatoryTotal:0,refinedFull:0},ex=null,cutEx=[];
 for(let A of subsets(S,H))for(let B of subsets(T,H)){let P=Pairs.filter(([u,w])=>A.includes(u)&&B.includes(w));if(!P.length)continue;
  // Remove unused sources/terminals from chosen antichains; exact constraints use active roots only.
  let U=[...new Set(P.map(x=>x[0]))],V=[...new Set(P.map(x=>x[1]))],m=U.length,ix=new Map(U.map((u,i)=>[u,i])),edges=[];
  for(let[u,w]of P)for(let v of U)if(H[v][w]>=0)edges.push([ix.get(u),ix.get(v),m*(H[u][w]-H[v][w])+m-1]);
  function bf(e){let x=Array(m).fill(0);for(let i=0;i<m;i++){let c=0;for(let[u,v,w]of e)if(x[v]>x[u]+w){x[v]=x[u]+w;c++;}if(!c)return{x,ok:true};}return{x,ok:!e.some(([u,v,w])=>x[v]>x[u]+w)};}
  let a=bf(edges),z=bf(edges.map(([u,v,w])=>[u,v,w-m+1]));assert(a.ok);if(!z.ok)st.inexact++;let F0=Array.from({length:n},(_,v)=>Math.max(...U.map((u,i)=>H[u][v]>=0?a.x[i]+m*H[u][v]:-99999)));
  for(let[u,w,k]of P){let h=H[u][w],base=a.x[ix.get(u)],dv=F0[w]-base-m*h;assert(dv>=0&&dv<m);st.pairs++;
   for(let r=0;r<n;r++)if(H[u][r]>=0&&H[r][w]>=0&&H[u][r]+H[r][w]===h){let err=F0[r]-base-m*H[u][r];assert(err>=0&&err<m);st.verts++;}
   let g=F0.map(v=>Math.floor(v/m));assert(g[w]-g[u]>=h&&g[w]-g[u]<=h+1);
   for(let[p,q]of F.ev.E.filter(e=>e.s===2).map(e=>[e.i,e.j]))if(H[u][p]>=0&&H[q][w]>=0&&H[u][p]+1+H[q][w]===h){let jump=F0[q]-F0[p];assert(jump>=m&&jump<2*m&&g[q]-g[p]>=1&&g[q]-g[p]<=2);st.edge++;if(g[q]-g[p]===2)st.skip++;}
  }
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let[u,w]=P[i],[v,z]=P[j];if(H[u][z]<0||H[v][w]<0)continue;let gain=H[u][z]+H[v][w]-H[u][w]-H[v][z];assert(gain<=1);if(gain===1)st.gain1++;}
  
  if(F.b>=4*(m-1)+7){
   let central=F.b>=4*(m-1)+10;let minK=central?3:1,maxK=Math.min(...P.map(([u,w])=>Math.floor(a.x[ix.get(u)]/m)+H[u][w]-(central?3:1)));let Ks=!z.ok?Array.from({length:maxK-minK+1},(_,i)=>i+minK):[minK];for(let K0 of Ks){let owners=new Map();
   for(let[u,w]of P){let h=H[u][w],depth=K0-Math.floor(a.x[ix.get(u)]/m);assert(depth>=(central?3:1)&&depth<=h-(central?3:1));
    let layer=[];for(let v=0;v<n;v++)if(H[u][v]===depth&&H[v][w]>=0&&depth+H[v][w]===h){let Q=owners.get(v)||new Set();Q.add(u);owners.set(v,Q);layer.push(v);}assert(layer.length);}
   let C=[...owners.keys()],SS=new Set(C);assert(C.length<=12&&C.every(v=>Math.floor(F0[v]/m)===K0||Math.floor(F0[v]/m)===K0+1));let comp=0;
   function alpha(u){return ((a.x[ix.get(u)]%m)+m)%m;}
   for(let p of C)for(let q of C)if(H[p][q]>=1){comp++;assert(H[p][q]===1);for(let u of owners.get(p))for(let v of owners.get(q))assert(alpha(v)-alpha(u)>=1);}
   let after=Array.from({length:n},(_,u)=>Array.from({length:n},(_,v)=>u===v&&!SS.has(u)?0:-99999));for(let e of F.ev.E.filter(e=>e.s===2).sort((a,b)=>a.i-b.i||a.j-b.j))if(!SS.has(e.i)&&!SS.has(e.j))for(let u=0;u<=e.i;u++)if(after[u][e.i]>=0)after[u][e.j]=Math.max(after[u][e.j],after[u][e.i]+1);
   assert(P.every(([u,w])=>after[u][w]<H[u][w]));st.cutCases++;if(central)st.centralCases++;if(comp){st.comparableCut++;if(cutEx.length<6)cutEx.push({K0,C,owner:[...owners].map(([v,A])=>[v,[...A]]),sources:U,offset:a.x,den:m});}st.maxCut=Math.max(st.maxCut,C.length);
   
   // Exact singleton/double intersection reduction on order-convex C (H-height <=2).
   let forced=new Set(),G=new Set();
   for(let[u,w]of P){let h=H[u][w],es=F.ev.E.filter(e=>e.s===2&&H[u][e.i]>=0&&H[e.j][w]>=0&&H[u][e.i]+1+H[e.j][w]===h).sort((a,b)=>a.i-b.i||a.j-b.j);
    for(let e of es)if(SS.has(e.i)&&SS.has(e.j))G.add(e.i+","+e.j);
    for(let v of C)if(!forced.has(v)&&H[u][v]>=0&&H[v][w]>=0&&H[u][v]+H[v][w]===h){let ok=x=>x===v||!SS.has(x),reach=start=>{let r=Array(n).fill(false);if(ok(start))r[start]=true;for(let e of es)if(r[e.i]&&ok(e.j))r[e.j]=true;return r;};if(reach(u)[v]&&reach(v)[w])forced.add(v);}
   }
   let L=C.filter(v=>!forced.has(v)&&Math.floor(F0[v]/m)===K0),R=C.filter(v=>!forced.has(v)&&Math.floor(F0[v]/m)===K0+1),Z=new Map(),rev=new Map(),adj=new Map(L.map(u=>[u,R.filter(v=>G.has(u+","+v))]));
   function aug(u,seen){for(let v of adj.get(u))if(!seen.has(v)){seen.add(v);if(!Z.has(v)||aug(Z.get(v),seen)){Z.set(v,u);return true;}}return false;}
   for(let u of L)aug(u,new Set());for(let[v,u]of Z)rev.set(u,v);let seenL=new Set(L.filter(u=>!rev.has(u))),seenR=new Set(),Q=[...seenL];for(let u of Q)for(let v of adj.get(u))if(rev.get(u)!==v&&!seenR.has(v)){seenR.add(v);let p=Z.get(v);if(p!==undefined&&!seenL.has(p)){seenL.add(p);Q.push(p);}}
   let cover=[...forced,...L.filter(u=>!seenL.has(u)),...R.filter(v=>seenR.has(v))],CS=new Set(cover);assert(cover.length===forced.size+Z.size&&[...G].every(g=>g.split(",").map(Number).some(v=>CS.has(v))));
   let HH=Array.from({length:n},(_,u)=>Array.from({length:n},(_,v)=>u===v&&!CS.has(u)?0:-99999));for(let e of F.ev.E.filter(e=>e.s===2).sort((a,b)=>a.i-b.i||a.j-b.j))if(!CS.has(e.i)&&!CS.has(e.j))for(let u=0;u<=e.i;u++)if(HH[u][e.i]>=0)HH[u][e.j]=Math.max(HH[u][e.j],HH[u][e.i]+1);assert(P.every(([u,w])=>HH[u][w]<H[u][w]));
   if(C.length<=6){let best=Infinity;for(let mask=0;mask<1<<C.length;mask++){let Q=C.filter((v,i)=>mask>>i&1);if(Q.length>=best)continue;let S0=new Set(Q);if([...forced].every(v=>S0.has(v))&&[...G].every(g=>g.split(",").map(Number).some(v=>S0.has(v))))best=Q.length;}assert(best===cover.length);}
   if(comp&&cutEx.length&&cutEx.at(-1).K0===K0&&!cutEx.at(-1).refined)cutEx.at(-1).refined={forced:[...forced],edges:[...G],cover,matching:[...Z]};st.refinedCases++;st.maxRefined=Math.max(st.maxRefined,cover.length);st.saved+=C.length-cover.length;st.mandatoryTotal+=forced.size;if([...forced].some(v=>Math.floor(F0[v]/m)===K0)&&[...forced].some(v=>Math.floor(F0[v]/m)===K0+1))st.bothMandatory++;
   if(P.length===D.pairs.length){let D1=compute(F.P.filter((_,i)=>!CS.has(i)),F.l,F.h,F.b-1);assert(D1.rr[2]<=F.b-1&&D1.C<=F.b+1);st.refinedFull++;}
   if(P.length===D.pairs.length){let D0=compute(F.P.filter((_,i)=>!SS.has(i)),F.l,F.h,F.b-1);assert(D0.rr[2]<=F.b-1&&D0.C<=F.b+1);st.fullCases++;}}
  }
  if(!z.ok&&!ex)ex={U,V,pairs:P,offset:a.x,den:m,F:F0};st.families++;
 }return{st,ex,cutEx};
}
function polyOnlyControl(){return {P:[[12,1721],[112,1278],[216,4217],[315,-4500],[415,2903],[519,3425],[603,2371],[706,3571]].map(p=>p.map(BigInt)),l:[1n,-100n],h:[1n,3n],b:3};}
function auditStock(Q,k){let F=setupGeneral(Q),{D,b,n}=F;assert(D.C===b+2&&D.rr.every((r,i)=>r<=[3,3,b,1,1,2][i]));return{k,b,n,...offCheck(F)};}
function mongeSample(N){let st={tests:0,legal:0,swaps:0,max:0,allPerm:0},ext=[];for(let z=0;z<N;z++){let n=3+rand(8),C=Array.from({length:n-1},()=>Array.from({length:n-1},()=>rand(5)===0?1:0)),H=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>{let s=0;for(let x=0;x<i;x++)for(let y=0;y<j;y++)s+=C[x][y];return s;})),P=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){let j=rand(i+1);[P[i],P[j]]=[P[j],P[i]];}st.tests++;
 function inv(P){let out=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(P[i]>P[j])out.push([i,j,P[j],P[i],H[i][P[j]]+H[j][P[i]]-H[i][P[i]]-H[j][P[j]]]);return out;}
 let old=inv(P);if(old.some(x=>x[4]>1))continue;st.legal++;let gain=0;for(let i=0;i<n;i++){let j=i;for(let k=i+1;k<n;k++)if(P[k]<P[j])j=k;if(j===i)continue;let d=H[i][P[j]]+H[j][P[i]]-H[i][P[i]]-H[j][P[j]];assert(d>=0&&d<=1);gain+=d;st.swaps++;[P[i],P[j]]=[P[j],P[i]];assert(inv(P).every(([a,b,c,e,g])=>g<=1&&old.some(([i,j,k,l])=>i<=a&&b<=j&&k<=c&&e<=l)));}
 assert(gain<=n-1);st.max=Math.max(st.max,gain);
 }
 for(let n=2;n<=20;n++){let H=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Math.min(i,j))),P=Array.from({length:n},(_,i)=>(i+1)%n),old=P.reduce((s,j,i)=>s+H[i][j],0),sorted=H.reduce((s,r,i)=>s+r[i],0);assert(sorted-old===n-1);ext.push({n,gain:n-1});}
 return{st,ext};
}
function packet(mode){let out=[auditStock(polyOnlyControl(),"actual-nonconic-poly")];for(let b of mode==="small"?[6,8]:[6,8,10]){out.push(auditStock(phaseStock(b),"phase"));let Q=hybrid(b);Q.l=Q.L;Q.h=Q.H;Q.b=b;out.push(auditStock(Q,"hybrid"));out.push(auditStock(canonicalLarge(b,true),"canonical"));}
 for(let[a,t]of mode==="small"?[[4,4]]:[[4,4],[8,8],[16,16]])out.push(auditStock(sparseJump(a,t),"sparse"));return{mode,out,monge:mongeSample(mode==="small"?1000:12000),sums:out.reduce((z,x)=>{for(let k in x.st)z[k]=(z[k]||0)+x.st[k];return z;},{})};}

function auditCredit(Q,pathPreset=null){let F=setupGeneral(Q),{D,n,b}=F,H=D.H,Hin=Array.from({length:n},(_,v)=>Math.max(...H.map(r=>r[v]))),Ho=H.map(r=>Math.max(...r)),M=[],T=[],Z=[],I=[];for(let i=0;i<n;i++)(Hin[i]?(Ho[i]?I:T):(Ho[i]?M:Z)).push(i);let O=M.length+T.length+Z.length,E=Array.from({length:n},()=>Array(n).fill(-99));for(let u=0;u<n;u++)for(let w=u;w<n;w++)if(H[u][w]>=0){let q=-99;for(let z=w;z<n;z++)if(D.U[u][z]>=0&&D.LM[w][z]>=0)q=Math.max(q,D.U[u][z]+D.LM[w][z]);E[u][w]=Math.max(D.Lout[u]+Math.max(...D.MC[w]),q-2,0);}
 let A=Array.from({length:n},()=>Array(n).fill(-99)),S=Array.from({length:n},()=>Array(n).fill(-99));for(let r=0;r<n;r++)for(let t=r;t<n;t++)if(H[r][t]>=0)for(let q=t;q<n;q++)if(H[t][q]>=0)S[r][t]=Math.max(S[r][t],H[t][q]+E[r][q]);for(let s=0;s<n;s++)for(let t=s;t<n;t++)if(H[s][t]>=0)for(let r=0;r<=s;r++)if(H[r][s]>=0)A[s][t]=Math.max(A[s][t],H[r][s]+S[r][t]);
 let mt=new Map();function aug(p,seen){for(let q of I)if(H[p][q]>0&&!seen.has(q)){seen.add(q);if(!mt.has(q)||aug(mt.get(q),seen)){mt.set(q,p);return true;}}return false;}for(let p of I)aug(p,new Set());let N=new Map([...mt].map(([q,p])=>[p,q])),chains=[];for(let p of I)if(!mt.has(p)){let X=[p];while(N.has(p)){p=N.get(p);X.push(p)}chains.push(X)}assert(chains.flat().length===I.length);if(pathPreset)chains=pathPreset;let credit=chains.reduce((s,p)=>s+A[p[0]][p.at(-1)],0),outer=chains.reduce((s,p)=>s+Math.max(...M.flatMap(r=>T.filter(z=>H[r][p[0]]>0&&H[p.at(-1)][z]>0).map(z=>2+E[r][z]))),0);
 return{n,b,ranks:D.rr,chi:D.C,O,internal:I.length,M:M.map(v=>Q.meta?.[v]??v),T:T.map(v=>Q.meta?.[v]??v),Z,chains:chains.map(p=>p.map(v=>Q.meta?.[v]??v)),Eouter:M.map(r=>T.map(z=>E[r][z])),credit,outer,expected:O+11,gap:credit-O-11,outerGap:outer-O-11,F,E,A,I};
}
function negative(){let Q=hybrid(6),V=[0,1,2,3,4,6,7,8,9,10,11,14,15,16,18,20,21,22,23,24,25,26,27];Q={P:V.map(i=>Q.P[i]),l:Q.L,h:Q.H,b:6,meta:V};let D=auditCredit(Q);assert(D.n===23&&D.O===4&&D.internal===19&&D.chains.length===6&&D.ranks[2]===6&&D.chi===8&&D.Eouter.every(row=>row.every(x=>x===0))&&D.outer===12&&D.credit>=15);delete D.F;delete D.E;delete D.A;delete D.I;return D;}
function group(Q,type){let F=setupGeneral(Q),H=F.D.H,n=F.n,V=Array.from({length:n},(_,i)=>i).filter(i=>{let a=Math.max(...H.map(r=>r[i])),b=Math.max(...H[i]);return type==="M"?!a&&b:type==="T"?a&&!b:a&&b&&a===1});let P=V.map(i=>[F.P[i][0],F.l[0]*F.P[i][1]-F.l[1]*F.P[i][0]]),x0=P[0][0],y0=P[0][1];return P.map(p=>[p[0]-x0,p[1]-y0]);}
function product(M,T,k){let V=[[0n,0n],[1n,0n],[2n,1n],[4n,-10n],[5n,-10n],[6n,-11n]].map(([x,y])=>[x,2n*y+3n*x]),L=[M,...Array.from({length:k},()=>V),T],mx=1n;for(let a of L)for(let p of a)for(let x of p){if(x<0n)x=-x;if(x>mx)mx=x;}let S=2n*mx+1n,L1=L.map(a=>a.map(([x,y])=>[x,y-S*x])),m1=1n;for(let a of L1)for(let p of a)for(let x of p){if(x<0n)x=-x;if(x>m1)m1=x;}let D=1000n*m1+1000n,K=BigInt(L.length),P=[],meta=[];for(let j=0;j<L1.length;j++){let z=BigInt(j);for(let i=0;i<L1[j].length;i++){let[x,y]=L1[j][i];P.push([z*D+x,(2n*K*z-z*z)*D+y]);meta.push([j,i]);}}let l=[1n,-S],h=[1n,0n],b=ranks(P,events(P,l,h).S)[2].rank;return{P,l,h,b,meta,k,A:V.length};
}
function packetP(mode){let bank=[];for(let b of mode==="small"?[6]:[6,8]){let Q=canonicalLarge(b,true);bank.push({name:"canonical"+b,M:group(Q,"M"),T:group(Q,"T")});Q=hybrid(b);Q.l=Q.L;Q.h=Q.H;Q.b=b;bank.push({name:"hybrid"+b,M:group(Q,"M"),T:group(Q,"T")});}bank.push({name:"singleton",M:[[0n,0n]],T:[[0n,0n]]});let out=[],skip=0;for(let a of bank)for(let z of bank)for(let k of (mode==="small"?[1]:[1,3])){let Q=product(a.M,z.T,k),preset=Array.from({length:6},(_,i)=>Q.meta.map((p,v)=>p[0]>=1&&p[0]<=k&&p[1]===i?v:null).filter(v=>v!==null)),D=auditCredit(Q,preset);if(D.chi!==D.b+2){skip++;continue}assert(D.ranks.every((x,i)=>x<=[3,3,D.b,1,1,2][i]));assert(D.O===a.M.length+z.T.length&&D.chains.length===6&&D.credit>=D.expected&&D.n<=6*D.b-5);out.push({M:a.name,T:z.name,k,n:D.n,b:D.b,O:D.O,credit:D.credit,expected:D.expected,gap:D.gap,outer:D.outer});}
 return{mode,negative:negative(),out,skip};}

function blk(k,A,M,T,name,m,t){let D=10000n,L=[M.slice(0,m),...Array.from({length:k},()=>A),T.slice(0,t)],K=BigInt(L.length),P=[],meta=[];for(let j=0;j<L.length;j++){let z=BigInt(j);for(let i=0;i<L[j].length;i++){let[x,y]=L[j][i];P.push([z*D+x,(2n*K*z-z*z)*D+y]);meta.push([name,j,i]);}}return{P,meta}}
function semi(join,kx,ky,mx,tx,my,ty){let hc=[[0n,0n],[1n,-14n],[2n,-30n]],hu=[[0n,0n],[1n,-16n],[2n,-30n]],lc=[[0n,0n],[1n,-20n],[2n,-42n]],lu=[[0n,0n],[1n,-22n],[2n,-42n]],X=join==="semi-low"?blk(kx,hu,hu,hu,"X",mx,tx):blk(kx,lc,lc,lc,"X",mx,tx),Y=join==="semi-low"?blk(ky,hc,lc,hc,"Y",my,ty):blk(ky,lu,lu,hc,"Y",my,ty),D=10000000000n,P=[...X.P,...Y.P.map(([x,y])=>[D+x,-17n*D+y])],l=join==="semi-low"?[1n,-18n]:[2n,-43n],h=[1n,0n],b=ranks(P,events(P,l,h).S)[2].rank;return{P,l,h,b,meta:[...X.meta,...Y.meta],join,kx,ky,mx,tx,my,ty};}
function packetSemi(mode){let out=[],skip=0;for(let join of ["semi-low","semi-high"])for(let[kx,ky]of mode==="small"?[[1,1],[1,2]]:[[1,1],[1,2],[2,1],[2,2],[3,1],[1,3],[3,3]])for(let[mx,tx,my,ty]of mode==="small"?[[1,1,3,3],[3,3,3,3]]:[[1,1,3,3],[3,3,3,3],[3,1,3,3],[1,3,3,3],[2,2,2,2],[3,3,1,3],[3,3,3,1]]){if(join==="semi-low"&&my<2||join==="semi-high"&&ty<2)continue;let Q=semi(join,kx,ky,mx,tx,my,ty),F=setupGeneral(Q);if(F.D.C!==Q.b+2||F.D.rr.some((x,i)=>x>[3,3,Q.b,1,1,2][i])){skip++;continue;}let cross=F.ev.E.filter(e=>Q.meta[e.i][0]!==Q.meta[e.j][0]);assert(cross.every(e=>e.s!==2));let signs={X:new Set(),Y:new Set()};for(let e of F.ev.E)if(e.s!==2&&Q.meta[e.i][0]===Q.meta[e.j][0]){let a=cmpSlope(e.e,cross[0].e);assert(a!==0&&cross.every(f=>cmpSlope(e.e,f.e)===a));signs[Q.meta[e.i][0]].add(a);}assert(signs.X.size===1&&signs.X.has(join==="semi-low"?1:-1)&&signs.Y.size===2);
let preset=[];for(let name of ["X","Y"])for(let i=0;i<3;i++)preset.push(Q.meta.map((p,v)=>p[0]===name&&p[1]>=1&&p[1]<=(name==="X"?kx:ky)&&p[2]===i?v:null).filter(v=>v!==null));let D=auditCredit(Q,preset),x=preset.slice(0,3).reduce((a,p)=>a+D.A[p[0]][p.at(-1)]-2,0),y=preset.slice(3).reduce((a,p)=>a+D.A[p[0]][p.at(-1)]-2,0);assert(D.O===mx+tx+my+ty&&x+y>=D.O-1&&D.credit>=D.expected&&D.n<=6*D.b-5);out.push({join,kx,ky,mx,tx,my,ty,b:D.b,n:D.n,O:D.O,xExtra:x,yExtra:y,gap:D.credit-D.expected});}return{mode,out,skip};}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(packetSemi(process.argv[2]||"default")));
