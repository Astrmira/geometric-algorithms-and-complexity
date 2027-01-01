// Node.js standalone. Exact integer rational geometry, no dependencies.
const assert = (v,m="assert")=>{if(!v)throw Error(m)};
let seed=0x7485ab39;function rand(m){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;return seed%m}
function det(p,q,r){return p[0]*(q[1]*r[2]-q[2]*r[1])-p[1]*(q[0]*r[2]-q[2]*r[0])+p[2]*(q[0]*r[1]-q[1]*r[0])}
function geom(P){
 let n=P.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
 let den=P[j][0]*P[i][2]-P[i][0]*P[j][2],num=P[j][1]*P[i][2]-P[i][1]*P[j][2];assert(den>0n,"x-order");E.push([i,j,num,den])}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)assert(det(P[i],P[j],P[k])!==0n,"GP");
 E.sort((a,b)=>{let d=a[2]*b[3]-b[2]*a[3];return d<0n?-1:d>0n?1:a[0]-b[0]||a[1]-b[1]});
 let rank=E=>{let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-999));for(let [i,j]of E)for(let h=0;h<=i;h++)if(A[h][i]>=0)A[h][j]=Math.max(A[h][j],A[h][i]+1);return A}
 let U=rank(E),C=rank(E.slice().reverse());return {E,U,C,H:U[0][n-1]+C[0][n-1]};
}
function phase(P,[i,j,m,d]){let b=P.length-1;if(i===0&&j===b)return 5;if(j===b)return 1;if(i===0)return 3;let [x,y,w]=P[i];if(m*(w-x)<-y*d)return 0;if(m*x>y*d)return 4;return 2}
function eye(n){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?1n:0n))}
function mul(A,B){let n=A.length,C=Array.from({length:n},()=>Array(n).fill(0n));for(let i=0;i<n;i++)for(let k=0;k<n;k++)if(A[i][k])for(let j=0;j<n;j++)if(B[k][j])C[i][j]+=A[i][k]*B[k][j];return C}
function mulRight(A,i,j,z){for(let h=0;h<A.length;h++)A[h][j]+=z*A[h][i]}
function product(n,E,z){let A=eye(n);for(let [i,j]of E)mulRight(A,i,j,z);return A}
function equal(A,B){return A.every((r,i)=>r.every((x,j)=>x===B[i][j]))}
function degree(x,B){if(x===0n)return -999;assert(x>0n);let k=0;while(x>=B){x/=B;k++}return k}
function sub(A){return A.slice(1,-1).map(r=>r.slice(1,-1))}
function sum(A){return A.reduce((s,x)=>s+x,0n)}
function block(A,k){return A.map(r=>r[k])}
function replay(P,stats,expected){
 let n=P.length,m=n-2,b=n-1,G=geom(P),E=G.E,Z=1n<<BigInt(n+3);
 let phases=Array.from({length:6},()=>[]);for(let e of E)phases[phase(P,e)].push(e);
 let F=product(n,E,Z),I=product(n,E.slice().reverse(),-Z),V=product(n,E.slice().reverse(),Z),R=sub(product(n,phases[0],Z)),N=sub(product(n,phases[2],Z)),L=sub(product(n,phases[4],Z));
 let Ri=sub(product(n,phases[0].slice().reverse(),-Z)),Ni=sub(product(n,phases[2].slice().reverse(),-Z)),Li=sub(product(n,phases[4].slice().reverse(),-Z));
 assert(equal(F,product(n,phases.flat(),Z)),"phase");assert(equal(mul(F,I),eye(n))&&equal(mul(I,F),eye(n)),"inverse");
 assert(equal(sub(F),mul(mul(R,N),L))&&equal(sub(I),mul(mul(Li,Ni),Ri)),"interior");
 let NR=mul(Ni,Ri),LN=mul(Li,Ni);
 for(let i=0;i<m;i++){
 assert(F[0][i+1]===Z*sum(block(L,i)),"a row");
 assert(F[i+1][b]===Z*sum(R[i]),"b col");
 assert(I[0][i+1]===-Z*sum(block(NR,i)),"inv a row");
 assert(I[i+1][b]===-Z*sum(LN[i]),"inv b col");
 stats.endpointChecks+=4}
 assert(F[0][b]===Z&&I[0][b]===-Z+Z*Z*sum(Ni.map(sum)),"ab");
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){assert(degree(F[i][j],Z)===G.U[i][j]&&degree(V[i][j],Z)===G.C[i][j],"degrees");stats.degreeChecks+=2}
 let countM=phases[2].length,PM=Array.from({length:m},()=>Array(m).fill(0n));
 for(let [i,j]of phases[2])PM[i-1][j-1]=1n;
 if(expected){for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){assert(PM[i][j]===BigInt(expected[i]<expected[j]),"specified poset");stats.posetChecks++}assert(G.H===(countM?4:3),"realization H")}
 // independently check descending-middle paths of two edges from raw exact slopes.
 let bad=0;for(let [i,j,y,x]of phases[2])for(let [k,l,v,u]of phases[2])if(j===k&&y*u>v*x)bad++;
 assert((G.H<=4)===(bad===0),"middle cap characterization");
 if(G.H<=4){let alpha=eye(m);for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)alpha[i][j]=-Z*PM[i][j];assert(equal(alpha,Ni),"linear inverse");
 let zeta=eye(m);for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)zeta[i][j]=PM[i][j];let Mu=sub(product(n,phases[2],-1n));assert(equal(mul(Mu,zeta),eye(m))&&equal(mul(zeta,Mu),eye(m)),"Mobius");
 // independent chain count by DAG recurrence
 let chains=eye(m);for(let i=m-1;i>=0;i--)for(let j=i+1;j<m;j++)if(PM[i][j])for(let k=j;k<m;k++)chains[i][k]+=Z*chains[j][k];
 assert(equal(chains,N),"chain count");stats.incidenceChecks++}
 stats.stock++;stats.nMax=Math.max(stats.nMax,m);stats.middleEdges+=countM;stats.H[G.H]=(stats.H[G.H]||0)+1;
}
function construct(pi){let n=pi.length,M=BigInt(2*n+4),C=BigInt(2*n+1)*M**BigInt(n);return [[0n,0n,1n],...pi.map((k,i)=>{let r=BigInt(i+1),v=M**BigInt(k);return[r,1n,r+C-v]}),[1n,0n,1n]]}
function* perms(n,a=[]){if(a.length===n){yield a;return}for(let i=1;i<=n;i++)if(!a.includes(i))yield*perms(n,[...a,i])}
function stat(){return{stock:0,nMax:0,middleEdges:0,degreeChecks:0,endpointChecks:0,posetChecks:0,incidenceChecks:0,H:{}}}
function arbitrary(n){for(;;){let P=[[0n,0n,BigInt(n+1)],...Array.from({length:n},(_,i)=>[BigInt(i+1),BigInt(1+rand(50000)),BigInt(n+1)]),[BigInt(n+1),0n,BigInt(n+1)]],ok=true;outer:for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++)if(!det(P[i],P[j],P[k])){ok=false;break outer}if(ok)return P}}
function run(mode){let mx=mode==="small"?5:7, cnt=mode==="small"?100:1800,S=stat(),A=stat(),permCount={};for(let n=1;n<=mx;n++){let before=S.stock;for(let p of perms(n))replay(construct(p),S,p);permCount[n]=S.stock-before}
for(let i=0;i<cnt;i++)replay(arbitrary(1+rand(mode==="small"?8:15)),A);
let Q=construct([1,3,2,4]);let r=geom(Q);let b4pairs=[];for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j){assert(((1<<i)&((15)^(1<<j)))===(1<<i));b4pairs.push([i,j])}return{mode,permCount,realizations:S,arbitrary:A,diamond:{H:r.H,homogeneous:Q.map(p=>p.map(String)),B4CrossComparabilities:b4pairs.length}}
}

function ranksAll(P){let n=P.length,E=geom(P).E,run=E=>{let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-999));for(let [i,j]of E)for(let h=0;h<=i;h++)if(A[h][i]>=0)A[h][j]=Math.max(A[h][j],A[h][i]+1);return A};let U=run(E),C=run(E.slice().reverse());return{U,C,H:U.map((r,i)=>r.map((x,j)=>x+C[i][j])),E}}
function pinned(R,t){let n=t.length+2,d=Array(n).fill(-99999);d[0]=0;for(let j=1;j<n;j++)for(let i=0;i<j;i++)d[j]=Math.max(d[j],d[i]+R.H[i][j]-1-(i?t[i-1]:0));return d[n-1]-1}
function part(P,R){let n=P.length-2,inc=Array(n+1).fill(false),out=inc.slice();for(let e of R.E)if(phase(P,e)===2){out[e[0]]=true;inc[e[1]]=true}
 let S=[],T=[],I=[],mid=[];for(let i=1;i<=n;i++)if(inc[i]&&out[i])mid.push(i);else if(inc[i])T.push(i);else if(out[i])S.push(i);else I.push(i);return{S,T,I,mid}}
function testPart(P,stats,num=5){let R=ranksAll(P),n=P.length-2,X=part(P,R);if(X.mid.length||X.I.length||!X.S.length)return false;
 assert(R.H[0][n+1]===4);
 let M={};for(let [name,G]of Object.entries({S:X.S,T:X.T})){let Q=ranksAll([P[0],...G.map(i=>P[i]),P[n+1]]),h=G.map((i,j)=>Q.H[0][j+1]+Q.H[j+1][G.length+1]-4);for(let j=0;j<G.length;j++){let i=G[j];if(name==="S")assert(R.C[i][n+1]>=Q.C[j+1][G.length+1]+1);else assert(R.C[0][i]>=Q.C[0][j+1]+1);stats.rankExtraChecks++}
 let top=Math.max(...h);assert(h.reduce((s,x)=>s+(1n<<BigInt(top-x)),0n)<=1n<<BigInt(top),"group Kraft");for(let j=0;j<G.length;j++)M[G[j]]=h[j]}
 for(let k=0;k<num;k++){let t=Array(n).fill(2*n+4);for(let h=0;h<600*n;h++){let i=rand(n);if(t[i]>1){t[i]--;if(pinned(R,t)>2)t[i]++}}
 assert(pinned(R,t)===2);let top=Math.max(...t),mass=t.reduce((s,x)=>s+(1n<<BigInt(top-x)),0n);assert(mass<=1n<<BigInt(top+1));for(let i=1;i<=n;i++)assert(t[i-1]>=M[i]);stats.feeControls++;if(mass===1n<<BigInt(top+1)){stats.equal++;if(!stats.example)stats.example={P:P.map(p=>p.map(String)),t,X}}}
 stats.stock++;stats.nMax=Math.max(stats.nMax,n);let phaseSet=new Set(R.E.map(e=>phase(P,e)));if(phaseSet.has(0)&&phaseSet.has(4))stats.bothOuter++;
 return true;
}
function runHeight(mode){let S={stock:0,nMax:0,rankExtraChecks:0,feeControls:0,equal:0,bothOuter:0,example:null},A={...S},mx=mode==="small"?5:7,ctr=mode==="small"?100:900;
 for(let n=2;n<=mx;n++)for(let pi of perms(n))testPart(construct(pi),S,mode==="small"?1:3);
 let trials=0;while(A.stock<ctr){let n=2+rand(mode==="small"?6:13);testPart(arbitrary(n),A,mode==="small"?2:4);trials++}
 return{mode,constructed:S,arbitrary:A,trials}}

function layers(P,R){let n=P.length-2,M=Array.from({length:n+1},()=>Array(n+1).fill(false));for(let e of R.E)if(phase(P,e)===2)M[e[0]][e[1]]=true;
 let rank=Array(n+1).fill(0),G=[];for(let i=1;i<=n;i++){rank[i]=Math.max(0,...Array.from({length:i-1},(_,j)=>M[j+1][i]?rank[j+1]+1:0));(G[rank[i]]??=[]).push(i)}
 for(let i=1;i<=n;i++)for(let j=i+1;j<=n;j++)if(rank[i]>rank[j]||M[i][j]!== (rank[i]<rank[j]))return null;return G}
function constructLayers(counts){let n=counts.reduce((s,x)=>s+x,0),k=counts.length,M=BigInt(10*n+20),C=BigInt(100*n*n+100)*M**BigInt(k+1),R=C*C;
 for(;;){let P=[[0n,0n,1n]];for(let p=0;p<k;p++){let rr=BigInt(p+1)*R,base=M**BigInt(p+1),v=base*BigInt(n+1);for(let h=0;h<counts[p];h++){if(h){rr+=rand(2)?BigInt(1+rand(999)):R/BigInt(10*n)+R*BigInt(rand(1000))/BigInt(10000*n);v-=base*BigInt(1+rand(3))/BigInt(5*n);}
 let s=C-v;P.push([rr,1n,rr+s])}}
 P.push([1n,0n,1n]);P.sort((a,b)=>{let d=a[0]*b[2]-b[0]*a[2];return d<0n?-1:d>0n?1:0});let ok=true;outer:for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){if(P[i][0]*P[j][2]===P[j][0]*P[i][2]){ok=false;break outer}for(let h=j+1;h<P.length;h++)if(!det(P[i],P[j],P[h])){ok=false;break outer}}if(ok)return P}
}
function testLayers(P,S,feeTrials){let R=ranksAll(P),G=layers(P,R),n=P.length-2;if(!G||G.length<2||R.H[0][n+1]!==4)return false;let a0=[],b0=[],hs=[],local=[];
 for(let p=0;p<G.length;p++){let Q=ranksAll([P[0],...G[p].map(i=>P[i]),P[n+1]]);local.push(Q);let h=[];for(let j=0;j<G[p].length;j++){let i=G[p][j];a0[i]=Q.H[0][j+1]-2;b0[i]=Q.H[j+1][G[p].length+1]-2;h.push(a0[i]+b0[i]);assert(R.H[0][i]-2>=a0[i]+(p>0?1:0));assert(R.H[i][n+1]-2>=b0[i]+(p+1<G.length?1:0));S.localRankChecks+=2}
 let top=Math.max(...h);assert(h.reduce((s,x)=>s+(1n<<BigInt(top-x)),0n)<=1n<<BigInt(top))}
 for(let p=0;p<G.length;p++)for(let q=p+1;q<G.length;q++)for(let i of G[p])for(let j of G[q]){assert(R.H[i][j]>=b0[i]+a0[j]+q-p+1,"cross H");S.crossChecks++}
 for(let tr=0;tr<feeTrials;tr++){let t=Array(n).fill(2*n+4);for(let h=0;h<200*n;h++){let i=rand(n);if(t[i]>1){t[i]--;if(pinned(R,t)>2)t[i]++}}
 let d=Array(n+2).fill(-99999);d[0]=0;for(let j=1;j<n+2;j++)for(let i=0;i<j;i++)d[j]=Math.max(d[j],d[i]+R.H[i][j]-1-(i?t[i-1]:0));assert(d[n+1]===3);let A=d.slice(1,-1).map(x=>x-1),B=t.map((x,i)=>x-A[i]+1);
 let ap=G.map(X=>Math.min(...X.map(i=>A[i-1]-a0[i]))),bp=G.map(X=>Math.min(...X.map(i=>B[i-1]-b0[i])));let k=G.length;for(let p=0;p<k;p++){assert(ap[p]>=(p>0?1:0)&&bp[p]>=(p+1<k?1:0));for(let q=p+1;q<k;q++){assert(bp[p]+ap[q]>=q-p+1);S.residualChecks++}}
 let aa=ap.map((x,p)=>x-(p>0?1:0)),bb=bp.map((x,p)=>x-(p+1<k?1:0));let lo=Math.max(0,...aa.map((x,p)=>2*p-2*x-1)),hi=Math.min(2*(k-1),...bb.map((x,p)=>2*p+2*x+1));assert(lo<=hi,"center");
 let tt=ap.map((x,p)=>x+bp[p]-1),top=Math.max(...tt,...t),mass=t.reduce((s,x)=>s+(1n<<BigInt(top-x)),0n),bound=tt.reduce((s,x)=>s+(1n<<BigInt(top-x)),0n);assert(mass<=bound&&bound<=1n<<BigInt(top+1),"mass");S.feeControls++;if(mass===1n<<BigInt(top+1)){S.equal++;if(!S.example||k>S.example.k)S.example={k,P:P.map(v=>v.map(String)),t,G,ap,bp}}}
 S.stock++;S.nMax=Math.max(S.nMax,n);S.kMax=Math.max(S.kMax,G.length);S.hist[G.length]=(S.hist[G.length]||0)+1;let ph=new Set(R.E.map(e=>phase(P,e)));if(ph.has(0)&&ph.has(4))S.bothOuter++;return true
}
function statLayer(){return {stock:0,nMax:0,kMax:0,localRankChecks:0,crossChecks:0,residualChecks:0,feeControls:0,equal:0,bothOuter:0,hist:{},example:null}}
function runOrdinal(mode){let S=statLayer(),A=statLayer(),max=mode==="small"?60:260,ct=mode==="small"?60:450;for(let j=0;j<max;j++){let k=2+rand(mode==="small"?4:6),counts=Array.from({length:k},()=>1+rand(mode==="small"?4:4)),P=constructLayers(counts);assert(testLayers(P,S,mode==="small"?1:2),"constructed")}
 let trials=0;while(A.stock<ct){let P=arbitrary(2+rand(mode==="small"?8:13));testLayers(P,A,mode==="small"?1:3);trials++}
 return{mode,constructed:S,arbitrary:A,trials}}

function inner(P,i,j){let p=P[i],c=P[j];return p[0]*c[1]>c[0]*p[1]&&(p[2]-p[0])*c[1]>(c[2]-c[0])*p[1]}
function insertInner(P,left,right){let ln=P[left][0]*P[right][2]+P[right][0]*P[left][2],ld=2n*P[left][2]*P[right][2],D=1n;
 for(let i=1;i<P.length-1;i++){let p=P[i];D+=p[0]+p[2]}
 for(;;D++){let x=[ln*D,1n,ld*D],ok=true;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(det(P[i],P[j],x)===0n)ok=false;if(ok)return [...P.slice(0,right),x,...P.slice(right)]}}
function pure(m){return construct(Array.from({length:m},(_,i)=>i+1))}
function innerExample(m,kind,l){if(kind==="one"){let C=pure(m),P=insertInner(C,l+1,l+2);return{P,C:Array.from({length:m},(_,i)=>i+1+(i>l?1:0)),I:[l+2]}}else{let C=pure(m),Q=insertInner(C,0,1),P=insertInner(Q,Q.length-2,Q.length-1);return{P,C:Array.from({length:m},(_,i)=>i+2),I:[1,m+2]}}}
function innerCheck(P,C,I,S,fees){let R=ranksAll(P),n=P.length-2,kind=I.some(p=>p<C[0])&&I.some(p=>p>C.at(-1))?2:1;assert(R.H[0][n+1]===4);for(let p of I)for(let c of C){assert(inner(P,p,c),"inner");S.innerChecks++}
 for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++){let c=C[i],d=C[j],e=R.E.find(x=>x[0]===c&&x[1]===d);assert(phase(P,e)===2,"chain M");assert(R.H[c][d]>=j-i+1);S.chainChecks++}
 for(let i=0;i<C.length;i++){let c=C[i];let a=R.H[0][c]-2-(i>0?1:0),b=R.H[c][n+1]-2-(i+1<C.length?1:0);if(I.some(p=>p<c))assert(a>=1,"A witness");if(I.some(p=>p>c))assert(b>=1,"B witness");S.rankChecks++}
 for(let t of fees){assert(pinned(R,t)===2);let top=Math.max(2,...t),mass=C.reduce((s,i)=>s+(1n<<BigInt(top-t[i-1])),0n),limit=kind===2?3n<<BigInt(top-2):3n<<BigInt(top-1);assert(mass<=limit,"chain capacity");S.fees++;if(mass===limit){S.equal[kind]++;if(!S.example[kind])S.example[kind]={P:P.map(p=>p.map(String)),C,I,t,massNum:String(mass),massDen:String(1n<<BigInt(top))}}}
 S.stock++;S.kind[kind]++;S.nMax=Math.max(S.nMax,n);S.chainMax=Math.max(S.chainMax,C.length)
}
function greedy(P,num){let n=P.length-2,R=ranksAll(P),T=[];for(let j=0;j<num;j++){let t=Array(n).fill(2*n+4);for(let h=0;h<180*n;h++){let i=rand(n);if(t[i]>1){t[i]--;if(pinned(R,t)>2)t[i]++}}T.push(t)}return T}
function statInner(){return{stock:0,nMax:0,chainMax:0,innerChecks:0,chainChecks:0,rankChecks:0,fees:0,kind:{1:0,2:0},equal:{1:0,2:0},example:{}}}
function extract(P,R,witness){let n=P.length-2,eligible=Array.from({length:n},(_,i)=>i+1).filter(i=>!witness.includes(i)&&witness.every(p=>inner(P,p,i))),M=Array.from({length:n+1},()=>Array(n+1).fill(false));for(let e of R.E)if(phase(P,e)===2)M[e[0]][e[1]]=true;
 let chains=new Map;for(let i of eligible){let c=[];for(let j of eligible)if(j<i&&M[j][i]&&chains.get(j).length>c.length)c=chains.get(j);chains.set(i,[...c,i])}let best=[];for(let c of chains.values())if(c.length>best.length)best=c;return best}
function runInner(mode){let S=statInner(),A=statInner(),q=mode==="small"?60:300;
 {let X=innerExample(4,"one",1),t=Array(5).fill(20);[1,2,2,1].forEach((v,i)=>t[X.C[i]-1]=v);innerCheck(X.P,X.C,X.I,S,[t])}
 {let X=innerExample(4,"two",0),t=Array(6).fill(20);[2,3,3,2].forEach((v,i)=>t[X.C[i]-1]=v);innerCheck(X.P,X.C,X.I,S,[t])}
 for(let j=0;j<q;j++){let m=2+rand(mode==="small"?6:18),kind=j%2?"one":"two",l=rand(m+1)-1,X=innerExample(m,kind,l);innerCheck(X.P,X.C,X.I,S,greedy(X.P,mode==="small"?1:2))}
 let trials=0;while(A.stock<(mode==="small"?50:350)){trials++;let P=arbitrary(3+rand(mode==="small"?7:13)),R=ranksAll(P);if(R.H[0][P.length-1]!==4)continue;let n=P.length-2,p=1+rand(n),I=[p],C=extract(P,R,I);if(C.length<2)continue;for(let q=1;q<=n;q++)if(q!==p&&((p<C[0]&&q>C.at(-1))||(q<C[0]&&p>C.at(-1)))&&C.every(c=>inner(P,q,c))){I.push(q);break}innerCheck(P,C,I,A,greedy(P,mode==="small"?1:3))}
 return{mode,constructed:S,arbitrary:A,trials}}

function testOrdinalInner(P,pos,S,num){let R=ranksAll(P),n=P.length-2,Q=P.filter((_,i)=>i!==pos),O=layers(Q,ranksAll(Q));if(!O||O.length<2||R.H[0][n+1]!==4)return false;let G=O.map(X=>X.map(i=>i>=pos?i+1:i));for(let X of G)for(let i of X)if(!inner(P,pos,i))return false;
 let a0=[],b0=[],hP=[],hAug=[];for(let r=0;r<G.length;r++){let X=G[r],old=[P[0],...X.map(i=>P[i]),P[n+1]],oldR=ranksAll(old),order=[...X,pos].sort((a,b)=>a-b),augR=ranksAll([P[0],...order.map(i=>P[i]),P[n+1]]),z=order.indexOf(pos)+1;hP[r]=augR.H[0][z]+augR.H[z][order.length+1]-4;let hs=[];
 for(let j=0;j<X.length;j++){let i=X[j],k=order.indexOf(i)+1;a0[i]=oldR.H[0][j+1]-2;b0[i]=oldR.H[j+1][X.length+1]-2;
 assert(augR.C[0][k]===oldR.C[0][j+1]&&augR.C[k][order.length+1]===oldR.C[j+1][X.length+1],"cap unchanged");
 hAug[i]=augR.H[0][k]+augR.H[k][order.length+1]-4;assert(R.H[0][i]-2>=augR.H[0][k]-2+(r>0?1:0));assert(R.H[i][n+1]-2>=augR.H[k][order.length+1]-2+(r+1<G.length?1:0));hs.push(hAug[i]);S.oldRankChecks+=4
 }
 let top=Math.max(hP[r],...hs);assert(hs.reduce((s,h)=>s+(1n<<BigInt(top-h)),0n)+(1n<<BigInt(top-hP[r]))<=1n<<BigInt(top),"augKraft");
 assert(R.H[0][pos]+R.H[pos][n+1]-4>=hP[r]+(r>0&&r+1<G.length?1:0),"p extension");S.pRankChecks++}
 for(let t of greedy(P,num)){let d=Array(n+2).fill(-99999);d[0]=0;for(let j=1;j<n+2;j++)for(let i=0;i<j;i++)d[j]=Math.max(d[j],d[i]+R.H[i][j]-1-(i?t[i-1]:0));assert(d[n+1]===3);let A=d.slice(1,-1).map(x=>x-1),B=t.map((x,i)=>x-A[i]+1),ap=G.map(X=>Math.min(...X.map(i=>A[i-1]-a0[i]))),bp=G.map(X=>Math.min(...X.map(i=>B[i-1]-b0[i]))),k=G.length;
 for(let p=0;p<k;p++){assert(ap[p]>=(p>0?1:0)&&bp[p]>=(p+1<k?1:0));for(let q=p+1;q<k;q++)assert(bp[p]+ap[q]>=q-p+1)}
 let aa=ap.map((x,p)=>x-(p>0?1:0)),bb=bp.map((x,p)=>x-(p+1<k?1:0)),lo=Math.max(0,...aa.map((x,p)=>2*p-2*x-1)),hi=Math.min(2*(k-1),...bb.map((x,p)=>2*p+2*x+1));assert(lo<=hi);let top=Math.max(...t,...hP.map(x=>x+1),R.H[0][pos]+R.H[pos][n+1]-4),mass=t.reduce((s,x)=>s+(1n<<BigInt(top-x)),0n),mp=1n<<BigInt(top-t[pos-1]),old=mass-mp;
 if(lo%2===0){assert(old<=3n<<BigInt(top-1),"generic lattice");S.generic++}else{let h=(lo-1)/2,L=0n;for(let r of [h,h+1]){let end=r===0||r===k-1,w=1n<<BigInt(top-(end?0:1)),loss=w>>BigInt(hP[r]);assert(G[r].reduce((s,i)=>s+(1n<<BigInt(top-t[i-1])),0n)<=w-loss,"central loss");L+=loss;S.lossChecks++}assert(L>=mp);assert(old<= (1n<<BigInt(top+1))-L);S.half++}
 assert(mass<=1n<<BigInt(top+1));S.fees++;let val=Number(mass)/2**top;if(val>S.maxMass){S.maxMass=val;S.example={P:P.map(p=>p.map(String)),pos,G,t,ap,bp,hP}}
 if(mass===1n<<BigInt(top+1))S.equal++;
 }S.stock++;S.nMax=Math.max(S.nMax,n);S.kMax=Math.max(S.kMax,G.length);return true
}
function statOrdInner(){return{stock:0,nMax:0,kMax:0,oldRankChecks:0,pRankChecks:0,lossChecks:0,fees:0,generic:0,half:0,equal:0,maxMass:0,example:null}}
function runOrdinalInner(mode){let S=statOrdInner(),A=statOrdInner(),ct=mode==="small"?45:220;for(let j=0;j<ct;j++){let levels=2+rand(mode==="small"?4:6),counts=Array.from({length:levels},()=>1+rand(mode==="small"?3:4)),Q=constructLayers(counts),pos=1+rand(Q.length-1),P=insertInner(Q,pos-1,pos);assert(testOrdinalInner(P,pos,S,mode==="small"?1:3),"construct")}
 let trials=0;while(A.stock<(mode==="small"?40:200)){let P=arbitrary(3+rand(mode==="small"?6:10));trials++;for(let pos=1;pos<P.length-1;pos++)if(testOrdinalInner(P,pos,A,mode==="small"?1:2))break}
 return{mode,constructed:S,arbitrary:A,trials}}

function equalityFees(P){for(let i=0;i<35;i++){let t=greedy(P,1)[0];if(t.reduce((s,x)=>s+2**(-x),0)===2)return t}return null}
function insertOuter(P,pos){let a=P[pos-1],b=P[pos],x=a[0]*b[2]+b[0]*a[2],z=2n*a[2]*b[2],Y=1n;for(let i=1;i<P.length-1;i++){let q=P[i];Y+=x*q[1]/q[0]+(z-x)*q[1]/(q[2]-q[0])+1n}
 for(;;Y++){let p=[x,Y,z],ok=true;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(!det(P[i],P[j],p))ok=false;if(ok)return[...P.slice(0,pos),p,...P.slice(pos)]}}
function oldPot(P,t){let R=ranksAll(P),n=t.length,d=Array(n+2).fill(-99999);d[0]=0;for(let j=1;j<n+2;j++)for(let i=0;i<j;i++)d[j]=Math.max(d[j],d[i]+R.H[i][j]-1-(i?t[i-1]:0));assert(d[n+1]===3);let A=d.slice(1,-1).map(x=>x-1),B=t.map((x,i)=>x-A[i]+1);return {R,A,B}}
function checkOuter(P,t,S){let n=P.length-2,G=layers(P,ranksAll(P));if(!G||G.length<2||pinned(ranksAll(P),t)!==2||t.reduce((s,x)=>s+2**(-x),0)!==2)return false;let {R,A,B}=oldPot(P,t),ranks=[],alpha=[],beta=[];
 for(let r=0;r<G.length;r++){let Q=ranksAll([P[0],...G[r].map(i=>P[i]),P[n+1]]);ranks.push(Q);let hs=[];for(let j=0;j<G[r].length;j++){let i=G[r][j];alpha[i]=Q.H[0][j+1]-2;beta[i]=Q.H[j+1][G[r].length+1]-2;hs.push(alpha[i]+beta[i])}
 let top=Math.max(...hs);assert(hs.reduce((s,h)=>s+(1n<<BigInt(top-h)),0n)===1n<<BigInt(top),"old local equality")}
 for(let i of G[0])assert(A[i-1]===alpha[i]);for(let j of G.at(-1))assert(B[j-1]===beta[j]);
 for(let pos=1;pos<=n+1;pos++){let P2=insertOuter(P,pos),Q=ranksAll(P2),ti=t.slice();ti.splice(pos-1,0,100000);assert(pinned(Q,ti)===3,"old paid rise");let O=i=>i+(i>=pos?1:0);for(let i=1;i<=n;i++)assert(inner(P2,O(i),pos),"p outer");
 let firstGains=[],lastGains=[];for(let r of [0,G.length-1]){let X=G[r],order=[...X.map(O),pos].sort((a,b)=>a-b),loc=ranksAll([P2[0],...order.map(i=>P2[i]),P2[n+2]]),old=ranks[r],g=[];
 for(let j=0;j<X.length;j++){let i=X[j],v=order.indexOf(O(i))+1;assert(loc.U[0][v]===old.U[0][j+1]&&loc.U[v][order.length+1]===old.U[j+1][X.length+1],"cup unchanged");let a=loc.C[0][v]-old.C[0][j+1],b=loc.C[v][order.length+1]-old.C[j+1][X.length+1];assert(a>=0&&b>=0&&a<=1&&b<=1);if(a||b)g.push({i,a,b});S.rankChecks+=2}
 assert(g.length,"cap gain");if(r===0)firstGains=g;else lastGains=g}
 if(firstGains.some(g=>g.a)){let i=firstGains.find(g=>g.a).i;assert(Q.H[0][O(i)]-2>A[i-1]);S.anchorFirst++}
 else if(lastGains.some(g=>g.b)){let j=lastGains.find(g=>g.b).i;assert(Q.H[O(j)][n+2]-2>B[j-1]);S.anchorLast++}
 else {let i=firstGains.find(g=>g.b).i,j=lastGains.find(g=>g.a).i;assert(O(i)<pos&&pos<O(j));let bound=beta[i]+alpha[j]+G.length;assert(B[i-1]+A[j-1]===bound&&R.H[i][j]===bound);assert(Q.H[O(i)][O(j)]>=bound+1);S.crossGain++}
 S.insertions++;if(pos===1||pos===n+1)S.extreme++;else if(pos-1<G[0].at(-1))S.insideFirst++;else if(pos-1>=G.at(-1)[0])S.insideLast++;
 }S.stock++;S.nMax=Math.max(S.nMax,n);S.kMax=Math.max(S.kMax,G.length);return true}
function statOuter(){return {stock:0,nMax:0,kMax:0,insertions:0,rankChecks:0,anchorFirst:0,anchorLast:0,crossGain:0,extreme:0,insideFirst:0,insideLast:0}}
function runOuter(mode){let S=statOuter(),A=statOuter(),ct=mode==="small"?35:180,tries=0;while(S.stock<ct){tries++;let k=2+rand(mode==="small"?3:6),counts=Array.from({length:k},()=>1+rand(mode==="small"?3:4)),P=constructLayers(counts),t=equalityFees(P);if(t)assert(checkOuter(P,t,S))}
 let trials=0;while(A.stock<(mode==="small"?20:100)){let P=arbitrary(3+rand(mode==="small"?6:9)),R=ranksAll(P);trials++;let G=layers(P,R);if(!G||G.length<2||R.H[0][P.length-1]!==4)continue;let t=equalityFees(P);if(t)checkOuter(P,t,A)}
 return{mode,constructed:S,arbitrary:A,tries,trials}}

function choose(n,k){if(k<0||k>n)return 0n;let v=1n;for(let j=1;j<=k;j++)v=v*BigInt(n-j+1)/BigInt(j);return v}
function intArea(p,q,r){return(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0])}
function iBounds(P){let X=P.map(p=>p[0]),Y=P.map(p=>p[1]),mn=A=>A.reduce((a,b)=>a<b?a:b),mx=A=>A.reduce((a,b)=>a>b?a:b);return{x0:mn(X),x1:mx(X),y0:mn(Y),y1:mx(Y)}}
function iRanks(P){return ranksAll(P.map(p=>[...p,1n]))}
function joinHigh(A,B){let X=iBounds(A),Y=iBounds(B),dx=X.x1+1n-Y.x0,w=Y.x1+dx-X.x0,h=(X.y1-X.y0>Y.y1-Y.y0?X.y1-X.y0:Y.y1-Y.y0),dy=X.y1-Y.y0+(h+1n)*w;return[...A,...B.map(([x,y])=>[x+dx,y+dy])]}
function classical(u,v){if(!u||!v)return[[0n,0n]];return joinHigh(classical(u-1,v),classical(u,v-1))}
function place(centers,groups,high){let Cb=iBounds(centers),s=1n+Cb.y1-Cb.y0,sg=high?1n:-1n,C=centers.map(([x,y])=>[x,y+sg*s*x]),B=groups.map(U=>{let b=iBounds(U),h=1n+b.y1-b.y0;return U.map(([x,y])=>[x,y-sg*h*x])}),max=A=>A.reduce((a,b)=>a>b?a:b),abs=x=>x<0n?-x:x,M=max(B.flat().flat().map(abs)),L=max(C.flat().map(abs)),scale=64n*(M+L+1n)**2n,ids=[],Q=[];for(let i=0;i<C.length;i++)for(let p of B[i]){Q.push([scale*C[i][0]+p[0],scale*C[i][1]+p[1]]);ids.push(i)}
 return{Q,ids,centers:C,B}}
function maxima(P){let R=iRanks(P),U=0,H=P.length?1:0;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){U=Math.max(U,R.U[i][j]);H=Math.max(H,R.H[i][j])}return{U:U+1,H,R}}
function checkGP(P){for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){assert(P[i][0]<P[j][0]);for(let k=j+1;k<P.length;k++)assert(intArea(P[i],P[j],P[k])!==0n,"GP")}}
function bankETV(n,r){let C=[],B=[],N=0n;for(let j=0;j<=r-2;j++){C.push([BigInt(j),BigInt(j*j)]);let P=classical(j,n-2-j);assert(BigInt(P.length)===choose(n-2,j));N+=BigInt(P.length);B.push(P)}
 let Q=place(C,B,true).Q;assert(BigInt(Q.length)===N);return{Q,N}}
function testETV(P,r,s,S){let R=ranksAll(P),m=P.length-2;assert(R.H[0][m+1]<=4);for(let i=1;i<=m;i++){assert(R.H[0][i]<=r+2&&R.H[i][m+1]<=s+2);for(let j=i+1;j<=m;j++)assert(R.H[i][j]<=r+s)}
 if(Math.min(r,s)<=2){assert(BigInt(m)<=choose(r+s,r),"low coord binomial");S.low++}
 if(r===0||s===0||Math.min(r,s)<2)return;
 if(r>s){P=P.map(p=>[p[2]-p[0],p[1],p[0]+(p[2]-p[0])]).reverse();[r,s]=[s,r]}
 let n=r+s+1,M=0n;for(let j=0;j<=r-2;j++)M+=choose(n-2,j);if(M>200n)return;
 // a to infinity, b=(0,0), finite old A view, exact integer common scale
 let V=P.slice(1).map(p=>[p[1],p[2]-p[0],p[0]]),D=V.reduce((s,p)=>s*p[2],1n),
 X=V.map(([x,y,z])=>[x*D/z,y*D/z]).sort((a,b)=>a[0]<b[0]?-1:1);checkGP(X);assert(X[0][0]===0n&&X[0][1]===0n);
 let W=maxima(X);assert(W.U<=r+1&&W.H<=n-1,"finite stock ETV caps");assert(Math.max(...W.R.U[0])<=2,"b cup");
 let {Q:bank,N}=bankETV(n,r);checkGP(bank);let Vb=maxima(bank);assert(Vb.U<=r-1&&Vb.H<=n-1&&N===M,"bank caps");
 let old=X.map(p=>[[0n,0n]]);old[0]=bank;let Y=place(X,old,true).Q;checkGP(Y);let Wy=maxima(Y);assert(Wy.U<=r+1&&Wy.H<=n-1,"enlarged ETV hypotheses");assert(BigInt(Y.length)===BigInt(m)+M);
 let upper=0n;for(let j=0;j<=r;j++)upper+=choose(n-2,j);assert(upper-M===choose(r+s,r),"subtract");
 S.augment++;S.bankPoints+=bank.length;S.enlargedPoints+=Y.length;S.nMax=Math.max(S.nMax,n);S.bankMax=Math.max(S.bankMax,bank.length);if(r===2)assert(BigInt(Y.length)<=upper,"Baek");else S.conditional++;
}
function runConstETV(mode){let S={stocks:0,uniformLow:0,layerCount:0,low:0,augment:0,conditional:0,bankPoints:0,enlargedPoints:0,nMax:0,bankMax:0},ct=mode==="small"?80:500,trials=0;while(S.stocks<ct){trials++;let m=3+rand(mode==="small"?7:15),P=trials%2?arbitrary(m):construct([...Array(m)].map((_,i)=>i+1).sort(()=>rand(3)-1)),R=ranksAll(P);if(R.H[0][m+1]>4)continue;let T=1;while(pinned(R,Array(m).fill(T))>2)T++;let d=Array(m+2).fill(-99999);d[0]=0;for(let j=1;j<m+2;j++)for(let i=0;i<j;i++)d[j]=Math.max(d[j],d[i]+R.H[i][j]-1-(i?T:0));let A=d.slice(1,-1).map(x=>x-1);for(let r=0;r<=T+1;r++){let X=P.filter((p,i)=>i===0||i===m+1||A[i-1]===r);if(X.length<=2)continue;testETV(X,r,T+1-r,S);S.layerCount++}if(T<=4){assert(m<=2**(T+1));S.uniformLow++}S.stocks++}
 // also full selected stocks with deliberately chosen constant feasible budgets, feed r,s>=3 bridge
 for(let i=0;i<(mode==="small"?12:60);i++){let k=2+rand(mode==="small"?4:7),m=2+rand(mode==="small"?3:6),P=construct([...Array(m)].map((_,j)=>j+1).sort(()=>rand(3)-1)),R=ranksAll(P),a=Math.max(3,...Array.from({length:m},(_,j)=>R.H[0][j+1]-2)),b=Math.max(3,...Array.from({length:m},(_,j)=>R.H[j+1][m+1]-2));while(a+b<Math.max(0,...R.H.flat()))b++;testETV(P,a,b,S)}
 return{mode,...S,trials}}
if(typeof process!=="undefined")console.log(JSON.stringify(runConstETV(process.argv[2]||"default"),null,2));
