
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

function pairedWitnesses(F,G,Q2){
 let {P,D,b,n}=F,inv=new Map(Q2.map.map((u,i)=>[u,i])),ed=Array.from({length:n},()=>Array(n).fill(null)),T=ed.map(r=>r.slice());for(let e of F.ev.E){ed[e.i][e.j]=e.e;T[e.i][e.j]=e.s;}
 let caps=Array.from({length:n},()=>[]),cups=caps.map(()=>[]),lows=caps.map(()=>[]);
 for(let u=0;u<n;u++){
  function cap(V,m){caps[u].push({V,m});let k=V.at(-1);for(let j=k+1;j<n;j++)if(T[k][j]<2&&(V.length===1||cmp(ed[V.at(-2)][k],ed[k][j])>0)){assert(V.length<=3);cap(V.concat(j),m&&T[k][j]===1);}}
  function cup(V,L){cups[u].push({V,L});let k=V.at(-1);for(let j=k+1;j<n;j++)if(V.length===1||cmp(ed[V.at(-2)][k],ed[k][j])<0){assert(V.length<=3);cup(V.concat(j),L&&T[k][j]===0);}}
  cap([u],true);cup([u],true);lows[u]=cups[u].filter(q=>q.L&&q.V.length-1===D.Lout[u]).map(q=>q.V);
 }
 let S=new Map(),R=new Map(),A=new Map(),raw=0;
 function track(M,V){let k=V.join(",");if(!M.has(k))M.set(k,{id:M.size,V});return M.get(k).id;}
 function add(V,W){let s=track(S,V.map(i=>inv.get(i))),t=track(R,W),key=s+","+t;raw++;if(!A.has(key))A.set(key,{s,t,V:[...new Set([...V,...W])].sort((a,b)=>a-b)});}
 for(let[u,w,k]of D.pairs){let h=D.H[u][w];for(let{V,m}of caps[w]){let z=V.at(-1),d=V.length-1;
  if(k==="rank"){if(m&&h+d+D.Lout[u]===b)for(let W of lows[u])add(W,V);}
  else{if(h+d+D.U[u][z]===b+2)for(let {V:W}of cups[u])if(W.at(-1)===z&&W.length-1===D.U[u][z]){let H=W.length>1&&T[W.at(-2)][z]===2;add(H?W.slice(0,-1):W,V);}}
 }}
 let S0=[...S.values()].sort((a,b)=>a.id-b.id).map(x=>x.V),R0=[...R.values()].sort((a,b)=>a.id-b.id).map(x=>x.V),W=[...A.values()];
 let X=exactTailUnion(F).W.map(w=>w.V.join(",")).sort(),Y=exactTailUnion(G).W.map(w=>w.V.join(",")).sort();
 assert(String(X)===String(R0.map(V=>V.join(",")).sort())&&String(Y)===String(S0.map(V=>V.join(",")).sort()),"projection exact");
 return{S:S0,R:R0,W,raw};
}
function evaluator(P,tails){
 let cache=new Map(),evals=0,pass=0;
 function evalIds(ids){let key=ids.join(",");if(cache.has(key))return cache.get(key);evals++;
  let W=ids.map(i=>tails[i]);let mini=W.filter(w=>!W.some(q=>q.length<w.length&&q.every(v=>w.includes(v))));if(!mini.length){let R={cut:[],bad:0,roots:0,points:0};cache.set(key,R);return R;}
  let T=[...new Set(mini.flat())].sort((a,b)=>a-b),X=T.map(v=>P[v]),G=make(X),pos=new Map(T.map((v,j)=>[v,j])),roots=[...new Set(mini.map(V=>V[0]))],bad=mini.filter(V=>V.length>3||G.V[pos.get(V[0])]!==V.length-1),st={rec:0,promote:0},cut=null;
  if(!bad.length){cut=localHit(X,roots.map(v=>pos.get(v)),3,2,st).map(v=>T[v]);assert(mini.every(V=>V.some(v=>cut.includes(v))));pass++;}
  let R={cut,bad:bad.length,roots:roots.length,points:T.length,st};cache.set(key,R);return R;
 }
 return{evalIds,stats:()=>({evals,pass,cache:cache.size})};
}
function repair(Q,maxE){
 let F=setupGeneral(Q),R=dualize(Q),G=setupGeneral(R),{S,T,R:U,W,raw}=pairedWitnesses(F,G,R),L=evaluator(G.P,S),M=evaluator(F.P,U),X=[...new Set(W.flatMap(w=>w.V))].sort((a,b)=>a-b),stats={states:0,attempts:[],first:null},f=null;
 function one(E){stats.states++;let V=W.filter(w=>!w.V.some(v=>E.includes(v))),s=[...new Set(V.map(w=>w.s))].sort((a,b)=>a-b),t=[...new Set(V.map(w=>w.t))].sort((a,b)=>a-b),A=L.evalIds(s),B=M.evalIds(t),c=[];
  if(A.cut)c.push({orientation:"source",cut:A.cut.map(v=>R.map[v])});if(B.cut)c.push({orientation:"tail",cut:B.cut});c.sort((a,b)=>a.cut.length-b.cut.length);
  if(c.length&&E.length+c[0].cut.length<=6){let H=[...new Set([...E,...c[0].cut])];assert(W.every(w=>w.V.some(v=>H.includes(v))));let D=compute(F.P.filter((_,i)=>!H.includes(i)),F.l,F.h,F.b-1);assert(D.rr[2]<=F.b-1&&D.C<=F.b+1);f={E,orientation:c[0].orientation,capCut:c[0].cut,cut:H};return true;}
  return false;
 }
 for(let k=0;k<=maxE;k++){let t=stats.states;function dfs(i,A){if(A.length===k)return one(A);for(let j=i;j<=X.length-(k-A.length);j++)if(dfs(j+1,A.concat(X[j])))return true;return false;}let yes=dfs(0,[]);stats.attempts.push({k,states:stats.states-t,yes});if(yes)break;}
 return{b:F.b,n:F.n,w:W.length,raw,sourceTails:S.length,targetTails:U.length,points:X.length,result:f,stats,cache:[L.stats(),M.stats()]};
}
function packet2(mode){
 let out=[],first=null;for(let i=0;i<(mode==="small"?8:30);i++){let b=4+rand(5),Q=canonicalLarge(b,true),R=repair(Q,mode==="small"?1:3);out.push(R);if(!first&&R.result&&R.result.E.length>=2)first={Q,R};}
 let totals={stocks:out.length,pass:out.filter(x=>x.result).length,distribution:{},W:out.reduce((s,x)=>s+x.w,0),raw:out.reduce((s,x)=>s+x.raw,0),states:out.reduce((s,x)=>s+x.stats.states,0)};for(let r of out){let k=r.result?.E.length??"fail";totals.distribution[k]=(totals.distribution[k]||0)+1;}return{mode,totals,first,out};
}

function endpointRepair(Q,maxE){
 let F=setupGeneral(Q),R=dualize(Q),G=setupGeneral(R),{S,R:U,W}=pairedWitnesses(F,G,R),X=[...new Set(W.flatMap(w=>w.V))].sort((a,b)=>a-b),B=new Map();
 for(let w of W){let u=R.map[S[w.s][0]],v=U[w.t][0],k=u+","+v;if(!B.has(k))B.set(k,{u,v,W:[]});B.get(k).W.push(w.V);}
 let E0=[...B.values()],states=0,stats=[],first=null,initial=null;
 function evalE(E){states++;let gone=new Set(E),adj=new Map();for(let{u,v,W}of E0)if(!gone.has(u)&&!gone.has(v)&&W.some(V=>V.every(x=>!gone.has(x)))){if(!adj.has(u))adj.set(u,[]);adj.get(u).push(v);}
  let M=new Map(),N=new Map();function aug(u,Z){for(let v of adj.get(u)||[]){if(Z.has(v))continue;Z.add(v);if(!M.has(v)||aug(M.get(v),Z)){M.set(v,u);N.set(u,v);return true;}}return false;}
  for(let u of adj.keys())aug(u,new Set());if(!E.length)initial={match:M.size,edges:[...adj.values()].reduce((s,v)=>s+v.length,0),roots:adj.size,targets:new Set([...adj.values()].flat()).size};
  if(M.size+E.length>6)return null;let A=new Set([...adj.keys()].filter(u=>!N.has(u))),C=new Set(),Q=[...A];for(let i=0;i<Q.length;i++){let u=Q[i];for(let v of adj.get(u)){if(N.get(u)===v||C.has(v))continue;C.add(v);if(M.has(v)&&!A.has(M.get(v))){A.add(M.get(v));Q.push(M.get(v));}}}
  let cover=[...adj.keys()].filter(u=>!A.has(u)).concat([...C]);assert(cover.length===M.size);let cut=[...new Set([...E,...cover])];assert(W.every(w=>w.V.some(v=>cut.includes(v))));let D=compute(F.P.filter((_,i)=>!cut.includes(i)),F.l,F.h,F.b-1);assert(D.rr[2]<=F.b-1&&D.C<=F.b+1);
  return{E,cover,cut,match:M.size};}
 for(let d=0;d<=maxE;d++){let st=states;function rec(i,A){if(A.length===d)return evalE(A);for(let j=i;j<=X.length-(d-A.length);j++){let q=rec(j+1,A.concat(X[j]));if(q)return q;}return null;}first=rec(0,[]);stats.push({d,states:states-st});if(first)break;}
 return{b:F.b,n:F.n,initial,first,states,stats};
}

function matchGraph(edges){let A=new Map();for(let[u,v]of edges){if(!A.has(u))A.set(u,new Set());A.get(u).add(v);}let M=new Map();function aug(u,seen){for(let v of A.get(u)){if(seen.has(v))continue;seen.add(v);if(!M.has(v)||aug(M.get(v),seen)){M.set(v,u);return true;}}return false;}for(let u of A.keys())aug(u,new Set());return{match:M.size,roots:A.size,targets:new Set([...A.values()].flatMap(x=>[...x])).size,edges:edges.length};}

function rewardExact(Q,save){
 let F=setupGeneral(Q),J=dualize(Q),G=setupGeneral(J),{W}=pairedWitnesses(F,G,J),X=[...new Set(W.flatMap(w=>w.V))].sort((a,b)=>a-b),inv=new Map(X.map((v,j)=>[v,j])),bits=W.map(w=>w.V.reduce((a,v)=>a|(1n<<BigInt(inv.get(v))),0n)),A=[...new Set(bits)];
 function cnt(x){let z=0;while(x){x&=x-1n;z++;}return z;}
 A.sort((a,b)=>cnt(a)-cnt(b)|| (a<b?-1:1));let B=[];for(let v of A)if(!B.some(w=>(v&w)===w))B.push(v);
 let tau=Infinity,cut=null,nodes=0,hitPrunes=0;function rec(E,W){nodes++;if(!W.length){if(cnt(E)<tau){tau=cnt(E);cut=E;}return;}if(cnt(E)>=tau){hitPrunes++;return;}let used=0n,k=0;for(let w of W)if(!(w&used)){used|=w;k++;}if(cnt(E)+k>=tau){hitPrunes++;return;}let e=W[0];for(let j=0;j<X.length;j++){let bit=1n<<BigInt(j);if(e&bit)rec(E|bit,W.filter(w=>!(w&bit)));}}rec(0n,B);
 let nu=0,pack=[],pn=0,packPrunes=0;assert(B.every(w=>cnt(w)>=2));function P(i,V,R){pn++;if(R.length+Math.floor((X.length-cnt(V))/2)<nu){packPrunes++;return;}if(R.length>nu){nu=R.length;pack=R.slice();}for(let j=i;j<B.length;j++)if(!(B[j]&V))P(j+1,V|B[j],R.concat(j));}P(0,0n,[]);
 let C=X.filter((v,j)=>cut>>BigInt(j)&1n),V=pack.map(i=>X.filter((v,j)=>B[i]>>BigInt(j)&1n));assert(W.every(w=>w.V.some(v=>C.includes(v)))&&new Set(V.flat()).size===V.flat().length);
 let names=A=>A.map(v=>Q.meta[v]);return{b:F.b,n:F.n,points:X.length,raw:W.length,union:A.length,mini:B.length,tau,nu,cut:C,cutNames:names(C),pack:V,packNames:V.map(names),nodes,hitPrunes,pn,packPrunes,masks:save?{labels:X,names:names(X),all:A.map(String),minimal:B.map(String)}:null};
}
function rewardPacket(mode){let out=[];for(let b of mode==="small"?[4,5]:[4,5,8,12]){let Q=hybrid(b);Q.l=Q.L;Q.h=Q.H;Q.b=b;let A=rewardExact(Q,b===4);assert(A.tau===6&&A.nu===3);out.push({kind:"hybrid",...A});let R=phaseStock(b),B=rewardExact(R,b===4);assert(B.tau===4&&B.nu===3);out.push({kind:"phase",...B});}return{mode,out};}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(rewardPacket(process.argv[2]||"default")));
