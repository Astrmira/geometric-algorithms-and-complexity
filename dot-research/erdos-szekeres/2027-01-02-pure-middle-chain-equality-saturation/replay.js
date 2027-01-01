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

function convexChain(n){let r=1n,v=1n,sl=0n,A=[];for(let i=0;i<n;i++){let dr=BigInt(1+rand(100));r+=dr;sl+=BigInt(1+rand(100));v+=sl*dr;A.push([r,v])}let C=3n*v+1n;return[[0n,0n,1n],...A.map(([x,y])=>[x,1n,x+C-y]),[1n,0n,1n]]}
function eqFees(m,h){return Array.from({length:m},(_,i)=>(i>0?1:0)+(i<m-1?1:0)-1+Math.max(0,i-h-1,h-i))}
function insertSat(P,mode){let n=P.length-2,p;if(mode===0){let j=rand(n+1),a=P[j],b=P[j+1],x=a[0]*b[2]+b[0]*a[2],z=2n*a[2]*b[2];p=[x,-1n,z]}else if(mode===1){let mx=0n,ms=0n;for(let i=1;i<=n;i++){let r=P[i][0]/P[i][1],s=(P[i][2]-P[i][0])/P[i][1];if(r>mx)mx=r;if(s>ms)ms=s}
 let D=10007n,r=1n+mx*D*BigInt(1+rand(1400))/1000n,s=1n+ms*D*BigInt(1+rand(1400))/1000n;p=[r,D,r+s]}else{let j=rand(n+1),a=P[j],b=P[j+1],x=a[0]*b[2]+b[0]*a[2],z=2n*a[2]*b[2],q=P[1+rand(n)],D=BigInt(1+rand(50))*q[2],y=BigInt(1+rand(200))*q[1]*z;p=[x*D,y,z*D]}
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(!det(P[i],P[j],p))return null;let pos=0;while(pos<P.length&&P[pos][0]*p[2]<p[0]*P[pos][2])pos++;if(pos<P.length&&P[pos][0]*p[2]===p[0]*P[pos][2])return null;assert(pos>0&&pos<P.length);return{P:[...P.slice(0,pos),p,...P.slice(pos)],pos}}
function checkBranch(P,pos,h,S){let R=ranksAll(P),m=P.length-3,n=P.length-1;let branch;
 if(R.H[0][n]>=5)branch="empty";
 else if(pos===1){assert(R.H[0][2]>2);branch="leftExtreme"}else if(pos===n-1){assert(R.H[n-2][n]>2);branch="rightExtreme"}else{
 let k=pos-2;if(k>h){S.mirror++;return checkBranch(P.map(p=>[p[2]-p[0],p[1],p[2]]).reverse(),n-pos,m-h-2,S)}
 let O=Array.from({length:m},(_,i)=>i+1+(i+1>=pos?1:0)),c=O[k],d=O[k+1],M=(i,j)=>phase(P,R.E.find(e=>e[0]===i&&e[1]===j))===2;
 let cw=M(c,pos),dw=M(pos,d);if(cw&&dw){assert(R.H[O[0]][O[m-1]]>m);branch="allM"}else{let ref=cw?d:c,inn=inner(P,pos,ref);
 if(inn){if(!dw){if(k<h){assert(R.H[0][d]>3);branch="innerLeftSingleton"}else{assert(R.H[c][d]>2);branch="innerCut"}}else{assert(R.H[c][O[h+1]]>h+1-k+1);branch="innerLeftCup"}}
 else if(!cw){assert(R.H[c][O[h+1]]>h+1-k+1);branch="outerLeftCap"}else{if(k<h){assert(R.H[0][d]>3);branch="outerLeftSingleton"}else{assert(R.H[c][d]>2);branch="outerCut"}}
 }}
 S.branch[branch]=(S.branch[branch]||0)+1;
}
function runSat(mode){let S={stock:0,nMax:0,trials:0,mirror:0,branch:{},example:{}};let ct=mode==="small"?24:180,ins=mode==="small"?100:180;
 for(let it=0;it<ct;it++){let m=4+rand(mode==="small"?5:10),P=it%2?convexChain(m):pure(m),h=1+rand(m-3),t=eqFees(m,h),R=ranksAll(P);assert(pinned(R,t)===2&&t.every(x=>x>=1)&&t.reduce((s,x)=>s+2**(-x),0)===2);S.stock++;S.nMax=Math.max(S.nMax,m);for(let j=0;j<ins;j++){let X=insertSat(P,j%5===0?0:j%5<3?1:2);if(!X)continue;let Q=ranksAll(X.P),z=Array.from(t);z.splice(X.pos-1,0,100000);assert(pinned(Q,z)===3,"saturation");S.trials++;checkBranch(X.P,X.pos,h,S)}}
 return{mode,...S}}
if(typeof process!=="undefined")console.log(JSON.stringify(runSat(process.argv[2]||"default"),null,2));
