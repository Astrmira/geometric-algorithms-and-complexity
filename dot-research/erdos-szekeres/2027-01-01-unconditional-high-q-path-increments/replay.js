
function area(a,b,c){return(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])}
function abs(x){return x<0n?-x:x}
function maxBig(L){return L.reduce((a,b)=>a>b?a:b)}
function minBig(L){return L.reduce((a,b)=>a<b?a:b)}
function bounds(P){return {xmin:minBig(P.map(x=>x[0])),xmax:maxBig(P.map(x=>x[0])),ymin:minBig(P.map(x=>x[1])),ymax:maxBig(P.map(x=>x[1]))}}
function data(P){let n=P.length,edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j,P[j][1]-P[i][1],P[j][0]-P[i][0]]);
 edges.sort((a,b)=>{let v=a[2]*b[3]-b[2]*a[3];return v<0n?-1:v>0n?1:a[0]-b[0]||a[1]-b[1]});
 let run=E=>{let M=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-1e6));for(let [i,j] of E)for(let k=0;k<=i;k++)if(M[k][i]>=0)M[k][j]=Math.max(M[k][j],M[k][i]+1);return M};
 let U=run(edges),C=run(edges.slice().reverse()),H=U.map((r,i)=>r.map((v,j)=>v+C[i][j])),u=U.map((r,j)=>Math.max(...U.map(r=>r[j]))),v=C.map(r=>Math.max(...r));return{U,C,H,u,v}
}
function costFlow(n,build,cap){
 let N=n,S=N-2,T=N-1,A=Array.from({length:N},()=>[]);function add(u,v,c,w){let a={to:v,c,w,rev:A[v].length},b={to:u,c:0,w:-w,rev:A[u].length};A[u].push(a);A[v].push(b)}build(add,S,T);
 let totals=[0],ans=0;for(let k=0;k<cap;k++){let d=Array(N).fill(1e9),q=[S],inQ=Array(N).fill(false),prev=[],edge=[];d[S]=0;inQ[S]=true;for(let h=0;h<q.length;h++){let u=q[h];inQ[u]=false;for(let e of A[u])if(e.c&&d[u]+e.w<d[e.to]){d[e.to]=d[u]+e.w;prev[e.to]=u;edge[e.to]=e;if(!inQ[e.to]){q.push(e.to);inQ[e.to]=true}}}
 if(d[T]===1e9)break;for(let v=T;v!==S;v=prev[v]){let e=edge[v];e.c--;A[v][e.rev].c++}ans+=d[T];totals.push(ans)}
 return totals
}
function pathF(G){let n=G.u.length;return costFlow(2*n+2,(add,S,T)=>{add(S,T,n,0);for(let i=0;i<n;i++){add(S,2*i,1,-G.u[i]);add(2*i,2*i+1,1,0);add(2*i+1,T,1,-G.v[i]);for(let j=i+1;j<n;j++)add(2*i+1,2*j,1,1-G.H[i][j])}},n).map(x=>-x)}
function coverF(G){let n=G.u.length,b=G.u.reduce((s,x,i)=>s+x+G.v[i],0);let T=costFlow(2*n+2,(add,S,T)=>{for(let i=0;i<n;i++){add(S,i,1,0);add(n+i,T,1,0);for(let j=i+1;j<n;j++)add(i,n+j,1,G.v[i]+G.u[j]-G.H[i][j]+1)}},n-1);return [0,...Array.from({length:n},(_,i)=>b-T[n-1-i])]}

function L(G,J){if(!J.length)return 0;return G.u[J[0]]+G.v[J.at(-1)]+J.slice(1).reduce((z,x,k)=>z+G.H[J[k]][x]-1,0)}
function exactPartition(G){
 let n=G.u.length,N=1<<n,Lm=[];for(let S=0;S<N;S++)Lm[S]=L(G,Array.from({length:n},(_,i)=>i).filter(i=>S&(1<<i)));
 let D=Array.from({length:n+1},()=>Array(N).fill(-1e9));D[0][0]=0;
 for(let q=1;q<=n;q++)for(let S=1;S<N;S++){let low=S&-S;for(let R=S;R;R=(R-1)&S)if(R&low)D[q][S]=Math.max(D[q][S],Lm[R]+D[q-1][S^R])}
 let opt=[0],full=[0];for(let q=1;q<=n;q++){opt[q]=Math.max(...D[q]);full[q]=D[q][N-1]}return{opt,full}
}
function verifyGP(P){let t=0;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){if(P[i][0]>=P[j][0])throw Error("order");for(let k=j+1;k<P.length;k++){if(!area(P[i],P[j],P[k]))throw Error("GP");t++}}return t}
function convex(P,types){
 let n=P.length,G=data(P),A=G.u.map((x,i)=>i-x),B=G.v.map((x,i)=>n-1-i-x),U=types.map((x,i)=>types.slice(0,i).filter(t=>t!=="U").length),V=types.map((x,i)=>types.slice(i+1).filter(t=>t!=="L").length);
 if(U.join(",")!==G.u.join(",")||V.join(",")!==G.v.join(","))throw Error("convex rank formula");
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(G.H[i][j]!==j-i+1)throw Error("convex H");
 let closed=[0];for(let q=1;q<=n;q++)closed.push(q*(n-1)-A.slice(0,q).reduce((s,x)=>s+x,0)-B.slice(n-q).reduce((s,x)=>s+x,0));return closed
}
let seed=871923;function rand(m){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;return seed%m}
function convexStock(n){let type=[],P=[];for(let i=0;i<n;i++){let x=BigInt(i),y=x*BigInt(n-1-i),t=i===0||i===n-1?"E":rand(2)?"L":"U";type.push(t);P.push([x,t==="L"?-y:y])}return{P,type}}
function lowBank(n){
 if(n===1)return{P:[[0n,0n]],F:[0,0]};
 let k=1+rand(n-1),A=lowBank(k),B=lowBank(n-k),X=bounds(A.P),Y=bounds(B.P),dx=X.xmax+1n-Y.xmin,w=Y.xmax+dx-X.xmin,H=maxBig([X.ymax-X.ymin,Y.ymax-Y.ymin]),dy=X.ymin-Y.ymax-(H+1n)*w,P=A.P.concat(B.P.map(([x,y])=>[x+dx,y+dy])),F=[0];for(let q=1;q<=n;q++)F[q]=q+A.F[Math.min(q,k)]+B.F[Math.min(q,n-k)];return{P,F}
}
function randomStock(n){for(;;){let P=Array.from({length:n},(_,i)=>[BigInt(i),BigInt(rand(1000000))]);try{verifyGP(P);return P}catch(e){}}}
function ctrl(P,truth,stat,requireEquality=true){
 let G=data(P),F=pathF(G),C=coverF(G),n=P.length;stat.stocks++;stat.triples+=verifyGP(P);stat.q+=n;if(truth&&(truth.join(",")!==F.join(",")||truth.join(",")!==C.join(",")))throw Error("closed formula");
 if(requireEquality&&F.join(",")!==C.join(","))throw Error("full cover");
 for(let q=1;q<=n;q++){if(F[q]-F[q-1]<1&&n>1)throw Error("marginal");if(q*2<=n){stat.increments++;if(F[2*q]-F[q]<n-q)throw Error("increment");}}
 if(n<=9){let a=exactPartition(G);if(a.opt.join(",")!==F.join(",")||a.full.join(",")!==C.join(","))throw Error("independent subset partition");stat.exhaustiveStocks++}
 return{F,C}
}
function connectorCounter(){
 let P=[838215,919687,852230,793349,883974,116658,823311,404452,275131,240426,853497,271874].map((y,x)=>[BigInt(x),BigInt(y)]),G=data(P),i=5,A=[1,4],B=[6,9],w=(a,b)=>G.H[a][b]-1,base=[],splice=[];
 for(let R of [B,B.slice().reverse()]){let s=A.reduce((z,a,j)=>z+w(a,R[j]),0);base.push(s);for(let h=0;h<2;h++)splice.push(s-w(A[h],R[h])+w(A[h],i)+w(i,R[h]))}
 if(Math.max(...base)!==8||Math.max(...splice)!==7)throw Error("connector counterexample");let paths=[[0,1,6,7,8,10,11],[2,3,4,9]],F=pathF(G),C=coverF(G);
 return{P:P.map(p=>p.map(String)),tripleChecks:verifyGP(P),i,A,B,paths,base,splice,opt:F,full:C}
}

function maxCoverFlow(G){
 let n=G.u.length,N=2*n+2,S=N-2,T=N-1,A=Array.from({length:N},()=>[]),through=[],arc=[],unit=n+1;
 function add(u,v,c,w){let a={to:v,c,w,rev:A[v].length},b={to:u,c:0,w:-w,rev:A[u].length};A[u].push(a);A[v].push(b);return a}
 add(S,T,n,0);for(let i=0;i<n;i++){add(S,2*i,1,-unit*G.u[i]);through[i]=add(2*i,2*i+1,1,-1);add(2*i+1,T,1,-unit*G.v[i]);for(let j=i+1;j<n;j++)arc.push([i,j,add(2*i+1,2*j,1,unit*(1-G.H[i][j]))])}
 let out=[{score:0,paths:[],m:0}],cost=0;
 for(let qindex=1;qindex<=n;qindex++){
 let d=Array(N).fill(1e9),q=[S],inQ=Array(N).fill(false),prev=[],edge=[];d[S]=0;inQ[S]=true;
 for(let h=0;h<q.length;h++){let u=q[h];inQ[u]=false;for(let e of A[u])if(e.c&&d[u]+e.w<d[e.to]){d[e.to]=d[u]+e.w;prev[e.to]=u;edge[e.to]=e;if(!inQ[e.to]){q.push(e.to);inQ[e.to]=true}}}
 for(let v=T;v!==S;v=prev[v]){let e=edge[v];e.c--;A[v][e.rev].c++}cost+=d[T];
 let pred=Array(n).fill(-1),succ=pred.slice();for(let [i,j,e] of arc)if(!e.c){pred[j]=i;succ[i]=j}
 let paths=[],m=0;for(let i=0;i<n;i++)if(!through[i].c&&pred[i]<0){let J=[];for(let j=i;j>=0;j=succ[j]){J.push(j);m++}paths.push(J)}
 let score=paths.reduce((s,J)=>s+L(G,J),0);if(-cost!==unit*score+m||paths.length!==qindex)throw Error("max coverage extraction");out.push({score,paths,m});
 }
 return out
}
function fromEvents(n,E){let run=E=>{let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-1e6));for(let [i,j] of E)for(let k=0;k<=i;k++)if(A[k][i]>=0)A[k][j]=Math.max(A[k][j],A[k][i]+1);return A};let U=run(E),C=run(E.slice().reverse());return{U,C,H:U.map((r,i)=>r.map((x,j)=>x+C[i][j])),u:U.map((r,j)=>Math.max(...U.map(r=>r[j]))),v:C.map(r=>Math.max(...r))}}
function allowable(n){let A=Array.from({length:n},(_,i)=>i),E=[];for(;;){let C=[];for(let j=0;j<n-1;j++)if(A[j]<A[j+1])C.push(j);if(!C.length)break;let j=C[rand(C.length)];E.push([A[j],A[j+1]]);[A[j],A[j+1]]=[A[j+1],A[j]]}if(E.length!==n*(n-1)/2)throw Error("allowable");return fromEvents(n,E)}
function verifyActions(G,stat){
 let n=G.u.length,F=pathF(G),C=maxCoverFlow(G),w=(i,j)=>1+G.v[i]-G.C[i][j]+G.u[j]-G.U[i][j],r=i=>G.u[i]+G.v[i];stat.stocks++;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){if(G.v[a]-G.C[a][b]+G.u[c]-G.U[b][c]<1)throw Error("bend");stat.bendTriples++}
 for(let q=1;q<n;q++){
 let {score,paths,m}=C[q];if(score!==F[q])throw Error("coverage tie-break score");let used=new Set(paths.flat()),actions=[],bend=0;
 for(let J of paths)for(let j=1;j<J.length;j++){let a=J[j-1],b=J[j];actions.push({key:a+","+b,gain:w(a,b),i:-1})}for(let J of paths)bend+=Math.max(0,J.length-2);
 let extrasConn=actions.reduce((s,x)=>s+x.gain-1,0);if(extrasConn<bend||bend<m-2*q)throw Error("connector extras");
 for(let i=0;i<n;i++)if(!used.has(i)){if(r(i)<2)throw Error("omitted rank 1");actions.push({key:"",gain:r(i),i})}
 if(actions.length!==n-q||actions.some(x=>x.gain<1))throw Error("action count");
 let extra=actions.reduce((s,x)=>s+x.gain-1,0);if(extra<n-2*q)throw Error("action extras");actions.sort((a,b)=>b.gain-a.gain||a.i-b.i||(a.key<b.key?-1:a.key>b.key?1:0));let gain=0,remove=new Set(),add=[];
 stat.q++;stat.omitted+=n-m;stat.omittedSolutions+=(m<n);
 for(let t=1;t<=actions.length;t++){let x=actions[t-1];gain+=x.gain;if(x.i<0)remove.add(x.key);else add.push([x.i]);let P=add.map(j=>j.slice());for(let J of paths){let cur=[];for(let j=0;j<J.length;j++){if(j&&remove.has(J[j-1]+","+J[j])){P.push(cur);cur=[]}cur.push(J[j])}P.push(cur)}
 let cnt=P.flat(),check=P.reduce((s,j)=>s+L(G,j),0);if(P.length!==q+t||new Set(cnt).size!==cnt.length||check!==score+gain||F[q+t]<check)throw Error("action witness");
 if(gain<t+Math.min(t,Math.max(0,n-2*q)))throw Error("increment bound");stat.actions++;
 if(t===q&&n<=3*q&&2*q<=n){if(gain<n-q)throw Error("high dyadic");stat.highRange++}
 if(t>=q&&2*t>=n-q){if(gain<n-q)throw Error("jump");stat.jumpRange++}
 }
 }
}

function partialCtrl(G,stat){
 let n=G.u.length,q=Math.max(1,Math.floor(n/4)),want=Math.min(n,Math.max(q,q+rand(Math.max(1,n-q)))),mandatory=Array.from({length:n},(_,i)=>i).filter(i=>G.u[i]+G.v[i]<2),selected=new Set(mandatory);
 let ids=Array.from({length:n},(_,i)=>i);for(let j=n-1;j>0;j--){let h=rand(j+1);[ids[j],ids[h]]=[ids[h],ids[j]]}for(let i of ids)if(selected.size<want)selected.add(i);while(selected.size<q)selected.add(ids[selected.size]);ids=[...selected].sort((a,b)=>a-b);let J=Array.from({length:q},()=>[]);ids.forEach((i,h)=>J[h%q].push(i));let nmiss=n-selected.size;if(nmiss)stat.nonoptimalOmissionCases++;stat.nonoptimalOmitted+=nmiss;
 let acts=[],score=J.reduce((s,j)=>s+L(G,j),0);for(let p of J)for(let h=1;h<p.length;h++){let[a,b]=[p[h-1],p[h]];acts.push({key:a+","+b,gain:G.v[a]+G.u[b]-G.H[a][b]+1,i:-1})}for(let i=0;i<n;i++)if(!selected.has(i))acts.push({key:"",i,gain:G.u[i]+G.v[i]});
 let total=acts.reduce((s,x)=>s+x.gain-1,0);if(total<n-2*q)throw Error("partial action extras");acts.sort((a,b)=>b.gain-a.gain);let remove=new Set(),add=[],z=0;for(let t=1;t<=acts.length;t++){let x=acts[t-1];z+=x.gain;if(x.i<0)remove.add(x.key);else add.push([x.i]);let P=add.slice();for(let p of J){let cur=[];for(let h=0;h<p.length;h++){if(h&&remove.has(p[h-1]+","+p[h])){P.push(cur);cur=[]}cur.push(p[h])}P.push(cur)}if(P.reduce((s,x)=>s+L(G,x),0)!==score+z||P.length!==q+t||z<t+Math.min(t,Math.max(0,n-2*q)))throw Error("partial augment");stat.nonoptimalActionTests++}
}
function rankOneCtrl(n){
 let checks=0;for(let sgn of [1n,-1n]){let P=Array.from({length:n},(_,i)=>[BigInt(i),sgn*BigInt(i*i)]),G=data(P);if(sgn===1n){if(G.u[0]+G.v[0]!==1)throw Error("left rank one");for(let j=1;j<n;j++){if(G.U[0][j]!==G.u[j]||G.C[0][j]!==1||L(G,[0,j])!==L(G,[j]))throw Error("prepend");checks++}}
 else{if(G.u[n-1]+G.v[n-1]!==1)throw Error("right rank one");for(let j=0;j<n-1;j++){if(G.C[j][n-1]!==G.v[j]||G.U[j][n-1]!==1||L(G,[j,n-1])!==L(G,[j]))throw Error("append");checks++}}}return checks
}
function run(mode="default"){
 let stat=()=>({stocks:0,bendTriples:0,q:0,omitted:0,omittedSolutions:0,actions:0,highRange:0,jumpRange:0,nonoptimalOmissionCases:0,nonoptimalOmitted:0,nonoptimalActionTests:0}),S={generic:stat(),convex:stat(),recursiveLow:stat(),allowable:stat()},nmax=mode==="small"?10:35,reps=mode==="small"?2:15,rankOneChecks=0;
 for(let n=2;n<=nmax;n++)for(let h=0;h<reps;h++){let P=randomStock(n),G=data(P);verifyActions(G,S.generic);partialCtrl(G,S.generic);let x=convexStock(n);G=data(x.P);verifyActions(G,S.convex);partialCtrl(G,S.convex);let y=lowBank(n);G=data(y.P);verifyActions(G,S.recursiveLow);partialCtrl(G,S.recursiveLow);G=allowable(n);verifyActions(G,S.allowable);partialCtrl(G,S.allowable);rankOneChecks+=rankOneCtrl(n)}
 return{mode,rankOneChecks,stats:S}
}
if(typeof module!=="undefined")module.exports={run};
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run(process.argv[2]||"default"),null,2));
