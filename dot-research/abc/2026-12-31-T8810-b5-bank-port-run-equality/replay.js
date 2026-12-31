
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

function factorCompress(n,h,E,rot,details=false){
 verifyPlane(n,h,E,rot);
 let trim=productiveTrim(n,h,E);if(!trim.ok)return {skip:true};let G0=literalFull(n,h,E),N0=n+2*h,keep=Array(N0).fill(false);for(let i=0;i<n;i++)keep[i]=true;for(let p=n;p<N0;p+=2){let active=Array.from({length:n},(_,a)=>a).some(a=>G0.R[a][p])&&Array.from({length:n},(_,a)=>a).some(a=>G0.R[p][N0+a]);keep[p]=keep[p+1]=active}
 let comp=Array(N0).fill(-1),K=[];for(let a=n;a<N0;a++)if(keep[a]&&comp[a]<0){let L=[];for(let b=n;b<N0;b++)if(keep[b]&&comp[b]<0&&G0.R[a][b]&&G0.R[b][a]){comp[b]=K.length;L.push(b)}K.push(L)}
 let mate=K.map(L=>comp[G0.opp(L[0])]),fi=Array(K.length).fill(-1),F=[];
 for(let i=0;i<K.length;i++)if(fi[i]<0){fi[i]=fi[mate[i]]=F.length;F.push({K:[i,mate[i]],V:K[i].concat(K[mate[i]])})}
 let f=v=>v<n?-1:fi[comp[v]],sign=v=>comp[v]===F[f(v)].K[0]?0:1;
 let ext=E.filter(([a,b])=>keep[a]&&keep[b]&&f(a)!==f(b)),eid=new Map;for(let i=0;i<ext.length;i++){let[a,b]=ext[i];eid.set(a+','+b,i);eid.set(b+','+a,i)}
 let total=0,Port=new Map,records=[],saved=0,internalPoles=0;
 for(let j=0;j<F.length;j++){let V=F[j].V,Z=new Set(V),inrot=new Map,fullrot=new Map;for(let v of V){let L=rot[v].filter(u=>u<N0&&keep[u]);fullrot.set(v,L);let W=L.filter(u=>Z.has(u));ck(W.includes(G0.opp(v)));inrot.set(v,W)}
  let seen=new Set,Faces=[];for(let a of V)for(let b of inrot.get(a)){if(seen.has(a+','+b))continue;let x=a,y=b,Q=[],R=[];do{let k=x+','+y;ck(!seen.has(k));seen.add(k);let I=inrot.get(y),j=I.indexOf(x),z=I[(j+1)%I.length],A=fullrot.get(y),i=A.indexOf(x),w=A[(i+1)%A.length];Q.push(y);
    while(w!==z){ck(!Z.has(w),'internal successor');R.push({v:y,u:w,e:eid.get(y+','+w),color:sign(y)});i=(i+1)%A.length;w=A[(i+1)%A.length]}x=y;y=z
   }while(x!==a||y!==b);Faces.push({Q,R})}
  let ports=Faces.reduce((s,X)=>s+X.R.length,0),C=Faces.filter(X=>X.R.length>0);ck(ports>=2&&C.length===1,'all productive ext ports one face');let outer=C[0],R=outer.R,L=R.map(x=>x.color),k=L.findIndex((v,i)=>v===1&&L[(i+L.length-1)%L.length]===0);ck(k>=0,'two port colors');R=R.slice(k).concat(R.slice(0,k));let runs=[];for(let port of R){if(!runs.length||port.color!==runs.at(-1)[0].color)runs.push([]);runs.at(-1).push(port)}ck(runs.length%2===0&&runs[0][0].color===1);let r=runs.length/2,h0=V.length/2;ck(r<=h0,'run count bound');if(h0>1)ck(new Set(outer.Q).size===outer.Q.length,'simple outer face nontrivial factor');
  internalPoles+=V.length-new Set(outer.Q).size;saved+=h0-r;let off=total;for(let i=0;i<runs.length;i++)for(let port of runs[i]){ck(port.e!==undefined);Port.set(port.v+','+port.u,[off,i])}
  records.push({j,off,r,runs,h0,outer:outer.Q.length,ports});total+=r
 }
 let N=n+2*total,vid=(off,i)=>n+2*off+(i^1),mapEnd=(a,b)=>{if(a<n)return a;let o=Port.get(a+','+b);ck(o);return vid(...o)},newE=[],newrot=Array.from({length:N+n},()=>[]),take=Array(ext.length).fill(true),m=new Map;
 for(let i=0;i<ext.length;i++){let[a,b]=ext[i],u=mapEnd(a,b),v=mapEnd(b,a),k=[Math.min(u,v),Math.max(u,v)].join(',');if(m.has(k)){take[i]=false;continue}m.set(k,i);newE.push([u,v])}
 for(let rec of records){let {off,r,runs}=rec,W=Array.from({length:2*r},(_,i)=>vid(off,i));
  for(let i=0;i<2*r;i++){let u=W[i],L=runs[i].filter(port=>take[port.e]).map(port=>mapEnd(port.u,port.v));if(r===1)newrot[u]=[W[i^1],...L];else{newrot[u]=[W[(i+2*r-1)%(2*r)],...L,W[(i+1)%(2*r)]];if(i&1)newE.push([u,W[(i+1)%(2*r)]])}}
 }
 for(let a=0;a<n;a++)for(let v of rot[a]){if(v>=N0)newrot[a].push(N+v-N0);else if(keep[v]&&take[eid.get(a+','+v)])newrot[a].push(mapEnd(v,a))}
 for(let a=0;a<n;a++)newrot[N+a]=[...rot[N0+a]];
 let w=verifyPlane(n,total,newE,newrot),R=liftPhysical(n,total,newE);for(let a=0;a<n;a++)for(let b=0;b<n;b++)ck(R[a][b]===!!G0.R[a][N0+b],'cycle compression old relation');
 let check=factorNormal(n,total,newE,false);ck(check.ok&&check.factors===F.length&&check.h===total);
 return {n,h,trim:trim.h,newH:total,removed:h-trim.h,saved,internalPoles,factors:F.length,darts:w.darts,checks:n*n,duplicate:take.filter(v=>!v).length,...(details?{original:E,rot,newE,newrot,records:records.map(Z=>({r:Z.r,h:Z.h0,outer:Z.outer,ports:Z.ports,runs:Z.runs}))}: {})}
}
function physicalGrid(a,b,select){
 let BD=[];for(let j=0;j<b;j++)BD.push([0,j,0]);for(let i=1;i<a;i++)BD.push([i,b-1,1]);for(let j=b-2;j>=0;j--)BD.push([a-1,j,2]);for(let i=a-2;i>0;i--)BD.push([i,0,3]);BD=BD.filter((v,i)=>select(v,i));let n=BD.length,h=a*b/2,N=n+2*h,rot=Array.from({length:N+n},()=>[]),p=(i,j)=>n+i*b+j,E=[],D=[[-1,0],[0,1],[1,0],[0,-1]],ports=new Map;
 for(let o=0;o<n;o++){let [i,j,k]=BD[o],u=p(i,j);ports.set(u+','+k,o);E.push([o,u]);rot[o]=[N+(o+n-1)%n,N+o,u];rot[N+o]=[o,(o+1)%n]}
 for(let i=0;i<a;i++)for(let j=0;j<b;j++){let u=p(i,j),L=[];for(let k=0;k<4;k++){let [di,dj]=D[k],v=i+di,w=j+dj;if(v>=0&&v<a&&w>=0&&w<b){let t=p(v,w);L.push(t);if((k===1&&j%2===1)||k===2)E.push([u,t])}else if(ports.has(u+','+k))L.push(ports.get(u+','+k))}rot[u]=L}
 return {n,h,E,rot,a,b}
}
function compressionControls(){
 let st={stocks:0,compressed:0,oldH:0,newH:0,saved:0,internalPoles:0,oldChecks:0,duplicates:0,factors:0,max:null};function stock(X){let r=factorCompress(X.n,X.h,X.E,X.rot);ck(!r.skip);st.stocks++;st.compressed+=+(r.saved>0);st.oldH+=r.h;st.newH+=r.newH;st.saved+=r.saved;st.internalPoles+=r.internalPoles;st.oldChecks+=r.checks;st.duplicates+=r.duplicate;st.factors+=r.factors;if(!st.max||r.saved>st.max.saved){st.max=factorCompress(X.n,X.h,X.E,X.rot,true)}}
 for(let a=2;a<=10;a+=2)for(let b=2;b<=12;b+=2){stock(physicalGrid(a,b,()=>true));stock(physicalGrid(a,b,(x,i)=>i%3===0));stock(physicalGrid(a,b,(x,i)=>i===0||i===1||i===b||i===b+1||i===b+a||i===2*b+a))}
 return st
}

function bankRunGeneral(n,h,E,rot){
 let v=factorCompress(n,h,E,rot,true);ck(!v.skip);let G=literalFull(n,h,E),{N,R,opp}=G,F=v.records,B=[],checks=0,words=0,portChecks=0,uniqueQuads=0,contained=0,arcs=0,phi=new Map;
 for(let i=0;i<F.length;i++){let f=F[i],roles=Array(n).fill(-1),sets=[];
  for(let j=0;j<f.runs.length;j++){let L=f.runs[j],S=new Set;for(let port of L){phi.set(port.v+','+port.u,[i,j]);for(let a=0;a<n;a++)if(R[a][port.u])S.add(a)}
   ck(S.size>0,'productive run support');sets.push(S);for(let a of S){ck(roles[a]<0,'unique source/sink run for each old');roles[a]=j;checks++}}
  let source=f.runs[0][0].v,plus=opp(source),A=[],C=[];for(let a=0;a<n;a++){if(R[a][plus]){A.push(a);ck(roles[a]>=0&&roles[a]%2===0)}if(R[plus][N+a]){C.push(a);ck(roles[a]>=0&&roles[a]%2===1)}}
  ck(A.length+C.length===roles.filter(v=>v>=0).length,'whole bank cover');let W=roles.filter(v=>v>=0),L=[];for(let x of W)if(!L.length||L.at(-1)!==x)L.push(x);if(L.length>1&&L[0]===L.at(-1))L.pop();
  ck(L.length===2*f.r&&L.every((v,j)=>L[(j+1)%L.length]===(v+1)%(2*f.r)),'bank runs circular order');words++;portChecks+=f.ports;B.push({A:new Set(A),C:new Set(C),sets})
 }
 for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++)for(let rev=0;rev<2;rev++){let X=[],L=B[i],R=B[j],a=rev?R.C:R.A,b=rev?R.A:R.C;
  for(let k=0;k<n;k++){if(L.A.has(k)&&a.has(k))X.push(0);if(L.C.has(k)&&b.has(k))X.push(1)}
  let r=X.reduce((s,x,k)=>s+(x!==X[(k+1)%X.length]),0)/2;ck(r<2,'distinct factors share no alternating quartet');uniqueQuads++
 }
 for(let[a,b]of E)if(a>=n&&b>=n){let x=phi.get(a+','+b),y=phi.get(b+','+a);if(!x&&!y)continue;ck(x&&y,'sym productive external');arcs++;
  for(let k=0;k<n;k++){if(R[k][a]){ck(B[y[0]].sets[y[1]].has(k));contained++}if(R[k][b]){ck(B[x[0]].sets[x[1]].has(k));contained++}}
 }
 return{n,h,trim:v.trim,newH:v.newH,factors:F.length,checks,words,portChecks,uniqueQuads,contained,arcs}
}
function bankRunPhysicalControls(){let st={stocks:0,oldH:0,newH:0,checks:0,words:0,portChecks:0,uniqueQuads:0,contained:0,arcs:0};for(let a=2;a<=10;a+=2)for(let b=2;b<=12;b+=2)for(let mode=0;mode<=2;mode++){let r=physicalGrid(a,b,mode===0?()=>true:mode===1?(x,i)=>i%3===0:(x,i)=>i===0||i===1||i===b||i===b+1||i===b+a||i===2*b+a),t=bankRunGeneral(r.n,r.h,r.E,r.rot);st.stocks++;st.oldH+=t.h;st.newH+=t.newH;for(let k of ['checks','words','portChecks','uniqueQuads','contained','arcs'])st[k]+=t[k]}
 return st}

function bankRunRandomControls(){
 let seed=54569,rnd=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0},st={tries:0,splitReject:0,selfReject:0,actual:0,oldH:0,newH:0,checks:0,words:0,portChecks:0,uniqueQuads:0,contained:0,arcs:0};
 for(let a=2;a<=4;a++)for(let b=2;b<=4;b++)for(let z=0;z<250;z++){
  let h=a*b,BD=[];for(let j=0;j<b;j++)BD.push([0,j,0]);for(let i=1;i<a;i++)BD.push([i,b-1,1]);for(let j=b-2;j>=0;j--)BD.push([a-1,j,2]);for(let i=a-2;i>0;i--)BD.push([i,0,3]);
  let n=BD.length;if(n>12)continue;st.tries++;let N=n+2*h,rot=Array.from({length:N+n},()=>[]),dirs=[[-1,0],[0,1],[1,0],[0,-1]],P=(i,j)=>n+2*(i*b+j),ports=Array.from({length:h},()=>Array(4).fill(null)),E=[],hingeMode=z%3===2;
  for(let i=0;i<a;i++)for(let j=0;j<b;j++)for(let k of [1,2]){let [di,dj]=dirs[k],u=i+di,v=j+dj;if(u>=a||v>=b)continue;let sign=rnd()&1,other=hingeMode&&rnd()%7===0?sign:sign^1;let x=P(i,j)+sign,y=P(u,v)+other;E.push([x,y]);ports[i*b+j][k]=[sign,y];ports[u*b+v][k^2]=[other,x]}
  for(let o=0;o<n;o++){let [i,j,k]=BD[o],sign=rnd()&1,x=P(i,j)+sign;E.push([o,x]);ports[i*b+j][k]=[sign,o];rot[o]=[N+(o+n-1)%n,N+o,x];rot[N+o]=[o,(o+1)%n]}
  let good=true;
  for(let i=0;i<h;i++){let L=ports[i].filter(Boolean),t=L.map(v=>v[0]),trans=t.reduce((s,v,j)=>s+(v!==t[(j+1)%t.length]),0);if(trans>2){good=false;break}let k=t.findIndex((v,j)=>!v&&t[(j+t.length-1)%t.length]);if(k<0)k=0;let A=[],B=[];for(let j=0;j<L.length;j++){let u=L[(j+k)%L.length];(u[0]?B:A).push(u[1])}rot[n+2*i]=A.concat(n+2*i+1);rot[n+2*i+1]=B.concat(n+2*i)}
  if(!good){st.splitReject++;continue}
  let r=productiveTrim(n,h,E);if(!r.ok){st.selfReject++;continue}try{verifyPlane(n,h,E,rot)}catch(e){throw Error('rotation '+JSON.stringify({a,b,z,E,rot}))}
  st.actual++;let t=bankRunGeneral(n,h,E,rot);st.oldH+=t.h;st.newH+=t.newH;for(let k of ['checks','words','portChecks','uniqueQuads','contained','arcs'])st[k]+=t[k];
 }return st
}

if(typeof process!=='undefined'&&process.argv.includes('--physical'))console.log(JSON.stringify(bankRunPhysicalControls(),null,2));
if(typeof process!=='undefined'&&process.argv.includes('--random'))console.log(JSON.stringify(bankRunRandomControls(),null,2));
