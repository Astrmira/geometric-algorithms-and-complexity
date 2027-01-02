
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

function matrices(F,omit=new Set()){
 let n=F.n,U=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j&&!omit.has(i)?0:-99999)),C=U.map(r=>r.slice()),H=U.map(r=>r.slice()),beta=Array(n).fill(0),alpha=beta.slice(),all=[];
 for(let s=0;s<3;s++)for(let[i,j]of F.E[s])if(!omit.has(i)&&!omit.has(j))all.push({i,j,s,e:sub(F.P[j],F.P[i])});all.sort((p,q)=>cmpSlope(p.e,q.e));
 for(let {i,j,s}of all){for(let k=0;k<=i;k++)if(U[k][i]>=0)U[k][j]=Math.max(U[k][j],U[k][i]+1);if(s>0)beta[i]=Math.max(beta[i],beta[j]+1);}
 for(let {i,j,s}of all.slice().reverse()){if(s<2){alpha[j]=Math.max(alpha[j],alpha[i]+1);for(let k=0;k<=i;k++)if(C[k][i]>=0)C[k][j]=Math.max(C[k][j],C[k][i]+1);}}
 let edges=all.filter(e=>e.s===2).sort((a,b)=>a.i-b.i||a.j-b.j);
 for(let {i,j}of edges)for(let k=0;k<=i;k++)if(H[k][i]>=0)H[k][j]=Math.max(H[k][j],H[k][i]+1);
 // H-only paths must also be decreasing-slope caps, independent check.
 let HC=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j&&!omit.has(i)?0:-99999));for(let {i,j,s}of all.slice().reverse())if(s===2)for(let k=0;k<=i;k++)if(HC[k][i]>=0)HC[k][j]=Math.max(HC[k][j],HC[k][i]+1);
 assert(String(H)===String(HC),"H auto cap");
 return{U,C,H,beta,alpha};
}
function score(M,u,w){
 let tail=-99999;for(let z=w;z<M.U.length;z++)if(M.U[u][z]>=0&&M.C[w][z]>=0)tail=Math.max(tail,M.U[u][z]+M.C[w][z]);
 return{h:M.H[u][w],tail,total:M.H[u][w]>=0&&tail>=0?M.H[u][w]+tail:-99999};
}
function reduce(F){
 let {A,a,b,d}=F.Q,K=F.K,M=matrices(F),top=[],bottom=[],pairs=[],skip=0,max=0;
 for(let p=0;p<F.n;p++){if(M.beta[p]>=b-d-2)top.push(p);if(M.beta[p]<=d+2)bottom.push(p);}
 let global=0;for(let u=0;u<F.n;u++)for(let w=u;w<F.n;w++)global=Math.max(global,score(M,u,w).total);
 assert(global===chi(F.P));
 for(let u of top)for(let w of bottom)if(u<=w){let q=score(M,u,w);max=Math.max(max,q.total);if(q.total===K){pairs.push({u,w,...q});assert(q.h>=b-d-2&&M.beta[u]-M.beta[w]-q.h<=d+2);}}
 assert((global===K)===(pairs.length>0));let rows=[];
 for(let j=d+3;j<=b-d-3;j++){let omit=new Set(Array.from({length:F.n},(_,i)=>i).filter(i=>M.beta[i]===j&&M.alpha[i]<a)),X=F.P.filter((p,i)=>!omit.has(i)),D=matrices(F,omit);
  let survive=[],cutH=0,cutTail=0;for(let q of pairs){let r=score(D,q.u,q.w);if(r.total===K)survive.push([q.u,q.w]);if(r.h<q.h)cutH++;if(r.tail<q.tail)cutTail++;}
  let C=chi(X),rr=rank(X,F.Q.l.map(BigInt));assert(rr<=b-1);assert((C===K)===(survive.length>0));
  rows.push({j,n:omit.size,C,b:rr,cutH,cutTail,survive:suv(survive)});
 }
 return{n:F.n,K,global,top:top.length,bottom:bottom.length,pairs:pairs.length,rows};
}
function suv(x){return x.length}
function packet(mode){
 let cases=0,rows=0,pairs=0,top=0,bottom=0,cut=0,tail=0,survive=0,selected=null;
 for(let t=0;t<(mode==="small"?4:12);t++){let b=10+rand(7),Q=canonicalD(3,3,b,2),F=prepare(Q),R=reduce(F);cases++;rows+=R.rows.length;pairs+=R.pairs;top=Math.max(top,R.top);bottom=Math.max(bottom,R.bottom);for(let q of R.rows){cut+=q.cutH;tail+=q.cutTail;survive+=q.survive;}if(!selected||R.n>selected.n)selected=R;}
 return{mode,cases,rows,pairs,maxTop:top,maxBottom:bottom,totalCutH:cut,totalCutTail:tail,totalSurvive:survive,selected};
}
function split(P,l,h){
 let n=P.length,U=Array.from({length:n},()=>Array(n).fill(false)),V=U.map(r=>r.slice()),R=U.map(r=>r.slice()),T=Array.from({length:n},()=>Array(n).fill(-1)),E=[],alpha=Array(n).fill(0);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let e=sub(P[j],P[i]),t=cmpSlope(e,l)<0?0:cmpSlope(e,h)>0?2:1;T[i][j]=t;E.push({i,j,e,t});if(t===0)U[i][j]=true}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(T[i][j]===1)for(let k=j+1;k<n;k++)if(T[j][k]===1&&cross(sub(P[j],P[i]),sub(P[k],P[j]))<0n)U[j][k]=true;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){V[i][j]=U[i][j];for(let g=0;g<i;g++)if(U[g][j]&&cross(sub(P[i],P[g]),sub(P[j],P[i]))<0n)V[i][j]=true;}
 for(let i=n-1;i>=0;i--)for(let j=i+1;j<n;j++){R[i][j]=V[i][j];for(let g=i+1;g<j;g++)if(V[i][g]&&R[g][j])R[i][j]=true;}
 E.sort((a,b)=>cmpSlope(a.e,b.e)).reverse();for(let{i,j,t}of E)if(t<2)alpha[j]=Math.max(alpha[j],alpha[i]+1);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(R[i][j])assert(T[i][j]!==2&&(T[i][j]!==1||alpha[j]>=2));for(let k=j+1;k<n;k++){assert((!R[i][j]||!R[j][k]||R[i][k])&&(!R[i][k]||R[i][j]||R[j][k]));if(T[i][j]===1&&T[j][k]===1&&cross(sub(P[j],P[i]),sub(P[k],P[j]))<0n)assert(!R[i][j]&&R[j][k]);}}
 return {R,T,U,V,alpha};
}
function dual(P,l,h){
 let n=P.length,Q=P.slice().reverse().map(([x,y])=>[-x,y]),g=split(P,l,h),d=split(Q,[h[0],-h[1]],[l[0],-l[1]]),bad=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(g.T[i][j]===1&&g.R[i][j]&&d.R[n-1-j][n-1-i])bad.push([i,j]);return{ok:!bad.length,bad}
}

function labels(P,l,h,A,a,b){
 let n=P.length,g=split(P,l,h),Q=P.slice().reverse().map(([x,y])=>[-x,y]),d=split(Q,[h[0],-h[1]],[l[0],-l[1]]),alpha=g.alpha,beta=d.alpha.slice().reverse(),hi=Array.from({length:n},()=>Array(n).fill(false)),lo=hi.map(r=>r.slice()),dead=[];
 for(let p=0;p<n;p++)if(alpha[p]===0&&beta[p]===0)dead.push(p);assert(dead.length<=1);let live=Array.from({length:n},(_,i)=>i).filter(i=>!dead.includes(i)),S=new Set(live);
 let free=0,forcedHigh=0,forcedLow=0;
 for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){
 let t=g.T[p][q],x=g.R[p][q],y=d.R[n-1-q][n-1-p];assert(!(x&&y));
 if(t===1){if(x)forcedHigh++;else if(y)forcedLow++;else free++;hi[p][q]=!y;lo[p][q]=!x;}
 if(t===2&&beta[p]<=1){assert(beta[q]===0);hi[p][q]=true;}
 if(t===0&&alpha[q]<=1){assert(alpha[p]===0);lo[p][q]=true;}
 }
 let I=alpha.map(x=>+(x>=2)),J=beta.map(x=>A-+(x>=2));for(let q of live)for(let p of live)if(p<q&&hi[p][q])I[q]=Math.max(I[q],I[p]+1);for(let p of live.slice().reverse())for(let q of live)if(q>p&&lo[p][q])J[p]=Math.min(J[p],J[q]-1);
 let caps=new Map(),ex=new Map(),M=0,upper=0;for(let p of live){assert(I[p]>=0&&I[p]<=J[p]&&J[p]<=A,"labels");if(alpha[p]>=2&&beta[p]>=2){upper++;let k=I[p]+","+J[p];if(alpha[p]===a||beta[p]===b)ex.set(k,1+(ex.get(k)||0));else{let key=k+","+alpha[p]+","+beta[p];caps.set(key,1+(caps.get(key)||0));}}}
 assert([...caps.values(),...ex.values()].every(x=>x<=1)&&upper<=C2(A)*((a-2)*(b-2)+1),"upper rank-pair bound");
 for(let p of live)for(let q of live)if(p<q){if(hi[p][q])assert(I[p]<I[q]);if(lo[p][q])assert(J[p]<J[q]);if(g.T[p][q]===1)assert(I[p]!==I[q]||J[p]!==J[q]);if(beta[p]<=1&&alpha[q]<=1){assert(I[p]<J[q]);M++;}if(beta[p]<=1&&beta[q]<=1&&I[p]===I[q])assert(g.T[p][q]===0);if(alpha[p]<=1&&alpha[q]<=1&&J[p]===J[q])assert(g.T[p][q]===2);}
 return{I,J,alpha,beta,dead,hi,lo,T:g.T};
}

const C2=x=>x*(x-1)/2;
function labelChains(F){
 assert(F.Q.A===3&&F.Q.a===3&&F.Q.d===2);let R=labels(F.P,F.Q.l.map(BigInt),F.Q.h.map(BigInt),3,3,F.Q.b),M=matrices(F),n=F.n;
 assert(String(R.alpha)===String(M.alpha)&&String(R.beta)===String(M.beta));
 let W=Array(n).fill(null),selected=[],E=[],counts={ex:0,S:0,C:0};
 for(let p=0;p<n;p++){
  if(M.alpha[p]<3&&M.beta[p]>=2&&M.beta[p]<F.Q.b){
   W[p]=M.alpha[p]===2?"I"+R.I[p]+","+R.J[p]:"T"+R.J[p];selected.push(p);
  }else{
   if(M.alpha[p]===3||M.beta[p]===F.Q.b)counts.ex++;
   else if(M.alpha[p]===2){assert(M.beta[p]<=1);counts.S++;}
   else{assert(M.alpha[p]<=1&&M.beta[p]<=1);counts.C++;}
  }
 }
 assert(counts.ex<=10&&counts.S<=3&&counts.C<=5&&n-selected.length<=18);
 for(let s=0;s<2;s++)for(let[i,j]of F.E[s])if(W[i]!==null&&W[j]!==null)assert(W[i]!==W[j]);
 return{M,W,selected,T:6,counts};
}

function preservedFrame(F){
 let W=labelChains(F),M=W.M,n=F.n,Q=F.Q,groups={};for(let p of W.selected)(groups[W.W[p]]??=[]).push(p);
 let chains=Object.values(groups),Erest=Array.from({length:n},(_,i)=>i).filter(i=>W.W[i]===null),base=new Set(Erest.concat(chains.flatMap(C=>C.length===1?[C[0]]:[C[0],C.at(-1)]))),keep=new Set(base),rows={};
 for(let p of W.selected)(rows[M.beta[p]]??=[]).push(p);
 let slabs=[];for(let j=2;j<Q.b;j++)if((rows[j]||[]).length===6){if(!slabs.length||slabs.at(-1)[1]!==j-1)slabs.push([j,j]);else slabs.at(-1)[1]=j;}else for(let p of rows[j]||[])keep.add(p);
 let E=[];for(let s=0;s<3;s++)for(let[i,j]of F.E[s])E.push({i,j,s,e:sub(F.P[j],F.P[i])});E.sort((a,b)=>cmpSlope(a.e,b.e));let edge=new Map(E.map(q=>[q.i*n+q.j,q.s]));
 let reps=0,runs=0,segments=0,longW=0,shortW=0,markers=0;
 function normalizeH(P){
  let Q=P.slice();
  for(let[a,b]of slabs){
   let ix=Q.map((p,k)=>[p,k]).filter(([p])=>W.W[p]!==null&&M.beta[p]>=a&&M.beta[p]<=b);
   if(!ix.length)continue;let s=ix[0][1],t=ix.at(-1)[1],Z=Q.slice(s,t+1);assert(Z.every(p=>W.W[p]!==null&&M.beta[p]>=a&&M.beta[p]<=b));
   let prog=true;while(prog){prog=false;for(let i=0;i<Z.length&&!prog;i++)for(let j=i+1;j<Z.length&&!prog;j++)if(W.W[Z[i]]===W.W[Z[j]]&&Z.slice(i,j+1).some(p=>W.W[p]!==W.W[Z[i]])){let type=W.W[Z[i]],R=[];for(let k=M.beta[Z[i]];k>=M.beta[Z[j]];k--)R.push(rows[k].find(p=>W.W[p]===type));assert(R.length===j-i+1&&R[0]===Z[i]&&R.at(-1)===Z[j]);Z.splice(i,j-i+1,...R);prog=true;reps++;}}
   let run=Z.map(p=>W.W[p]).filter((v,i,A)=>!i||v!==A[i-1]);assert(new Set(run).size===run.length&&run.length<=6);runs+=run.length;segments++;
   Q.splice(s,t-s+1,...Z);
  }
  assert(Q.length===P.length);for(let k=1;k<Q.length;k++)assert(edge.get(Q[k-1]*n+Q[k])===2);
  // On each full slab retain run endpoints; all vertices outside full slabs retained.
  for(let k=0;k<Q.length;k++){
   let p=Q[k],slab=slabs.findIndex(([a,b])=>M.beta[p]>=a&&M.beta[p]<=b&&W.W[p]!==null);
   if(slab<0){keep.add(p);continue;}
   let prev=Q[k-1],next=Q[k+1],same=v=>v!==undefined&&W.W[v]===W.W[p]&&M.beta[v]>=slabs[slab][0]&&M.beta[v]<=slabs[slab][1];
   if(!same(prev)||!same(next))keep.add(p);
  }
  return Q;
 }
 function findPath(start,finish,cap,allow){
  let D=Array(n).fill(start===null?0:-99999),P=Array.from({length:n},(_,i)=>[i]);if(start!==null)D[start]=0;
  for(let {i,j,s}of cap?E.slice().reverse():E)if(allow(s)&&D[i]>=0&&D[j]<D[i]+1){D[j]=D[i]+1;P[j]=P[i].concat(j);}
  if(finish===null)finish=D.indexOf(Math.max(...D));assert(D[finish]>=0);return P[finish];
 }
 function keepCap(P){
  let k=1;while(k<P.length&&edge.get(P[k-1]*n+P[k])===2)k++;
  let h=P.slice(0,k),tail=P.slice(k);normalizeH(h);for(let p of tail)keep.add(p);
 }
 function keepAlpha(p){let V=findPath(null,p,true,s=>s<2);assert(V.length-1===M.alpha[p]);for(let q of V)keep.add(q);}
 function keepBeta(p){let V=findPath(p,null,true,s=>s>0);assert(V.length-1===M.beta[p]);if(V.length>13)longW++;else shortW++;keepCap(V);}
 function marker(p,sec,out){
  let A=F.E[sec].find(([i,j])=>out?i===p:j===p);if(A){keep.add(A[0]);keep.add(A[1]);markers++;}
 }
 for(let p of base){keepAlpha(p);keepBeta(p);marker(p,2,false);marker(p,0,true);}
 let bestA=0,rootA=0,bestB=0,rootB=0;
 for(let i=0;i<n;i++){let a=M.alpha[i]+Number(F.E[2].some(e=>e[1]===i)),b=M.beta[i]+Number(F.E[0].some(e=>e[0]===i));if(a>bestA){bestA=a;rootA=i;}if(b>bestB){bestB=b;rootB=i;}}
 keepAlpha(rootA);marker(rootA,2,false);keepBeta(rootB);marker(rootB,0,true);
 let cup=findPath(null,null,false,s=>true),l=findPath(null,null,false,s=>s===0),h=findPath(null,null,false,s=>s===2),mid=findPath(null,null,true,s=>s===1);for(let p of [...cup,...l,...h,...mid])keep.add(p);
 let C=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-999));for(let{i,j}of E.slice().reverse())for(let k=0;k<=i;k++)if(C[k][i]>=0)C[k][j]=Math.max(C[k][j],C[k][i]+1);
 let best=1,ends=[0,0];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(M.U[i][j]+C[i][j]>best){best=M.U[i][j]+C[i][j];ends=[i,j];}
 let low=findPath(ends[0],ends[1],false,s=>true),up=findPath(ends[0],ends[1],true,s=>true);assert(low.length+up.length-2===best);for(let p of low)keep.add(p);keepCap(up);
 // Construct split frame macro weights.
 let frame=[...keep].sort((a,b)=>a-b),m=frame.length,id=new Map(frame.map((p,i)=>[p,i])),weights=new Map();
 for(let C of chains){let q=C.filter(p=>keep.has(p));if(q.length>=2){assert(q[0]===C[0]&&q.at(-1)===C.at(-1));for(let j=1;j<q.length;j++){let w=C.indexOf(q[j])-C.indexOf(q[j-1]);weights.set(id.get(q[j-1])*m+id.get(q[j]),w);}}}
 let G=E.filter(e=>id.has(e.i)&&id.has(e.j)).map(e=>({...e,i:id.get(e.i),j:id.get(e.j)}));
 function mat(cap,allow,weighted){let D=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>i===j?0:-99999));for(let{i,j,s}of cap?G.slice().reverse():G)if(allow(s)){let w=weighted?(weights.get(i*m+j)||1):1;for(let k=0;k<=i;k++)if(D[k][i]>=0)D[k][j]=Math.max(D[k][j],D[k][i]+w);}return D;}
 let UF=mat(false,s=>true,false),CF=mat(true,s=>true,true),AF=mat(true,s=>s<2,false),BF=mat(true,s=>s>0,true),alpha=Array.from({length:m},(_,i)=>Math.max(...AF.map(r=>r[i]))),beta=BF.map(r=>Math.max(...r)),R=Array(m).fill(0),L=R.slice(),chiF=1;
 for(let{i,j,s}of G){if(s===2)R[j]=1;if(s===0)L[i]=1;}
 for(let p of base){let k=id.get(p);assert(alpha[k]===M.alpha[p]&&beta[k]===M.beta[p]);assert(R[k]===Number(F.E[2].some(e=>e[1]===p))&&L[k]===Number(F.E[0].some(e=>e[0]===p)));}
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)chiF=Math.max(chiF,UF[i][j]+CF[i][j]);
 let aF=Math.max(...alpha.map((v,i)=>v+R[i])),bF=Math.max(...beta.map((v,i)=>v+L[i]));
 assert(aF===bestA&&bF===bestB&&chiF===best);
 let ranksF=[Math.max(...UF.flat()),aF,bF,Math.max(...mat(false,s=>s===0,false).flat()),Math.max(...mat(false,s=>s===2,false).flat()),Math.max(...mat(true,s=>s===1,false).flat())];assert(String(ranksF)===String(F.rr));
 let weightTotal=[...weights.values()].reduce((a,b)=>a+b,0),recon=Erest.length+chains.length+weightTotal;assert(recon===n);
 return{n,base:base.size,frame:m,slabs:slabs.length,macro:weights.size,longW,shortW,reps,runs,segments,markers,recon,ranks:F.rr,chi:best,weightedChi:chiF};
}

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

function packet(mode){
 let can=[],random=[],T={},maxFrame=0;
 for(let b of mode==="small"?[5,8,12]:[5,8,12,16,24,40,48]){
  let F=prepare(canonicalLarge(b));let R=preservedFrame(F);assert(R.n===6*b-5&&R.chi===b+2);can.push({b,...R});
 }
 for(let t=0;t<(mode==="small"?120:700);t++){
  let n=5+rand(11),P=randStock(n).sort((p,q)=>p[0]<q[0]?-1:1),A=rank(P,[0n,1n]),C=chi(P),S=getDirs2(P);if(A!==3)continue;let ls=S.filter(l=>rank(P,l,[0n,1n])===1),hs=S.filter(h=>rank(P,h.map(x=>-x),[0n,1n])===1&&rank(P,h.map(x=>-x))<=3);if(!ls.length||!hs.length)continue;
  let l=ls[rand(ls.length)],h=hs[rand(hs.length)];if(cmpSlope(l,h)>=0)continue;let a=rank(P,h.map(x=>-x)),b=rank(P,l),d=rank(P,l,h.map(x=>-x));if(a<0||b<0||d<0||d>2||a>3)continue;b=Math.max(b,3,C-2);let Q={P:P.map(p=>p.map(String)),l:l.map(String),h:h.map(String),A:3,a:3,b,d:2};random.push(preservedFrame(prepare(Q)));
 }
 for(let R of can.concat(random)){maxFrame=Math.max(maxFrame,R.frame);for(let k of["n","base","frame","slabs","macro","longW","shortW","reps","runs","segments","markers"])T[k]=(T[k]||0)+R[k];}
 return{mode,can,random:random.length,T,maxFrame};
}

if(typeof process!=="undefined")console.log(JSON.stringify(packet(process.argv[2]||"default")));