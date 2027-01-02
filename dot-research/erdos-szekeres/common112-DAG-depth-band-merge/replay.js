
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

function make(P){
 let n=P.length,E=Array.from({length:n},()=>Array(n).fill(null));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){check(P[i][0]<P[j][0]);E[i][j]=sub(P[j],P[i]);for(let k=j+1;k<n;k++)check(cross(E[i][j],sub(P[k],P[i]))!==0n,"GP");}
 let A=Array.from({length:n},()=>Array(n).fill(0)),B=A.map(a=>a.slice()),C=A.map(a=>a.slice()),U=Array(n).fill(0),V=U.slice(),R=U.slice();
 for(let j=0;j<n;j++)for(let i=0;i<j;i++){A[i][j]=B[i][j]=1;for(let k=0;k<i;k++){let z=cmp(E[k][i],E[i][j]);if(z<0)A[i][j]=Math.max(A[i][j],A[k][i]+1);else B[i][j]=Math.max(B[i][j],B[k][i]+1);}U[j]=Math.max(U[j],A[i][j]);let good=true;for(let k=j+1;k<n;k++)good&&=cmp(E[i][j],E[j][k])>0;if(good)R[j]=Math.max(R[j],B[i][j]);}
 for(let i=n-1;i>=0;i--)for(let j=i+1;j<n;j++){C[i][j]=1;for(let k=j+1;k<n;k++)if(cmp(E[i][j],E[j][k])>0)C[i][j]=Math.max(C[i][j],C[j][k]+1);V[i]=Math.max(V[i],C[i][j]);}
 return{E,A,B,C,U,V,R,cup:Math.max(0,...U),cap:Math.max(0,...V)};
}

function exactTailUnion(F){
 let {P,D,b,n}=F,ed=Array.from({length:n},()=>Array(n).fill(null)),types=ed.map(r=>r.slice());for(let e of F.ev.E){ed[e.i][e.j]=e.e;types[e.i][e.j]=e.s;}
 let all=Array.from({length:n},()=>[]);for(let w=0;w<n;w++){
  function rec(V,m){all[w].push({V:V.slice(),m});let u=V.at(-1);for(let j=u+1;j<n;j++)if(types[u][j]<2&&(V.length===1||cmp(ed[V.at(-2)][u],ed[u][j])>0)){assert(V.length<=4);rec(V.concat(j),m&&types[u][j]===1);}}
  rec([w],true);
 }
 let X=new Set(),W=new Map(),pairs=new Set(),raw=0;for(let[u,w,k]of D.pairs){let h=D.H[u][w],cnt=0;for(let{V,m}of all[w]){let z=V.at(-1),d=V.length-1,yes=k==="rank"?m&&h+d+D.Lout[u]===b:D.U[u][z]>=0&&h+d+D.U[u][z]===b+2;if(yes){X.add(w);V.forEach(v=>X.add(v));let key=V.join(",");if(!W.has(key))W.set(key,{V,kind:[]});if(!W.get(key).kind.includes(k))W.get(key).kind.push(k);raw++;cnt++;}}assert(cnt>0);pairs.add([u,w,k].join(","));}
 let allW=[...W.values()],mini=allW.filter(w=>!allW.some(q=>q.V.length<w.V.length&&q.V.every(v=>w.V.includes(v))));return{W:allW,T:[...X].sort((a,b)=>a-b),mini,MT:[...new Set(mini.flatMap(w=>w.V))].sort((a,b)=>a-b),raw,pairs:pairs.size};
}
function localHit(P,Q,A,d,st){
 let G=make(P),n=P.length;assert(G.cup<=A&&Q.every(v=>G.V[v]<=d));
 function rec(Q,d){st.rec++;Q=[...new Set(Q)].sort((a,b)=>a-b);if(!Q.length)return[];
  if(d===0){assert(Q.length===1&&Q[0]===n-1);return Q;}
  let X=Q.filter(v=>G.V[v]===d),Y=Q.filter(v=>G.V[v]<d),J=make(X.map(v=>P[v]));assert(!X.length||J.cup<=A-1&&J.cap<=d);
  let Z=X.filter((v,j)=>J.U[j]<=A-2);assert(Z.length<=binom(A+d-2,d));for(let v of X.filter(v=>!Z.includes(v)))for(let j=v+1;j<n;j++)if(G.C[v][j]===d){assert(G.V[j]===d-1);Y.push(j);st.promote++;}
  let H=[...new Set([...Z,...rec(Y,d-1)])];assert(H.length<=binom(A+d-1,d));return H;
 }
 return rec(Q,d);
}
function audit(Q,kind,dual=false){
 let F=setupGeneral(Q),{P,D,b,n}=F;assert(D.rr.every((v,i)=>v<=(dual?[3,3,b,2,1,1]:[3,3,b,1,1,2])[i])&&D.C===b+2&&D.rr[2]===b);
 let {MT:T,mini:W,raw,pairs}=exactTailUnion(F),S=T.map(v=>P[v]),G=make(S),pos=new Map(T.map((v,j)=>[v,j])),roots=[...new Set(W.map(w=>w.V[0]))],bad=W.filter(w=>w.V.length-1!==G.V[pos.get(w.V[0])]),badRoots=[...new Set(bad.map(w=>w.V[0]))],maxD=Math.max(...W.map(w=>w.V.length-1)),Hcuts=[];
 for(let q=1;q<n;q++)if(F.ev.E.filter(e=>e.i<q&&e.j>=q).every(e=>e.s===2))Hcuts.push(q);
 let st={rec:0,promote:0},cut=null,rank=null,chi=null;if(!bad.length&&maxD<=2){cut=localHit(S,roots.map(v=>pos.get(v)),3,2,st).map(v=>T[v]);assert(cut.length<=6&&W.every(w=>w.V.some(v=>cut.includes(v))));let PP=P.filter((_,i)=>!cut.includes(i)),K=compute(PP,F.l,F.h,b-1);rank=K.rr[2];chi=K.C;assert(rank<=b-1&&chi<=b+1);}
 let badCertificate=null;if(bad.length){let w=bad[0],v=pos.get(w.V[0]),d=G.V[v],path=[v];if(d>0){let j=G.C[v].findIndex(x=>x===d);assert(j>v);path.push(j);while(path.length<d+1){let i=path.at(-2),p=path.at(-1),need=d-path.length+2,z=G.C[p].findIndex((x,k)=>x===need-1&&k>p&&cmp(G.E[i][p],G.E[p][k])>0);assert(z>p);path.push(z);}}
   badCertificate={requested:w.V,kind:w.kind,ordinaryCap:path.map(v=>T[v]),length:d,requestedNames:Q.meta&&w.V.map(v=>Q.meta[v]),ordinaryNames:Q.meta&&path.map(v=>Q.meta[T[v]])};}
 return{kind,b,n,T:T.length,raw,witnesses:W.length,pairs,roots:roots.length,maxD,bad:bad.length,badRoots:badRoots.length,badCertificate,badRank:bad.filter(w=>w.kind.includes("rank")).length,badPoly:bad.filter(w=>w.kind.includes("max")).length,Hcuts,cut,rank,chi,stats:st};
}

function dualize(Q){
 let P=Q.P.map(p=>p.map(BigInt)),l=(Q.l||Q.L).map(BigInt),h=(Q.h||Q.H).map(BigInt),R=P.map(([x,y],i)=>({p:[h[1]*x-h[0]*y,-h[0]*x],i})).sort((a,b)=>a.p[0]<b.p[0]?-1:1);
 let l2=[h[1]*l[0]-h[0]*l[1],-h[0]*l[0]],h2=[1n,0n];assert(l2[0]>0n);
 return{P:R.map(v=>v.p.map(String)),l:l2.map(String),h:h2.map(String),b:Q.b,map:R.map(v=>v.i),meta:Q.meta&&R.map(v=>Q.meta[v.i])};
}
function Qmat(D){let n=D.H.length,A=Array.from({length:n},()=>Array(n).fill(-99999));for(let u=0;u<n;u++)for(let w=u;w<n;w++)if(D.H[u][w]>=0)for(let z=w;z<n;z++)if(D.U[u][z]>=0&&D.LM[w][z]>=0)A[u][w]=Math.max(A[u][w],D.U[u][z]+D.LM[w][z]);return A;}
function dualAudit(Q,kind){
 let F=setupGeneral(Q),Q2=dualize(Q),G=setupGeneral(Q2),n=F.n,inv=new Map(Q2.map.map((u,j)=>[u,j])),A=Qmat(F.D),B=Qmat(G.D),checks=0;
 assert(F.D.C===G.D.C&&F.D.rr[2]===G.D.rr[2]&&F.D.rr[0]===G.D.rr[1]&&F.D.rr[1]===G.D.rr[0]);
 for(let u=0;u<n;u++)for(let w=u;w<n;w++){
  let a=inv.get(w),z=inv.get(u);assert(F.D.H[u][w]===G.D.H[a][z],"H dual");if(F.D.H[u][w]>=0){assert(A[u][w]===B[a][z],"Q dual "+JSON.stringify({u,w,a,z,A:A[u][w],B:B[a][z]}));assert(F.D.Lout[u]===Math.max(...G.D.MC[z])&&Math.max(...F.D.MC[w])===G.D.Lout[a]);checks++;}
 }
 let old=F.D.pairs.map(([u,w,k])=>[inv.get(w),inv.get(u),k].join(",")).sort(),now=G.D.pairs.map(v=>v.join(",")).sort();assert(String(old)===String(now),"pair dual");
 let R=audit(Q,kind),S=audit(Q2,kind,true);if(S.cut){let H=S.cut.map(i=>Q2.map[i]),P=F.P.filter((_,i)=>!H.includes(i)),D=compute(P,F.l,F.h,F.b-1);assert(D.rr[2]<=F.b-1&&D.C<=F.b+1);S.originalCut=H;}
 return{R,S,checks,pairs:old.length};
}

function bandPotential(Q){
 let F=setupGeneral(Q),D=F.D,groups=[];for(let e of D.pairs.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1])){if(!groups.length||e[0]>groups.at(-1).hi)groups.push({lo:e[0],hi:e[1],P:[e]});else{let q=groups.at(-1);q.hi=Math.max(q.hi,e[1]);q.P.push(e);}}
 for(let G of groups){let U=[...new Set(G.P.map(p=>p[0]))],s=new Map(U.map(u=>[u,0])),edges=[];for(let[u,w,k]of G.P)for(let r of U)if(D.H[r][w]>=0)edges.push([r,u,D.H[r][w]-D.H[u][w]]);
  let changed=false;for(let i=0;i<U.length;i++){changed=false;for(let[r,u,k]of edges)if(s.get(u)<s.get(r)+k){s.set(u,s.get(r)+k);changed=true;}if(!changed)break;}if(changed){G.fail=true;continue;}
  let P=Array(F.n).fill(-99999);for(let u of U)for(let v=0;v<F.n;v++)if(D.H[u][v]>=0)P[v]=Math.max(P[v],s.get(u)+D.H[u][v]);let V0=new Set();for(let[u,w,k]of G.P){assert(P[w]===s.get(u)+D.H[u][w]);for(let v=u;v<=w;v++)if(D.H[u][v]>=0&&D.H[v][w]>=0&&D.H[u][v]+D.H[v][w]===D.H[u][w]){assert(P[v]===s.get(u)+D.H[u][v]);V0.add(v);}}
  G.s=[...s];G.S=Math.max(...s.values());G.e=Math.min(...G.P.map(([u,w,k])=>P[w]));G.P0=P;G.V=[...V0];
 }
 if(groups.some(q=>q.fail))return{b:F.b,n:F.n,groups:groups.map(({P0,V,...q})=>q),pass:false};
 for(let i=groups.length-1;i>=0;i--){let q=groups[i];q.t=Math.max(q.S+1,...groups.slice(i+1).map(r=>r.t+F.b+q.S-r.e));if(q.t>=q.e)return{b:F.b,n:F.n,groups:groups.map(({P0,V,...q})=>q),pass:false};q.cut=q.V.filter(v=>q.P0[v]===q.t);}
 let cut=[...new Set(groups.flatMap(g=>g.cut))];assert(cut.length<=6);for(let i=0;i<cut.length;i++)for(let j=i+1;j<cut.length;j++)assert(D.H[cut[i]][cut[j]]<0&&D.H[cut[j]][cut[i]]<0);let E=compute(F.P.filter((_,j)=>!cut.includes(j)),F.l,F.h,F.b-1);assert(E.rr[2]<=F.b-1&&E.C<=F.b+1);
 return{b:F.b,n:F.n,groups:groups.map(({P0,V,...q})=>q),cut,pass:true,reduced:[E.rr[2],E.C]};
}

function spanReport(Q){
 let F=setupGeneral(Q),D=F.D,h=F.h,tx=F.P.map(v=>h[0]*v[1]-h[1]*v[0]),N=F.n,ed=Array.from({length:N},()=>[]);for(let e of F.ev.E)if(e.s===2)ed[e.i].push(e.j);
 function pack(mode){let a=mode==="x"?F.P.map(p=>p[0]):tx,L=D.pairs.slice().sort((u,v)=>a[u[1]]<a[v[1]]?-1:a[u[1]]>a[v[1]]?1:0),P=[];for(let e of L)if(!P.length||a[e[0]]>a[P.at(-1)[1]])P.push(e);
 let cuts=[],paths=[];for(let i=0;i<P.length;i++){let[u,w,k]=P[i],h=D.H[u][w],V=[u];while(V.at(-1)!==w){let v=V.at(-1),j=ed[v].find(j=>D.H[j][w]===D.H[v][w]-1);assert(j!==undefined);V.push(j);}assert(V.length===h+1);let ell=1+4*(P.length-1-i);assert(ell<h);cuts.push(V[ell]);paths.push({pair:P[i],h,ell,point:V[ell]});}for(let i=0;i<cuts.length;i++)for(let j=i+1;j<cuts.length;j++)assert(D.H[cuts[i]][cuts[j]]<0&&D.H[cuts[j]][cuts[i]]<0);return{mode,P,paths,cuts};}
 return{xp:pack("x"),tp:pack("t")};
}
function replay(Q){let F=setupGeneral(Q);assert(String(F.D.rr)===String([3,3,F.b,1,1,2])&&F.D.C===F.b+2&&F.n===6*F.b-5);let B=bandPotential(Q),P=spanReport(Q);assert(B.pass&&B.groups.length===4&&B.cut.length===6);return{band:B,spans:P};}
if(typeof module!=="undefined"&&require.main===module){const Q=JSON.parse(require("fs").readFileSync(require("path").join(__dirname,"example.json"),"utf8"));console.log(JSON.stringify(replay(Q)));}
