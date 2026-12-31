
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

const cross=(a,b,c,d)=>a!==c&&a!==d&&b!==c&&b!==d&&((Math.min(a,b)<c&&c<Math.max(a,b))!==(Math.min(a,b)<d&&d<Math.max(a,b)));
function cycleBiclique(r,mass,chords=[],matching=null,details=false){
 let h=r,off=[0],G=[];for(let j=0;j<mass.length;j++){off.push(off.at(-1)+mass[j]);for(let i=0;i<mass[j];i++)G.push(j&1)}let n=off.at(-1),N=n+2*h,rot=Array.from({length:N+n},()=>[]),E=[],B=r===1?[[0,1]]:Array.from({length:2*r},(_,i)=>[i,(i+1)%(2*r)]),key=(a,b)=>[Math.min(a,b),Math.max(a,b)].join(','),full=B.concat(chords),M=matching||Array.from({length:r},(_,i)=>[2*i,2*i+1]),C=new Set(M.map(Z=>key(...Z))),V=Array(2*r),A=Array.from({length:2*r},()=>[]);
 for(let i=0;i<r;i++){let[a,b]=M[i];ck(V[a]===undefined&&V[b]===undefined);ck(full.some(Z=>key(...Z)===key(a,b)));V[a]=n+2*i;V[b]=n+2*i+1}
 for(let[a,b]of full){A[a].push(b);A[b].push(a);if(!C.has(key(a,b)))E.push([V[a],V[b]])}
 for(let i=0;i<2*r;i++){let old=Array.from({length:mass[i]},(_,j)=>off[i]+j);for(let a of old){E.push([a,V[i]]);rot[a]=[N+(a+n-1)%n,N+a,V[i]];rot[N+a]=[a,(a+1)%n]}
  if(r===1)rot[V[i]]=[V[i^1],...old];else{let p=(i+2*r-1)%(2*r),q=(i+1)%(2*r),rest=A[i].filter(j=>j!==p&&j!==q).sort((a,b)=>(a-i+2*r)%(2*r)-(b-i+2*r)%(2*r));rot[V[i]]=[V[p],...old,V[q],...rest.map(j=>V[j])]}
 }
 let w=verifyPlane(n,h,E,rot),R=liftPhysical(n,h,E);for(let a=0;a<n;a++)for(let b=0;b<n;b++)ck(R[a][b]===(G[a]!==G[b]),'all biclique literal reach');let f=factorNormal(n,h,E,false);ck(f.ok&&f.h===h&&f.factors===1&&f.allowed===full.length-r,'one factor all internal allowed');
 return{r,n,h,pfChecks:n*n,darts:w.darts,chords:chords.length,allowed:f.allowed,nonBoundary:M.filter(([a,b])=>!B.some(Z=>key(...Z)===key(a,b))).length,...(details?{mass,C:chords,M,E,rot}: {})}
}
function bicliqueWordControls(){let st={words:0,byR:{},oldChecks:0,darts:0};for(let n=2;n<=12;n++)for(let m=1;m<(1<<n)-1;m++){let L=Array.from({length:n},(_,i)=>m>>i&1),j=L.findIndex((v,i)=>!v&&L[(i+n-1)%n]);ck(j>=0);L=L.slice(j).concat(L.slice(0,j));let M=[];for(let i=0;i<n;i++)if(!i||L[i]!==L[i-1])M.push(1);else M[M.length-1]++;let r=M.length/2,t=cycleBiclique(r,M);st.words++;st.byR[r]=(st.byR[r]||0)+1;st.oldChecks+=t.pfChecks;st.darts+=t.darts}
 return st}
function bicliqueMatchingControls(){let st={graphs:0,matchings:0,nonBoundary:0,oldChecks:0,darts:0,byR:[],large:0,example:null};
 let rng=39787,R=()=>{rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return rng>>>0};
 function matches(r,C,callback,all=true){let n=2*r,A=Array.from({length:n},()=>new Set);for(let i=0;i<n;i++){A[i].add((i+1)%n);A[i].add((i+n-1)%n)}for(let[a,b] of C){A[a].add(b);A[b].add(a)}
  function pick(l,h){if(l>h)return [[]];let out=[];for(let j=l+1;j<=h;j+=2)if(A[l].has(j))for(let a of pick(l+1,j-1))for(let b of pick(j+1,h))out.push([[l,j],...a,...b]);return out}
  function one(l,h){if(l>h)return [];let J=[];for(let j=l+1;j<=h;j+=2)if(A[l].has(j))J.push(j);ck(J.length);let j=J[R()%J.length];return [[l,j],...one(l+1,j-1),...one(j+1,h)]}
  if(all)for(let M of pick(0,n-1))callback(M);else callback(one(0,n-1))
 }
 function check(r,C,M,mass){let v=cycleBiclique(r,mass,C,M);st.matchings++;st.nonBoundary+=+(v.nonBoundary>0);st.oldChecks+=v.pfChecks;st.darts+=v.darts;if(!st.example&&v.nonBoundary)st.example=cycleBiclique(r,mass,C,M,true)}
 for(let r=2;r<=5;r++){let L=[],g=0,s=st.matchings;for(let i=0;i<2*r;i++)for(let j=i+2;j<2*r;j++)if((i^j)&1&&!(i===0&&j===2*r-1))L.push([i,j]);
  for(let m=0;m<1<<L.length;m++){let C=L.filter((Z,i)=>m>>i&1);if(C.some((Z,i)=>C.slice(0,i).some(X=>cross(...Z,...X))))continue;st.graphs++;g++;matches(r,C,M=>check(r,C,M,Array.from({length:2*r},()=>1+R()%3)))}
  st.byR.push({r,g,s:st.matchings-s})
 }
 for(let r=6;r<=20;r++)for(let z=0;z<12;z++){let C=[];for(let i=0;i<2*r;i++)for(let j=i+2;j<2*r;j++)if((i^j)&1&&!(i===0&&j===2*r-1)&&R()%100<24&&!C.some(X=>cross(i,j,...X)))C.push([i,j]);st.graphs++;st.large++;matches(r,C,M=>check(r,C,M,Array.from({length:2*r},()=>1+R()%4)),false)}
 return st
}

function threeAlternatingIneq(){
 let seed=44992,rnd=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0},st={trials:0,splitReject:0,cyclicReject:0,actual:0,alternatingSix:0,checks:0,strict:0,equalities:0,positiveCross:0};
 let perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
 for(let a=2;a<=4;a++)for(let b=2;b<=4;b++)for(let z=0;z<220;z++){
  let h=a*b,BD=[];for(let j=0;j<b;j++)BD.push([0,j,0]);for(let i=1;i<a;i++)BD.push([i,b-1,1]);for(let j=b-2;j>=0;j--)BD.push([a-1,j,2]);for(let i=a-2;i>0;i--)BD.push([i,0,3]);
  let n=BD.length;if(n>12)continue;st.trials++;let N=n+2*h,rot=Array.from({length:N+n},()=>[]),dirs=[[-1,0],[0,1],[1,0],[0,-1]],P=(i,j)=>n+2*(i*b+j),ports=Array.from({length:h},()=>Array(4).fill(null)),E=[],kind=[];
  for(let i=0;i<a;i++)for(let j=0;j<b;j++)for(let k of [1,2]){let [di,dj]=dirs[k],u=i+di,v=j+dj;if(u>=a||v>=b)continue;let sign=rnd()&1,other=sign^1,x=P(i,j)+sign,y=P(u,v)+other;E.push([x,y]);ports[i*b+j][k]=[sign,y];ports[u*b+v][k^2]=[other,x]}
  for(let o=0;o<n;o++){let [i,j,k]=BD[o],sign=rnd()&1,x=P(i,j)+sign;kind.push(sign);E.push([o,x]);ports[i*b+j][k]=[sign,o];rot[o]=[N+(o+n-1)%n,N+o,x];rot[N+o]=[o,(o+1)%n]}
  let good=true;for(let i=0;i<h;i++){let L=ports[i].filter(Boolean),t=L.map(v=>v[0]),trans=t.reduce((s,v,j)=>s+(v!==t[(j+1)%t.length]),0);if(trans>2){good=false;break}let k=t.findIndex((v,j)=>!v&&t[(j+t.length-1)%t.length]);if(k<0)k=0;let A=[],B=[];for(let j=0;j<L.length;j++){let u=L[(j+k)%L.length];(u[0]?B:A).push(u[1])}rot[n+2*i]=A.concat(n+2*i+1);rot[n+2*i+1]=B.concat(n+2*i)}
  if(!good){st.splitReject++;continue}verifyPlane(n,h,E,rot);let t=factorNormal(n,h,E,false);ck(t.ok);if(t.factors<t.h){st.cyclicReject++;continue}
  st.actual++;let Y=schurPhysical(n,h,E,true).Y.map(Z=>Z.map(v=>v.map(BigInt)));
  for(let m=0;m<(1<<n);m++){if(m.toString(2).replace(/0/g,'').length!==6)continue;let L=Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1);if(L.some((v,i)=>kind[v]===kind[L[(i+1)%6]]))continue;if(!kind[L[0]])L.push(L.shift());st.alternatingSix++;let A=[L[0],L[2],L[4]],B=[L[1],L[3],L[5]],prod=p=>p.reduce((s,j,i)=>qmul(s,Y[A[i]][B[j]]),q(1n)),x=prod([1,2,0]);st.positiveCross+=+(x[0]>0n);
   for(let p of perms){if(p.join()==='1,2,0')continue;let u=qsub(prod(p),x);ck(u[0]>=0n,'triple tail inequality');st.checks++;st.strict+=+(u[0]>0n);st.equalities+=+(u[0]===0n)}
  }
 }return st
}
function cyclicSix(){
 let n=6,h=3,N=n+2*h,p=i=>n+2*i,m=i=>p(i)+1,E=[],rot=Array.from({length:N+n},()=>[]),V=[];
 for(let i=0;i<3;i++){E.push([2*i,m(i)],[2*i+1,p(i)],[p(i),m((i+1)%3)]);V.push(m(i),p(i))}
 for(let j=0;j<6;j++){rot[V[j]]=[V[(j+5)%6],j,V[(j+1)%6]];rot[j]=[N+(j+5)%6,N+j,V[j]];rot[N+j]=[j,(j+1)%6]}
 let plane=verifyPlane(n,h,E,rot),R=liftPhysical(n,h,E);for(let a=0;a<n;a++)for(let b=0;b<n;b++)ck(R[a][b]===((a&1)!==(b&1)));
 let Y=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>q(1n,2n**BigInt(((j-i+3)%3)+1))));for(let i=0;i<3;i++)for(let j=0;j<3;j++)Y[i][j]=qdiv(Y[i][j],q(7n,8n));
 let p1=[1,2,0].reduce((s,j,i)=>qmul(s,Y[i][j]),q(1n)),p2=[2,0,1].reduce((s,j,i)=>qmul(s,Y[i][j]),q(1n));ck(qsub(p1,p2)[0]>0n);return {n,h,E,rot,plane,Y:Y.map(Z=>Z.map(v=>v.map(String))),cross:p1.map(String),reverse:p2.map(String)}
}

if(typeof process!=='undefined'&&process.argv.includes('--words'))console.log(JSON.stringify(bicliqueWordControls(),null,2));
if(typeof process!=='undefined'&&process.argv.includes('--matchings'))console.log(JSON.stringify(bicliqueMatchingControls(),null,2));
if(typeof process!=='undefined'&&process.argv.includes('--dag'))console.log(JSON.stringify({cycle:cyclicSix(),grid:threeAlternatingIneq()},null,2));
