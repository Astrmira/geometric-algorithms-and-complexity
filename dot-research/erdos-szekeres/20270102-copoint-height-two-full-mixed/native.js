
let seed=202701020947;function R(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n}
function perm(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const key=(p,q)=>p+","+q;
function ranks(P,sign,subset){let n=P.length,v=Array(n).fill(0);for(let i=n-1;i>=0;i--){if(!subset(i))continue;let best=0;for(let j=i+1;j<n;j++)if(subset(j)&&P[i][1]>P[j][1]&&sign*(P[j][2]-P[i][2])>0)best=Math.max(best,v[j]);v[i]=best+1}return v}
function data(P){let n=P.length,A=[],B=[],h=[];for(let j=0;j<n;j++){let H=1;for(let i=0;i<j;i++)if(P[i][1]<P[j][1])H=Math.max(H,h[i]+1);h.push(H);if(H===1)A.push(j);else if(H===2)B.push(j);else return null}if(!B.length)return null;let x=Math.max(...A.filter(i=>B.some(j=>i<j&&P[i][1]<P[j][1]))),y=B.at(-1);if(!(x<y&&P[x][1]<P[y][1]))return null;
let p=ranks(P,-1,()=>true),q=ranks(P,1,()=>true),w=ranks(P,-1,i=>P[i][1]>=P[y][1]),h2=ranks(P,1,i=>P[i][0]<=P[x][0]),wB=ranks(P,-1,i=>B.includes(i)),hA=ranks(P,1,i=>A.includes(i)&&P[i][0]<=P[x][0]);let map=new Map,dups=[];for(let i=0;i<n;i++){let k=key(p[i],q[i]);if(map.has(k)){let j=map.get(k);if(!(A.includes(j)&&B.includes(i)&&j<i&&P[j][1]<P[i][1]))throw Error("bad duplicate");dups.push({i:j,j:i,p:p[i],q:q[i],w:w[i],h:h2[j],wB:wB[i],hA:hA[j]})}else map.set(k,i)}return {P,A,B,x,y,p,q,w,h2,wB,hA,dups}}

function sample(n){let k=1+R(n-1),A=Array.from({length:k},(_,i)=>i),B=Array.from({length:n-k},(_,i)=>k+i),O=[];while(A.length||B.length){let z=A.length&&B.length?(R(2)?A:B):A.length?A:B;O.push(z.shift())}let Q=O.slice();for(let t=0;t<3*n;t++){let i=R(n-1);if(Q[i]<k&&Q[i+1]>=k){[Q[i],Q[i+1]]=[Q[i+1],Q[i]]}}let aa=0,cc=0,a=O.map(()=>aa+=1+R(77)),c=Q.map(()=>cc+=1+R(77)).reverse(),M=new Map(Q.map((x,i)=>[x,c[i]]));return O.map((x,i)=>[a[i],M.get(x),-a[i]-M.get(x)])}
function height(P,r){let order=P.slice().sort((a,b)=>a[r]-b[r]),h=[];for(let i=0;i<order.length;i++){let x=1;for(let j=0;j<i;j++)if(order[j][(r+1)%3]<order[i][(r+1)%3])x=Math.max(x,h[j]+1);h.push(x)}return Math.max(0,...h)}
function down(S,p,q){for(let i=1;i<=p;i++)for(let j=1;j<=q;j++)S.add(key(i,j))}
function fullBody(P){let S=new Set;for(let z of P){down(S,height(P.filter(w=>w[2]<=z[2]),1),height(P.filter(w=>w[2]>=z[2]),2))}return S}
function cutBody(P,ax,cy){let S=new Set,seen=new Set;function one(a,c){if(a>ax||c<cy)return;let k=key(a,c);if(seen.has(k))return;seen.add(k);let d=-a-c,p=height(P.filter(w=>w[1]>=c&&w[2]<=d),1),q=height(P.filter(w=>w[0]<=a&&w[2]>=d),2);down(S,p,q)}
for(let u of P)for(let v of P){one(u[0],v[1]);one(u[0],-u[0]-v[2]);one(-u[1]-v[2],u[1])}return {S,tests:seen.size}}

function options(P,d,K){let ax=P[d.x][0],cy=P[d.y][1],df=-ax-cy,pX=ranks(P,-1,i=>d.A.includes(i)&&P[i][0]<=ax),qL=ranks(P,1,i=>P[i][0]<=ax),pU=ranks(P,-1,i=>P[i][1]>=cy),qB=ranks(P,1,i=>d.B.includes(i)),fixed=new Map,edges=[],Aseen=new Set,Bseen=new Set;
let O={low:0,neutral:0,high:0,paths:0,cycles:0,blockedHigh:0,blockedLow:0,longPaths:0,loopEdges:0,maximumPath:0,tailCaseA:0,tailCaseB:0,mongeA:0,mongeB:0};
for(let z of d.dups){let i=z.i,j=z.j,di=P[i][2],dj=P[j][2],a=Math.min(ax,-cy-dj),c=Math.max(cy,-ax-di),PP=ranks(P,-1,k=>P[k][1]>=c)[j],QQ=ranks(P,1,k=>P[k][0]<=a)[i],A=key(pX[i],qL[i]),B=key(pU[j],qB[j]),type=di<df?0:dj>df?2:1;
if(type!==2){if(Aseen.has(A)||pX[i]>PP||qL[i]>QQ||!K.has(A))throw Error("A option");Aseen.add(A)}if(type!==0){if(Bseen.has(B)||pU[j]>PP||qB[j]>QQ||!K.has(B))throw Error("B option");Bseen.add(B)}
if(type===0||type===2){let k=type===0?A:B;if(fixed.has(k))throw Error("fixed collision");fixed.set(k,{z,type});O[type===0?"low":"high"]++}else{O.neutral++;if(pX[i]>pU[j]||qL[i]<qB[j])throw Error("edge order");edges.push({A,B,z});if(A===B)O.loopEdges++}
}
// Each neutral edge directed A->B; neutral A/out and B/in unique.
// Fixed high (a B option) can block only its outgoing/start endpoint;
// fixed low (an A option) can block only incoming/end endpoint.
let out=new Map,inm=new Map;for(let k=0;k<edges.length;k++){let e=edges[k];if(out.has(e.A)||inm.has(e.B))throw Error("degree");out.set(e.A,k);inm.set(e.B,k)}
for(let [k,f] of fixed){if(f.type===0&&out.has(k)||f.type===2&&inm.has(k))throw Error("same-side blocker")}
let used=new Set(fixed.keys()),seen=new Set;
function put(k){if(used.has(k)||!K.has(k))throw Error("assignment");used.add(k)}
for(let [v,k]of out){if(inm.has(v))continue;let M=[],w=v;while(out.has(w)){let k=out.get(w);if(seen.has(k))throw Error("path cycle");seen.add(k);let e=edges[k];M.push(e);w=e.B}let b0=fixed.has(v),b1=fixed.has(w);if(b0&&b1)throw Error("two blockers");O.paths++;if(b0)O.blockedHigh++;if(b1)O.blockedLow++;if(M.length>1)O.longPaths++;O.maximumPath=Math.max(O.maximumPath,M.length);for(let e of M)put(b0?e.B:e.A)}
for(let k=0;k<edges.length;k++){if(seen.has(k))continue;O.cycles++;let e=edges[k],v=e.A;while(out.has(v)&&!seen.has(out.get(v))){let t=out.get(v),e=edges[t];seen.add(t);put(e.A);v=e.B}}if(used.size!==d.dups.length)throw Error("payment count");return O}
function logsample(n){let k=1+R(n-1),A=Array.from({length:k},(_,i)=>i),B=Array.from({length:n-k},(_,i)=>k+i),O=[];while(A.length||B.length){let z=A.length&&B.length?(R(2)?A:B):A.length?A:B;O.push(z.shift())}let Q=O.slice();for(let t=0;t<3*n;t++){let i=R(n-1);if(Q[i]<k&&Q[i+1]>=k){[Q[i],Q[i+1]]=[Q[i+1],Q[i]]}}let aa=0,cc=0,a=O.map(()=>aa+=(1<<R(20))+R(17)),c=Q.map(()=>cc+=(1<<R(20))+R(17)).reverse(),M=new Map(Q.map((x,i)=>[x,c[i]]));return O.map((x,i)=>[a[i],M.get(x),-a[i]-M.get(x)])}

function directPay(P,d,K){let ax=P[d.x][0],cy=P[d.y][1],df=-ax-cy,X=i=>d.A.includes(i)&&P[i][0]<=ax,T=i=>d.A.includes(i)&&P[i][0]>ax,L=i=>P[i][0]<=ax,U=i=>P[i][1]>=cy,B=i=>d.B.includes(i),pX=ranks(P,-1,X),qL=ranks(P,1,L),pU=ranks(P,-1,U),qB=ranks(P,1,B),E=new Set,O={mongeA:0,mongeB:0,tailA:0,tailB:0};
function endValue(i,sign,rank,sub){let e=P.map(z=>z[2]);for(let k=P.length-1;k>=i;k--)if(sub(k)&&rank[k]>1){let V=[];for(let l=k+1;l<P.length;l++)if(sub(l)&&P[k][1]>P[l][1]&&sign*(P[l][2]-P[k][2])>0&&rank[l]===rank[k]-1)V.push(e[l]);e[k]=sign>0?Math.max(...V):Math.min(...V)}return e[i]}
for(let z of d.dups){let i=z.i,j=z.j,di=P[i][2],dj=P[j][2],type=di<df?0:dj>df?2:1,chosen=type===0?key(pX[i],qL[i]):key(pU[j],qB[j]);if(type===1){
if(endValue(i,-1,pX,X)<=df){O.mongeA++;if(pU[i]<pX[i]||pU[j]<pU[i])throw Error("neutral A monge")}else{O.tailA++;let h=Math.max(0,...ranks(P,-1,k=>T(k)&&P[k][2]<=df));if(d.p[i]<pX[i]+h||d.p[j]>pU[j]+h)throw Error("neutral A tail")}
if(endValue(j,1,qB,B)>=df){O.mongeB++;if(qL[j]<qB[j]||qL[i]<qL[j])throw Error("neutral B monge")}else{O.tailB++;let h=Math.max(0,...ranks(P,1,k=>T(k)&&P[k][2]>=df));if(d.q[j]<qB[j]+h||d.q[i]>qL[i]+h)throw Error("neutral B tail")}}
if(E.has(chosen)||!K.has(chosen))throw Error("direct payment collision");E.add(chosen)}
if(E.size!==d.dups.length)throw Error("direct payment count");return O}
function vol(P){let proj=new Set,sec=new Set,seen=new Set;function one(a,c){let k=key(a,c);if(seen.has(k))return;seen.add(k);let d=-a-c,p=height(P.filter(w=>w[0]>=a&&w[1]<=c),0),q=height(P.filter(w=>w[1]>=c&&w[2]<=d),1),r=height(P.filter(w=>w[2]>=d&&w[0]<=a),2);if(p>=1)down(proj,q,r);if(p>=2)down(sec,q,r)}
for(let u of P)for(let v of P){one(u[0],v[1]);one(u[0],-u[0]-v[2]);one(-u[1]-v[2],u[1])}return {V:proj.size+sec.size,proj,sec,tests:seen.size}}
let O={trials:0,sole:0,oneLoop:0,twoLoop:0,oneLoopMixed:0,separated:0,withTail:0,allThree:0,low:0,neutral:0,high:0,mongeA:0,mongeB:0,tailA:0,tailB:0,roots:0,duplicatePayments:0,KfCutChecks:0,fullPlaneChecks:0,actualVolume:0,rankBound:0,knownCounterexample:0};
let bank=[[[0,-1000,1000],[10,-2010,2000],[1600,-3100,1500],[100,-600,500],[1500,-1500,0]].sort((a,b)=>a[0]-b[0])];
for(let t=0;t<150000&&O.oneLoop<5000;t++){let P=t<bank.length?bank[t]:t%2?sample(4+R(12)):logsample(5+R(16));O.trials++;if(new Set(P.map(x=>x[2])).size!==P.length)continue;let d=data(P);if(!d)continue;let m=P.filter((p,i)=>!P.some((q,j)=>j>i&&q[1]<p[1])).length;if(m!==1&&m!==2)throw Error("g0 max chain cover");if(m===2&&O.twoLoop>=1000)continue;let D=fullBody(P),K=cutBody(P,P[d.x][0],P[d.y][1]),z=options(P,d,K.S),z2=directPay(P,d,K.S),V=vol(P);if(t===0){if(K.S.has("2,2")||z.low+z.high+z.neutral!==1)throw Error("old witness");O.knownCounterexample++}
for(let i=0;i<P.length;i++)if(!D.has(key(d.p[i],d.q[i])))throw Error("full code");
if(V.sec.size!==K.S.size||[...K.S].some(k=>!V.sec.has(k)))throw Error("actual second layer");
if(m===1){O.oneLoop++;if(V.V!==D.size+K.S.size||V.proj.size!==D.size||[...D].some(k=>!V.proj.has(k)))throw Error("one-loop formula");if(Math.min(...d.A.map(i=>P[i][2]))<Math.max(...d.B.map(i=>P[i][2])))O.oneLoopMixed++}else O.twoLoop++;
O.sole++;if(Math.min(...d.A.map(i=>P[i][2]))>Math.max(...d.B.map(i=>P[i][2])))O.separated++;if(d.x!==d.A.at(-1))O.withTail++;if(z.low&&z.neutral&&z.high)O.allThree++;for(let k of ["low","neutral","high"])O[k]+=z[k];for(let k of ["mongeA","mongeB","tailA","tailB"])O[k]+=z2[k];O.roots+=P.length;O.duplicatePayments+=d.dups.length;O.KfCutChecks+=K.tests;O.fullPlaneChecks+=V.tests;O.actualVolume+=V.V;O.rankBound+=D.size+K.S.size;if(V.V<P.length||D.size<P.length-d.dups.length||K.S.size<d.dups.length)throw Error("final count")}
nodeOutput=JSON.stringify(O)

console.log(nodeOutput);
