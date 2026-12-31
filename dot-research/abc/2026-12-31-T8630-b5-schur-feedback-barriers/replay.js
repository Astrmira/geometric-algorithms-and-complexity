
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

function cycleRatioCheck(n,h,E){
 let t=productiveTrim(n,h,E);if(!t.ok)return {skip:true};E=t.E;h=t.h;if(h>=20)return {skip:true};
 let G=t.G,{N,R,opp}=G,comp=Array(N).fill(-1),K=[];
 for(let a=n;a<N;a++)if(comp[a]<0){let L=[];for(let b=n;b<N;b++)if(comp[b]<0&&R[a][b]&&R[b][a]){comp[b]=K.length;L.push(b)}K.push(L)}
 let mate=K.map(L=>comp[opp(L[0])]),O=K.map(()=>new Set),ind=Array(K.length).fill(0);
 for(let a=n;a<N;a++)for(let b of G.O[a])if(b>=n&&b<N&&comp[a]!==comp[b]&&!O[comp[a]].has(comp[b])){O[comp[a]].add(comp[b]);ind[comp[b]]++}
 let Q=Array.from({length:K.length},(_,i)=>i).filter(i=>!ind[i]),rank=Array(K.length);for(let j=0;j<Q.length;j++){let a=Q[j];rank[a]=j;for(let b of O[a])if(--ind[b]===0)Q.push(b)}
 let pos=v=>rank[comp[v]]>rank[mate[comp[v]]],pair=v=>(v-n)>>1,W=new Map(),rows=Array(2*h).fill(0n);
 for(let[a,b]of E){if(a>b)[a,b]=[b,a];let v=BigInt(1+(a*13+b*19+a*b)%5);W.set(a+','+b,v);W.set(b+','+a,v);if(a>=n){rows[a-n]+=v;rows[b-n]+=v}}
 let scale=rows.reduce((s,v)=>v>s?v:s,0n)+1n,X=Array.from({length:h},()=>Array.from({length:h},()=>q(0n)));
 for(let[a,b]of E)if(a>=n&&b>=n){if(pos(a)&&!pos(b))X[pair(a)][pair(b)]=q(W.get(a+','+b),scale);if(pos(b)&&!pos(a))X[pair(b)][pair(a)]=q(W.get(a+','+b),scale)}
 let full=(1<<h)-1,D=new Map([[0,q(1n)]]);
 function det(mask){if(D.has(mask))return D.get(mask);let L=Array.from({length:h},(_,i)=>i).filter(i=>mask>>i&1),A=L.map(i=>L.map(j=>qsub(q(i===j?1n:0n),X[i][j]))),d=q(1n);
  for(let i=0;i<L.length;i++){let r=i;while(r<L.length&&!A[r][i][0])r++;if(r===L.length){d=q(0n);break}if(r!==i){[A[r],A[i]]=[A[i],A[r]];d=qneg(d)}let a=A[i][i];d=qmul(d,a);for(let k=i+1;k<L.length;k++)if(A[k][i][0]){let t=qdiv(A[k][i],a);for(let j=i+1;j<L.length;j++)A[k][j]=qsub(A[k][j],qmul(t,A[i][j]))}}
  D.set(mask,d);return d
 }
 let P=Array.from({length:n},()=>Array.from({length:n},()=>new Map)),pathCount=0;
 for(let a=0;a<n;a++){
  function go(u,m,w){for(let v of G.O[u]){let cmp=v>=N?v-N:opp(v),ww=qmul(w,q(W.get(u+','+cmp),v>=N?1n:scale));if(v>=N){let b=v-N;if(b>a){let L=P[a][b];L.set(m,qadd(L.get(m)||q(0n),ww));pathCount++;}}else{let bit=1<<pair(v);if(!(m&bit))go(v,m|bit,ww)}}}go(a,0,q(1n))
 }
 let S=schurPhysical(n,h,E,true),Y=S.Y.map(L=>L.map(v=>v.map(BigInt))),F=new Map([[0,q(1n)]]),B=new Map([[0,new Map([[0,q(1n)]])]]),checks=0,fail=0,example=null,dd=det(full);ck(dd[0]>0n);
 for(let m=1;m<1<<n;m++){if(m.toString(2).replace(/0/g,'').length%2)continue;let i=31-Math.clz32(m&-m),t=m&~(1<<i),r=q(0n),L=new Map,sg=1n;
  for(let u=t;u;u&=u-1){let j=31-Math.clz32(u&-u),w=t&~(1<<j);r=qadd(r,qmul([sg,1n],qmul(Y[i][j],F.get(w))));sg=-sg;
   // Any two physically pair-disjoint old augmenting paths in a disk cannot alternate. 
   for(let [p,a] of P[i][j])for(let [b,c]of B.get(w))if(!(p&b))L.set(p|b,qadd(L.get(p|b)||q(0n),qmul(a,c)))
  }
  F.set(m,r);B.set(m,L);let rr=q(0n);for(let [p,a]of L)rr=qadd(rr,qmul(a,qdiv(det(full^p),dd)));checks++;if(qsub(r,rr)[0]){fail++;if(!example)example={n,h,E,m,pf:r.map(String),ratio:rr.map(String),scale:String(scale),dd:dd.map(String)}}
 }
 return {n,h,checks,fail,pathCount,detCount:D.size,cyclic:K.length!==2*h,example}
}

function pfFormal(n,h,E,L=8){
 let N=n+2*h,V=N+n,opp=v=>v<n?v+N:n+((v-n)^1),O=Array.from({length:V},()=>[]),base=BigInt(L+1),pow=E.map((_,i)=>base**BigInt(i));
 for(let i=0;i<E.length;i++){let[a,b]=E[i];O[a].push([opp(b),pow[i]]);O[b].push([opp(a),pow[i]])}
 function poly(){return Array.from({length:L+1},()=>new Map)}function inc(A,k,v){let q=(A.get(k)||0n)+v;if(q)A.set(k,q);else A.delete(k)}
 let Y=Array.from({length:n},()=>Array.from({length:n},()=>poly())),walkTerms=0;
 for(let a=0;a<n;a++){let S=Array.from({length:V},()=>new Map);S[a].set(0n,1n);for(let d=1;d<=L;d++){let T=Array.from({length:V},()=>new Map);for(let u=0;u<V;u++)if(S[u].size)for(let [v,e]of O[u])for(let [x,w]of S[u])inc(T[v],x+e,w);S=T;for(let b=0;b<n;b++){Y[a][b][d]=S[b+N];walkTerms+=S[b+N].size}}}
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let d=0;d<=L;d++){let A=Y[a][b][d],B=Y[b][a][d];ck(A.size===B.size&&[...A].every(([k,v])=>B.get(k)===v),'formal symmetric support');if(a===b)ck(A.size===0)}
 let F=new Map(),p0=poly();p0[0].set(0n,1n);F.set(0,p0);let st={n,h,L,walkTerms,pfChecks:0,coeffChecks:0,negative:0,negativeExample:null};
 for(let s=1;s<1<<n;s++){let b=s.toString(2).replace(/0/g,'').length;if(b%2||b>L)continue;let a=31-Math.clz32(s&-s),t=s&~(1<<a),q=poly(),sg=1n;
  for(let u=t;u;u&=u-1){let b=31-Math.clz32(u&-u),P=Y[a][b],Q=F.get(t&~(1<<b));for(let i=2;i<=L;i++)for(let j=0;j+i<=L;j++)if(P[i].size&&Q[j].size)for(let[x,v]of P[i])for(let[y,w]of Q[j])inc(q[i+j],x+y,sg*v*w);sg=-sg}
  F.set(s,q);st.pfChecks++;for(let d=0;d<=L;d++)for(let [k,v]of q[d]){st.coeffChecks++;if(v<0n){st.negative++;if(!st.negativeExample){let q=k,ex=[];for(let i=0;i<E.length;i++){let z=Number(q%base);q/=base;if(z)ex.push([i,z])}st.negativeExample={subset:s,degree:d,monomial:ex,coeff:String(v)}}}}
 }return st
}

function gridRandomControl(){
 let seed=54569,rnd=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0},st={tries:0,splitReject:0,selfReject:0,actual:0,cyclic:0,acyclic:0,pfChecks:0,pfNegative:0,coeffChecks:0,formalNegative:0,example:null};
 for(let a=2;a<=4;a++)for(let b=2;b<=4;b++)for(let z=0;z<800;z++){
  let h=a*b,BD=[];for(let j=0;j<b;j++)BD.push([0,j,0]);for(let i=1;i<a;i++)BD.push([i,b-1,1]);for(let j=b-2;j>=0;j--)BD.push([a-1,j,2]);for(let i=a-2;i>0;i--)BD.push([i,0,3]);
  let n=BD.length;if(n>12)continue;st.tries++;let N=n+2*h,rot=Array.from({length:N+n},()=>[]),dirs=[[-1,0],[0,1],[1,0],[0,-1]],P=(i,j)=>n+2*(i*b+j),ports=Array.from({length:h},()=>Array(4).fill(null)),E=[],hingeMode=z%3===2;
  for(let i=0;i<a;i++)for(let j=0;j<b;j++)for(let k of [1,2]){let [di,dj]=dirs[k],u=i+di,v=j+dj;if(u>=a||v>=b)continue;let sign=rnd()&1,other=hingeMode&&rnd()%7===0?sign:sign^1;let x=P(i,j)+sign,y=P(u,v)+other;E.push([x,y]);ports[i*b+j][k]=[sign,y];ports[u*b+v][k^2]=[other,x]}
  for(let o=0;o<n;o++){let [i,j,k]=BD[o],sign=rnd()&1,x=P(i,j)+sign;E.push([o,x]);ports[i*b+j][k]=[sign,o];rot[o]=[N+(o+n-1)%n,N+o,x];rot[N+o]=[o,(o+1)%n]}
  let good=true;
  for(let i=0;i<h;i++){let L=ports[i].filter(Boolean),t=L.map(v=>v[0]),trans=t.reduce((s,v,j)=>s+(v!==t[(j+1)%t.length]),0);if(trans>2){good=false;break}let k=t.findIndex((v,j)=>!v&&t[(j+t.length-1)%t.length]);if(k<0)k=0;let A=[],B=[];for(let j=0;j<L.length;j++){let u=L[(j+k)%L.length];(u[0]?B:A).push(u[1])}rot[n+2*i]=A.concat(n+2*i+1);rot[n+2*i+1]=B.concat(n+2*i)}
  if(!good){st.splitReject++;continue}
  let r=productiveTrim(n,h,E);if(!r.ok){st.selfReject++;continue}try{verifyPlane(n,h,E,rot)}catch(e){throw Error('rotation '+JSON.stringify({a,b,z,E,rot}))}
  st.actual++;let f=factorNormal(n,h,E,false);st.cyclic+=+(f.factors<f.h);st.acyclic+=+(f.factors===f.h);let pf=schurPhysical(n,h,E,true);st.pfChecks+=pf.pfChecks;st.pfNegative+=pf.pfNegative;if(pf.pfNegative){st.example={a,b,E,rot,pf};return st}
  if(z%5===0&&h<=9&&n<=8){let q=pfFormal(n,h,E,12);st.coeffChecks+=q.coeffChecks;st.formalNegative+=q.negative;if(q.negative){st.example={a,b,E,rot,q};return st}}
 }return st
}

function pfAllNum(K){let n=K.length,F=Array(1<<n).fill(0);F[0]=1;let mn=0,mask=0;for(let s=1;s<1<<n;s++){if(s.toString(2).replace(/0/g,'').length%2)continue;let a=31-Math.clz32(s&-s),t=s&~(1<<a),v=0,sg=1;for(let u=t;u;u&=u-1){let b=31-Math.clz32(u&-u);v+=sg*K[a][b]*F[t&~(1<<b)];sg=-sg}F[s]=v;if(v<mn){mn=v;mask=s}}return{F,mn,mask}}
function feedbackTest(){let seed=27781,rnd=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0},st={tries:0,admit:0,check:0,bad:null};
 for(let n=4;n<=8;n++)for(let t=0;t<100000;t++){st.tries++;let A=Array.from({length:n+2},()=>Array(n+2).fill(0)),x=Array(n).fill(0),y=Array(n).fill(0);
  for(let i=0;i<n;i++){let m=rnd()%3;if(m===0)x[i]=1+rnd()%5;if(m===1)y[i]=1+rnd()%5;A[i][n]=x[i];A[i][n+1]=y[i];for(let j=i+1;j<n;j++)A[i][j]=rnd()%8}
  A[n][n+1]=rnd()%7;
  if(pfAllNum(A).mn<0)continue;st.admit++;
  for(let z of [1,3,10,100]){let K=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>A[i][j]+z*(x[i]*y[j]+x[j]*y[i]))),r=pfAllNum(K);st.check++;if(r.mn<0){st.bad={n,A,x,y,z,mn:r.mn,mask:r.mask};return st}}
 }return st
}

function exactNegativeControls(){
 let n=4,h=3,E=[[0,4],[1,6],[2,8],[3,9],[4,9],[5,7],[6,8]],rot=[[13,10,4],[10,11,6],[11,12,8],[12,13,9],[9,0,5],[7,4],[1,8,7],[5,6],[6,2,9],[3,4,8],[0,1],[1,2],[2,3],[3,0]];
 let w=verifyPlane(n,h,E,rot),a=cycleRatioCheck(n,h,E),pf=schurPhysical(n,h,E,true);ck(a.fail===1&&a.example.pf.join()==='2220,289'&&a.example.ratio.join()==='60,17');ck(pf.pfNegative===0);
 let A=[[0,4,4,2,0,4],[0,0,6,6,0,4],[0,0,0,4,1,0],[0,0,0,0,1,0],[0,0,0,0,0,6],[0,0,0,0,0,0]],x=A.slice(0,4).map(Z=>Z[4]),y=A.slice(0,4).map(Z=>Z[5]),K=A.slice(0,4).map((Z,i)=>Z.slice(0,4).map((v,j)=>v+x[i]*y[j]+x[j]*y[i])),f=pfAllNum(A),g=pfAllNum(K);
 ck(f.mn===0&&f.F[63]===16&&f.F[15]===4&&g.F[15]===-4);ck(x.every((v,i)=>!v||!y[i]));
 return {physical:{n,h,E,rot,w,a,pf},feedback:{A,x,y,z:1,pfBefore:f.F.map((v,i)=>[i,v]).filter(([i])=>i.toString(2).replace(/0/g,'').length%2===0),pfAfter:g.F[15]}}
}
if(typeof process!=='undefined'&&process.argv.includes('--negative'))console.log(JSON.stringify(exactNegativeControls(),null,2));
if(typeof process!=='undefined'&&process.argv.includes('--grid'))console.log(JSON.stringify(gridRandomControl(),null,2));
