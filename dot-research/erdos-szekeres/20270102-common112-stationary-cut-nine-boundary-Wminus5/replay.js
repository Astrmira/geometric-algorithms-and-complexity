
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

const catalogue=(()=>{
const assert=(v,m)=>{if(!v)throw Error(m||"assert")};
const names=["T0","T1","T2","I11","I12","I22"],orders=[[0,1,2,3,4,5],[0,1,3,2,4,5]],n=6;
const pairs=[],triples=[],quads=[];
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){pairs.push([i,j]);for(let k=j+1;k<n;k++){triples.push([i,j,k]);for(let l=k+1;l<n;l++)quads.push([i,j,k,l]);}}
const pidx=new Map(pairs.map((x,i)=>[x.join(","),i])),tidx=new Map(triples.map((x,i)=>[x.join(","),i]));
const at=(A,i,j)=>A[pidx.get(i+","+j)],st=(A,i,j,k)=>A[tidx.get(i+","+j+","+k)];
const qi=quads.map(([i,j,k,l])=>[[i,j,k],[i,j,l],[i,k,l],[j,k,l]].map(q=>tidx.get(q.join(","))));
function rowStock(order,I1,I2,A0){let data=[{i:0,j:0,a:A0},{i:I1,j:1,a:1},{i:I2,j:2,a:1},{i:1,j:1,a:2},{i:1,j:2,a:2},{i:2,j:2,a:2}];return order.map(v=>data[v]);}
function masks(P){
 let A=[];for(let[i,j]of pairs){let u=P[i],v=P[j],m=0;
  if(u.a<v.a&&(v.a>1||u.j<v.j))m|=1; // L
  if(v.a>0&&(u.i<v.i||u.j<v.j)&&(v.a>1||u.j<v.j))m|=2; // M
  A.push(m);
 }return A;
}
function sectorPatterns(P){
 let opts=masks(P),result=[],A=Array(pairs.length).fill(-1);if(opts.some(m=>!m))return result;
 function rec(k){
  if(k===A.length){for(let[i,j,l]of triples){let a=at(A,i,j),b=at(A,j,l),c=at(A,i,l);if(a===b&&c!==a)return;}result.push(A.slice());return;}
  for(let s=0;s<2;s++)if(opts[k]>>s&1){A[k]=s;rec(k+1);}
 }
 rec(0);return result;
}
function turns(P,A,high){
 let masks=Array(triples.length).fill(3);
 for(let t=0;t<triples.length;t++){
  let[i,j,k]=triples[t],a=at(A,i,j),b=at(A,j,k);
  if(a!==b)masks[t]&=a<b?2:1;else if(a===0)masks[t]&=1;
  // cap ending low-alpha point cannot have two edges.
  if(P[k].a<=1)masks[t]&=2;
  // If M-M cap, first edge forced-low (j increase), second forced-high (i increase).
  if(a===1&&b===1&&(!(P[i].j<P[j].j)||!(P[j].i<P[k].i)))masks[t]&=2;
  if(!masks[t])return [];
 }
 let result=[],Z=Array(triples.length).fill(-1);
 function good(){
  for(let U of qi){let q=U.filter(i=>Z[i]>=0).map(i=>Z[i]),k=0;for(let j=1;j<q.length;j++)if(q[j]!==q[j-1])k++;if(k>1)return false;}
  for(let[i,j,k,l]of quads){
   if(st(Z,i,j,k)===0&&st(Z,j,k,l)===0)return false; // 3edge cap (alpha endpoint<=2)
   if(high&&st(Z,i,j,k)===1&&st(Z,j,k,l)===1)return false; // 3edge cup ending beta>d
  }
  return true;
 }
 let order=Array.from({length:Z.length},(_,i)=>i).sort((a,b)=>masks[a]-masks[b]);
 function rec(k){if(k===order.length){result.push(Z.slice());return;}let i=order[k];for(let v=0;v<2;v++)if(masks[i]>>v&1){Z[i]=v;if(good())rec(k+1);Z[i]=-1;}}
 rec(0);return result;
}
function rowCatalogue(high){
 let entries=[],N=0,sectors=0;
 for(let o=0;o<2;o++)for(let i1=0;i1<=1;i1++)for(let i2=0;i2<=2;i2++)for(let a=0;a<=1;a++){
  let P=rowStock(orders[o],i1,i2,a),R=[];let S=sectorPatterns(P);sectors+=S.length;
  for(let A of S){let T=turns(P,A,high);for(let Z of T)R.push({sector:A.join(""),turn:Z.join("")});}
  if(R.length){entries.push({o,i1,i2,a,patterns:R});N+=R.length;}
 }
 return{high,total:N,sectors,parameters:entries.length,entries};
}
;return {rowCatalogue,pairs,triples,orders,names}})();
const allPal=[catalogue.rowCatalogue(false),catalogue.rowCatalogue(true)];
function rowData(F){
 let R=labels(F.P,F.Q.l.map(BigInt),F.Q.h.map(BigInt),3,3,F.Q.b);
 let {W}=labelChains(F),res=[];
 for(let beta=2;beta<F.Q.b;beta++){
  let row=W.map((w,p)=>R.beta[p]===beta&&w!==null?p:-1).filter(p=>p>=0);if(row.length!==6)continue;
  let names=row.map(p=>W[p].replace(",","")),o=catalogue.orders.findIndex(order=>String(order.map(t=>catalogue.names[t]))===String(names));assert(o>=0,"order "+names);
  let t0=row.find(p=>W[p]==="T0"),t1=row.find(p=>W[p]==="T1"),t2=row.find(p=>W[p]==="T2");
  let sector=catalogue.pairs.map(([i,j])=>R.T[row[i]][row[j]]===0?0:1).join(""),turn=catalogue.triples.map(([i,j,k])=>Number(cross(sub(F.P[row[j]],F.P[row[i]]),sub(F.P[row[k]],F.P[row[j]]))>0n)).join("");
  let entry=allPal[Number(beta>2)].entries.find(e=>e.o===o&&e.i1===R.I[t1]&&e.i2===R.I[t2]&&e.a===R.alpha[t0]);
  assert(entry?.patterns.some(e=>e.sector===sector&&e.turn===turn),"palette "+JSON.stringify({beta,names,o,sector,turn, i1:R.I[t1],i2:R.I[t2],a:R.alpha[t0]}));
  res.push({beta,row,names,o,sector,turn,params:[R.I[t1],R.I[t2],R.alpha[t0]]});
 }
 return{R,res,W};
}
function rowTransfer(F,A,B,R){
 assert(A.beta>B.beta);let l=[],r=[],M=[],Q=B.row;
 for(let p of A.row){let E=Q.map((q,j)=>p<q&&R.T[p][q]===2?j:-1).filter(j=>j>=0);assert(E.length>=1);let lo=E[0],hi=E.at(-1);assert(hi-lo+1===E.length);l.push(lo);r.push(hi);M.push(E.reduce((s,j)=>s|1<<j,0));
  let h=F.Q.h.map(BigInt),v=cross(F.P[p],h);
  for(let j=0;j<6;j++){let q=Q[j];assert((q<p)===(j<lo));assert((cross(F.P[q],h)<v)===(j<=hi));}
 }
 assert(l.every((v,i)=>!i||l[i-1]<=v)&&r.every((v,i)=>!i||r[i-1]<=v));
 assert(A.names.every((name,i)=>M[i]>>B.names.indexOf(name)&1));
 return{l,r,M};
}
function pairPacket(mode){
 let histogram={},transfer={},samples=0,full=0,adj=0,all=0,comps=0,compositions=0,orders=[0,0],tests=mode==="small"?[3,4,8,12]:[3,4,5,8,12,16,24,32];
 for(let b of tests)for(let t=0;t<(mode==="small"?2:5);t++){
  let F=prepare(canonicalLarge(b)),{R,res}=rowData(F);samples++;full+=res.length;
  for(let A of res){orders[A.o]++;let key=JSON.stringify([A.o,A.params,A.sector,A.turn]);histogram[key]=(histogram[key]||0)+1;}
  for(let i=1;i<res.length;i++)for(let j=0;j<i;j++){
   let A=res[i],B=res[j],Q=rowTransfer(F,A,B,R);all++;
   if(A.beta===B.beta+1){adj++;let k=JSON.stringify([A.o,B.o,Q.l,Q.r]);transfer[k]=(transfer[k]||0)+1;}
  }
  for(let i=2;i<res.length;i++){
   let A=res[i],B=res[i-1],C=res[i-2],T=rowTransfer(F,A,B,R),S=rowTransfer(F,B,C,R),D=rowTransfer(F,A,C,R);
   let comp=T.M.map(row=>S.M.reduce((m,val,j)=>m|((row>>j&1)?val:0),0));
   for(let j=0;j<6;j++){assert((comp[j]&~D.M[j])===0);let q=Array.from({length:6},(_,h)=>h).filter(h=>comp[j]>>h&1);assert(q[0]===S.l[T.l[j]]&&q.at(-1)===S.r[T.r[j]]&&q.length===q.at(-1)-q[0]+1);}
   compositions++;
  }
 }
 return{mode,samples,full,adj,all,compositions,orders,palette:allPal.map(p=>({high:p.high,total:p.total,sectors:p.sectors,parameters:p.parameters,distinct:new Set(p.entries.flatMap(e=>e.patterns.map(p=>e.o+":"+p.sector+":"+p.turn))).size})),histogram,transfer};
}
function critical(F){
 let M=matrices(F),n=F.n,K=F.K,b=F.Q.b,d=F.Q.d,A=F.Q.A,a=F.Q.a,E=new Set(),sources=new Set(),sinks=new Set(),pairs=[],MC=matrixX(n,F.E[1]);
 // Matrix of M-only cap paths, exact descending scan.
 function matrixX(n,E){let D=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-9999));for(let[i,j]of E.slice().reverse())for(let k=0;k<=i;k++)if(D[k][i]>=0)D[k][j]=Math.max(D[k][j],D[k][i]+1);return D;}
 const mcap=MC.map(r=>Math.max(...r));
 function add(u,w,label){if(M.H[u][w]<0)return;if(M.H[u][w]===0){assert(u===w);}
  sources.add(u);sinks.add(w);pairs.push([u,w,label,M.H[u][w]]);
  for(let[i,j]of F.E[2])if(M.H[u][i]>=0&&M.H[j][w]>=0&&M.H[u][i]+1+M.H[j][w]===M.H[u][w])E.add(i*n+j);
 }
 for(let u=0;u<n;u++)for(let w=u;w<n;w++)if(score(M,u,w).total===K)add(u,w,"max");
 for(let u=0;u<n;u++)if(M.beta[u]+Number(F.E[0].some(e=>e[0]===u))===b)for(let w=u;w<n;w++)if(M.H[u][w]>=0&&M.H[u][w]+mcap[w]===M.beta[u])add(u,w,"rank");
 return{M,pairs,sources:[...sources],sinks:[...sinks],edges:[...E].map(e=>[Math.floor(e/n),e%n])};
}

function delayedBlocks(k){
 let D=8n,L=4*k+40,Z=D**BigInt(L),S=100n*(Z+1n),M=500n*S,C=1000n*(Z+1n)*(M+1n),centers=[];
 let add=(i,g,r,s,y)=>centers.push({i,g,r,s,y});
 add(0,"top",1,1,[0n,1n,0n]);
 for(let i=1;i<=k;i++){add(i,"A",4*i+10,4*i+20,[0n,1n,0n]);add(i,"B",4*i+20,4*i+10,[0n,-1n,0n]);}
 add(k+1,"bottom",4*k+30,4*k+30,[0n,-160n*S,-159n*S,-127n*S]);
 let P=[];for(let v of centers)for(let j=0;j<v.y.length;j++)P.push({x:C*D**BigInt(v.r)+64n*BigInt(j),y:-C*D**BigInt(L-v.s)-S*64n*BigInt(j)+v.y[j],i:v.i,g:v.g,j});
 P.sort((a,b)=>a.x<b.x?-1:1);return{A:3,a:3,b:k+2,d:2,P:P.map(p=>[String(p.x),String(p.y)]),l:["1",String(-2n*S)],h:["1","0"],meta:P.map(({i,g,j})=>({i,g,j}))};
}
function delayCheck(k){
 let Q=delayedBlocks(k),F=prepare(Q),D=rowData(F),R=D.R,n=F.n,G=critical(F),m=Q.meta;
 assert(n===6*Q.b-5&&chi(F.P)===Q.b+2&&String(F.rr)===String([3,3,Q.b,1,1,2]));
 assert(D.res.length===k&&D.res.every(q=>q.o===1));let h=0,skip=0,types=0,max=0,cyc=0;
 let adj=Array.from({length:n},()=>new Set());for(let[i,j]of F.E[2])adj[i].add(j);
 for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){
  let a=m[p],b=m[q];if(a.i!==0&&b.i!==k+1){
   let expect=a.g===b.g?a.i<b.i:a.g==="A"?b.i-a.i>=3:b.i-a.i>=3;
   assert(adj[p].has(q)===expect);
  }
  if(adj[p].has(q)){h++;let cover=!Array.from(adj[p]).some(z=>z!==q&&adj[z].has(q));if(cover&&a.g!==b.g&&a.i>=1&&b.i<=k&&b.i-a.i===3){skip++;assert(D.W[p]!==D.W[q]);}}
 }
 assert(skip===18*Math.max(0,k-3));
 for(let[u,v]of G.edges){let c=G.M.beta[u]-G.M.beta[v]-1;assert(c===0,"actual critical skip");}
 let allGraph={M:G.M,sources:D.res.at(-1).row,sinks:D.res[0].row,edges:[]};
 for(let p=0;p<n;p++)for(let q of adj[p])if(!Array.from(adj[p]).some(r=>r!==q&&adj[r].has(q)))allGraph.edges.push([p,q]);
 let criticalCut=null,hasseCut=null;if(k>=5){
  let co=oldCut(F,G,3,Q.b-2),ha=oldCut(F,allGraph,3,Q.b-2);assert(co.max===6&&ha.max===12);criticalCut=co.max;hasseCut=ha.max;
 }
 return{k,n,b:Q.b,h,skip,criticalEdges:G.edges.length,criticalPairs:G.pairs.length,hasseEdges:allGraph.edges.length,criticalCut,hasseCut};
}
function delayPacket(mode){let out=[];for(let k of mode==="small"?[1,2,4,8,12]:[1,2,3,4,5,6,7,8,9,10,12,16,20,28,40])out.push(delayCheck(k));return{mode,out,totals:{points:out.reduce((s,x)=>s+x.n,0),skip:out.reduce((s,x)=>s+x.skip,0),critical:out.reduce((s,x)=>s+x.criticalEdges,0)}}}
function oldCut(F,G,lo,hi){
 let n=F.n,N=2*n+2,s=2*n,t=s+1,Cap=Array.from({length:N},()=>new Map()),INF=n+1;
 function add(u,v,c){Cap[u].set(v,(Cap[u].get(v)||0)+c);if(!Cap[v].has(u))Cap[v].set(u,0);}
 for(let p=0;p<n;p++)add(p,n+p,G.M.beta[p]>=lo&&G.M.beta[p]<=hi&&G.M.alpha[p]<F.Q.a?1:INF);
 for(let [u,v]of G.edges)add(n+u,v,INF);for(let u of G.sources)add(s,u,INF);for(let u of G.sinks)add(n+u,t,INF);
 let max=0,prev=[];
 for(;;){prev=Array(N).fill(-1);prev[s]=s;let Q=[s];for(let q of Q){for(let [v,c]of Cap[q])if(c>0&&prev[v]<0){prev[v]=q;Q.push(v);}if(prev[t]>=0)break;}if(prev[t]<0)break;let delta=INF;for(let v=t;v!==s;v=prev[v])delta=Math.min(delta,Cap[prev[v]].get(v));for(let v=t;v!==s;v=prev[v]){let u=prev[v];Cap[u].set(v,Cap[u].get(v)-delta);Cap[v].set(u,Cap[v].get(u)+delta);}max+=delta;if(max>n)break;}
 let omit=[];if(max<=n)for(let p=0;p<n;p++)if(prev[p]>=0&&prev[n+p]<0)omit.push(p);return{max,omit};
}
function getDirs2(P){let E=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)E.push(sub(P[j],P[i]));E.sort(cmpSlope);E=E.filter((e,i)=>!i||cmpSlope(e,E[i-1])!==0);let C=[[E[0][0],E[0][1]-E[0][0]]];for(let i=0;i+1<E.length;i++)C.push([2n*E[i][0]*E[i+1][0],E[i][1]*E[i+1][0]+E[i+1][1]*E[i][0]]);C.push([E.at(-1)[0],E.at(-1)[1]+E.at(-1)[0]]);return C;}
function sourcePotential(F,checkLayer=true){
 let G=critical(F),M=G.M,U=G.sources,uID=new Map(U.map((v,i)=>[v,i])),m=U.length,E=[],P=G.pairs;
 for(let [u,w,kind,h]of P)for(let v of U)if(M.H[v][w]>=0){
  let du=M.beta[u]-M.beta[w]-h,dv=M.beta[v]-M.beta[w]-M.H[v][w];assert(du>=0&&dv>=0);
  E.push({a:uID.get(u),b:uID.get(v),c:dv-du,u,w,v,kind,du,dv});
 }
 let T=Array(m).fill(0),prev=Array(m).fill(null),last=-1;
 for(let k=0;k<m;k++){last=-1;for(let e of E)if(T[e.b]>T[e.a]+e.c){T[e.b]=T[e.a]+e.c;prev[e.b]=e;last=e.b;}if(last<0)break;}
 if(last>=0){let x=last;for(let j=0;j<m;j++)x=prev[x].a;let cyc=[],y=x;do{cyc.push(prev[y]);y=prev[y].a;}while(y!==x&&cyc.length<=m);assert(y===x&&cyc.reduce((s,p)=>s+p.c,0)<0);return{ok:false,m,pairs:P.length,cycle:cyc,P};}
 assert(E.every(e=>T[e.b]<=T[e.a]+e.c));
 let s=T.map((x,j)=>x-M.beta[U[j]]),D=Array.from({length:F.n},(_,v)=>Math.max(-99999,...U.map((u,j)=>M.H[u][v]>=0?M.H[u][v]+s[j]:-99999)));
 let lower=Infinity,upper=-Infinity;
 for(let[u,w,kind,h]of P){let p=uID.get(u);assert(D[u]===s[p]&&D[w]===s[p]+h);lower=Math.min(lower,D[w]);upper=Math.max(upper,D[u]);}
 let cand=[];
 if(checkLayer&&P.length)for(let c of [Math.floor((upper+lower-2)/2)]){if(c<upper+1||c>lower-2)continue;
  let C=D.map((d,i)=>d===c&&G.edges.some(e=>e[0]===i||e[1]===i)?i:-1).filter(i=>i>=0);if(C.some(p=>M.alpha[p]>=F.Q.a||M.beta[p]<2))continue;
  assert(C.length<=6);
  let Z=matrices(F,new Set(C));for(let [u,w,kind,h]of P)assert(Z.H[u][w]<h);
  if(C.length){let X=F.P.filter((p,i)=>!C.includes(i));assert(chi(X)<F.K&&rank(X,F.Q.l.map(BigInt))<F.Q.b);}
  cand.push({c,n:C.length});
 }
 return{ok:true,m,pairs:P.length,spread:m?Math.max(...T)-Math.min(...T):0,lower:Number.isFinite(lower)?lower:null,upper:Number.isFinite(upper)?upper:null,good:cand.length,minCut:cand.length?Math.min(...cand.map(x=>x.n)):null,T};
}
function potentialPacket(mode){
 let counts={canonical:0,delay:0,random:0,near:0,fail:0,pairs:0,good:0,maxSpread:0,positive:0},fails=[],examples=[];
 function run(F,kind){let R=sourcePotential(F);counts[kind]++;counts.pairs+=R.pairs;if(!R.ok){counts.fail++;if(fails.length<12)fails.push({kind,Q:F.Q,...R});}else{counts.good+=Number(R.good>0);counts.maxSpread=Math.max(counts.maxSpread,R.spread);counts.positive+=Number(R.spread>0);}}
 for(let b of mode==="small"?[5,8,12,20]:[5,8,12,16,24,32,40])for(let t=0;t<(mode==="small"?4:12);t++)run(prepare(canonicalLarge(b)),"canonical");
 for(let k of mode==="small"?[3,8,12]:[3,6,8,12,16,24,40])run(prepare(delayedBlocks(k)),"delay");
 for(let t=0;t<(mode==="small"?500:5000);t++){
  let n=5+rand(11),P=randStock(n).sort((a,b)=>a[0]<b[0]?-1:1),A=rank(P,[0n,1n]);if(A>3)continue;
  let S=getDirs2(P),ls=S.filter(l=>rank(P,l,[0n,1n])<=1),hs=S.filter(h=>rank(P,h.map(x=>-x),[0n,1n])<=1&&rank(P,h.map(x=>-x))<=3);if(!ls.length||!hs.length)continue;
  let l=ls[rand(ls.length)],h=hs[rand(hs.length)];if(cmpSlope(l,h)>=0)continue;
  let b=rank(P,l),d=rank(P,l,h.map(x=>-x)),C=chi(P);if(b<0||d<0||d>2)continue;b=Math.max(3,b,C-2);
  let F=prepare({P:P.map(p=>p.map(String)),l:l.map(String),h:h.map(String),A:3,a:3,b,d:2});run(F,"random");
 }
 return{mode,counts,fails:fails.map(x=>({kind:x.kind,Q:x.Q,m:x.m,pairs:x.pairs,cycle:x.cycle}))};
}

function zPotential(F){
 let M=matrices(F),n=F.n,K=F.K,b=F.Q.b,terms=0,pairs=0,edges=0,cuts=0,points=0,maxCut=0;
 for(let z=0;z<n;z++){
  let P=[];for(let u=0;u<=z;u++)for(let w=u;w<=z;w++)if(M.H[u][w]>=0&&M.U[u][z]>=0&&M.C[w][z]>=0&&M.H[u][w]+M.U[u][z]+M.C[w][z]===K)P.push([u,w]);
  if(!P.length)continue;terms++;pairs+=P.length;let D=Array.from({length:n},(_,v)=>Math.max(-99999,...Array.from({length:v+1},(_,u)=>M.H[u][v]>=0&&M.U[u][z]>=0?M.H[u][v]+M.U[u][z]:-99999)));
  let V=new Set();for(let[u,w]of P){assert(D[u]===M.U[u][z]&&D[w]===K-M.C[w][z]);
   for(let[p,q]of F.E[2])if(M.H[u][p]>=0&&M.H[q][w]>=0&&M.H[u][p]+1+M.H[q][w]===M.H[u][w]){assert(D[q]===D[p]+1);V.add(p);V.add(q);edges++;}
  }
  if(b>=8){let c=Math.floor((4+b-4)/2),X=[...V].filter(v=>D[v]===c);
   assert(X.every(v=>M.alpha[v]<3&&M.beta[v]>=2)&&X.length<=6);let N=matrices(F,new Set(X));for(let [u,w]of P)assert(N.H[u][w]<M.H[u][w]);cuts++;points+=X.length;maxCut=Math.max(maxCut,X.length);
   for(let i=0;i<X.length;i++)for(let j=i+1;j<X.length;j++)assert(M.H[Math.min(X[i],X[j])][Math.max(X[i],X[j])]<0);
  }
 }
 return {terms,pairs,edges,cuts,points,maxCut};
}
function targetedPacket(mode){
 let counts={stocks:0,fail:0,good:0,spread:0,n:0,pairs:0,positive:0,terms:0,zpairs:0,zedges:0,zcuts:0,zpoints:0,maxZCut:0},fail=null,selected=null;
 for(let t=0;t<(mode==="small"?50:400);t++){
  let b=6+rand(7),Q=rand(2)?canonicalLarge(b):delayedBlocks(b-2);
  let P=Q.P.map(p=>p.map(BigInt)),m=1+rand(Math.min(20,Math.floor(P.length/3)));for(let i=0;i<m;i++)P.splice(rand(P.length),1);
  let c=chi(P),rr=rank(P,Q.l.map(BigInt));Q={...Q,P:P.map(p=>p.map(String)),b:Math.max(3,c-2,rr)};
  let F=prepare(Q),R=sourcePotential(F);counts.stocks++;counts.n+=F.n;counts.pairs+=R.pairs;
  if(!R.ok){counts.fail++;if(!fail)fail={Q,m:R.m,pairs:R.pairs,cycle:R.cycle};}else{counts.good+=Number(R.good>0);counts.spread=Math.max(counts.spread,R.spread);counts.positive+=Number(R.spread>0);}
  let Z=zPotential(F);for(let[k,j]of [["terms","terms"],["zpairs","pairs"],["zedges","edges"],["zcuts","cuts"],["zpoints","points"]])counts[k]+=Z[j];counts.maxZCut=Math.max(counts.maxZCut,Z.maxCut);
 }
 return{mode,counts,fail};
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
function stationaryData(F,G){
 let D=rowData(F),M=G.M,types=catalogue.names,rows=[],f=(u,p)=>M.H[u][p]<0?5:Math.min(5,M.beta[u]-M.beta[p]-M.H[u][p]),g=(p,w)=>M.H[p][w]<0?5:Math.min(5,M.beta[p]-M.beta[w]-M.H[p][w]);
 for(let R of D.res){
  let row=types.map(t=>R.row.find(p=>D.W[p].replace(",","")===t)),act=row.map(p=>G.pairs.findIndex(([u,w,,h])=>M.H[u][p]>=0&&M.H[p][w]>=0&&M.H[u][p]+M.H[p][w]===h));
  let key=JSON.stringify(row.map(p=>[...G.sources.map(u=>f(u,p)),...G.sinks.map(w=>g(p,w))]));
  rows.push({r:R.beta,row,act,key});
 }
 let runs=[];for(let R of rows){if(!runs.length||R.r!==runs.at(-1).at(-1).r+1||R.key!==runs.at(-1)[0].key)runs.push([]);runs.at(-1).push(R);}
 return{D,runs,types};
}
function localCut(F,G,S,mode){
 let n=F.n,M=G.M,lo=S[0].r,hi=S.at(-1).r,A=lo+5,B=Math.min(A+2,hi-5);
 assert(A<=B&&S.every(R=>R.act.every(k=>k>=0)));
 const roots=G.sources,sinks=G.sinks;assert(roots.every(p=>M.beta[p]>hi)&&sinks.every(p=>M.beta[p]<lo));
 let type=new Map(),id=new Map();for(let R of S)for(let t=0;t<6;t++){type.set(R.row[t],t);id.set(t+":"+R.r,R.row[t]);}
 let E=G.edges.filter(([p,q])=>type.has(p)&&type.has(q)),forbidden=r=>E.find(([p,q])=>M.beta[p]>r[type.get(p)]&&M.beta[q]<r[type.get(q)]);
 let x=Array(6).fill(A),iters=0,steps=[];
 for(;;){let e=forbidden(x);if(!e)break;let [p,q]=e,t=type.get(p),a=M.beta[p],b=M.beta[q];assert(x[t]<a&&x[type.get(q)]>=b+1);steps.push([t,type.get(q),a,b]);x[t]=a;iters++;if(x[t]>B)break;}
 let feasible=x.every(v=>v<=B);if(feasible)assert(!forbidden(x));
 let all=0,hits=0,crossed=0,construct=0,checked=0;
 const Hedges=F.E[2],adj=Array.from({length:n},()=>[]);for(let[p,q]of Hedges)adj[p].push(q);
 const by=new Map();for(let[u,w,,h]of G.pairs){if(!by.has(u))by.set(u,new Set());by.get(u).add(w);}
 function actual(r){
  let del=new Set(r.map((v,t)=>id.get(t+":"+v)));assert(del.size===6&&!del.has(undefined));let survive=null;
  for(let [u,W]of by){let seen=Array(n).fill(false);seen[u]=true;for(let p=u;p<n;p++)if(seen[p])for(let q of adj[p])if(!del.has(q)&&M.H[u][p]+1===M.H[u][q])seen[q]=true;
   let w=[...W].find(w=>seen[w]);if(w!==undefined){survive=[u,w];break;}}
  return{del,survive};
 }
 function visit(r){
  if(r.length===6){all++;let e=forbidden(r),Z=actual(r);assert(Boolean(e)===Boolean(Z.survive),"actual edge criterion");if(!e){hits++;assert(feasible&&x.every((v,i)=>v<=r[i]));if(hits===1){let P=F.P.filter((p,j)=>!Z.del.has(j));assert(chi(P)<F.K&&rank(P,F.Q.l.map(BigInt))<F.Q.b);checked++;}}
  else{crossed++;let [p,q]=e,sg=type.get(p),tg=type.get(q),P0=id.get(sg+":"+hi),Q0=id.get(tg+":"+lo),C=G.pairs.find(([u,w,,h])=>M.H[u][p]>=0&&M.H[q][w]>=0&&M.H[u][p]+1+M.H[q][w]===h);assert(C);
   let[u,w,,h]=C;assert(M.H[u][P0]+hi-M.beta[p]+1+M.beta[q]-lo+M.H[Q0][w]===h);
   assert(!Z.del.has(P0)&&!Z.del.has(Q0));
   construct++;
  }return;}
  for(let q=A;q<=B;q++)visit(r.concat(q));
 }visit([]);assert(Boolean(hits)===feasible);
 // Width≤6 lower even among arbitrary central deletions: six lane-staying witnesses with disjoint central vertices.
 for(let t=0;t<6;t++){let P=S.at(-1).row[t],Q=S[0].row[t],C=G.pairs[S[0].act[t]],u=C[0],w=C[1];assert(M.H[u][P]+hi-lo+M.H[Q][w]===C[3]);for(let j=1;j<S.length;j++)assert(M.H[S[j].row[t]][S[j-1].row[t]]===1);}
 return{lo,hi,A,B,all,hits,crossed,iters,feasible,least:feasible?x:null,steps,construct,checked,n};
}

function phaseCheck(m,local=false){
 let Q=phaseStock(m),F=prepare(Q),G=critical(F),S=stationaryData(F,G),D=S.D,M=G.M,n=F.n;
 assert(n===6*m+8&&F.K===m+5&&chi(F.P)===m+5&&String(F.rr)===String([3,3,m+3,1,1,2]));
 assert(String(D.res.map(r=>r.beta))===String(Array.from({length:m-2},(_,i)=>i+3)));
 let name=p=>Q.meta[p],group=p=>name(p).split(":")[0],idx=(v,j)=>Q.meta.indexOf(v+":"+j),sources=G.sources.map(name),sinks=G.sinks.map(name);
 assert(G.sources.every(p=>M.beta[p]>=m+1)&&G.sinks.every(p=>M.beta[p]<=2));
 let E=new Set(G.edges.map(x=>x.join(","))),pos=0,zero=0,check=0;
 let P0=idx("XA",0),P1=idx("B"+m,0),R0=idx("X",0),R1=idx("A"+m,1);
 assert(M.H[P0][P1]===m&&score(M,P0,P1).total===F.K&&M.H[R0][R1]===m+2);
 assert(G.pairs.some(([u,w,k])=>u===R0&&w===R1&&k==="rank"));
 for(let i=1;i<=m-4;i++)for(let p=0;p<3;p++)for(let q=0;q<3;q++){
  let a=idx("A"+i,p),b=idx("B"+(i+2),q),c=idx("B"+i,p),d=idx("A"+(i+1),q);
  assert(E.has(a+","+b)&&M.beta[a]-M.beta[b]===2&&M.H[P0][a]+1+M.H[b][P1]===m);pos++;
  assert(E.has(c+","+d)&&M.beta[c]-M.beta[d]===1&&M.H[R0][c]+1+M.H[d][R1]===m+2);zero++;
 }
 let run=S.runs.find(R=>R[0].r===4&&R.at(-1).r===m);
 if(!run)run=S.runs.map(R=>R.filter(t=>t.r>=4&&t.r<=m)).find(R=>R.length===m-3);
 assert(run&&run.length===m-3&&run.every(R=>R.act.every(k=>k>=0)),"stationary "+JSON.stringify(S.runs.map(R=>[R[0]?.r,R.at(-1)?.r])));
 let cut=oldCut(F,G,3,m);assert(cut.max===9);
 let i=Math.max(1,Math.floor((m-2)/2)),del=new Set(Q.meta.map((v,p)=>v.startsWith("A"+i+":")||v.startsWith("B"+i+":")||v.startsWith("B"+(i+1)+":")?p:-1).filter(p=>p>=0));assert(del.size===9&&[...del].every(p=>M.beta[p]>=3&&M.beta[p]<=m));
 let P=F.P.filter((p,j)=>!del.has(j)),chiD=chi(P),rankD=rank(P,Q.l.map(BigInt));assert(chiD<F.K&&rankD<Q.b);
 // all group-of-six cuts tested by genuine original endpoint paths, no union splicing
 for(let a=1;a<=m-2;a++)for(let b=1;b<=m-2;b++){
  let omit=new Set(Q.meta.map((v,j)=>v.startsWith("A"+a+":")||v.startsWith("B"+b+":")?j:-1).filter(j=>j>=0));assert(omit.size===6);
  let C=a>=b?[P0,P1,m]:[R0,R1,m+2],seen=Array(n).fill(false),adj=Array.from({length:n},()=>[]);
  for(let [p,q]of F.E[2])if(M.H[C[0]][p]>=0&&M.H[C[0]][p]+1===M.H[C[0]][q]&&!omit.has(p)&&!omit.has(q))adj[p].push(q);
  seen[C[0]]=true;for(let p=C[0];p<n;p++)if(seen[p])for(let q of adj[p])seen[q]=true;assert(seen[C[1]]);check++;
 }
 let pot=sourcePotential(F,false);assert(!pot.ok);
 let localCheck=local?localCut(F,G,run,"default"):null;if(localCheck)assert(!localCheck.feasible&&localCheck.hits===0&&localCheck.construct===localCheck.all);
 return{m,n,b:Q.b,K:F.K,rr:F.rr,deficit:6*Q.b-5-n,rows:D.res.length,stationary:[run[0].r,run.at(-1).r],sourceCount:sources.length,sinkCount:sinks.length,pos,zero,minCut:cut.max,chiD,rankD,macroChoices:check,local:localCheck};
}
function packet(mode){
 let out=[];for(let m of mode==="small"?[6,16]:[6,10,16,20])out.push(phaseCheck(m,m>=16));
 return{mode,out,totals:{points:out.reduce((s,x)=>s+x.n,0),macroChoices:out.reduce((s,x)=>s+x.macroChoices,0),actualLocalBypass:out.reduce((s,x)=>s+(x.local?.all||0),0)}};
}
if(typeof process!=="undefined")console.log(JSON.stringify(packet(process.argv[2]||"default")));
