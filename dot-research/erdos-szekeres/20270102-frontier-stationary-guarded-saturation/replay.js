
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
 function add(V,W,kind){let s=track(S,V.map(i=>inv.get(i))),t=track(R,W),key=s+","+t;raw++;if(!A.has(key))A.set(key,{s,t,V:[...new Set([...V,...W])].sort((a,b)=>a-b),kinds:[]});if(!A.get(key).kinds.includes(kind))A.get(key).kinds.push(kind);}
 for(let[u,w,k]of D.pairs){let h=D.H[u][w];for(let{V,m}of caps[w]){let z=V.at(-1),d=V.length-1;
  if(k==="rank"){if(m&&h+d+D.Lout[u]===b)for(let W of lows[u])add(W,V,k);}
  else{if(h+d+D.U[u][z]===b+2)for(let {V:W}of cups[u])if(W.at(-1)===z&&W.length-1===D.U[u][z]){let H=W.length>1&&T[W.at(-2)][z]===2;add(H?W.slice(0,-1):W,V,k);}}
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

function coneRanks(F,R,T){
 let n=F.n,oldR=new Set(R),oldT=new Set(T),c=Array(n).fill(0),p=c.slice(),m=c.slice(),q=c.slice();
 for(let e of F.ev.E.slice().reverse()){let{i,j,s}=e;if(oldR.has(i)&&oldR.has(j)){if(s===0)c[i]=Math.max(c[i],c[j]+1);if(s<2)p[i]=Math.max(p[i],p[j]+1);}}
 for(let e of F.ev.E){let{i,j,s}=e;if(oldT.has(i)&&oldT.has(j)){if(s===1)m[i]=Math.max(m[i],m[j]+1);if(s<2)q[i]=Math.max(q[i],q[j]+1);}}
 // R cup-out needs descending event order (done); T cap-out increasing event order (done).
 return{c,p,m,q};
}
function setupPaired(Q){
 let F=setupGeneral(Q),J=dualize(Q),G=setupGeneral(J),A=pairedWitnesses(F,G,J);for(let w of A.W){w.L=A.S[w.s].map(i=>J.map[i]);w.T=A.R[w.t];w.u=w.L[0];w.w=w.T[0];}return{Q,F,J,G,A};
}
function coneCommon(Z,V){
 let {F,J,G,A}=Z,n=F.n,adj=Array.from({length:n},()=>new Set());for(let{i,j,s}of F.ev.E)if(s===2)adj[i].add(j);
 let R=Array.from({length:n},(_,i)=>i).filter(i=>V.every(v=>adj[i].has(v))),T=Array.from({length:n},(_,i)=>i).filter(i=>V.every(v=>adj[v].has(i))),RS=new Set(R),TS=new Set(T),K=coneRanks(F,R,T);
 for(let u of R)for(let w of T)assert(adj[u].has(w));for(let u of R)assert(K.c[u]<=1&&K.p[u]<=2);for(let w of T)assert(K.m[w]<=2&&K.q[w]<=2);
 const sep=A.W.filter(w=>w.L.every(v=>RS.has(v))&&w.T.every(v=>TS.has(v)));
 return{R,T,K,sep,RS,TS};
}
function coneVertex(Z,v){
 let {F,J,G,A}=Z,{D,b,n}=F,C=coneCommon(Z,[v]),K=C.K,R=C.R,T=C.T;
 let W=C.sep.filter(e=>D.H[e.u][v]>=0&&D.H[v][e.w]>=0&&D.H[e.u][v]+D.H[v][e.w]===D.H[e.u][e.w]);
 if(!W.length)return null;
 let sr=Math.max(...R.map(u=>D.H[u][v]-1+K.c[u])),pr=Math.max(...R.map(u=>D.H[u][v]-1+K.p[u])),st=Math.max(...T.map(w=>D.H[v][w]-1+K.m[w])),pt=Math.max(...T.map(w=>D.H[v][w]-1+K.q[w]));
 assert(sr+st+2<=b&&pr+pt+3<=b+2);
 let rank=W.some(e=>e.kinds.includes("rank")),poly=W.some(e=>e.kinds.includes("max"));if(rank)assert(sr+st+2===b&&pr-sr+pt-st<=1);if(poly)assert(pr+pt+3===b+2);if(rank&&poly)assert(pr-sr+pt-st===1);
 let side=rank&&pr===sr?"source":"tail";if(rank&&side==="tail")assert(pt===st);
 let paths=side==="source"?W.map(e=>A.S[e.s]):W.map(e=>e.T),I=side==="source"?R.map(u=>J.map.indexOf(u)).sort((a,b)=>a-b):T,PP=(side==="source"?G:F).P,YY=I.map(v=>PP[v]),M=make(YY),inv=new Map(I.map((u,j)=>[u,j])),roots=[...new Set(paths.map(V=>V[0]))].map(u=>inv.get(u));
 for(let P of paths)assert(P.length<=3&&P.length-1===M.V[inv.get(P[0])]);
 let H=localHit(YY,roots,3,2,{rec:0,promote:0}).map(i=>I[i]);assert(paths.every(P=>P.some(i=>H.includes(i))));let cut=side==="source"?H.map(i=>J.map[i]):H;assert(cut.length<=6);
 return{v,R:R.length,T:T.length,sr,pr,st,pt,rank,poly,witnesses:W.length,side,cut,sourceRoots:new Set(W.map(x=>x.u)).size,targetRoots:new Set(W.map(x=>x.w)).size};
}
function phasePot(Z,V){
 let {F,A}=Z,{D,n,b}=F,C=coneCommon(Z,V),{K,R,T}=C,rep=new Set(),S=new Set(),M=new Set();for(let w of C.sep)for(let k of w.kinds){rep.add([w.u,w.w,k].join(","));S.add(w.u);M.add(w.w);}
 let pairs=D.pairs.filter(p=>rep.has(p.join(","))),all=pairs.length===D.pairs.length;if(!pairs.length)return{V:V.length,R:R.length,T:T.length,pairs:0,all};
 let F0=Array(n).fill(-99999),F1=F0.slice();for(let u of S)for(let v=0;v<n;v++)if(D.H[u][v]>=0){F0[v]=Math.max(F0[v],K.p[u]+D.H[u][v]);F1[v]=Math.max(F1[v],Math.max(K.c[u],K.p[u]-1)+D.H[u][v]);}
 let delta=F0.map((v,i)=>v<0?-1:v-F1[i]);assert(delta.every(v=>v===-1||v===0||v===1));
 for(let u of S)for(let w of M)if(D.H[u][w]>=0){let h=D.H[u][w],mu=K.p[u]-K.c[u],nu=K.q[w]-K.m[w],x=K.c[u]+K.m[w]+Math.max(0,mu+nu-1),a=K.p[u]+Math.max(K.m[w],K.q[w]-1),z=Math.max(K.c[u],K.p[u]-1)+K.q[w];assert(x===Math.min(a,z)&&h+x<=b&&(nu>0?x===a:x===z));}
 let stats={phase0:0,phase1:0,edge0:0,edge1:0,switch01:0,switch10:0,inside01:0,inside10:0,rankF0skip:0,polyF1skip:0,zeroRank:0,dt0:0,dt1:0},SW=[],AP=new Set(),AR=new Set(),VS=new Set(V),switchPairs=new Set();
 for(let[u,w,k]of pairs){let h=D.H[u][w],mu=K.p[u]-K.c[u],nu=K.q[w]-K.m[w],a=nu>0?0:1,P=a?F1:F0,si=a?Math.max(K.c[u],K.p[u]-1):K.p[u],ti=a?K.q[w]:Math.max(K.m[w],K.q[w]-1);assert(si+h+ti===b&&P[w]+ti===b);if(a)stats.phase1++;else stats.phase0++;if(k==='rank'&&mu===0&&nu===0)stats.zeroRank++;for(let v=0;v<n;v++)if(D.H[u][v]>=0&&D.H[v][w]>=0&&D.H[u][v]+D.H[v][w]===h)(k==='rank'?AR:AP).add(v);
  for(let e of F.ev.E)if(e.s===2&&D.H[u][e.i]>=0&&D.H[e.j][w]>=0&&D.H[u][e.i]+1+D.H[e.j][w]===h){let p=e.i,q=e.j;assert(P[q]===P[p]+1);if(k==="rank"){assert(F1[q]===F1[p]+1);if(F0[q]>F0[p]+1){assert(mu===0&&nu===0&&delta[p]===0&&delta[q]===1);stats.rankF0skip++;switchPairs.add([u,w].join(','));}}else{assert(F0[q]===F0[p]+1);if(F1[q]>F1[p]+1){assert(mu>=1&&nu>=1&&delta[p]===1&&delta[q]===0);stats.polyF1skip++;}}if(a){stats.edge1++;assert(delta[q]>=delta[p]);if(delta[q]>delta[p]){stats.switch01++;if(VS.has(p)&&VS.has(q))stats.inside01++;if(SW.length<5)SW.push({u,w,p,q,a});}}else{stats.edge0++;assert(delta[q]<=delta[p]);if(delta[q]<delta[p]){stats.switch10++;if(VS.has(p)&&VS.has(q))stats.inside10++;if(SW.length<5)SW.push({u,w,p,q,a});}}}
 }
 for(let v of V){if(delta[v]===0)stats.dt0++;else if(delta[v]===1)stats.dt1++;}
 
 let cuts=[],best=null,center=null,globalSix=null,switchRepair=null;
 function testCut(X,kinds,checkMax=false){let B=new Set(X),AD=Array.from({length:n},()=>[]);for(let e of F.ev.E)if(e.s===2&&!B.has(e.i)&&!B.has(e.j))AD[e.i].push(e.j);
  let L=new Map();for(let [u,w,k]of pairs)if(kinds.includes(k)){if(!L.has(u)){let H=Array(n).fill(-99999);if(!B.has(u))H[u]=0;for(let v=u;v<n;v++)if(H[v]>=0)for(let q of AD[v])H[q]=Math.max(H[q],H[v]+1);L.set(u,H);}if(L.get(u)[w]===D.H[u][w])assert(A.W.filter(z=>z.u===u&&z.w===w&&z.kinds.includes(k)).every(z=>z.V.some(v=>B.has(v))));}
  if(checkMax&&all&&kinds.length===2){let Z=compute(F.P.filter((_,i)=>!B.has(i)),F.l,F.h,b-1);assert(Z.C<=b+1&&Z.rr[2]<=b-1);return[Z.rr[2],Z.C];}return null;
 }
 if(b>=8){for(let t=3;t<=b-3;t++){
  let P=[...AP].filter(v=>F0[v]===t);assert(P.length<=6);testCut(P,["max"]);
  if(!stats.rankF0skip){let H=[...new Set([...AP,...AR])].filter(v=>F0[v]===t);assert(H.length<=6);let reduced=testCut(H,["rank","max"]);if(!globalSix||H.length<globalSix.cut.length)globalSix={t,cut:H,reduced};}
  for(let f of [t-1,t]){let R0=[...AR].filter(v=>F1[v]===f),H=[...new Set([...P,...R0])];assert(R0.length<=6);let reduced=testCut(H,["rank","max"]);let rec={t,f,cut:H,reduced,inside:H.every(v=>VS.has(v))};cuts.push(rec);if(!best||H.length<best.cut.length)best=rec;if(rec.inside&&(!center||H.length<center.cut.length))center=rec;}
 }assert(cuts.filter(c=>c.t===3||c.t===5).some(c=>c.cut.length<=9));assert(best.cut.length<=9);if(!stats.zeroRank)assert(globalSix);for(let c of [best,center,globalSix])if(c)c.reduced=testCut(c.cut,["rank","max"],true);}
 
 if(switchPairs.size){
  let W=C.sep.filter(w=>w.kinds.includes("rank")&&switchPairs.has([w.u,w.w].join(","))),I=R.map(u=>Z.J.map.indexOf(u)).sort((a,b)=>a-b),Y=I.map(v=>Z.G.P[v]),D0=make(Y),pos=new Map(I.map((u,j)=>[u,j])),paths=W.map(w=>A.S[w.s]);
  for(let P of paths)assert(P.length<=2&&D0.V[pos.get(P[0])]===P.length-1);let st={rec:0,promote:0},H=localHit(Y,[...new Set(paths.map(P=>pos.get(P[0])))],3,1,st).map(i=>Z.J.map[I[i]]);assert(H.length<=3&&W.every(w=>w.L.some(v=>H.includes(v))));
  let complete=A.W.filter(w=>w.kinds.includes("rank")&&switchPairs.has([w.u,w.w].join(","))).every(w=>w.L.every(v=>C.RS.has(v)));
  let more=null;if(complete){assert(A.W.filter(w=>w.kinds.includes("rank")&&switchPairs.has([w.u,w.w].join(","))).every(w=>w.L.some(v=>H.includes(v))));
   let left=new Set();for(let w of A.W)if(!w.V.some(v=>H.includes(v)))for(let k of w.kinds)if(rep.has([w.u,w.w,k].join(",")))left.add([w.u,w.w,k].join(","));
   let B=pairs.filter(q=>left.has(q.join(","))),active=new Set();for(let[u,w,k]of B){assert(k!=="rank"||!switchPairs.has([u,w].join(",")));let h=D.H[u][w];for(let v=0;v<n;v++)if(D.H[u][v]>=0&&D.H[v][w]>=0&&D.H[u][v]+D.H[v][w]===h)active.add(v);}
   for(let t=3;t<=b-3;t++){let C=[...active].filter(v=>F0[v]===t);assert(C.length<=6);let X=[...new Set([...H,...C])];if(!more||X.length<more.cut.length){let reduced=testCut(X,["rank","max"]);more={t,center:C,cut:X,reduced};}}
  }
  if(more)more.reduced=testCut(more.cut,["rank","max"],true);switchRepair={pairs:switchPairs.size,separatedWitnesses:W.length,markerCut:H,complete,more};
 }
 return{V:V.length,R:R.length,T:T.length,pairs:pairs.length,all,stats,SW,sourceRoots:S.size,targetRoots:M.size,best,center,globalSix,switchRepair};
}
function tests(Q,kind){
 let Z=setupPaired(Q),F=Z.F,rows=new Map();for(let i=0;i<F.n;i++)if(F.D.alpha[i]<=2&&F.D.Hin[i]&&F.D.beta[i]>=3){let r=F.D.beta[i];if(!rows.has(r))rows.set(r,[]);rows.get(r).push(i);}
 let rr=[...rows].filter(([r,R])=>R.length===6).sort((a,b)=>a[0]-b[0]),mid=rr[Math.floor(rr.length/2)]?.[1]||[],V=rr.slice(2,-2).flatMap(q=>q[1]),C=mid.map(v=>coneVertex(Z,v)).filter(Boolean),P=V.length?phasePot(Z,V):mid.length?phasePot(Z,mid):null;
 return{kind,b:F.b,n:F.n,rows:rr.length,cone:C,pot:P};
}

function defectAudit(Z,V,explicit=null){
 let {F,J,G,A}=Z,{D,n,b}=F,C=explicit||coneCommon(Z,V),{R,T,K}=C,rep=new Set(),U=new Set(),W=new Set();for(let w of C.sep)for(let k of w.kinds){rep.add([w.u,w.w,k].join(","));U.add(w.u);W.add(w.w);}
 let pairs=D.pairs.filter(p=>rep.has(p.join(",")));if(!pairs.length)return{pairs:0,all:false};
 let I=R.map(u=>J.map.indexOf(u)).sort((a,b)=>a-b),a0=make(I.map(i=>G.P[i])).V,d0=make(T.map(v=>F.P[v])).V,a=Array(n).fill(-1),d=a.slice();for(let j=0;j<I.length;j++)a[J.map[I[j]]]=a0[j];for(let j=0;j<T.length;j++)d[T[j]]=d0[j];
 let checks=0;for(let u of U)for(let w of W)if(D.H[u][w]>=0){assert(a[u]>=K.p[u]&&d[w]>=K.q[w]&&D.H[u][w]+a[u]+d[w]+1<=b+2);checks++;}
 let F0=Array(n).fill(-99999),F1=F0.slice(),FR=F0.slice();for(let u of U)for(let v=0;v<n;v++)if(D.H[u][v]>=0){F0[v]=Math.max(F0[v],a[u]+D.H[u][v]);F1[v]=Math.max(F1[v],Math.max(K.c[u],a[u]-1)+D.H[u][v]);FR[v]=Math.max(FR[v],K.c[u]+D.H[u][v]);}
 let delta=F0.map((p,i)=>p<0?-1:p-F1[i]);assert(delta.every(x=>x===-1||x===0||x===1));let S=new Set(),TT=new Set(),Z0=new Set(),st={poly:0,srcDef:0,tgtDef:0,none:0,edge:0,switch:0,srcVertices:0,tgtVertices:0,zeroVertices:0,closure:0};
 for(let[u,w,k]of pairs){let h=D.H[u][w],ds=a[u]-K.c[u],dt=d[w]-K.m[w];if(k==="max"){assert(a[u]===K.p[u]&&d[w]===K.q[w]&&h+a[u]+d[w]+1===b+2);st.poly++;}
 else{assert(ds>=0&&dt>=0&&ds+dt<=1);let V0=ds?S:dt?TT:Z0;if(ds)st.srcDef++;else if(dt)st.tgtDef++;else st.none++;for(let v=0;v<n;v++)if(D.H[u][v]>=0&&D.H[v][w]>=0&&D.H[u][v]+D.H[v][w]===h){V0.add(v);assert(FR[v]===K.c[u]+D.H[u][v]);if(ds)assert(delta[v]===1);if(dt)assert(delta[v]===0);}}
  for(let e of F.ev.E)if(e.s===2&&D.H[u][e.i]>=0&&D.H[e.j][w]>=0&&D.H[u][e.i]+1+D.H[e.j][w]===h){let p=e.i,q=e.j;st.edge++;if(k==="rank"){assert(F1[q]===F1[p]+1&&FR[q]===FR[p]+1);if(F0[q]===F0[p]+2){st.switch++;assert(!ds&&!dt&&delta[p]===0&&delta[q]===1);}}else assert(F0[q]===F0[p]+1);}
 }
 assert([...S].every(v=>!TT.has(v)));let reached=new Set(S);for(let p=0;p<n;p++)if(reached.has(p))for(let e of F.ev.E)if(e.i===p&&e.s===2&&FR[e.j]===FR[p]+1)reached.add(e.j);assert([...TT].every(v=>!reached.has(v)));
 st.srcVertices=S.size;st.tgtVertices=TT.size;st.zeroVertices=Z0.size;st.closure=reached.size;
 return{R:R.length,T:T.length,pairs:pairs.length,all:pairs.length===F.D.pairs.length,checks,st};
}
function defectTest(Q,kind){
 let Z=setupPaired(Q),F=Z.F,rows=new Map();for(let i=0;i<F.n;i++)if(F.D.alpha[i]<=2&&F.D.Hin[i]&&F.D.beta[i]>=3){let r=F.D.beta[i];if(!rows.has(r))rows.set(r,[]);rows.get(r).push(i);}
 let rr=[...rows].filter(([r,R])=>R.length===6).sort((a,b)=>a[0]-b[0]),mid=rr[Math.floor(rr.length/2)]?.[1]||[],V=rr.slice(2,-2).flatMap(q=>q[1]),P=V.length?defectAudit(Z,V):mid.length?defectAudit(Z,mid):null,C=mid.map(v=>defectAudit(Z,[v]));
 return{kind,b:F.b,n:F.n,mid:C,pot:P};
}

function explicitCones(Z,R,T){
 let {F,A}=Z,RS=new Set(R),TS=new Set(T),edges=Array.from({length:F.n},()=>new Set());for(let e of F.ev.E)if(e.s===2)edges[e.i].add(e.j);
 for(let u of R)for(let w of T)assert(edges[u].has(w));
 let K=coneRanks(F,R,T),sep=A.W.filter(w=>w.L.every(v=>RS.has(v))&&w.T.every(v=>TS.has(v)));
 assert(R.every(u=>K.c[u]<=1&&K.p[u]<=2)&&T.every(w=>K.m[w]<=2&&K.q[w]<=2));
 return{R,T,K,sep,RS,TS};
}
function oppositeFamily(t){
 let old=[[0n,2n],[10n,0n],[100n,100n],[110n,95n],[120n,87n],[10000n,1n],[100000n,4n],[1000000n,5n],[1000001n,3n]],Q=1000000n*BigInt(t+1)**2n,M=2n*Q*BigInt(t+1),B=1000001n,C=10000n*(B+1n)**4n*(M+1n)**2n,P=[],meta=[],parent=[];
 for(let i=0;i<old.length;i++)for(let j=0;j<=(i===0||i===5?t:0);j++){let k=BigInt(j),x=Q*k,y=(i===0?2n*Q:Q/20000n)*k-k*k;P.push([C*old[i][0]+x,C*old[i][1]+y]);meta.push(i+":"+j);parent.push(i);}
 return{P:P.map(p=>p.map(String)),meta,parent,l:["1","-1"],h:["1","0"],b:3+t};
}
function oppositeCheck(t){
 let Q=oppositeFamily(t),Z=setupPaired(Q),F=Z.F,{D,n,b}=F,par=Q.parent,rootA=Q.meta.indexOf("0:0"),rootB=Q.meta.indexOf("1:0"),targetA=Q.meta.indexOf("2:0"),targetB=Q.meta.indexOf("7:0"),R=par.map((v,j)=>v===0||v===1?j:-1).filter(v=>v>=0),T=par.map((v,j)=>[2,3,4,7,8].includes(v)?j:-1).filter(v=>v>=0),C=explicitCones(Z,R,T),D0=defectAudit(Z,[],C);
 assert(String(D.rr)===String([3,3,b,1,1,2])&&D.C===b+2&&n===9+2*t);assert(D0.st.srcDef>0&&D0.st.tgtDef>0);
 let H1=par.map((v,j)=>v===0?j:-1).filter(v=>v>=0).concat(targetA),H2=[rootB,...par.map((v,j)=>v===5?j:-1).filter(v=>v>=0),Q.meta.indexOf("6:0"),targetB],S=new Set(H1);
 assert(H1.length-1===t+1&&H2.length-1===t+3&&H2.every(v=>!S.has(v))&&H1.slice(1).every((v,j)=>D.H[H1[j]][v]>=1)&&H2.slice(1).every((v,j)=>D.H[H2[j]][v]>=1)&&D.H[rootA][targetA]===t+1&&D.H[rootB][targetB]===t+3);
 let poly=H1.concat([Q.meta.indexOf("3:0"),Q.meta.indexOf("4:0"),rootB]).sort((a,b)=>a-b);assert(poly.length===b+2&&strictHullLocal(poly.map(v=>F.P[v]))===b+2);
 let I=R.map(u=>Z.J.map.indexOf(u)).sort((a,b)=>a-b),A=make(I.map(v=>Z.G.P[v])).V,a=new Map(I.map((i,j)=>[Z.J.map[i],A[j]])),D2=make(T.map(v=>F.P[v])).V,d=new Map(T.map((u,j)=>[u,D2[j]]));
 assert(a.get(rootA)===1&&C.K.c[rootA]===0&&a.get(rootB)===0&&C.K.c[rootB]===0&&d.get(targetA)===2&&C.K.m[targetA]===2&&d.get(targetB)===1&&C.K.m[targetB]===0);
 return{t,b,n,rank:D.rr,chi:D.C,R:R.map(v=>Q.meta[v]),T:T.map(v=>Q.meta[v]),H1:H1.map(v=>Q.meta[v]),H2:H2.map(v=>Q.meta[v]),defect:D0,poly:poly.map(v=>Q.meta[v])};
}
function strictHullLocal(P){if(P.length<=2)return P.length;let a=Q=>{let R=[];for(let p of Q){while(R.length>1&&cross(sub(R.at(-1),R.at(-2)),sub(p,R.at(-1)))<=0n)R.pop();R.push(p);}return R.length;};return a(P)+a(P.slice().reverse())-2;}
function finalPacket(mode){let out=[];for(let b of mode==="small"?[8,12]:[8,12,16]){let Q=phaseStock(b);out.push(defectTest(Q,"phase"));let R=hybrid(b);R.l=R.L;R.h=R.H;R.b=b;out.push(defectTest(R,"hybrid"));}for(let i=0;i<(mode==="small"?4:15);i++){let b=6+rand(5),Q=canonicalLarge(b,true);out.push(defectTest(Q,"canonical"));}
 let opposite=(mode==="small"?[0,1,4]:[0,1,2,5,9,16]).map(oppositeCheck),C=out.flatMap(o=>[...o.mid,...(o.pot?[o.pot]:[])]).filter(o=>o.st);C.push(...opposite.map(o=>o.defect));return{mode,out,opposite,totals:{stocks:out.length+opposite.length,checks:C.reduce((s,o)=>s+o.checks,0),pairs:C.reduce((s,o)=>s+o.pairs,0),nonempty:C.length,both:C.filter(o=>o.st.srcDef&&o.st.tgtDef).length,src:C.reduce((s,o)=>s+o.st.srcDef,0),tgt:C.reduce((s,o)=>s+o.st.tgtDef,0),zero:C.reduce((s,o)=>s+o.st.none,0),edge:C.reduce((s,o)=>s+o.st.edge,0)}};
}


function actualCritical(F){let {D,n}=F,V=new Set(),E=new Map(),forced1=new Set(),forced0=new Set(),paths=0;for(let[u,w,k]of D.pairs){let h=D.H[u][w];assert(h>=0);forced1.add(2*w);forced0.add(2*u+1);
 for(let v=0;v<n;v++)if(D.H[u][v]>=0&&D.H[v][w]>=0&&D.H[u][v]+D.H[v][w]===h)V.add(v);
 for(let e of F.ev.E)if(e.s===2&&D.H[u][e.i]>=0&&D.H[e.j][w]>=0&&D.H[u][e.i]+1+D.H[e.j][w]===h){E.set(e.i+","+e.j,[e.i,e.j]);paths++;}}
 return{V:[...V].sort((a,b)=>a-b),E:[...E.values()],forced1,forced0,paths};
}
function antCut(F,K,allowed,weighted=false){let{D,n}=F,{V,E,forced1,forced0}=K,S=new Set(V),adj=Array.from({length:2*n},()=>[]),arc=[];
 function add(v,u,k){adj[v].push({u,k});arc.push([v,u,k]);}
 for(let v of V){add(2*v+1,2*v,"before-after");if(!allowed(v))add(2*v,2*v+1,"forbidden");}
 for(let p of V)for(let q of V)if(D.H[p][q]>=1)add(2*p,2*q+1,"H");
 for(let[p,q]of E)add(2*q+1,2*p,"critical-back");
 let seen=new Set(forced1),pred=new Map(),A=[...forced1];for(let v of A)for(let{u,k}of adj[v])if(!seen.has(u)){seen.add(u);pred.set(u,{v,k});A.push(u);}
 let bad=A.find(v=>forced0.has(v));if(bad!==undefined){let W=[{v:bad}];while(pred.has(bad)){let {v,k}=pred.get(bad);W.at(-1).via=k;W.push({v});bad=v;}W.reverse();assert(forced1.has(W[0].v)&&forced0.has(W.at(-1).v));for(let i=1;i<W.length;i++)assert(adj[W[i-1].v].some(q=>q.u===W[i].v&&q.k===W[i].via));return{ok:false,length:W.length-1,certificate:W,allowed:V.filter(allowed).length};}
 function verify(T){let B=V.filter(v=>T.has(2*v)&&!T.has(2*v+1));assert(arc.every(([u,v])=>!T.has(u)||T.has(v))&&[...forced1].every(v=>T.has(v))&&[...forced0].every(v=>!T.has(v)));assert(B.every(v=>allowed(v)&&B.every(u=>u===v||D.H[v][u]<0&&D.H[u][v]<0)));
 let BS=new Set(B),H=Array.from({length:n},(_,u)=>Array.from({length:n},(_,v)=>u===v&&!BS.has(u)?0:-99999));for(let e of F.ev.E.filter(e=>e.s===2).sort((a,b)=>a.i-b.i||a.j-b.j))if(!BS.has(e.i)&&!BS.has(e.j))for(let u=0;u<=e.i;u++)if(H[u][e.i]>=0)H[u][e.j]=Math.max(H[u][e.j],H[u][e.i]+1);assert(D.pairs.every(([u,w])=>H[u][w]<D.H[u][w]));return B;}
 let B=verify(seen),opt=null;
 if(weighted){let ss=2*n,tt=ss+1,g=Array.from({length:tt+1},()=>[]),INF=2*V.length+1;function edge(u,v,x){let a={v,c:x,r:g[v].length},b={v:u,c:0,r:g[u].length};g[u].push(a);g[v].push(b);}
 for(let[u,v]of arc)edge(u,v,INF);for(let v of V){edge(2*v,tt,1);edge(ss,2*v+1,1);}for(let v of forced1)edge(ss,v,INF);for(let v of forced0)edge(v,tt,INF);
 let flow=0;for(;;){let lev=Array(tt+1).fill(-1),Q=[ss];lev[ss]=0;for(let u of Q)for(let e of g[u])if(e.c>0&&lev[e.v]<0){lev[e.v]=lev[u]+1;Q.push(e.v);}if(lev[tt]<0)break;let I=Array(tt+1).fill(0);function dfs(u,x){if(u===tt)return x;for(;I[u]<g[u].length;I[u]++){let e=g[u][I[u]];if(e.c>0&&lev[e.v]===lev[u]+1){let y=dfs(e.v,Math.min(x,e.c));if(y){e.c-=y;g[e.v][e.r].c+=y;return y;}}}return 0;}for(let x=dfs(ss,INF);x;x=dfs(ss,INF))flow+=x;}
 let T=new Set([ss]),Q=[ss];for(let u of Q)for(let e of g[u])if(e.c>0&&!T.has(e.v)){T.add(e.v);Q.push(e.v);}opt=verify(T);assert(flow===V.length+opt.length&&opt.length<=B.length);
 // Exact independent enumeration of all antichains for sufficiently small V.
 if(V.length<=16){let best=Infinity;for(let mask=0;mask<1<<V.length;mask++){let C=V.filter((v,i)=>mask>>i&1);if(C.length>=best||C.some(v=>!allowed(v))||C.some(u=>C.some(v=>u!==v&&D.H[u][v]>=1)))continue;let SS=new Set(C),ok=true;
  for(let[u,w]of D.pairs){if(SS.has(u)||SS.has(w))continue;let h=Array(n).fill(-99999);h[u]=0;for(let p=u;p<n;p++)if(h[p]>=0)for(let q=p+1;q<n;q++)if(D.H[p][q]>=1&&!SS.has(q))h[q]=Math.max(h[q],h[p]+1);if(h[w]===D.H[u][w]){ok=false;break;}}
  if(ok)best=C.length;}assert(best===opt.length);}
 }
 return{ok:true,minimalTruth:B.length,minTruthCut:B,opt,allowed:V.filter(allowed).length};
}
function auditStock(Q,k){let F=setupGeneral(Q),{D,b,n}=F,K=actualCritical(F),internal=v=>D.Hin[v]&&D.H[v].some(x=>x>=1),R=antCut(F,K,()=>true,true),I=antCut(F,K,internal,true),S=antCut(F,K,v=>internal(v)&&D.beta[v]>=3&&D.beta[v]<=b-3,true);if(I.ok)assert(I.opt.length<=6);if(S.ok)assert(S.opt.length<=6);for(let Z of [R,I,S])if(Z.ok){let O=new Set(Z.opt),T=compute(F.P.filter((_,i)=>!O.has(i)),F.l,F.h,b-1);assert(T.rr[2]<=b-1&&T.C<=b+1);Z.reduced=[T.rr[2],T.C];}return{k,b,n,pairs:D.pairs.length,active:K.V.length,critEdges:K.E.length,pathEdges:K.paths,R,I,S};}

function closureRaw(F,K,allowed,seedA=[],seedB=[]){let n=F.n,V=K.V,E=K.E,A=Array.from({length:2*n},()=>[]),T=new Set([...K.forced1,...seedA.map(v=>2*v),...seedB.map(v=>2*v+1)]);for(let v of V){A[2*v+1].push(2*v);if(!allowed(v))A[2*v].push(2*v+1);for(let q of V)if(F.D.H[v][q]>=1)A[2*v].push(2*q+1);}for(let[u,v]of E)A[2*v+1].push(2*u);let Q=[...T];for(let v of Q)for(let u of A[v])if(!T.has(u)){T.add(u);Q.push(u);}return T;}
function partition(F,K){let G=[];for(let v of K.V){let C=G.find(C=>F.D.H[C.at(-1)][v]>=1);if(C)C.push(v);else G.push([v]);}return G;}
function frontierClose(F,K,G,allowed,seedA=[],seedB=[]){let n=F.n,k=G.length,id=Array(n).fill(-1),pos=id.slice();for(let i=0;i<k;i++)for(let j=0;j<G[i].length;j++){let v=G[i][j];assert(id[v]<0);id[v]=i;pos[v]=j;if(j)assert(F.D.H[G[i][j-1]][v]>=1);}assert(K.V.every(v=>id[v]>=0));
 let len=G.map(r=>r.length),hm=Array.from({length:k},(_,i)=>Array.from({length:k},(_,j)=>G[i].map(p=>{let q=G[j].findIndex(v=>F.D.H[p][v]>=1);return q<0?len[j]:q;}))),rm=Array.from({length:k},(_,j)=>Array.from({length:k},(_,i)=>Array(len[j]).fill(len[i]))),forb=G.map((r,i)=>r.map((v,j)=>{let q=r.findIndex((p,t)=>t>=j&&!allowed(p));return q<0?len[i]:q;}));
 for(let[u,v]of K.E){let i=id[u],j=id[v];rm[j][i][pos[v]]=Math.min(rm[j][i][pos[v]],pos[u]);}
 for(let j=0;j<k;j++)for(let i=0;i<k;i++)for(let r=len[j]-2;r>=0;r--)rm[j][i][r]=Math.min(rm[j][i][r],rm[j][i][r+1]);
 let a=len.slice(),b=len.slice(),steps=0,updates=0;for(let v of K.forced1)if(v%2)a[id[v>>1]]=Math.min(a[id[v>>1]],pos[v>>1]),b[id[v>>1]]=Math.min(b[id[v>>1]],pos[v>>1]);else a[id[v>>1]]=Math.min(a[id[v>>1]],pos[v>>1]);
 for(let v of seedA)a[id[v]]=Math.min(a[id[v]],pos[v]);for(let v of seedB)b[id[v]]=Math.min(b[id[v]],pos[v]);
 function improve(X,i,v){if(v<X[i]){X[i]=v;updates++;return true;}return false;}
 while(true){steps++;let old=updates;for(let i=0;i<k;i++){if(a[i]<len[i]){improve(b,i,forb[i][a[i]]);for(let j=0;j<k;j++)improve(b,j,hm[i][j][a[i]]);}if(b[i]<len[i]){improve(a,i,b[i]);for(let j=0;j<k;j++)improve(a,j,rm[i][j][b[i]]);}}if(updates===old)break;assert(updates<=2*K.V.length);}
 let T=new Set();for(let i=0;i<k;i++){for(let j=a[i];j<len[i];j++)T.add(2*G[i][j]);for(let j=b[i];j<len[i];j++)T.add(2*G[i][j]+1);if(a[i]<len[i])assert(b[i]===a[i]||b[i]===a[i]+1);}
 let Q=closureRaw(F,K,allowed,seedA,seedB);assert(T.size===Q.size&&[...T].every(v=>Q.has(v)));let conflict=[...K.forced0].some(v=>T.has(v));return{k,active:K.V.length,steps,updates,truth:T.size,conflict,a,b};
}
function guardedFast(k,L,U,edges,start){let neg=-1e9,seed=start.slice(),jumps=[];for(let round=0;round<=k;round++){let X=seed.slice(),W=X.map((r,i)=>r<neg/2?null:{v:[i],r:[r],e:[]}),last=[],lastW=[];
 for(let n=1;n<=k;n++){let Y=X.slice(),Z=W.slice();for(let j=0;j<edges.length;j++){let [i,t,d,e]=edges[j],r=X[i];if(r<L+d)continue;let q=Math.min(U,r+e-d);if(q>Y[t]){Y[t]=q;Z[t]={v:W[i].v.concat(t),r:W[i].r.concat(q),e:W[i].e.concat(j)};}}
  if(n===k){last=X;lastW=W;}X=Y;W=Z;}
 let u=X.findIndex((v,i)=>v>last[i]);if(u<0)return{X,jumps,rounds:round+1};
 let P=W[u];assert(P.e.length===k);let seen=new Map(),i=-1,j=-1;for(let h=0;h<P.v.length;h++){let v=P.v[h];if(seen.has(v)){i=seen.get(v);j=h;break;}seen.set(v,h);}assert(i>=0&&j>i&&P.r[j]>P.r[i]);let seq=P.e.slice(i,j),r=P.r[i],node=-1,reps=0,entry=r;let gain=seq.reduce((s,h)=>s+edges[h][3]-edges[h][2],0),maxPref=0,pre=0;assert(gain>0);
 for(let h of seq){let[,t,d,e]=edges[h];pre+=e-d;maxPref=Math.max(maxPref,pre);}
 reps=Math.max(0,Math.ceil((U-r-maxPref)/gain));r+=reps*gain;
 for(let h of seq){let[,t,d,e]=edges[h];assert(r>=L+d);r=Math.min(U,r+e-d);if(r===U){node=t;break;}}
 assert(node>=0&&seed[node]<U);seed[node]=U;jumps.push({from:P.v[i],entry,seq,gain,reps,node});}
 throw Error("too many saturation events");
}
function guardedSlow(k,L,U,edges,seed){let X=seed.slice(),moves=0;for(;;){let ch=false;for(let[i,t,d,e]of edges)if(X[i]>=L+d){let r=Math.min(U,X[i]+e-d);if(r>X[t]){X[t]=r;ch=true;moves++;}}if(!ch)return{X,moves};}}
function transferModel(L,U,d,rev,seeds){let k=d.length,neg=-1e9,a=seeds.a.slice(),b=seeds.b.slice(),edges=[];for(let i=0;i<k;i++){if(b[i]>=L){a[i]=Math.max(a[i],b[i]);for(let j=0;j<k;j++)if(rev[i][j]>=1)a[j]=Math.max(a[j],Math.min(U,b[i]+rev[i][j]));}for(let j=0;j<k;j++)if(d[i][j]<=U-L){edges.push([i,j,d[i][j],0]);for(let t=0;t<k;t++)if(rev[j][t]>=1)edges.push([i,t,d[i][j],rev[j][t]]);}}
 let F=guardedFast(k,L,U,edges,a),slow=guardedSlow(k,L,U,edges,a);assert(String(F.X)===String(slow.X));let B=b.slice();for(let i=0;i<k;i++)for(let j=0;j<k;j++)if(F.X[i]>=L+d[i][j])B[j]=Math.max(B[j],F.X[i]-d[i][j]);return{a:F.X,b:B,jumps:F.jumps,slow:slow.moves,edges};}
function phaseSlab(Q){let F=setupGeneral(Q),K=actualCritical(F),m=Q.m,L=3,U=m,N=["B","A"],P=Array.from({length:6},(_,i)=>Array.from({length:U-L+1},(_,j)=>Q.meta.indexOf(N[i>=3?1:0]+(m-(L+j)+1)+":"+(i%3)))),V=P.flat(),VS=new Set(V),E=K.E.filter(([u,v])=>VS.has(u)&&VS.has(v)),ES=new Set(E.map(e=>e.join(","))),D=Array.from({length:6},()=>Array(6).fill(999)),rev=Array.from({length:6},()=>Array(6).fill(-1)),set=Array.from({length:6},()=>Array.from({length:6},()=>new Set()));
 for(let i=0;i<6;i++)for(let j=0;j<6;j++)for(let r=L;r<=U;r++)for(let s=L;s<=U;s++){let u=P[i][r-L],v=P[j][s-L];assert(F.D.beta[u]===r&&F.D.beta[v]===s&&K.V.includes(u)&&K.V.includes(v));if(F.D.H[u][v]>=1)D[i][j]=Math.min(D[i][j],r-s);if(ES.has(u+","+v)){rev[j][i]=Math.max(rev[j][i],r-s);set[i][j].add(r-s);}}
 for(let i=0;i<6;i++)for(let j=0;j<6;j++)for(let r=L;r<=U;r++)for(let s=L;s<=U;s++){let u=P[i][r-L],v=P[j][s-L];assert((F.D.H[u][v]>=1)===(r-s>=D[i][j]));assert(ES.has(u+","+v)===set[i][j].has(r-s));assert(D[i][j]===(i>=3&&j<3?2:1)&&rev[j][i]===D[i][j]);}
 let A=[],total={cases:0,pumped:0,jumps:0,maxSlow:0};let neg=-1e9;
 for(let i=0;i<6;i++)for(let r=L;r<=U;r++)for(let B=0;B<2;B++){let a=Array(6).fill(neg),b=a.slice();(B?b:a)[i]=r;let F0=transferModel(L,U,D,rev,{a,b}),K0={V:V.slice().sort((a,b)=>a-b),E,forced1:new Set(),forced0:new Set()},T=closureRaw(F,K0,()=>true,B?[]:[P[i][r-L]],B?[P[i][r-L]]:[]),a0=P.map(p=>Math.max(neg,...p.map((v,j)=>T.has(2*v)?L+j:neg))),b0=P.map(p=>Math.max(neg,...p.map((v,j)=>T.has(2*v+1)?L+j:neg)));assert(String(a0)===String(F0.a)&&String(b0)===String(F0.b));if(B||r>L)assert(a0.every(x=>x===U));else assert(a0[i]===L&&a0.every((x,j)=>j===i||x===neg)&&b0.every(x=>x===neg));total.cases++;total.pumped+=+(F0.jumps.length>0);total.jumps+=F0.jumps.length;total.maxSlow=Math.max(total.maxSlow,F0.slow);if(A.length<4&&F0.jumps.length)A.push({i,r,B,jumps:F0.jumps});}
 return{m,L,U,D,rev,total,examples:A};}
function randomGuard(N){let tot={N,pumped:0,jumps:0,maxSlow:0,checks:0};for(let z=0;z<N;z++){let k=1+rand(7),L=1+rand(5),U=L+2+rand(35),E=[],neg=-1e9,start=Array.from({length:k},()=>rand(3)?L+rand(U-L+1):neg);for(let i=0;i<k;i++)for(let j=0;j<k;j++)if(rand(3))E.push([i,j,1+rand(U-L),rand(6)]);let F=guardedFast(k,L,U,E,start),S=guardedSlow(k,L,U,E,start);assert(String(F.X)===String(S.X)&&F.jumps.length<=k);tot.pumped+=+(F.jumps.length>0);tot.jumps+=F.jumps.length;tot.maxSlow=Math.max(tot.maxSlow,S.moves);tot.checks+=E.length;}
 let long=guardedFast(2,1,1000000000,[[0,1,1,2],[1,0,1,1]],[2,-1e9]);assert(long.X.every(r=>r===1000000000)&&long.jumps.length<=2);return{tot,long};}
function frontierPacket(mode){let stocks=[],slabs=[];for(let b of mode==="small"?[6,8]:[6,10,14]){let Q=phaseStock(b),F=setupGeneral(Q),K=actualCritical(F),G=partition(F,K);slabs.push(phaseSlab(Q));stocks.push({k:"phase",b:F.b,m:G.length,all:frontierClose(F,K,G,()=>true),internal:frontierClose(F,K,G,v=>F.D.Hin[v]&&F.D.H[v].some(x=>x>=1)),slab:frontierClose(F,K,G,v=>F.D.beta[v]>=3&&F.D.beta[v]<=F.b-3)});
 let Q0=hybrid(b);Q0.l=Q0.L;Q0.h=Q0.H;Q0.b=b;for(let R of [Q0,canonicalLarge(b,true)]){let F=setupGeneral(R),K=actualCritical(F),G=partition(F,K);stocks.push({k:R===Q0?"hybrid":"canonical",b:F.b,m:G.length,all:frontierClose(F,K,G,()=>true),internal:frontierClose(F,K,G,v=>F.D.Hin[v]&&F.D.H[v].some(x=>x>=1)),slab:frontierClose(F,K,G,v=>F.D.beta[v]>=3&&F.D.beta[v]<=F.b-3)});}
 }return{mode,stocks,slabs,random:randomGuard(mode==="small"?1000:10000)};}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(frontierPacket(process.argv[2]||"default")));
