
let seed=0x5acfe31;function rand(m){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;return seed%m}
const assert=(v,m)=>{if(!v)throw Error(m||"assert")};
const cross=(a,b)=>a[0]*b[1]-a[1]*b[0],dot=(a,b)=>a[0]*b[0]+a[1]*b[1],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
function rank(P,U,V=null){
 let n=P.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let e=sub(P[j],P[i]),x=cross(e,U),y=dot(e,U);if(x===0n)return -1;let a=i,b=j;if(x<0n){x=-x;y=-y;[a,b]=[b,a];e=e.map(z=>-z)}if(V&&cross(e,V)<=0n)continue;E.push([a,b,y,x])}
 E.sort((a,b)=>{let v=a[2]*b[3]-b[2]*a[3];return v<0n?-1:v>0n?1:a[0]-b[0]||a[1]-b[1]});let d=Array(n).fill(0);for(let[i,j]of E)d[j]=Math.max(d[j],d[i]+1);return Math.max(...d)
}
function chi(P){let n=P.length;if(n<=1)return n;P=P.slice().sort((a,b)=>a[0]<b[0]?-1:1);let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let e=sub(P[j],P[i]);if(e[0]===0n)return -1;E.push([i,j,e[1],e[0]])}E.sort((a,b)=>{let v=a[2]*b[3]-b[2]*a[3];return v<0n?-1:v>0n?1:0});
 let out=(R)=>{let d=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-999));for(let[i,j]of R)for(let k=0;k<=i;k++)if(d[k][i]>=0)d[k][j]=Math.max(d[k][j],d[k][i]+1);return d};let A=out(E),B=out(E.slice().reverse());let best=1;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)best=Math.max(best,A[i][j]+B[i][j]);return best
}
function randStock(n){
 for(;;){let P=Array.from({length:n},()=>[BigInt(rand(10000)),BigInt(rand(10000))]);let ok=true;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(P[i][0]===P[j][0])ok=false;for(let k=j+1;k<n;k++)if(cross(sub(P[j],P[i]),sub(P[k],P[i]))===0n)ok=false}if(ok)return P;}
}

function gp(P){for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++)if(cross(sub(P[j],P[i]),sub(P[k],P[i]))===0n)return false;return true}
function choose(n,k){if(k<0||k>n)return 0n;k=Math.min(k,n-k);let r=1n;for(let j=1;j<=k;j++)r=r*BigInt(n-j+1)/BigInt(j);return r}
function ball(n,a){let z=0n;for(let i=0;i<=Math.min(n,a);i++)z+=choose(n,i);return z}
function cmpSlope(a,b){let z=a[1]*b[0]-b[1]*a[0];return z<0n?-1:z>0n?1:0}
function pc(x){let n=0;while(x){x&=x-1;n++}return n}
function centers(K){let C=[];for(let s=0;s<K;s++)C.push(((1<<K)-1)^((1<<s)-1));return C.concat(C.map(x=>((1<<K)-1)^x))} 
function rays(K){let U=[];for(let s=0;s<K;s++)U.push([BigInt(K-2*s),1n]);return U.concat(U.map(u=>u.map(x=>-x)))}
function buildWords(W,C,U,K){
 let X=W.map(w=>Array.from({length:K},(_,i)=>(pc(w^C[i])+i-K)/2)),T=[];for(let s=0;s<K;s++){let lo=Math.min(...X.map(x=>x[s])),hi=Math.max(...X.map(x=>x[s])),m=hi-lo;for(let k=1;k<=m;k++)T.push({s,j:lo+k,v:U[s].map((u,t)=>BigInt(m+1-k)*u+BigInt(k)*U[s+1][t])});}
 for(let i=T.length-1;i>0;i--){let j=rand(i+1);[T[i],T[j]]=[T[j],T[i]];}let H=T.flatMap(t=>t.v).concat(U.flat()).map(x=>x<0n?-x:x).reduce((a,b)=>a>b?a:b)+1n,B=10n*H*H;
 let p=1n;for(let t of T){t.w=t.v.map(x=>p*x);p*=B;}
 let P=X.map(x=>{let p=[0n,0n];for(let t of T)if(x[t.s]>=t.j)p=p.map((q,j)=>q+t.w[j]);return p;});assert(P.length===W.length&&gp(P),"band construction GP");return P;
}
function safeChi(P){let a=0n;for(;;){let Q=P.map(([x,y])=>[x+a*y,y]);if(new Set(Q.map(p=>String(p[0]))).size===Q.length)return chi(Q);a++;}}
function getDirs2(P){let E=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)E.push(sub(P[j],P[i]));E.sort(cmpSlope);E=E.filter((e,i)=>!i||cmpSlope(e,E[i-1])!==0);let C=[[E[0][0],E[0][1]-E[0][0]]];for(let i=0;i+1<E.length;i++)C.push([2n*E[i][0]*E[i+1][0],E[i][1]*E[i+1][0]+E[i+1][1]*E[i][0]]);C.push([E.at(-1)[0],E.at(-1)[1]+E.at(-1)[0]]);return C;}



function canonicalD(A,a,b,d){
 let K=A+a+b-d-2,C=centers(K),U=rays(K),s0=(K-A)&1,dl=A+a-2,dr=A+b-2,sL=(s0+dl)%(2*K),sR=(s0-dr+2*K)%(2*K),I=[s0,sL,sR],R=[A,a,b],W=[];
 for(let w=0;w<1<<K;w++)if(pc(w)%2===0&&I.every((j,i)=>pc(w^C[j])<=R[i]))W.push(w);
 let P=buildWords(W,C,U,K);let u0=U[s0],B=P.map(p=>[cross(p,u0),dot(p,u0)]).sort((a,b)=>a[0]<b[0]?-1:1),uL=[cross(U[sL],u0),dot(U[sL],u0)],uR=[cross(U[sR],u0),dot(U[sR],u0)];if(uL[0]>0n){[uL,uR]=[uR,uL];[a,b]=[b,a]}
 let l=uR,h=uL.map(x=>-x);assert(safeChi(B)<=K&&rank(B,[0n,1n])<=A&&rank(B,h.map(x=>-x))<=a&&rank(B,l)<=b&&rank(B,l,[0n,1n])<=1&&rank(B,h.map(x=>-x),[0n,1n])<=1&&rank(B,l,h.map(x=>-x))<=d);
 return{A,a,b,K,d,original:B.length,P:B.map(p=>p.map(String)),l:l.map(String),h:h.map(String)};
}

function prepare(Q){
 let P=Q.P.map(p=>p.map(BigInt)).sort((p,q)=>p[0]<q[0]?-1:1),n=P.length,l=Q.l.map(BigInt),h=Q.h.map(BigInt),d=Q.d,A=Q.A,a=Q.a,b=Q.b;
 assert(gp(P)&&new Set(P.map(p=>String(p[0]))).size===n);
 let rr=[rank(P,[0n,1n]),rank(P,h.map(x=>-x)),rank(P,l),rank(P,l,[0n,1n]),rank(P,h.map(x=>-x),[0n,1n]),rank(P,l,h.map(x=>-x))],K=A+a+b-d-2;
 assert(rr.every((z,i)=>z<=[A,a,b,1,1,d][i])&&chi(P)<=K);
 let C=[[],[],[]],ell=[1,A-2,1,a-d-1,d,b-d-1];assert(ell.every(x=>x>=0)&&ell.reduce((x,y)=>x+y)===K);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let e=sub(P[j],P[i]),s=cmpSlope(e,l)<0?0:cmpSlope(e,h)>0?2:1;C[s].push({i,j,e})}C.forEach(v=>v.sort((a,b)=>cmpSlope(a.e,b.e)));
 let E=Array.from({length:6},(_,s)=>C[s%3].map(({i,j})=>s<3?[i,j]:[j,i]));
 return{Q,P,n,K,rr,ell,E};
}
function winEvents(F,s,r,sf=false,sl=false){let seq=[],B=0;for(let i=0;i<=2*r;i++){let q=(s+i)%6;B+=F.ell[q];if((sf&&i===0)||(sl&&i===2*r))continue;for(let [u,v]of F.E[q])seq.push([u,v,i,q]);}return{seq,B};}
function win(F,s,r,sf=false,sl=false,root=-1,paths=false){
 let {seq,B}=winEvents(F,s,r,sf,sl),D=Array(F.n).fill(root<0?0:-100000),P=Array.from({length:F.n},()=>[]);if(root>=0)D[root]=0;
 for(let e of seq){let [u,v]=e;if(D[u]>=0&&D[v]<D[u]+1){D[v]=D[u]+1;if(paths)P[v]=P[u].concat([e]);}}
 return{D,B,P};
}
function direct(F,lim=3*F.n+3){
 // Incremental forward scans for all three starting bounded sectors.
 let S=[0,2,4].map(s=>({s,D:Array(F.n).fill(0),P:Array.from({length:F.n},()=>[]),B:0}));
 for(let i=0;i<=2*lim;i++)for(let st of S){let q=(st.s+i)%6;st.B+=F.ell[q];for(let [u,v]of F.E[q])if(st.D[v]<st.D[u]+1){st.D[v]=st.D[u]+1;st.P[v]=st.P[u].concat([[u,v,i,q]])}
  if(i%2===0){let L=Math.max(...st.D);if(L>st.B){let p=st.D.indexOf(L),path=st.P[p],cnt=Array(1+i).fill(0);for(let e of path)cnt[e[2]]++;
   let delta=[],pref=[],ex=0;for(let j=0;j<=i;j++){ex+=cnt[j]-F.ell[(st.s+j)%6];if(j%2===0){delta.push(F.ell[(st.s+j)%6]-cnt[j]);pref.push(ex);}}
   if(i>=6){assert(ex===1);for(let j=1;j+1<delta.length;j++){assert(delta[j]>=1&&pref[j]>=1-delta[j]&&pref[j]<=0);if(((st.s+2*j)%6)!==4)assert(delta[j]===1&&pref[j]===0);}}
   return{bad:true,r:i/2,start:st.s,B:st.B,L,cnt,delta,pref,path};}}
 }
 return{bad:false};
}
function graph(F){
 let {n,Q}=F,T=2*n,src=[],sink=new Set(),E=Array.from({length:T},()=>[]),tails=0;
 for(let ty=0;ty<2;ty++){let s=2*ty;
  for(let r=1;r<=2;r++){
   let ss=(s-2*r+6)%6;if(r===2&&(ss+2)%6!==4)continue;let W=win(F,ss,r,false,true);for(let v=0;v<n;v++)if(W.D[v]===W.B){src.push(ty*n+v);tails++;}
  }
  for(let r=1;r<=2;r++){
   if(r===2&&(s+2)%6!==4)continue;let {seq,B}=winEvents(F,s,r,true,false),D=Array(n).fill(0);for(let [u,v]of seq.slice().reverse())D[u]=Math.max(D[u],D[v]+1);
   for(let v=0;v<n;v++)if(D[v]===B){sink.add(ty*n+v);tails++;}
  }
 }
 for(let i=0;i<n;i++){
  let L=win(F,0,1,true,true,i),U=win(F,2,2,true,true,i);
  for(let j=0;j<n;j++){if(L.D[j]>=Q.A-1)E[i].push(n+j);if(U.D[j]>=Q.a+Q.b-Q.d-1)E[n+i].push(j);}
 }
 let prev=Array(T).fill(-2),que=[];for(let i of src)if(prev[i]===-2){que.push(i);prev[i]=-1;}for(let k=0;k<que.length;k++){let v=que[k];for(let u of E[v])if(prev[u]===-2){prev[u]=v;que.push(u);}}
 let q=que.find(x=>sink.has(x)),path=[];if(q!==undefined)for(;q>=0;q=prev[q])path.push(q);path.reverse();return{bad:path.length>0,path,arcs:E.reduce((s,v)=>s+v.length,0),sources:new Set(src).size,sinks:sink.size,tails};
}
function one(Q,full=false){
 let F=prepare(Q),early=direct(F,2),all=direct(F),g=null;if(!early.bad){g=graph(F);assert(g.bad===all.bad,"graph criterion");}
 let table=[];if(full)for(let r=0;r<=4;r++)for(let s of[0,2,4]){let w=win(F,s,r,false,false,-1,true),l=Math.max(...w.D),d=Array(F.n).fill(0);for(let [u,v]of winEvents(F,s,r).seq.slice().reverse())d[u]=Math.max(d[u],d[v]+1);assert(Math.max(...d)===l);table.push({r,s,B:w.B,L:l,path:w.P[w.D.indexOf(l)]});}
 return{rr:F.rr,K:F.K,chi:chi(F.P),early,all,g,table};
}
const examples=[
 {A:3,a:3,b:3,d:2,l:["1","-1"],h:["1","1"],P:[[0,0],[33,87],[72,92],[80,82],[100,-54],[123,107],[134,124],[185,171],[200,0]].map(p=>p.map(String))},
 {A:4,a:3,b:3,d:2,l:["14602336","-32836862"],h:["8082144","7403058"],P:[[1521,8509],[2006,9379],[3792,5320],[4554,303],[5105,2842],[6094,284],[7006,1066],[8223,9638],[9931,944]].map(p=>p.map(String))}
];
function controls(mode){
 let ex=examples.map(Q=>({Q,R:one(Q,true)})),canon=0,random=0,late=0,early=0,ok=0,arcs=0,tails=0,states=0,hist={},byD={},selected=null;
 for(let z=0;z<(mode==="small"?8:24);z++){let d=1+rand(4),A=2+rand(3),a=d+1+rand(2),b=d+1+rand(2),Q=canonicalD(A,a,b,d),R=one(Q);assert(!R.all.bad);canon++;arcs+=R.g.arcs;tails+=R.g.tails;}
 for(let z=0;z<(mode==="small"?250:2500);z++){let P=randStock(5+rand(15)).sort((p,q)=>p[0]<q[0]?-1:1),A=rank(P,[0n,1n]);if(A<2)continue;let dirs=getDirs2(P),Ls=dirs.filter(l=>rank(P,l,[0n,1n])<=1),Hs=dirs.filter(h=>rank(P,h.map(x=>-x),[0n,1n])<=1);if(!Ls.length||!Hs.length)continue;let K0=chi(P);
  for(let i=0;i<8;i++){let l=Ls[rand(Ls.length)],h=Hs[rand(Hs.length)];if(cmpSlope(l,h)>=0)continue;let d=rank(P,l,h.map(x=>-x)),a=rank(P,h.map(x=>-x)),b=rank(P,l);if(d<1||d>5||a<d+1||b<d+1||K0>A+a+b-d-2)continue;
   let Q={A,a,b,d,l:l.map(String),h:h.map(String),P:P.map(p=>p.map(String))},R=one(Q);random++;byD[d]=(byD[d]||0)+1;if(R.all.bad){hist[R.all.r]=(hist[R.all.r]||0)+1;if(R.early.bad)early++;else{late++;if(!selected||R.all.r>selected.R.all.r)selected={Q,R};}}else ok++;if(R.g){arcs+=R.g.arcs;tails+=R.g.tails;states+=2*P.length;}
  }
 }
 return{mode,ex,canon,random,early,late,ok,arcs,tails,states,hist,byD,selected};
}
if(typeof process!=="undefined"&&process.argv[1]&&process.argv[1].endsWith(".js"))console.log(JSON.stringify(controls(process.argv[2]||"default")));
