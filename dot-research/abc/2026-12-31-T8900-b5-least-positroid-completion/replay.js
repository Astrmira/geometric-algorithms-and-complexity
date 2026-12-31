
"use strict";
const ck=(b,s)=>{if(!b)throw Error(s||'assert')};
function liftPhysical(n,h,E){
 let N=n+2*h,opp=v=>v<n?v+N: n+((v-n)^1),O=Array.from({length:N+n},()=>[]);
 // Physical comparisons only; matching pairs implicit.
 for(let[a,b]of E){ck(!(a<n&&b<n));O[a].push(opp(b));O[b].push(opp(a))}
 let R=Array.from({length:n},()=>Array(n).fill(false));for(let a=0;a<n;a++){let S=new Uint8Array(N+n),Q=[a];S[a]=1;for(let j=0;j<Q.length;j++)for(let v of O[Q[j]])if(!S[v]){S[v]=1;Q.push(v)}for(let b=0;b<n;b++)R[a][b]=!!S[b+N]}
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)ck(R[a][b]===R[b][a],'mate reachable symmetry');
 return R
}
function graphMatrix(n,h,E){
 let N=n+2*h,A=Array.from({length:N},()=>Array(N).fill(0));for(let[a,b]of E)A[a][b]=A[b][a]=1;for(let i=0;i<h;i++)A[n+2*i][n+2*i+1]=A[n+2*i+1][n+2*i]=1;return A
}
function selected(n,h,S){return [...S,...Array.from({length:2*h},(_,i)=>n+i)]}
function doublePerfect(A,V){
 let N=V.length,B=V.map(a=>V.map((b,j)=>A[a][b]?j:-1).filter(j=>j>=0)),P=Array(N).fill(-1),size=0;
 for(let i=0;i<N;i++){let seen=new Uint8Array(N);function go(a){for(let b of B[a])if(!seen[b]){seen[b]=1;if(P[b]<0||go(P[b])){P[b]=a;return true}}return false}size+=+go(i)}
 return size===N
}
function perfectCount(A,V){ck(V.length<31);let B=V.map(a=>V.reduce((s,b,j)=>s|(A[a][b]?(1<<j):0),0)),memo=new Map([[0,1n]]);function run(m){if(memo.has(m))return memo.get(m);if((m.toString(2).replace(/0/g,'').length&1)===1)return 0n;let a=31-Math.clz32(m&-m),r=0n,L=m&~(1<<a),k=L&B[a];for(let v=k;v;v&=v-1){let b=31-Math.clz32(v&-v);r+=BigInt(A[V[a]][V[b]])*run(L&~(1<<b))}memo.set(m,r);return r}return run((1<<V.length)-1)}
function enumerateLift(n,h){
 let E0=[],N=n+2*h;for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)if(b>=n&&!(a>=n&&((a-n)^1)===b-n))E0.push([a,b]);ck(E0.length<25);let st={n,h,all:1<<E0.length,selfFree:0,selfCases:0,singleton:0,fractionalPair:0,integralPair:0,reach:0,cleanPair:0,uncleanReachNoIntegral:0,uncleanReachNoFrac:0,fracNoReach:0,examples:{}};
 for(let m=0;m<st.all;m++){let E=E0.filter((_,i)=>m>>i&1),R=liftPhysical(n,h,E),A=graphMatrix(n,h,E),hasSelf=false;for(let a=0;a<n;a++){let V=selected(n,h,[a]),f=doublePerfect(A,V);ck(f===R[a][a],'singleton doublecover');ck(perfectCount(A,V)===0n,'odd integral');st.singleton+=+f;hasSelf||=R[a][a]}
  if(hasSelf)st.selfCases++;else st.selfFree++;
  for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let V=selected(n,h,[a,b]),f=doublePerfect(A,V),p=perfectCount(A,V)>0n,r=R[a][b];st.fractionalPair+=+f;st.integralPair+=+p;st.reach+=+r;if(p)ck(r&&f,'integral implies cross');if(!R[a][a]&&!R[b][b]){ck(f===r&&r===p,'clean pair equivalence');st.cleanPair++;}else{
    for(let [key,c]of [['uncleanReachNoIntegral',r&&!p],['uncleanReachNoFrac',r&&!f],['fracNoReach',f&&!r]])if(c){st[key]++;if(!st.examples[key])st.examples[key]={m,E,R,a,b,f,p}}
  }}
 }return st
}
function asymmetricPerfect(A,L,R){
 ck(L.length===R.length);let N=L.length,B=L.map(a=>R.map((b,j)=>A[a][b]?j:-1).filter(j=>j>=0)),P=Array(N).fill(-1),size=0;
 for(let i=0;i<N;i++){let seen=new Uint8Array(N);function go(a){for(let b of B[a])if(!seen[b]){seen[b]=1;if(P[b]<0||go(P[b])){P[b]=a;return true}}return false}size+=+go(i)}return size===N
}
function asymmetricCensus(n,h){
 let N=n+2*h,E0=[];for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)if(b>=n&&!(a>=n&&((a-n)^1)===b-n))E0.push([a,b]);let st={n,h,all:1<<E0.length,checks:0,yes:0,no:0};
 for(let m=0;m<st.all;m++){let E=E0.filter((_,i)=>m>>i&1),A=graphMatrix(n,h,E),R=liftPhysical(n,h,E);for(let a=0;a<n;a++)for(let b=0;b<n;b++){let q=asymmetricPerfect(A,selected(n,h,[a]),selected(n,h,[b]));ck(q===R[a][b]);st.checks++;st.yes+=+q;st.no+=+!q;}}
 return st
}
function q(n,d=1n){ck(d!==0n);if(d<0n){n=-n;d=-d}let a=n<0n?-n:n,b=d;while(b){let c=a%b;a=b;b=c}return[n/a,d/a]}
function qadd(a,b){return q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function qsub(a,b){return q(a[0]*b[1]-b[0]*a[1],a[1]*b[1])}
function qmul(a,b){return q(a[0]*b[0],a[1]*b[1])}
function qdiv(a,b){return q(a[0]*b[1],a[1]*b[0])}
function qneg(a){return[-a[0],a[1]]}
function schurPhysical(n,h,E,checkPf=true){
 let N=2*h,C=Array.from({length:N},()=>Array(N).fill(0n)),B=Array.from({length:N},()=>Array(n).fill(0n)),rows=Array(N).fill(0n),R=liftPhysical(n,h,E);
 for(let[a,b]of E){if(a>b)[a,b]=[b,a];let v=BigInt(1+(a*13+b*19+a*b)%5);if(a<n)B[b-n][a]=v;else{C[a-n][b-n]=C[b-n][a-n]=v;rows[a-n]+=v;rows[b-n]+=v}}
 let scale=rows.reduce((s,v)=>v>s?v:s,0n)+1n,K=C.map((Z,i)=>Z.map((v,j)=>i===(j^1)?q(-scale+v):q(v))),Bq=B.map(Z=>Z.map(v=>q(v))),M=K.map((Z,i)=>Z.concat(Bq[i]));
 for(let i=0;i<N;i++){let r=i;while(r<N&&M[r][i][0]===0n)r++;ck(r<N);if(r!==i)[M[r],M[i]]=[M[i],M[r]];let p=M[i][i];for(let j=i;j<N+n;j++)M[i][j]=qdiv(M[i][j],p);for(let k=0;k<N;k++)if(k!==i&&M[k][i][0]!==0n){let a=M[k][i];for(let j=i;j<N+n;j++)M[k][j]=qsub(M[k][j],qmul(a,M[i][j]));}}
 let Y=Array.from({length:n},(_,a)=>Array.from({length:n},(_,b)=>{let z=q(0n);for(let i=0;i<N;i++)z=qsub(z,qmul(Bq[i][a],M[i][N+b]));return z}));
 let st={n,h,scale:String(scale),checks:0,yes:0,no:0,pfChecks:0,pfNegative:0,negativeExample:null};
 for(let a=0;a<n;a++)for(let b=0;b<n;b++){ck(qsub(Y[a][b],Y[b][a])[0]===0n);ck(Y[a][b][0]>=0n&&(Y[a][b][0]>0n)===R[a][b]);st.checks++;st.yes+=+R[a][b];st.no+=+!R[a][b]}
 if(checkPf&&n<=14&&R.every((Z,a)=>!Z[a])){let F=Array(1<<n);F[0]=q(1n);for(let s=1;s<1<<n;s++){let bits=s.toString(2).replace(/0/g,'').length;if(bits%2)continue;let a=31-Math.clz32(s&-s),t=s&~(1<<a),sum=q(0n),sg=1n;for(let u=t;u;u&=u-1){let b=31-Math.clz32(u&-u);sum=qadd(sum,qmul([sg,1n],qmul(Y[a][b],F[t&~(1<<b)])));sg=-sg}F[s]=sum;st.pfChecks++;if(sum[0]<0n){st.pfNegative++;if(!st.negativeExample)st.negativeExample={subset:s,pf:sum.map(String)}}}}
 return {...st,Y:Y.map(Z=>Z.map(v=>v.map(String)))}
}
function schurControls(){
 let st={stocks:0,checks:0,yes:0,no:0,pfChecks:0,pfNegative:0,negativeExample:null,examples:[]},seed=51853;function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
 for(let n=1;n<=7;n++)for(let h=1;h<=6;h++){let N=n+2*h,E0=[];for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)if(b>=n&&!(a>=n&&((a-n)^1)===b-n))E0.push([a,b]);
  for(let z=0;z<20;z++){let E=E0.filter(()=>rnd()%100<5+z*4),r=schurPhysical(n,h,E,true);st.stocks++;st.checks+=r.checks;st.yes+=r.yes;st.no+=r.no;st.pfChecks+=r.pfChecks;st.pfNegative+=r.pfNegative;if(r.pfNegative&&!st.negativeExample)st.negativeExample={E,...r};if(z===0&&n===h)st.examples.push({E,...r});}}
 return st
}
function literalFull(n,h,E){
 let N=n+2*h,V=N+n,opp=v=>v<n?v+N:n+((v-n)^1),O=Array.from({length:V},()=>[]);for(let[a,b]of E){O[a].push(opp(b));O[b].push(opp(a))}
 let R=[];for(let a=0;a<V;a++){let Q=[a],S=new Uint8Array(V);S[a]=1;for(let i=0;i<Q.length;i++)for(let b of O[Q[i]])if(!S[b]){S[b]=1;Q.push(b)}R.push(S)}return {N,V,opp,O,R}
}
function productiveTrim(n,h,E){
 let G=literalFull(n,h,E),{N,R}=G,active=[],map=Array.from({length:N},(_,i)=>i<n?i:-1),self=0;for(let a=0;a<n;a++)self+=+R[a][N+a];if(self)return{ok:false,self};
 for(let i=0;i<h;i++){let p=n+2*i,q=p+1,A=Array.from({length:n},(_,a)=>a).some(a=>R[a][p]),B=Array.from({length:n},(_,a)=>a).some(a=>R[p][N+a]);if(A&&B){map[p]=n+2*active.length;map[q]=n+2*active.length+1;active.push(i)}}
 let F=E.filter(([a,b])=>map[a]>=0&&map[b]>=0).map(([a,b])=>[map[a],map[b]]),Q=literalFull(n,active.length,F);
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)ck(R[a][N+b]===Q.R[a][Q.N+b],'trim old relation');
 return {ok:true,n,h:active.length,removed:h-active.length,E:F,G:Q}
}
function factorNormal(n,h,E,independent=true){
 let t=productiveTrim(n,h,E);if(!t.ok)return t;let {G}=t;h=t.h;E=t.E;let {N,R,opp}=G,comp=Array(N).fill(-1),K=[];
 for(let a=n;a<N;a++)if(comp[a]<0){let L=[];for(let b=n;b<N;b++)if(comp[b]<0&&R[a][b]&&R[b][a]){comp[b]=K.length;L.push(b)}K.push(L)}
 let mate=K.map(L=>comp[opp(L[0])]);for(let i=0;i<K.length;i++){ck(mate[i]!==i&&mate[mate[i]]===i,'mate SCC');for(let v of K[i]){ck(comp[opp(v)]===mate[i]);let A=false,B=false;for(let a=0;a<n;a++){A||=!!R[a][v];B||=!!R[v][N+a]}ck(A&&B,'trim productive both')}}
 let factors=[],fc=Array(K.length).fill(-1);for(let i=0;i<K.length;i++)if(fc[i]<0){fc[i]=fc[mate[i]]=factors.length;factors.push([i,mate[i]])}
 let adj=graphMatrix(n,h,E),allowed=[],unallowed=[],indChecks=0;
 for(let[a,b]of E)if(a>=n&&b>=n){let own=comp[a]===comp[opp(b)];ck((comp[b]===comp[opp(a)])===own);if(independent){let V=Array.from({length:2*h},(_,i)=>n+i).filter(v=>v!==a&&v!==b),real=perfectCount(adj,V)>0n;ck(real===own,'allowed PM/SCC');indChecks++}if(own)allowed.push([a,b]);else{ck(fc[comp[a]]!==fc[comp[b]],'induced factor');unallowed.push([a,b])}}
 // Check independent physical connected factor components of allowed edges + baseline M.
 let P=Array.from({length:2*h},(_,i)=>i);function root(a){return P[a]===a?a:P[a]=root(P[a])}function join(a,b){P[root(a)]=root(b)}
 for(let i=0;i<h;i++)join(2*i,2*i+1);for(let[a,b]of allowed){join(a-n,b-n);ck(comp[a]!==comp[b],'allowed bipartite')}
 for(let a=n;a<N;a++)for(let b=n;b<N;b++)ck((root(a-n)===root(b-n))===(fc[comp[a]]===fc[comp[b]]),'allowed factors');
 // Canonical SCC DAG and anti-symmetric scalar topological order.
 let O=K.map(()=>new Set),ind=Array(K.length).fill(0);for(let a=n;a<N;a++)for(let b of G.O[a])if(b>=n&&b<N&&comp[a]!==comp[b]&&!O[comp[a]].has(comp[b])){O[comp[a]].add(comp[b]);ind[comp[b]]++}
 let Q=Array.from({length:K.length},(_,i)=>i).filter(i=>!ind[i]),rank=Array(K.length);for(let j=0;j<Q.length;j++){let a=Q[j];rank[a]=j;for(let b of O[a])if(--ind[b]===0)Q.push(b)}ck(Q.length===K.length);
 let phi=rank.map((v,i)=>v-rank[mate[i]]);for(let i=0;i<K.length;i++){ck(phi[i]!==0&&phi[i]===-phi[mate[i]]);for(let j of O[i])ck(phi[i]<phi[j])}
 let F=factors.length,D=Array.from({length:F},()=>new Set),hinge=new Set,Pold=Array.from({length:n},()=>new Set),Qold=Array.from({length:n},()=>new Set),pos=v=>phi[comp[v]]>0,iid=v=>fc[comp[v]];
 for(let[a,b]of E){if(a<n){ck(b>=n);(pos(b)?Qold[a]:Pold[a]).add(iid(b));continue}
  if(b<n){(pos(a)?Qold[b]:Pold[b]).add(iid(a));continue}
  if(fc[comp[a]]===fc[comp[b]]){ck(pos(a)!==pos(b));continue}
  ck(!(pos(a)&&pos(b)),'no ++ comparison');let i=iid(a),j=iid(b);if(!pos(a)&&!pos(b))hinge.add([Math.min(i,j),Math.max(i,j)].join(','));else if(pos(a))D[i].add(j);else D[j].add(i);
 }
 let U=[];for(let i=0;i<F;i++){let S=new Set([i]),L=[i];for(let j=0;j<L.length;j++)for(let v of D[L[j]])if(!S.has(v)){S.add(v);L.push(v)}U.push(S)}
 for(let i=0;i<F;i++)for(let j=i+1;j<F;j++)ck(!(U[i].has(j)&&U[j].has(i)),'positive DAG');
 let H=[...hinge].map(s=>s.split(',').map(Number));for(let [a,b]of H)for(let c of U[a])ck(!U[b].has(c),'hinge common upper force mate');
 let Down=Qold.map(L=>new Set(Array.from({length:F},(_,i)=>i).filter(i=>[...L].some(j=>U[i].has(j))))),Up=Pold.map(L=>new Set([...L].flatMap(i=>[...U[i]]))),hit=(A,B)=>[...A].some(x=>B.has(x)),oldChecks=0;
 for(let a=0;a<n;a++)for(let b=0;b<n;b++){let got=hit(Up[a],Qold[b])||hit(Up[b],Qold[a])||H.some(([u,v])=>(Down[a].has(u)&&Down[b].has(v))||(Down[a].has(v)&&Down[b].has(u)));ck(got===!!R[a][N+b],'canonical one hinge');oldChecks++}
 let boolChecks=0;if(n<=10&&h<=10){let compatible=[];for(let z=0;z<1<<h;z++){let S=new Set;for(let i=0;i<h;i++)S.add(n+2*i+(z>>i&1));if(E.some(([a,b])=>S.has(a)&&S.has(b)))continue;let m=0;for(let a=0;a<n;a++)if(!E.some(([u,v])=>u===a&&S.has(v)||v===a&&S.has(u)))m|=1<<a;compatible.push(m)}ck(compatible.length>0);
  for(let m=0;m<1<<n;m++){let want=true;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(m>>a&1&&m>>b&1&&R[a][N+b])want=false;let got=compatible.some(z=>(z&m)===m);ck(got===want,'stable set projection');boolChecks++}}
 return {ok:true,n,h,removed:t.removed,factors:F,allowed:allowed.length,unallowed:unallowed.length,hinges:H.length,dag:D.reduce((s,a)=>s+a.size,0),indChecks,oldChecks,boolChecks,...(independent?{}:{})}
}
function factorCensus(n,h){
 let N=n+2*h,E0=[];for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)if(b>=n&&!(a>=n&&((a-n)^1)===b-n))E0.push([a,b]);let st={n,h,all:1<<E0.length,selfReject:0,trim:0,removed:0,active:0,factors:0,allowed:0,unallowed:0,hinges:0,dag:0,indChecks:0,oldChecks:0,boolChecks:0,nontrivialSCC:0};
 for(let m=0;m<st.all;m++){let E=E0.filter((_,i)=>m>>i&1),r=factorNormal(n,h,E);if(!r.ok){st.selfReject++;continue}st.trim++;st.removed+=r.removed;st.active+=r.h;st.factors+=r.factors;st.allowed+=r.allowed;st.unallowed+=r.unallowed;st.hinges+=r.hinges;st.dag+=r.dag;st.indChecks+=r.indChecks;st.oldChecks+=r.oldChecks;st.boolChecks+=r.boolChecks;st.nontrivialSCC+=+(r.factors<r.h)}
 return st
}
function verifyPlane(n,h,E,rot){
 let N=n+2*h,boundary=Array.from({length:n},(_,i)=>[i,N+i]).flat(),bset=new Set(boundary),G=new Map;function add(a,b){let L=G.get(a)||new Set;L.add(b);G.set(a,L);let M=G.get(b)||new Set;M.add(a);G.set(b,M)}
 for(let[a,b]of E)add(a,b);for(let i=0;i<h;i++)add(n+2*i,n+2*i+1);for(let i=0;i<n;i++){add(i,N+i);add(N+i,(i+1)%n)}
 for(let a=0;a<N+n;a++){let R=rot[a]||[];ck(R.length===G.get(a)?.size&&R.every(b=>G.get(a).has(b)),'physical graph rotation')}
 let seen=new Set,darts=0,F=[];for(let a=0;a<N+n;a++)for(let b of rot[a]){darts++;let d=a+','+b;if(seen.has(d))continue;let x=a,y=b,Q=[];do{let k=x+','+y;ck(!seen.has(k));seen.add(k);Q.push(x);let Z=rot[y],z=Z[(Z.indexOf(x)+1)%Z.length];x=y;y=z}while(x+','+y!==d);F.push(Q)}
 ck(N+n-darts/2+F.length===2,'plane Euler');ck(F.some(Q=>Q.length===boundary.length&&Q.every(v=>bset.has(v))),'outer boundary');return {darts,faces:F.length}
}

function stairRect(A){
 let m=A.length,n=A[0].length,L=[],R=[];for(let i=0;i<m;i++){let k=A[i].indexOf(1),j=A[i].lastIndexOf(1);if(k<0||j<0)return null;if(A[i].some((v,r)=>!!v!==(k<=r&&r<=j)))return null;L.push(k);R.push(j);if(i&&(L[i]<L[i-1]||R[i]<R[i-1]))return null}
 if(Array.from({length:n},(_,j)=>A.every(Z=>!Z[j])).some(Boolean))return null;
 let I=Array.from({length:m},(_,i)=>i).filter(i=>!i||R[i]!==R[i-1]),J=Array.from({length:m},(_,i)=>i).filter(i=>i===m-1||L[i]!==L[i+1]),V=[],ix=new Map,src=[],sink=[];
 for(let p=0;p<I.length;p++)for(let q=0;q<J.length;q++){let i=I[p],j=J[q];if(i>j||L[j]>R[i])continue;ix.set(p+','+q,V.length);V.push({p,q,i,j,l:L[j],r:R[i],A:j-i+1,B:R[i]-L[j]+1})}
 for(let a=0;a<m;a++){let p=I.findIndex(i=>R[i]===R[a]),q=J.findIndex(j=>L[j]===L[a]);src.push(ix.get(p+','+q));ck(src.at(-1)!==undefined)}
 for(let b=0;b<n;b++){let p=I.findIndex(i=>R[i]>=b),q=J.findLastIndex(j=>L[j]<=b);sink.push(ix.get(p+','+q));ck(sink.at(-1)!==undefined)}
 let residual=[];for(let a=0;a<m;a++)for(let b=0;b<n;b++)if(A[a][b]&&!V.some(v=>v.A>=2&&v.B>=2&&v.i<=a&&a<=v.j&&v.l<=b&&b<=v.r))residual.push([a,b]);
 return {m,n,L,R,I,J,V,ix,src,sink,residual}
}
function rectCover(G,brute=true){
 let {m,n,V,src,sink,residual}=G,L=Array.from({length:m},()=>[]);for(let[a,b]of residual)L[a].push(b);let P=Array(n).fill(-1),sz=0;
 for(let a=0;a<m;a++){let S=new Set;function dfs(i){for(let b of L[i])if(!S.has(b)){S.add(b);if(P[b]<0||dfs(P[b])){P[b]=i;return true}}return false}sz+=+dfs(a)}
 let T=Array(m).fill(-1);for(let b=0;b<n;b++)if(P[b]>=0)T[P[b]]=b;let A=new Set(Array.from({length:m},(_,i)=>i).filter(i=>T[i]<0)),B=new Set,Q=[...A];for(let i=0;i<Q.length;i++)for(let b of L[Q[i]])if(T[Q[i]]!==b&&!B.has(b)){B.add(b);if(P[b]>=0&&!A.has(P[b])){A.add(P[b]);Q.push(P[b])}}
 let U=new Set(Array.from({length:m},(_,i)=>i).filter(i=>!A.has(i))),W=B;
 for(let a of [...U])if(V[src[a]].A!==1){ck(L[a].length===1&&V[sink[L[a][0]]].B===1);U.delete(a);W.add(L[a][0])}
 for(let b of [...W])if(V[sink[b]].B!==1){let F=residual.filter(Z=>Z[1]===b);ck(F.length===1&&V[src[F[0][0]]].A===1);W.delete(b);U.add(F[0][0])}
 ck(U.size+W.size===sz&&residual.every(([a,b])=>U.has(a)||W.has(b)),'normalized min vertex cover');
 if(brute&&m+n<=12){let z=Infinity;for(let t=0;t<1<<(m+n);t++)if(residual.every(([a,b])=>t>>a&1||t>>(m+b)&1))z=Math.min(z,t.toString(2).replace(/0/g,'').length);ck(z===sz,'cover brute')}
 let keep=new Set(V.map((v,i)=>v.A>=2&&v.B>=2?i:-1).filter(i=>i>=0));for(let a of U)keep.add(src[a]);for(let b of W)keep.add(sink[b]);ck(keep.size===V.filter(v=>v.A>=2&&v.B>=2).length+sz,'cost duplicate');
 return {U,W,keep,sz}
}
function staircaseWitness(A,doBrute=true,details=false,full=false){
 let G=stairRect(A);ck(G);let {m,n,V,ix,src,sink}=G,Nold=m+n,{U,W,keep,sz}=rectCover(G,doBrute),active=(full?(V.forEach((_,i)=>keep.add(i)),[...keep]):[...keep]).sort((a,b)=>a-b),h=active.length,N=Nold+2*h,p=i=>Nold+2*active.indexOf(i),neg=i=>p(i)+1,E=[],rot=Array.from({length:N+Nold},()=>[]),oldB=b=>m+n-1-b,replace=new Map,neighbors=V.map(v=>({right:ix.get((v.p+1)+','+v.q),up:ix.get(v.p+','+(v.q+1)),left:ix.get((v.p-1)+','+v.q),down:ix.get(v.p+','+(v.q-1)),A:[],B:[]}));
 for(let i=0;i<m;i++)neighbors[src[i]].A.push(i);for(let j=n-1;j>=0;j--)neighbors[sink[j]].B.push(oldB(j));
 for(let i=0;i<V.length;i++)if(!keep.has(i)){let v=V[i],Z=neighbors[i];if(v.A===1){ck(Z.right===undefined&&Z.down===undefined&&Z.A.length===1&&Z.B.length===0,'source suppression side');replace.set(i,Z.A[0])}else{ck(v.B===1&&Z.up===undefined&&Z.left===undefined&&Z.B.length===1&&Z.A.length===0,'sink suppression');replace.set(i,Z.B[0])}}
 function outVertex(i){return keep.has(i)?p(i):replace.get(i)}function inVertex(i){return keep.has(i)?neg(i):replace.get(i)}
 function add(a,b){ck(a!==undefined&&b!==undefined&&!(a<Nold&&b<Nold),'old-old after suppression');E.push([a,b])}
 for(let i=0;i<V.length;i++){let Z=neighbors[i];for(let j of [Z.up,Z.left])if(j!==undefined)add(outVertex(i),inVertex(j));if(keep.has(i)){for(let a of Z.A)add(a,neg(i));for(let b of Z.B)add(p(i),b)}
  if(keep.has(i)){
   rot[neg(i)]=[...(Z.down===undefined?[]:[outVertex(Z.down)]),...Z.A,...(Z.right===undefined?[]:[outVertex(Z.right)]),p(i)];
   rot[p(i)]=[...(Z.up===undefined?[]:[inVertex(Z.up)]),...Z.B,...(Z.left===undefined?[]:[inVertex(Z.left)]),neg(i)];
  }else{let a=replace.get(i);if(V[i].A===1)rot[a]=[N+(a+Nold-1)%Nold,N+a,...(Z.up===undefined?[]:[inVertex(Z.up)]),...(Z.left===undefined?[]:[inVertex(Z.left)])];else rot[a]=[N+(a+Nold-1)%Nold,N+a,...(Z.down===undefined?[]:[outVertex(Z.down)]),...(Z.right===undefined?[]:[outVertex(Z.right)])]}
 }
 for(let a=0;a<Nold;a++){if(!rot[a].length){let v=a<m?src[a]:sink[Nold-1-a];ck(keep.has(v));rot[a]=[N+(a+Nold-1)%Nold,N+a,a<m?neg(v):p(v)]}rot[N+a]=[a,(a+1)%Nold]}
 let w=verifyPlane(Nold,h,E,rot),R=liftPhysical(Nold,h,E);for(let a=0;a<Nold;a++)for(let b=0;b<Nold;b++){let want=(a<m&&b>=m)?!!A[a][Nold-1-b]:(a>=m&&b<m)?!!A[b][Nold-1-a]:false;ck(R[a][b]===want,'staircase exact')}
 if(doBrute&&m+n<=10){let M=[];for(let x=1;x<1<<m;x++)for(let y=1;y<1<<n;y++){let X=Array.from({length:m},(_,i)=>i).filter(i=>x>>i&1),Y=Array.from({length:n},(_,j)=>j).filter(j=>y>>j&1);if(X.some(i=>Y.some(j=>!A[i][j])))continue;
  if(Array.from({length:m},(_,i)=>i).some(i=>!(x>>i&1)&&Y.every(j=>A[i][j])))continue;if(Array.from({length:n},(_,j)=>j).some(j=>!(y>>j&1)&&X.every(i=>A[i][j])))continue;
  M.push(X.join(',')+';'+Y.join(','))}
  ck(M.length===V.length&&V.every(v=>M.includes(Array.from({length:v.A},(_,i)=>v.i+i).join(',')+';'+Array.from({length:v.B},(_,i)=>v.l+i).join(','))),'all maximal rectangles independent')
 }
 return{m,n,h,rectangles:V.length,nontriv:V.filter(v=>v.A>=2&&v.B>=2).length,cover:sz,residual:G.residual.length,checks:Nold*Nold,darts:w.darts,...(details?{A,V,src,sink,U:[...U],W:[...W],E,rot}: {})}
}
function staircaseControls(){let st={small:0,large:0,concepts:0,nontriv:0,price:0,cover:0,residual:0,checks:0,darts:0,example:null};function stock(A,small){let r=staircaseWitness(A,small);st[small?'small':'large']++;for(let k of ['nontriv','cover','residual','checks','darts'])st[k]+=r[k];st.concepts+=r.rectangles;st.price+=r.h;if(!st.example&&r.nontriv>=2&&r.cover>=2)st.example=staircaseWitness(A,small,true)}
 for(let m=1;m<=4;m++)for(let n=1;n<=4;n++)for(let mask=1;mask<1<<(m*n);mask++){let A=Array.from({length:m},(_,i)=>Array.from({length:n},(_,j)=>mask>>(i*n+j)&1));if(stairRect(A))stock(A,true)}
 let seed=84129,R=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0};for(let z=0;z<500;z++){let m=5+R()%18,n=5+R()%17,L=Array.from({length:m},()=>R()%n).sort((a,b)=>a-b),U=Array.from({length:m},()=>R()%n).sort((a,b)=>a-b),A=Array.from({length:m},(_,i)=>Array.from({length:n},(_,j)=>+(Math.min(L[i],U[i])<=j&&j<=Math.max(L[i],U[i]))));let J=Array.from({length:n},(_,j)=>j).filter(j=>A.some(Z=>Z[j]));A=A.map(Z=>J.map(j=>Z[j]));stock(A,false)}
 return st
}

function foolHeight(A){
 let edges=[];for(let i=0;i<A.length;i++)for(let j=0;j<(A[0]?.length||0);j++)if(A[i][j])edges.push([i,j]);let D=[];for(let k=0;k<edges.length;k++){let [i,p]=edges[k],z=1;for(let t=0;t<k;t++){let[j,q]=edges[t];if(j<i&&q<p&&(!A[j][p]||!A[i][q]))z=Math.max(z,D[t]+1)}D.push(z)}return Math.max(0,...D)
}
function flowRank(n,h,E,rows,cols){
 // For bipartite plane actual network, choose only reach states from A old sources.
 let N=n+2*h,V=N+n,opp=x=>x<n?x+N:n+((x-n)^1),A=Array.from({length:2*V+2},()=>[]),source=2*V,target=2*V+1;
 function add(a,b,c){A[a].push({b,c,i:A[b].length});A[b].push({b:a,c:0,i:A[a].length-1})}
 for(let i=0;i<V;i++)add(2*i,2*i+1,1);
 for(let[a,b]of E){add(2*a+1,2*opp(b),1);add(2*b+1,2*opp(a),1)}
 for(let a of rows)add(source,2*a,1);for(let b of cols)add(2*(b+N)+1,target,1);let flow=0;
 while(true){let P=Array(A.length).fill(null),Q=[source];P[source]=[-1,-1];for(let i=0;i<Q.length;i++)for(let j=0;j<A[Q[i]].length;j++){let e=A[Q[i]][j];if(e.c&&!P[e.b]){P[e.b]=[Q[i],j];Q.push(e.b)}}if(!P[target])break;flow++;for(let v=target;v!==source;){let[u,j]=P[v],e=A[u][j];e.c--;A[v][e.i].c++;v=u}}
 return flow
}
function stairLeastControl(){let st={stocks:0,checks:0,bad:0,example:null};for(let m=1;m<=4;m++)for(let n=1;n<=4;n++)for(let mask=1;mask<1<<(m*n);mask++){let A=Array.from({length:m},(_,i)=>Array.from({length:n},(_,j)=>mask>>(i*n+j)&1));if(!stairRect(A))continue;let w=staircaseWitness(A,false,true),N=m+n;st.stocks++;
  for(let i=0;i<N;i++)for(let len=1;len<N;len++){let I=new Set(Array.from({length:len},(_,j)=>(i+j)%N)),a=[],b=[];for(let x=0;x<N;x++){if(x<m&&!I.has(x))a.push(x);if(x>=m&&I.has(x))b.push(x)}let r=flowRank(N,w.h,w.E,a,b),B=a.map(x=>b.slice().reverse().map(y=>A[x][N-1-y])),c=foolHeight(B);st.checks++;if(r!==c){st.bad++;if(!st.example)st.example={A,I:[...I],r,c,w}}}
 }return st}

function chainBarrierCheck(A,G,ar,bc){
 // ar,bc are original row/column indices selected by a circular interval, both contiguous before removing isolates.
 ar=ar.filter(i=>bc.some(j=>A[i][j]));bc=bc.filter(j=>ar.some(i=>A[i][j]));if(!ar.length||!bc.length)return{cut:0,rects:0,removed:0};
 ck(ar.every((v,i)=>!i||v===ar[i-1]+1)&&bc.every((v,i)=>!i||v===bc[i-1]+1),'contiguous trimmed sets');
 let B=ar.map(i=>bc.map(j=>A[i][j])),S=stairRect(B);ck(S);let edges=[];for(let i=0;i<B.length;i++)for(let j=0;j<B[0].length;j++)if(B[i][j])edges.push([i,j]);let lev=[],groups=[];
 for(let k=0;k<edges.length;k++){let[i,p]=edges[k],v=1;for(let t=0;t<k;t++){let[j,q]=edges[t];if(j<i&&q<p&&(!B[j][p]||!B[i][q]))v=Math.max(v,lev[t]+1)}lev.push(v);(groups[v-1]||(groups[v-1]=[])).push([i,p])}
 let C=groups.map(L=>{let z=S.V.findIndex(v=>L.every(([i,j])=>v.i<=i&&i<=v.j&&v.l<=j&&j<=v.r));ck(z>=0);return [S.V[z].p,S.V[z].q]});C.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 let changed=true;while(changed){changed=false;for(let i=0;i+1<C.length;i++)if(C[i][1]>C[i+1][1]){[C[i][1],C[i+1][1]]=[C[i+1][1],C[i][1]];ck(S.ix.has(C[i].join(','))&&S.ix.has(C[i+1].join(',')),'uncross rectangles valid');changed=true}}
 ck(new Set(C.map(Z=>Z.join(','))).size===C.length&&edges.every(([i,j])=>C.some(Z=>{let v=S.V[S.ix.get(Z.join(','))];return v.i<=i&&i<=v.j&&v.l<=j&&j<=v.r})),'chain rectangle cover');
 let Cfull=C.map(([p,q])=>[G.I.findIndex(i=>G.R[i]===G.R[ar[S.I[p]]]),G.J.findIndex(j=>G.L[j]===G.L[ar[S.J[q]]])]);for(let i=0;i<Cfull.length;i++){ck(G.ix.has(Cfull[i].join(',')));if(i)ck(Cfull[i].every((v,j)=>v-Cfull[i-1][j]>=0&&v-Cfull[i-1][j]<=1),'unit steps')}
 let cut=new Set(Cfull.map(Z=>G.ix.get(Z.join(',')))),sources=ar.map(i=>G.src[i]),sinks=new Set(bc.map(j=>G.sink[j])),Q=[...new Set(sources.filter(v=>!cut.has(v)))],seen=new Set(Q);
 for(let i=0;i<Q.length;i++){let z=G.V[Q[i]];ck(!sinks.has(Q[i]),'barrier fails');for(let k of [G.ix.get((z.p-1)+','+z.q),G.ix.get(z.p+','+(z.q+1))])if(k!==undefined&&!cut.has(k)&&!seen.has(k)){seen.add(k);Q.push(k)}}
 return{cut:cut.size,rects:C.length,removed:seen.size}
}
function separatedRankControls(){
 let st={stocks:0,checks:0,nonempty:0,barrierNodes:0,visitedAfterCut:0,fullGraphPairs:0};
 for(let m=1;m<=4;m++)for(let n=1;n<=4;n++)for(let mask=1;mask<1<<(m*n);mask++){let A=Array.from({length:m},(_,i)=>Array.from({length:n},(_,j)=>mask>>(i*n+j)&1)),G=stairRect(A);if(!G)continue;let w=staircaseWitness(A,false,true,true),N=m+n;st.stocks++;st.fullGraphPairs+=w.h;
  for(let i=0;i<N;i++)for(let len=1;len<N;len++){let I=new Set(Array.from({length:len},(_,j)=>(i+j)%N)),a=[],b=[];for(let x=0;x<N;x++){if(x<m&&!I.has(x))a.push(x);if(x>=m&&I.has(x))b.push(x)}let r=flowRank(N,w.h,w.E,a,b),c=chainBarrierCheck(A,G,a,b.map(y=>N-1-y).sort((a,b)=>a-b));ck(r===c.cut,'full concept cut vs rank');st.checks++;st.nonempty+=+(r>0);st.barrierNodes+=c.cut;st.visitedAfterCut+=c.removed}
 }return st
}
function positroidFundamentalGroups(maxn=7,canonical=false,meet=false){
 let summary=[],example=null;
 for(let n=2;n<=maxn;n++){let groups=new Map,pts=0,decor=0;function perms(P,L){if(!L.length){let fixed=P.map((v,i)=>v===i?i:-1).filter(i=>i>=0);for(let mask=0;mask<1<<fixed.length;mask++){
    decor++;let f=P.map((v,i)=>v<i?v+n:v);for(let j=0;j<fixed.length;j++)if(mask>>j&1)f[fixed[j]]+=n;let k=f.reduce((s,v,i)=>s+v-i,0)/n;ck(Number.isInteger(k));if(k===0||k===n)continue;
    let I=[];for(let i=0;i<n;i++){let a=0;for(let j=i-n;j<i;j++){let u=(j+n)%n,v=f[u]+(j-u);if(v>=i)a|=1<<((v+n)%n)}ck(a.toString(2).replace(/0/g,'').length===k);I.push(a)}
    function bases(m){for(let i=0;i<n;i++){let t=0;for(let j=0;j<n;j++){let u=(i+j)%n;t+=(I[i]>>u&1)-(m>>u&1);if(t<0)return false}}return true}
    let B=[];for(let m=1;m<1<<n;m++)if(m.toString(2).replace(/0/g,'').length===k&&bases(m))B.push(m);let bits=B.reduce((s,v)=>s|(1n<<BigInt(v)),0n);pts++;
    for(let a of B){if(canonical){let canon=true;for(let j=1;j<n;j++){let r=((a<<j)|(a>>(n-j)))&((1<<n)-1);if(r<a){canon=false;break}}if(!canon)continue;}let h=0n;for(let i=0;i<n;i++)if(a>>i&1)for(let j=0;j<n;j++)if(!(a>>j&1)&&((bits>>BigInt(a^(1<<i)^(1<<j)))&1n))h|=1n<<BigInt(i*n+j);let key=a+','+h;let L=groups.get(key);if(!L){L=new Map;groups.set(key,L)}L.set(bits,{P:P.slice(),fixedMask:mask,I,B})}
   }return}for(let i=0;i<L.length;i++)perms(P.concat(L[i]),L.filter((_,j)=>j!==i))}
  perms([],Array.from({length:n},(_,i)=>i));let multiple=0,incomparable=0,few=0,rankBad=0,rankChecks=0,necklaceChecks=0,necklaceBad=0,meetBad=0,meetChecks=0,meetExample=null,coverMemo=new Map;function cover(rows,cols,H){let m=rows.length,k=cols.length;if(!m||!k)return 0;let mask=0;for(let i=0;i<m;i++)for(let j=0;j<k;j++)if((H>>BigInt(rows[i]*n+cols[j]))&1n)mask|=1<<(i*k+j);if(!mask)return 0;let key=m+','+k+','+mask;if(coverMemo.has(key))return coverMemo.get(key);let R=[];for(let a=1;a<1<<m;a++)for(let b=1;b<1<<k;b++){let x=0;for(let i=0;i<m;i++)if(a>>i&1)for(let j=0;j<k;j++)if(b>>j&1)x|=1<<(i*k+j);if((x&mask)===x)R.push(x)}R=R.filter(x=>!R.some(y=>x!==y&&(x&y)===x));let memo=new Map([[0,0]]);function go(x){if(memo.has(x))return memo.get(x);let z=Infinity,bit=x&-x;for(let y of R)if(y&bit)z=Math.min(z,1+go(x&~y));memo.set(x,z);return z}let v=go(mask);coverMemo.set(key,v);return v}
  for(let [key,L]of groups){if(L.size>1)multiple++;let X=[...L.keys()],min=X.filter(v=>!X.some(w=>v!==w&&(v&w)===w));few=Math.max(few,min.length);if(meet)for(let i=0;i<X.length;i++)for(let j=i+1;j<X.length;j++){meetChecks++;if(!L.has(X[i]&X[j])){meetBad++;if(!meetExample)meetExample={n,key,left:L.get(X[i]),right:L.get(X[j]),intersection:[...new Set(L.get(X[i]).B.filter(b=>L.get(X[j]).B.includes(b)))],least:L.get(min[0])}}}let [A,H]=key.split(','),a=Number(A),hh=BigInt(H),B=L.get(min[0]).B,k=a.toString(2).replace(/0/g,'').length,T=Array.from({length:n},()=>Array(n+1).fill(0));for(let i=0;i<n;i++)T[i][n]=k;for(let i=0;i<n;i++)for(let len=1;len<n;len++){let S=0;for(let j=0;j<len;j++)S|=1<<((i+j)%n);let rows=[],cols=[];for(let j=0;j<n;j++){if((a>>j&1)&&!(S>>j&1))rows.push(j);if(!(a>>j&1)&&(S>>j&1))cols.push(j)}let r=0;for(let b of B)r=Math.max(r,(b&S).toString(2).replace(/0/g,'').length);r-=(a&S).toString(2).replace(/0/g,'').length;let c=cover(rows,cols,hh);T[i][len]=(a&S).toString(2).replace(/0/g,'').length+c;rankChecks++;if(r!==c){rankBad++;if(!example)example={n,key,S,r,c,rows,cols,positroid:L.get(min[0])}}}
   let J=[];for(let i=0;i<n;i++){let b=0;for(let j=1;j<=n;j++){let d=T[i][j]-T[i][j-1];ck(d===0||d===1,'unit rank step');if(d)b|=1<<((i+j-1)%n);if(j>=2)ck(T[i][j]+T[(i+1)%n][j-2]<=T[i][j-1]+T[(i+1)%n][j-1],'interval submod')}J.push(b)}necklaceChecks++;if(J.some((v,i)=>v!==L.get(min[0]).I[i]))necklaceBad++;
   if(min.length>1){incomparable++;if(!example)example={n,key,min:min.map(v=>L.get(v)),all:L.size}}
  }
  summary.push({n,decor,pts,groups:groups.size,multiple,incomparable,maxMin:few,rankChecks,rankBad,necklaceChecks,necklaceBad,meetChecks,meetBad,meetExample});
 }return{summary,example}
}

if(typeof process!=='undefined'&&process.argv.includes('--interval-controls'))console.log(JSON.stringify(separatedRankControls(),null,2));
if(typeof process!=='undefined'&&process.argv.includes('--small'))console.log(JSON.stringify(positroidFundamentalGroups(7,false,true),null,2));
if(typeof process!=='undefined'&&process.argv.includes('--eight'))console.log(JSON.stringify(positroidFundamentalGroups(8,true,false),null,2));
