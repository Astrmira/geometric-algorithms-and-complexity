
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

function words(F){
 let M=matrices(F),n=F.n,R=F.Q.A-1,S=F.Q.a-1,selected=Array.from({length:n},(_,i)=>i).filter(i=>M.beta[i]>F.Q.d&&M.alpha[i]<F.Q.a),E=[];
 for(let s=0;s<2;s++)for(let[i,j]of F.E[s])E.push({i,j,e:sub(F.P[j],F.P[i]),s});E.sort((a,b)=>cmpSlope(a.e,b.e));let groups=[];for(let q of E){if(!groups.length||cmpSlope(groups.at(-1)[0].e,q.e)!==0)groups.push([]);groups.at(-1).push(q)}
 let Cup=Array(n).fill(0),Cap=Array(n).fill(0),Cs=[];for(let G of groups.slice().reverse()){for(let q of G)Cap[q.j]=Math.max(Cap[q.j],Cap[q.i]+1);Cs.push(Cap.slice());}Cs.reverse();let Z=Array.from({length:n},()=>[]);
 for(let p of selected)Z[p].push([0,0],[0,S-M.alpha[p]]);
 let mixed=0;for(let k=0;k<groups.length;k++){let G=groups[k];for(let q of G)Cup[q.j]=Math.max(Cup[q.j],Cup[q.i]+1);for(let p of selected){assert(Cup[p]<=R&&Cs[k][p]<=S);Z[p].push([Cup[p],S-Cs[k][p]]);}for(let q of G)if(selected.includes(q.i)&&selected.includes(q.j)){assert(Cup[q.i]<Cup[q.j]&&Cs[k][q.i]<Cs[k][q.j]);mixed++;}}
 let W=Array(n).fill(null);for(let p of selected){Z[p].push([Cup[p],S],[R,S]);let str="",x=0,y=0;for(let [u,v]of Z[p]){assert(x<=u&&y<=v);str+="H".repeat(u-x)+"V".repeat(v-y);x=u;y=v;}assert(x===R&&y===S);W[p]=str;}
 let checks=0;for(let s=0;s<2;s++)for(let[i,j]of F.E[s])if(W[i]!==null&&W[j]!==null){assert(W[i]!==W[j]);checks++;}
 let by={},rows={};for(let p of selected){by[W[p]]=(by[W[p]]||0)+1;(rows[M.beta[p]]??=[]).push(p);}
 let T=Number(choose(R+S,R));for(let L of Object.values(rows)){assert(L.length<=T&&new Set(L.map(p=>W[p])).size===L.length);}
 return{M,W,selected,T,mixed,checks,rows,by};
}
function checkNormal(F){
 let{M,W,T,rows,by,checks,mixed,selected}=words(F),n=F.n,K=F.K,E=F.E[2],full=Object.keys(rows).map(Number).filter(j=>rows[j].length===T).sort((a,b)=>a-b),slabs=[];
 for(let j of full){if(!slabs.length||slabs.at(-1)[1]!==j-1)slabs.push([j,j]);else slabs.at(-1)[1]=j;}
 let count=0,pairs=0,paths=0,segments=0,fixes=0;
 // canonical longest H path for each pair, deterministic predecessor choices.
 for(let u=0;u<n;u++)for(let w=u+1;w<n;w++)if(score(M,u,w).total===K){
  pairs++;let D=Array(n).fill(-9999),Tpath=Array(n).fill([]);D[u]=0;Tpath[u]=[u];for(let i=u;i<=w;i++)if(D[i]>=0)for(let [p,q]of E)if(p===i&&q<=w&&D[q]<D[i]+1){D[q]=D[i]+1;Tpath[q]=Tpath[i].concat(q);}
  let P=Tpath[w];assert(P.length===M.H[u][w]+1);
  for(let [a,b]of slabs){let Q=P.filter(p=>W[p]!==null&&M.beta[p]>=a&&M.beta[p]<=b);if(!Q.length)continue;assert(Q.every(p=>W[p]!==null));count++;
   for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++)if(W[Q[i]]===W[Q[j]]){segments++;assert(M.beta[Q[i]]-M.beta[Q[j]]===j-i);}
   // Repeat type segments can be replaced by same-type complete slab chains.
   let old=Q.length,progress=true;while(progress){progress=false;for(let i=0;i<Q.length&&!progress;i++)for(let j=i+1;j<Q.length&&!progress;j++)if(W[Q[i]]===W[Q[j]]&&Q.slice(i,j+1).some(p=>W[p]!==W[Q[i]])){let type=W[Q[i]],R=[];for(let k=M.beta[Q[i]];k>=M.beta[Q[j]];k--)R.push(rows[k].find(p=>W[p]===type));assert(R.length===j-i+1&&R[0]===Q[i]&&R.at(-1)===Q[j]);Q.splice(i,j-i+1,...R);progress=true;fixes++;}}
   let R=Q.map(p=>W[p]).filter((v,i,A)=>!i||v!==A[i-1]);assert(new Set(R).size===R.length&&R.length<=T&&Q.length===old);paths++;
  }
 }
 return{n,selected:selected.length,T,classes:Object.keys(by).length,checks,mixed,pairs,slabs:slabs.length,count,paths,segments,fixes};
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

function cloneRow(F,R,t){
 let n=F.n,M0=matrices(F),selected=new Set(R),C0=F.P.flat().reduce((a,b)=>a>(b<0n?-b:b)?a:(b<0n?-b:b),0n),B=[...F.Q.l,...F.Q.h].map(x=>BigInt(x)).reduce((a,b)=>a>(b<0n?-b:b)?a:(b<0n?-b:b),0n);
 let slope=Array(n).fill(null),scaleMax=0n;
 let mag=x=>x<0n?-x:x;
 for(let p of R){
  assert(M0.beta[p]>F.Q.d&&M0.alpha[p]<F.Q.a&&R.every(q=>M0.beta[p]===M0.beta[q]));
  let out=F.E[2].filter(e=>e[0]===p).map(([i,j])=>sub(F.P[j],F.P[i])),inn=F.E[2].filter(e=>e[1]===p).map(([i,j])=>sub(F.P[j],F.P[i]));
  assert(out.length);out.sort(cmpSlope);inn.sort(cmpSlope);let lo=out.at(-1),hi=inn.length?inn[0]:[lo[0],lo[1]+2n*lo[0]];assert(cmpSlope(lo,hi)<0);
  let D=2n*lo[0]*hi[0],N=lo[1]*hi[0]+hi[1]*lo[0],V=BigInt(4*t+4),q=D*V,r=N*V;
  slope[p]={q,r};for(let k=0;k<=t;k++){let x=q*BigInt(k),y=r*BigInt(k)-BigInt(k*k);scaleMax=[scaleMax,mag(x),mag(y)].reduce((a,b)=>a>b?a:b);}
  assert(cmpSlope(lo,[q,r-2n*BigInt(t)])<0&&cmpSlope([q,r],hi)<0);
 }
 let C=1000000n*(C0+1n)**6n*(scaleMax+1n)**2n*(B+1n)**2n,P=[],meta=[],ids=[];
 for(let p=0;p<n;p++){ids[p]=[];let S=slope[p];for(let j=0;j<=(S?t:0);j++){ids[p].push(P.length);P.push(F.P[p].map((x,i)=>x*C+(S?(i===0?S.q*BigInt(j):S.r*BigInt(j)-BigInt(j*j)):0n)));meta.push(p);}}
 let Q={...F.Q,b:F.Q.b+t,P:P.map(p=>p.map(String))},G=prepare(Q),N=matrices(G),A=matrices(F,selected),checks=0,tight=0,up=0;
 for(let p=0;p<n;p++)for(let q of ids[p]){assert(N.alpha[q]===M0.alpha[p]&&N.beta[q]<=M0.beta[p]+t);}
 for(let u=0;u<n;u++)if(!selected.has(u))for(let w=u;w<n;w++)if(!selected.has(w)){
  let best=-99999;for(let r of R)if(M0.H[u][r]>=0&&M0.H[r][w]>=0)best=Math.max(best,M0.H[u][r]+M0.H[r][w]);
  let expect=Math.max(A.H[u][w],best>=0?best+t:-99999),actual=N.H[ids[u][0]][ids[w][0]];
  assert(actual===expect,"H distance through row");checks++;if(best===M0.H[u][w]&&best>=0){assert(actual===M0.H[u][w]+t);up++;}
 }
 let chiN=chi(G.P);assert(G.n===F.n+R.length*t&&chiN<=F.K+t);
 for(let k=0;k<G.rr.length;k++)assert(G.rr[k]>=F.rr[k]);
 return{n:F.n,after:G.n,b:F.Q.b,newB:Q.b,row:M0.beta[R[0]],m:R.length,t,chi:chi(F.P),chiN,ranks:F.rr,newRanks:G.rr,checks,up};
}

function badTerminals(F,W){
 let M=matrices(F),n=F.n,E=F.E[0].concat(F.E[1]).map(([i,j])=>({i,j,e:sub(F.P[j],F.P[i])})).sort((a,b)=>cmpSlope(a.e,b.e)),L=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-99999));
 for(let{i,j}of E)for(let u=0;u<=i;u++)if(L[u][i]>=0)L[u][j]=Math.max(L[u][j],L[u][i]+1);
 let bad=new Set(),groups=new Map(),top=new Set(),bottom=new Set(),triples=0;
 for(let q of W.selected)for(let u=0;u<q;u++)if(M.U[u][q]===L[u][q])for(let r=u;r<=q;r++)if(M.H[u][r]>=0&&M.C[r][q]>=0&&M.H[u][r]+M.C[r][q]+M.U[u][q]===F.K){
  assert(M.U[u][q]<=F.Q.A-1&&M.C[r][q]>=1&&M.C[r][q]<=F.Q.a-1&&M.H[u][r]>=F.Q.b-F.Q.d&&M.beta[u]>=F.Q.b-F.Q.d&&M.beta[r]<=F.Q.d);
  bad.add(q);top.add(u);bottom.add(r);triples++;let key=[u,r,W.W[q]].join(",");if(!groups.has(key))groups.set(key,[]);groups.get(key).push(q);
 }
 let max=0;for(let [key,L]of groups){let [u,r]=key.split(",").map(Number);L.sort((a,b)=>a-b);max=Math.max(max,L.length);assert(L.length<=Math.min(F.Q.A-1,F.Q.a-1));for(let i=1;i<L.length;i++){assert(M.H[L[i-1]][L[i]]>=1&&M.U[u][L[i]]>M.U[u][L[i-1]]&&M.C[r][L[i]]<M.C[r][L[i-1]]);}}
 return{bad,top:top.size,bottom:bottom.size,groups:groups.size,triples,max};
}

function cloneRowPacket(mode){
 let out=[],specific=[],T={},badStats={tested:0,bad:0,badRows:0,triples:0,groups:0,max:0,top:0,bottom:0,skipped:0};function safeRows(F,W){let S=badTerminals(F,W);badStats.tested++;badStats.bad+=S.bad.size;badStats.triples+=S.triples;badStats.groups+=S.groups;badStats.max=Math.max(badStats.max,S.max);badStats.top=Math.max(badStats.top,S.top);badStats.bottom=Math.max(badStats.bottom,S.bottom);let B=Object.entries(W.rows).filter(([j,row])=>row.length===W.T&&+j>F.Q.d&&+j<F.Q.b);badStats.badRows+=B.filter(([j,row])=>row.some(p=>S.bad.has(p))).length;return B.filter(([j,row])=>row.every(p=>!S.bad.has(p)));}let specs=mode==="small"?[[2,2,7,1],[3,2,7,1],[3,3,8,2],[4,3,7,2]]:[[2,2,8,1],[3,2,8,1],[3,3,8,2],[4,3,8,2],[2,4,9,3],[3,4,9,3],[4,4,8,3],[3,3,12,2]];
 for(let [A,a,b,d]of specs)for(let z=0;z<(mode==="small"?2:5);z++){let F=prepare(canonicalD(A,a,b,d)),W=words(F),rows=safeRows(F,W);if(!rows.length){badStats.skipped++;continue;}let [j,row]=rows[rand(rows.length)],r=cloneRow(F,row,1+rand(mode==="small"?3:9));out.push(r);}
 for(let b of mode==="small"?[8,16]:[8,12,16,24,32,40]){let F=prepare(canonicalLarge(b)),W=words(F),rows=safeRows(F,W);if(!rows.length){badStats.skipped++;continue;}let [j,row]=rows[rand(rows.length)];let r=cloneRow(F,row,2+rand(mode==="small"?2:6));out.push(r);}
 for(let r of out){for(let k of["n","after","m","t","checks","up"])T[k]=(T[k]||0)+r[k];if(r.chiN===r.chi+r.t)T.tight=(T.tight||0)+1;}
 return{mode,cases:out.length,T,selected:[out[0],out.at(-1)],specs,badStats};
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

function singleSensitivity(F){
 let W=words(F),G=critical(F),B=badTerminals(F,W),M=G.M,cats=new Map();
 for(let p of W.selected){let R=false,C=false;for(let[u,w,kind,h]of G.pairs)if(M.H[u][p]>=0&&M.H[p][w]>=0&&M.H[u][p]+M.H[p][w]===h){if(kind==="rank")R=true;else C=true;}
  let q=B.bad.has(p),key=[R,C,q].map(Number).join("");
  if(!cats.has(key))cats.set(key,{p,R,C,q,count:0});cats.get(key).count++;
 }
 let out=[];for(let[key,{p,R,C,q,count}]of cats){let N=cloneRow(F,[p],1);
  assert((N.newRanks[2]>F.Q.b)===R&&(N.chiN>F.K)===(C||q),"sensitivity");
  out.push({key,count,p,R,C,q,oldN:F.n,b:F.Q.b,rank:N.newRanks[2],chi:N.chiN});
 }
 return out;
}
function sensitivityPacket(){
 let hist={},tested=0,stocks=0,inert=null;
 function add(F){let R=singleSensitivity(F);for(let q of R){tested++;hist[q.key]=(hist[q.key]||0)+q.count;if(q.key==="000"&&!inert)inert=q;}stocks++;}
 for(let b of[5,6,7,8]){let Q=canonicalLarge(b);add(prepare(Q));for(let t=0;t<3;t++){let P=Q.P.slice(),m=1+rand(5);for(let i=0;i<m;i++)P.splice(rand(P.length),1);add(prepare({...Q,P}));}}
 let Q={A:3,a:3,b:4,d:2,l:["4","-39609"],h:["12","13497"],P:[[0,-7551],[1,2002],[2,6515],[3,8757],[4,2532],[5,-8596],[6,-1230],[7,4056],[8,5252]].map(p=>p.map(String))};add(prepare(Q));
 return{stocks,tested,hist,inert};
}

if(typeof process!=="undefined")console.log(JSON.stringify(sensitivityPacket()));
