const result=(()=>{'use strict';let stats={asserts:0,banks:0,bands:0,physicalCandidates:0,selectedEdges:0,activeSubsets:0,centerTests:0,projectionTests:0,feasibleProjections:0,ballSeparations:0,angleChecks:0,queryChecks:0,badWitnesses:0,smallCases:0,largeCases:0,shortenedQueries:0,lowerBanks:0,lowerLabels:0,lowerPairs:0,lowerCrossScale:0,lineBanks:0,lineForcedArcs:0,lineAlternativeChecks:0};function assert(x,msg){stats.asserts++;if(!x)throw Error(msg)}
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},lcm=(a,b)=>a/gcd(a,b)*b,dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),norm=a=>dot(a,a),sub=(a,b)=>a.map((x,i)=>x-b[i]),range=n=>Array.from({length:n},(_,i)=>i);
function det(M){let A=M.map(v=>v.slice()),n=A.length,s=1n,p=1n;if(n===0)return 1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&A[j][i]===0n)j++;if(j===n)return 0n;if(j!==i){[A[i],A[j]]=[A[j],A[i]];s=-s}let q=A[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)A[j][k]=(A[j][k]*q-A[j][i]*A[i][k])/p;for(let j=i+1;j<n;j++)A[j][i]=0n;p=q;}return s*A[n-1][n-1]}
function choose(n,k){let out=[];function f(a,i){if(a.length===k){out.push(a);return}for(let j=i;j<=n-k+a.length;j++)f([...a,j],j+1)}f([],0);return out}
let seed=758391;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function feasible(N,D,V){return V.every(v=>2n*dot(v,N)<=norm(v)*D)}
function verify(U,S,a,b){let V=S.map(i=>U[i]),d=U[0].length,act=[];for(let k=1;k<=Math.min(d,V.length);k++)for(let I of choose(V.length,k)){let A=I.map(i=>V[i]),G=A.map(x=>A.map(y=>dot(x,y))),D=det(G);if(D!==0n){assert(D>0n,'gram positive');act.push({A,G,D});stats.activeSubsets++}}
for(let u of U){assert(!feasible(u.map(x=>b*x),a,V),'bad ball center infeasible');stats.centerTests++;let count=0;for(let {A,G,D} of act){let B=A.map(v=>a*norm(v)-2n*b*dot(v,u)),T=range(A.length).map(j=>det(G.map((v,k)=>v.map((x,l)=>l===j?B[k]:x))));let N=u.map((x,j)=>2n*b*D*x+A.reduce((s,v,k)=>s+T[k]*v[j],0n)),Q=2n*a*D;stats.projectionTests++;if(feasible(N,Q,V)){count++;stats.feasibleProjections++;let v=N.map((x,j)=>a*x-b*Q*u[j]);assert(norm(v)>=b*(b-a)*norm(u)*Q*Q,'all real queries Apollonius ball separation');stats.ballSeparations++}}
assert(count>0,'projection candidate exists')}}

function unit(s,D,k,sign=1n){let L=norm(s),v=s.map(x=>2n*D*x);v.splice(k,0,sign*(D*D-L));return {N:v,D:D*D+L}}
const mul=(v,k)=>v.map(x=>x*k),zero=d=>Array(d).fill(0n);
function gain(e,T,tD,u){return 2n*dot(e.N,u)*tD*T-norm(u)*tD*tD*e.D}
function den(e,T){return e.D*T*T}
let banks=[],lower=[];
for(let d=2;d<=4;d++)for(let k=0;k<4;k++){
let ad=BigInt([4,8,16,32][k]),ab=ad*ad,D=100n*ab,R=D*D+1n,U=[],Band=[];
for(let b=0;b<3;b++){
let scale=4n**BigInt(2*b),V=[],rep=[],S=[];for(let i=0;i<d;i++)for(let sign of [-1n,1n]){let p=zero(d);p[i]=sign*R*scale;S.push(V.length);V.push(p);rep.push(S.at(-1));let z=unit([1n,...zero(d-2)],D,i,sign);V.push(mul(z.N,scale));rep.push(S.at(-1))}
assert(V.every(u=>norm(u)===(R*scale)**2n),'actual radius band sphere');for(let i=0;i<V.length;i++){let q=V[rep[i]],u=V[i],D2=norm(u);assert(16n*ab*(2n*D2-2n*dot(u,q))<=D2,'true angular representatives chord <= sqrt alpha/4');stats.angleChecks++}
verify(V,S,1n,2n*ab);stats.bands++;stats.physicalCandidates+=V.length;stats.selectedEdges+=S.length;Band.push({V,S,rep,rad:R*scale});for(let i=0;i<V.length;i++)U.push({u:V[i],b,i})}
let counts=[0,0],examples=[];for(let h=0;h<18;h++){let e=unit(range(d-1).map(i=>BigInt(h<d*2?(i===0?h%3-1:0):rand(11)-5)),BigInt(h<d*2?20:8),h%d,h%2?1n:-1n);
let lengths=[];for(let j=0;j<3;j++){let r=Band[j].rad;for(let [m,n] of [[1n,2n],[3n,4n],[1n,1n],[3n,2n],[ad*4n,1n],[ab,2n],[ab,1n]])lengths.push([r*m,n])}
for(let [T,tD] of lengths){let M=den(e,T);stats.queryChecks++;for(let {u,b,i} of U){let G=gain(e,T,tD,u);if(G*ab<=M)continue;stats.badWitnesses++;let {V,S,rep}=Band[b],l2=norm(u),v;
if(16n*ab*l2*tD*tD<=T*T){v=V[rep[i]];assert(16n*ab*gain(e,T,tD,v)>3n*M,'small actual gain >3 alpha/16');stats.smallCases++;counts[0]++}
else{let sN=T*T,sD=8n*(ab*l2*tD*tD+T*T),T1=T*(sD-sN),D1=tD*sD;assert(2n*ab*gain(e,T1,D1,u)>den(e,T1),'actual shorter query remains alpha/2 bad');let j=S.find(j=>gain(e,T1,D1,V[j])>0n);assert(j!==undefined,'actual selected improving neighbor at shortened query independently');v=V[j];assert(544n*ab*gain(e,T,tD,v)>M,'large actual gain > alpha/544');stats.shortenedQueries++;stats.largeCases++;counts[1]++}
if(examples.length<8||examples.length<16&&counts[0]===1)examples.push({e:{N:e.N.map(String),D:String(e.D)},T:String(T),tD:String(tD),b,i,v:v.map(String),small:16n*ab*l2*tD*tD<=T*T})}}}
assert(counts[0]>0&&counts[1]>0,'both actual regimes in every bank');stats.banks++;banks.push({d,k,alpha:['1',String(ab)],bands:Band.map(B=>({V:B.V.map(v=>v.map(String)),S:B.S,rep:B.rep})),counts,examples})}
for(let d=2;d<=5;d++)for(let k=0;k<3;k++){let K=BigInt([2,3,4][k]),ad=4n*K,ab=ad*ad,Q=5000n*ab,V=[];function rec(s){if(s.length===d-1){V.push(unit(s,4n*K,d-1));return}for(let i=0n;i<=K;i++)rec([...s,i])}rec([]);
let L=3,rad=[1n,Q,Q*Q];for(let i=0;i<V.length;i++){let a=V[i];assert(norm(a.N)===a.D*a.D,'true rational sphere direction');for(let j=0;j<V.length;j++)if(i!==j){let b=V[j];assert(ab*(2n*a.D*b.D-2n*dot(a.N,b.N))>a.D*b.D,'strict same radius squared chord >alpha');stats.lowerPairs++}for(let j=0;j<L;j++){let R=rad[j],sN=2n*ab-1n,sD=ab; // t=R ab/(2ab-1)
assert((2n*sN*sD-sN*sN)*ab>sD*sD,'genuine designated query bad');
for(let l=0;l<L;l++)if(l!==j){if(l<j){assert(2n*sN*rad[l]*544n*ab<sD*R,'every smaller scale gain <alpha/544')}else assert(sN*rad[l]>2n*sD*R,'every larger scale cannot improve');stats.lowerCrossScale++}stats.lowerLabels++}}
stats.lowerBanks++;lower.push({d,K:String(K),alpha:['1',String(ab)],Q:String(Q),scales:rad.map(String),directions:V.map(v=>({N:v.N.map(String),D:String(v.D)})),required:L*V.length})}

let line=[];for(let n of [8,16,32,64]){let ab=64n,Q=5000n*ab,P=[0n,...range(n-1).map(i=>Q**BigInt(i+1))],sN=2n*ab-1n,sD=ab;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let U=P[j]-P[i];assert(U>0n&&(2n*sN*sD-sN*sN)*ab>sD*sD,'true exact bad forward target');for(let k=0;k<n;k++)if(k!==j&&k!==i){let v=P[k]-P[i],N=2n*sN*sD*U*v-sN*sN*v*v;assert(544n*ab*N<sD*sD*U*U,'every physical forward alternative fails contraction');stats.lineAlternativeChecks++}stats.lineForcedArcs++}stats.lineBanks++;line.push({n,alpha:['1',String(ab)],Q:String(Q),forced:n*(n-1)/2})}
return {stats,banks,lower,line}

})();console.log(JSON.stringify(result));
