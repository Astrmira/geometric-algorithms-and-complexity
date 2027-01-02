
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
function cvStock(Q,k,detail=false){let F=setupGeneral(Q),{D,b,n}=F,K=actualCritical(F),internal=v=>D.Hin[v]&&D.H[v].some(x=>x>=1),A=convexDual(F,K,()=>true,null,false),I=convexDual(F,K,internal,null,false),S=convexDual(F,K,v=>internal(v)&&D.beta[v]>=3&&D.beta[v]<=b-3,null,false),T=convexDual(F,K,()=>true,null,true);
 // Compact only nonessential dual paths for larger generic samples, preserving counts plus phase certificates.
 function summarize(x){if(!x.ok)return x;return{...x,pack:detail?x.pack:x.pack.map(p=>({paid:p.paid})),labels:detail&&Q.meta?x.cut.map(v=>Q.meta[v]):undefined};}
 return{k,b,n,active:K.V.length,pairs:D.pairs.length,A:summarize(A),I:summarize(I),S:summarize(S),T:summarize(T)};
}
function packetCv(mode){let out=[],Q0={P:[[12,-4999],[110,4340],[202,4729],[312,2898],[400,3969],[510,849],[619,490]].map(p=>p.map(String)),l:["1","-14"],h:["1","-5"],b:3};out.push(cvStock(Q0,"serial-small",true));for(let b of mode==="small"?[6,8]:[6,10,14]){let Q=phaseStock(b);out.push(cvStock(Q,"phase",true));let H=hybrid(b);H.l=H.L;H.h=H.H;H.b=b;out.push(cvStock(H,"hybrid"));out.push(cvStock(canonicalLarge(b,true),"canonical"));}return{mode,out};}

function bandBudget(F,K,f,name){let{D,n}=F;for(let p of K.V)for(let q of K.V)if(D.H[p][q]>=1)assert(f[q]>f[p]);let g=Math.max(0,...K.E.map(([p,q])=>f[q]-f[p]-1)),L=Math.max(...[...K.forced0].map(v=>f[v>>1]))+1,U=Math.min(...[...K.forced1].map(v=>f[v>>1]))-1;
 if(U-L-2*g+1<=0)return{name,L,U,g,empty:true};let V=K.V.filter(v=>L<=f[v]&&f[v]<=U),S=new Set(V),P=Array(n).fill(0),E=K.E.filter(([p,q])=>S.has(p)&&S.has(q));for(let v of V)assert(D.Hin[v]&&D.H[v].some(d=>d>=1));
 for(let[p,q]of E)for(let v of V)if((v===q||D.H[v][q]>=1)&&f[v]>f[p]+1)P[v]=Math.max(P[v],f[v]-f[p]-1);
 let profit=V.reduce((s,v)=>s+P[v],0),sum=V.length+profit,den=U-L-2*g+1,bound=Math.floor(sum/den),levels=new Map();for(let v of V)levels.set(f[v],(levels.get(f[v])||0)+1);assert([...levels.values()].every(n=>n<=6));
 let C=convexDual(F,K,v=>S.has(v));assert(C.ok&&C.cost<=bound);
 // Directly inspect each real packed certificate, checking all band vertices' paid budgets.
 let per=C.pack.map(p=>{let cost=p.paid.reduce((s,v)=>s+1+P[v],0);assert(cost>=den);return cost;});
 return{name,L,U,g,vertices:V.length,profit,sum,den,bound,exact:C.cost,minDualWeight:Math.min(...per),per,cut:C.cut};
}
function budgetStock(Q,k){let F=setupGeneral(Q),{D,b,n}=F,K=actualCritical(F),R=Array.from({length:n},(_,v)=>Math.max(...D.H.map((x,u)=>x[v]>=0?x[v]+D.Lout[u]:-99999))),H=Array.from({length:n},(_,v)=>Math.max(...D.H.map(x=>x[v]))),B=D.beta.map(v=>b-v),C=R.map((r,i)=>Math.floor((r+B[i])/2));return{k,b,n,active:K.V.length,pairs:K.paths,budgets:[["rank",R],["H-in",H],["reverse-beta",B],["average",C]].map(([name,f])=>bandBudget(F,K,f,name))};}
function budgetPacket(mode){let out=[];for(let b of mode==="small"?[8,12]:[8,12,16]){out.push(budgetStock(phaseStock(b),"phase"));let Q=hybrid(b);Q.l=Q.L;Q.h=Q.H;Q.b=b;out.push(budgetStock(Q,"hybrid"));out.push(budgetStock(canonicalLarge(b,true),"canonical"));}return{mode,out};}

function sparseJump(a,t){let p=[[12,1721],[112,1278],[216,4217],[315,-4500],[415,2903],[519,3425],[603,2371],[706,3571]],D=10n**16n,P=[],meta=[];
 for(let i=0;i<p.length;i++){let m=i<2?a:i===2||i===5?t:0,S=i<2?100000n:i===2?5000n:3200n;for(let j=0;j<=m;j++){let k=BigInt(j);P.push([D*BigInt(p[i][0])+1000n*k,D*BigInt(p[i][1])+S*k-k*k]);meta.push(i+":"+j);}}
 return{P,l:[1n,-100n],h:[1n,3n],b:3+a+t,meta};}
function sparseBudget(a,t){let Q=sparseJump(a,t),F=setupGeneral(Q),{D,b,n}=F,K=actualCritical(F);assert(D.rr.every((r,i)=>r<=[3,3,b,1,1,2][i])&&D.rr[2]===b&&D.C===b+2);
 let out=budgetStock(Q,"sparse-jump");out.a=a;out.t=t;out.critPairs=D.pairs.map(([u,v,k])=>[Q.meta[u],Q.meta[v],k,D.H[u][v]]);return out;
}
function fullBandPacket(mode){let cuts=packetCv(mode),budgets=budgetPacket(mode);let sparse=(mode==="small"?[[4,4],[8,8]]:[[4,4],[8,8],[16,16],[22,12]]).map(q=>sparseBudget(...q));return{cuts,budgets,sparse};}

function weightedSmall(){let Q0={P:[[12,-4999],[110,4340],[202,4729],[312,2898],[400,3969],[510,849],[619,490]].map(p=>p.map(String)),l:["1","-14"],h:["1","-5"],b:3},F=setupGeneral(Q0),K=actualCritical(F),out=[];
 for(let w of [[1,1,1,1,1,1,1],[0,4,1,3,2,1,2],[5,1,7,1,3,1,1]])out.push({w,convex:convexDual(F,K,()=>true,w),anti:convexDual(F,K,()=>true,w,true)});return out;
}
function phaseExact(m){let Q=phaseStock(m),F=setupGeneral(Q),K=actualCritical(F),idx=new Map(Q.meta.map((s,i)=>[s,i])),act=new Set(K.V),edges=new Set(K.E.map(e=>e.join(","))),sources=K.forced0,targets=K.forced1;
 function ids(a){return a.map(x=>{assert(idx.has(x),x);return idx.get(x);});}
 const B=j=>Array.from({length:m},(_,i)=>"B"+i+":"+j),A=j=>Array.from({length:m-1},(_,i)=>i===0?"A0:"+j:"A"+i+":"+j);
 let pack=[B(0),B(1),["Btop:0",...B(2),"B"+m+":0"],["XA:0",...A(0),"B"+m+":1"],["X:0","XA:1",...A(1),"B"+m+":2"]].map(ids);
 function valid(W){return sources.has(2*W[0]+1)&&targets.has(2*W.at(-1))&&W.every(v=>act.has(v))&&W.slice(1).every((v,i)=>edges.has([W[i],v].join(",")));}
 assert(pack.every(valid),"global pack");
 assert(new Set(pack.flat()).size===pack.flat().length);
 let C=ids(["X:0","Btop:0","B0:0","B0:1","XA:0"]),SS=new Set(C);
 for(let p of C)for(let q of C)if(F.D.H[p][q]>=1)assert(K.V.every(v=>F.D.H[p][v]<1||F.D.H[v][q]<1||SS.has(v)));
 function cutOK(C){let S=new Set(C),H=Array.from({length:F.n},(_,i)=>Array.from({length:F.n},(_,j)=>i===j&&!S.has(i)?0:-99999));for(let e of F.ev.E.filter(e=>e.s===2).sort((a,b)=>a.i-b.i||a.j-b.j))if(!S.has(e.i)&&!S.has(e.j))for(let u=0;u<=e.i;u++)if(H[u][e.i]>=0)H[u][e.j]=Math.max(H[u][e.j],H[u][e.i]+1);return F.D.pairs.every(([u,w])=>H[u][w]<F.D.H[u][w]);}
 assert(cutOK(C));
 
 let int=v=>F.D.Hin[v]&&F.D.H[v].some(x=>x>=1),B1=j=>Array.from({length:m-1},(_,i)=>"B"+(i+1)+":"+j),A1=j=>Array.from({length:m-2},(_,i)=>"A"+(i+1)+":"+j),Z="B"+m+":0",
 inner=[["B0:0",...B1(0),Z],["B0:1",...B1(1),Z],["Btop:0","B0:2",...A1(2),Z],["XA:0",...B1(2),Z],["X:0","XA:1","A0:0",...A1(0),Z],["X:0","XA:2","A0:1",...A1(1),Z]].map(ids);
 assert(inner.every(valid),"internal pack");let paid=inner.flatMap(p=>p.filter(int));assert(new Set(paid).size===paid.length);
 let inside=ids(["B0:0","B0:1","B0:2","XA:0","XA:1","XA:2"]);assert(inside.every(int)&&cutOK(inside));assert(inside.every(p=>inside.every(q=>p===q||F.D.H[p][q]<1)));
 assert([...sources].every(v=>SS.has(v>>1)));
 return{m,cut:C.map(v=>Q.meta[v]),paths:pack.map(P=>P.map(v=>Q.meta[v])),internal:inside.map(v=>Q.meta[v]),innerPaths:inner.map(P=>P.map(v=>Q.meta[v]))};
}
function archivePacket(mode){let p=fullBandPacket(mode);p.weights=weightedSmall();p.phaseExact=(mode==="small"?[6,8]:[4,6,10,14]).map(phaseExact);return p;}
if(typeof module!=="undefined"&&require.main===module){let mode=process.argv[2]||"default";console.log(JSON.stringify(archivePacket(mode)));}
