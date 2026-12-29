function setupMargin(){
 let n=16,V=Array.from({length:n},(_,i)=>i),choose=(k)=>{let R=[];function r(i,S){if(S.length===k){R.push(S.slice());return}for(let j=i;j<=n-(k-S.length);j++){S.push(j);r(j+1,S);S.pop()}}r(0,[]);return R},bit=A=>A.reduce((m,i)=>m|(1<<i),0),all=65535,PC=Uint8Array.from({length:65536},(_,x)=>{let c=0;for(;x;x&=x-1)c++;return c}),Tri=choose(3).map(bit),Quin=choose(5).map(q=>{let m=bit(q),T=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)T.push(m^(1<<q[i])^(1<<q[j]));return {m,T}}),C=choose(5).map(Q=>({Q,m:bit(Q),subs:Q.map((_,i)=>Q.filter((_,j)=>i!==j)),outside:V.filter(i=>!Q.includes(i)),map:new Map()}));
 let det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),diff=(a,b)=>a.map((x,i)=>x-b[i]),ori=(a,b,c,d)=>{let ax=b[0]-a[0],ay=b[1]-a[1],az=b[2]-a[2],bx=c[0]-a[0],by=c[1]-a[1],bz=c[2]-a[2],cx=d[0]-a[0],cy=d[1]-a[1],cz=d[2]-a[2];return ax*(by*cz-bz*cy)-ay*(bx*cz-bz*cx)+az*(bx*cy-by*cx)},norm=p=>p[0]*p[0]+p[1]*p[1]+p[2]*p[2];
 function coef(P,q){return q.subs.map((S,i)=>(i%2?-1:1)*ori(P[S[0]],P[S[1]],P[S[2]],P[S[3]]))}
 function affected(c,S){let a=c.map.get(S);if(a)return a;let k=PC[S];a=[];if(k===3)a=[S];if(k===2)a=c.outside.map(i=>S|(1<<i));if(k===1)for(let i=0;i<c.outside.length;i++)for(let j=i+1;j<c.outside.length;j++)a.push(S|(1<<c.outside[i])|(1<<c.outside[j]));c.map.set(S,a);return a;}
 let calls=0;
 function evalP(P,σ=.005,grad=false){calls++;let M=new Float64Array(65536),I=new Int16Array(65536),sg=new Int8Array(65536);for(let t of Tri){M[t]=-Infinity;I[t]=-1}let N=P.map(norm);
 for(let ci=0;ci<C.length;ci++){let q=C[ci],L=coef(P,q),S=0,U=0,m=0,mass=0;for(let k=0;k<5;k++){let l=L[k],v=q.Q[k];if(Math.abs(l)<1e-12)return null;if(l>0){S|=1<<v;mass+=l}else U|=1<<v;m+=l*N[v];}m/=mass;for(let t of affected(q,S))if(m>M[t]){M[t]=m;I[t]=ci;sg[t]=1}for(let t of affected(q,U))if(-m>M[t]){M[t]=-m;I[t]=ci;sg[t]=-1}}
 let holes=[],loss=0,positive=0,wgt=grad?new Float64Array(65536):null,target=[];
 for(let S of Quin){let m=Infinity,T=0;for(let t of S.T)if(M[t]<m){m=M[t];T=t}if(m===-Infinity)continue;if(m>0){holes.push(S.m);positive+=m;target.push({S:S.m,T,m})}let z=m/σ,soft=z>40?m:z<-40?0:σ*Math.log1p(Math.exp(z));loss+=soft;if(grad)wgt[T]+=z>40?1:z<-40?0:1/(1+Math.exp(-z))}
 let G=grad?Array.from({length:n},()=>[0,0,0]):null;
 if(grad){for(let t of Tri){let w=wgt[t];if(w<1e-12||I[t]<0)continue;let q=C[I[t]],L=coef(P,q),pol=sg[t],S=[],B=[],mass=0;for(let i=0;i<5;i++){if(L[i]*pol>0){S.push(i);mass+=L[i]*pol}else B.push(i)}
 let rows=[],rhs=[];for(let A of [S,B]){for(let j of A.slice(1)){rows.push(diff(P[q.Q[j]],P[q.Q[A[0]]]));rhs.push(N[q.Q[j]]-N[q.Q[A[0]]]);}}
 let D=det(...rows);if(Math.abs(D)<1e-13)continue;let c=[0,1,2].map(k=>det(...rows.map((u,j)=>u.map((x,i)=>i===k?rhs[j]:x)))/(2*D));for(let j=0;j<5;j++){let i=q.Q[j],coef=2*w*pol*L[j]/mass;for(let k=0;k<3;k++)G[i][k]+=coef*(P[i][k]-c[k]);}}
 }
 return {holes:holes.length,loss,positive,target,margin:M,best:I,sg,G,holesMasks:holes};
 }
 return {evalP,C,Tri,Quin,coef,calls:()=>calls}
}
function optimizeMargin(seedP){
 let S=setupMargin(),P=seedP.map(p=>p.slice()),norm=p=>Math.sqrt(p.reduce((s,x)=>s+x*x,0)),centroid=P=>[0,1,2].map(j=>P.reduce((s,p)=>s+p[j],0)/P.length);
 let c0=centroid(P);P=P.map(p=>p.map((x,j)=>x-c0[j]));let scale0=Math.sqrt(P.reduce((s,p)=>s+norm(p)**2,0)/P.length);function normalize(Q){let c=centroid(Q),R=Q.map(p=>p.map((x,i)=>x-c[i])),a=scale0/Math.sqrt(R.reduce((s,p)=>s+norm(p)**2,0)/R.length);return R.map(p=>p.map(x=>x*a))}
 let sigma=.004,R=S.evalP(P,sigma,true),best={P:P.map(p=>p.slice()),holes:R.holes,positive:R.positive,loss:R.loss},history=[{i:0,holes:R.holes,positive:R.positive,loss:R.loss}],seed=123456;
 let rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296},step=.02,accepted=0,stalls=0;
 for(let i=1;i<=500;i++){if(i===101)sigma=.002;if(i===201)sigma=.001;if(i===301)sigma=.0004;if(i===401)sigma=.00015;
 R=S.evalP(P,sigma,true);if(!R)throw Error("null current");let G=R.G,gn=Math.max(...G.map(norm)),next=null,nextR=null,used=0;
 if(gn>1e-10){for(let f of [1,.5,.25,.125,.0625,.03125,.015625,.0078125,.00390625]){let Q=normalize(P.map((p,j)=>p.map((x,k)=>x-f*step*G[j][k]/gn))),E=S.evalP(Q,sigma);if(E&&E.loss<R.loss-1e-11){next=Q;nextR=E;used=f;break}}}
 if(!next){stalls++; // try small deterministic perturbations, favor exact holes and margins
 let bestL=R.loss;
 for(let j=0;j<20;j++){let amp=[.01,.003,.001,.0003][j%4],idx=Math.floor(rand()*16),Q=normalize(P.map((p,i)=>p.map(x=>x+(i===idx?amp*(2*rand()-1):0)))),E=S.evalP(Q,sigma);if(E&&E.loss<bestL){bestL=E.loss;next=Q;nextR=E}}
 if(!next){step=Math.max(.001,step*.5);if(i%15===0){P=best.P.map(p=>p.slice());step=.02;}continue;}
 }
 P=next;R=nextR;accepted++;if(used>=.5)step=Math.min(.04,step*1.08);else if(used&&used<.125)step=Math.max(.001,step*.8);
 if(R.holes<best.holes||R.holes===best.holes&&R.positive<best.positive){best={P:P.map(p=>p.slice()),holes:R.holes,positive:R.positive,loss:R.loss,i};history.push({i,holes:R.holes,positive:R.positive,loss:R.loss,step,sigma});if(R.holes===0)break}
 if(i%100===0)history.push({i,status:true,holes:R.holes,positive:R.positive,loss:R.loss,best:best.holes,sigma,step});
 }
 return {best,history,accepted,stalls,calls:S.calls(),final:{P,holes:R.holes,positive:R.positive,loss:R.loss}};
}
function targetedRepair(seedP){
 let S=setupMargin(),P=seedP.map(p=>p.slice()),norm=p=>Math.sqrt(p.reduce((s,x)=>s+x*x,0)),sub=(a,b)=>a.map((x,i)=>x-b[i]),det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),σ=.0003,history=[],seed=987654321,calls=0;
 let rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296};
 let c0=[0,1,2].map(j=>P.reduce((s,p)=>s+p[j],0)/16);P=P.map(p=>sub(p,c0));let scale=Math.sqrt(P.reduce((s,p)=>s+norm(p)**2,0)/16);
 function normalize(Q){let c=[0,1,2].map(j=>Q.reduce((s,p)=>s+p[j],0)/16),R=Q.map(p=>sub(p,c)),a=scale/Math.sqrt(R.reduce((s,p)=>s+norm(p)**2,0)/16);return R.map(p=>p.map(x=>a*x))}
 function center(R,T){let q=S.C[R.best[T]],L=S.coef(P,q),sign=R.sg[T],A=[],B=[];for(let i=0;i<5;i++)(L[i]*sign>0?A:B).push(i);let d=[],rhs=[];for(let W of [A,B])for(let j of W.slice(1)){d.push(sub(P[q.Q[j]],P[q.Q[W[0]]]));rhs.push(norm(P[q.Q[j]])**2-norm(P[q.Q[W[0]]])**2)}let D=det(...d);if(Math.abs(D)<1e-12)return null;return [0,1,2].map(k=>det(...d.map((u,i)=>u.map((x,j)=>j===k?rhs[i]:x)))/(2*D))}
 function repair(C,T,kind){let d=P.map(p=>norm(sub(p,C))),a=Math.max(...d.filter((_,i)=>T&(1<<i))),b=Math.min(...d.filter((_,i)=>!(T&(1<<i))));if(a<=b)return null;let r;
 if(kind===0)r=a;else if(kind===1)r=(a+b)/2;else if(kind===2){let l=b,h=a;for(let k=0;k<30;k++){let m=(l+h)/2,der=d.reduce((s,v,i)=>s+((T&(1<<i))?Math.min(0,m-v):Math.max(0,m-v)),0);if(der>0)h=m;else l=m}r=(l+h)/2}else r=b;
 let eps=Math.max(1e-6,(a-b)*.015),Q=P.map((p,i)=>{let x=d[i],target=(T&(1<<i))?Math.min(x,r-eps):Math.max(x,r+eps);if(target===x)return p.slice();if(x<1e-15)return [C[0]+target,C[1],C[2]];return p.map((v,j)=>C[j]+(v-C[j])*target/x)});let disp=Math.sqrt(Q.reduce((s,p,i)=>s+norm(sub(p,P[i]))**2,0));return {Q,disp,gap:a-b,C,r}
 }
 let R=S.evalP(P,σ),best={P:P.map(p=>p.slice()),holes:R.holes,positive:R.positive},compare=(a,b)=>a.holes-b.holes||a.positive-b.positive,seen=new Set();
 for(let round=0;round<12&&best.holes>0;round++){
 let scores=new Map();for(let H of R.holesMasks){for(let i=0;i<16;i++)if(H&(1<<i))for(let j=i+1;j<16;j++)if(H&(1<<j)){let T=H^(1<<i)^(1<<j);scores.set(T,(scores.get(T)||0)+1)}}
 let pool=[];
 for(let [T,benefit] of scores){let C=center(R,T);if(!C)continue;let A=repair(C,T,2);if(!A)continue;pool.push({T,benefit,C,priority:benefit/(A.disp+.00003),A})}
 pool.sort((a,b)=>b.priority-a.priority);
 let selected=pool.slice(0,40),next=null,nextR=null,why=null,tries=0;
 for(let item of selected){let T=item.T;for(let kind of [0,1,2,3]){let A=kind===2?item.A:repair(item.C,T,kind);if(!A)continue;for(let f of [0.5,0.8,1,1.15]){
 let Q=normalize(P.map((p,i)=>p.map((x,j)=>x+f*(A.Q[i][j]-x)))),E=S.evalP(Q,σ);tries++;if(!E)continue;if(!nextR||compare(E,nextR)<0){next=Q;nextR=E;why={T,benefit:item.benefit,kind,f,disp:A.disp,gap:A.gap}}}}
 }
 if(nextR&&compare(nextR,R)<0){P=next;R=nextR}else{
 // Test slight variations of best-target center and radial repairs if exact hole count stalls.
 let backup=nextR;
 for(let item of pool.slice(0,16))for(let j=0;j<6;j++){let amp=[.002,.01,.04][Math.floor(j/2)],C=item.C.map(x=>x+amp*(2*rand()-1)),A=repair(C,item.T,2);if(!A)continue;let E=S.evalP(normalize(A.Q),σ);tries++;if(E&&(!nextR||compare(E,nextR)<0)){next=normalize(A.Q);nextR=E;why={T:item.T,benefit:item.benefit,kind:"center",amp,disp:A.disp,gap:A.gap}}}
 if(nextR&&compare(nextR,R)<0){P=next;R=nextR}else{history.push({round,stalled:true,holes:R.holes,positive:R.positive,attempts:tries,pool:pool.length,bestCandidate:nextR?.holes});break;}
 }
 if(compare(R,best)<0)best={P:P.map(p=>p.slice()),holes:R.holes,positive:R.positive};
 history.push({round,holes:R.holes,positive:R.positive,why,tries,pool:pool.length});notify({round,holes:R.holes,best:best.holes,tries});
 }
 return {best,history,calls:S.calls()};
}
const notify=()=>{};const fs=require("fs");const I=JSON.parse(fs.readFileSync(process.argv[2],"utf8"));let r=optimizeMargin(I.P32.map(p=>p.map(x=>Number(x)/5e6)));const q=targetedRepair(r.best.P.map(p=>p.map(x=>Math.round(x*1e10)/1e10)));console.log(JSON.stringify({joint:{best:r.best,history:r.history,accepted:r.accepted,stalls:r.stalls,calls:r.calls},repair:q},null,2));
