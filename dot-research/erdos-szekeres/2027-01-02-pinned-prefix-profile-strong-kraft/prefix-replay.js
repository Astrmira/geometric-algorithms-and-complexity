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

function prefOv(a,b){return a.startsWith(b)||b.startsWith(a)}
function countBits(s){let z=0;for(let c of s)z+=c==="0";return[z,s.length-z]}
function guillotine(W){let out=Array(W.length).fill("");function go(X){if(!X.length)return;if(X.length===1){let[i,a,b]=X[0];out[i]+=a+b;return}let axis=X.every(x=>x[1].length)?1:2;assert(X.every(x=>x[axis].length),"guillotine nonempty axis");let G=[[],[]];for(let x of X){let bit=+x[axis][0];out[x[0]]+=String(bit);let y=x.slice();y[axis]=x[axis].slice(1);G[bit].push(y)}go(G[0]);go(G[1])}go(W.map((w,i)=>[i,...w]));return out}
function localCode(P){let R=ranksAll(P),n=P.length-2,a=Array(n+1).fill(0),b=a.slice(),c=a.slice(),d=a.slice(),E=Array.from({length:n+1},()=>""),F=E.slice();
 for(let e of R.E){let ph=phase(P,e);if(ph===2)throw Error("not compatible");if(ph!==4)continue;let[i,j]=e,u=Math.max(0,b[i]+1-b[j]),v=Math.max(0,c[j]+1-c[i]);b[j]+=u;c[i]+=v;E[j]+="0".repeat(u);E[i]+="1".repeat(v)}
 for(let k=R.E.length-1;k>=0;k--){let e=R.E[k];if(phase(P,e)!==0)continue;let[i,j]=e,u=Math.max(0,a[i]+1-a[j]),v=Math.max(0,d[j]+1-d[i]);a[j]+=u;d[i]+=v;F[j]+="0".repeat(u);F[i]+="1".repeat(v)}
 let W=[];for(let i=1;i<=n;i++){assert(a[i]+b[i]===R.H[0][i]-2&&c[i]+d[i]===R.H[i][n+1]-2,"rank counts");W.push([E[i],F[i]])}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)assert(!prefOv(W[i][0],W[j][0])||!prefOv(W[i][1],W[j][1]),"rectangles");
 let code=guillotine(W);for(let i=0;i<n;i++){let[z,o]=countBits(code[i]);assert(z===a[i+1]+b[i+1]&&o===c[i+1]+d[i+1])}
 return{R,code}
}
function choose(n,k){if(k<0||k>n)return 0n;let v=1n;for(let j=1;j<=k;j++)v=v*BigInt(n-j+1)/BigInt(j);return v}
function proofCode(P,A,B){let R=ranksAll(P),n=P.length-2,X=part(P,R),G=layers(P,R),code=Array(n+1).fill(""),kind;
 if(!X.S.length&&!X.T.length&&!X.mid.length){let Q=localCode(P);for(let i=1;i<=n;i++)code[i]=Q.code[i-1];kind="compatible"}
 else if(G&&G.length>=2){kind="ordinal";let a=[],b=[],local=[];for(let r=0;r<G.length;r++){let Q=localCode([P[0],...G[r].map(i=>P[i]),P[n+1]]);local.push(Q);let al=G[r].map((i,j)=>A[i-1]-(Q.R.H[0][j+1]-2)),be=G[r].map((i,j)=>B[i-1]-(Q.R.H[j+1][G[r].length+1]-2));a.push(Math.min(...al));b.push(Math.min(...be))}
 let k=G.length,aa=a.map((x,i)=>x-(i>0?1:0)),bb=b.map((x,i)=>x-(i+1<k?1:0)),lo=Math.max(0,...aa.map((x,r)=>2*r-2*x-1)),hi=Math.min(2*(k-1),...bb.map((x,r)=>2*r+2*x+1));assert(lo<=hi);let h=lo%2?(lo-1)/2:Math.min(lo/2,k-2);
 for(let r=0;r<k;r++){let pre=r<=h?"1".repeat(h-r+1)+(r===0?"":"0"):"0".repeat(r-h)+(r===k-1?"":"1");let[z,o]=countBits(pre);assert(z<=a[r]&&o<=b[r],"group prefix");for(let j=0;j<G[r].length;j++)code[G[r][j]]=pre+local[r].code[j]}
 }else if(X.I.length===0&&X.mid.length===0){kind="height2";for(let [pre,L]of [["1",X.S],["0",X.T]]){let Q=localCode([P[0],...L.map(i=>P[i]),P[n+1]]);for(let j=0;j<L.length;j++)code[L[j]]=pre+Q.code[j]}}
 else return null;
 let padded=[];for(let i=1;i<=n;i++){let[z,o]=countBits(code[i]);assert(z<=A[i-1]&&o<=B[i-1],"A/B code");padded.push(code[i]+"0".repeat(A[i-1]-z)+"1".repeat(B[i-1]-o))}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)assert(!prefOv(padded[i],padded[j]),"global prefix");
 let T=Math.max(...A.map((x,i)=>x+B[i]-1))+rand(3),coef=Array(T+2).fill(0n);for(let i=0;i<n;i++){let k=T+1-A[i]-B[i];for(let j=0;j<=k;j++)coef[A[i]+j]+=choose(k,j)}for(let r=0;r<=T+1;r++)assert(coef[r]<=choose(T+1,r),"coefficient bound");
 if(T<=11){let W=new Set;for(let p of padded){let k=T+1-p.length;for(let j=0;j<2**k;j++){let w=p+(k?j.toString(2).padStart(k,"0"):"");assert(!W.has(w));W.add(w)}}let c=Array(T+2).fill(0n);for(let w of W)c[countBits(w)[0]]++;assert(c.every((x,i)=>x===coef[i]))}
 return {kind,T,n,coeffCount:coef.length}
}
function randomPot(P,R,greedyMode=false){let n=P.length-2,A,B;if(greedyMode){let t=Array(n).fill(2*n+4);for(let h=0;h<100*n;h++){let i=rand(n);if(t[i]>1){t[i]--;if(pinned(R,t)>2)t[i]++}}let d=Array(n+2).fill(-99999);d[0]=0;for(let j=1;j<n+2;j++)for(let i=0;i<j;i++)d[j]=Math.max(d[j],d[i]+R.H[i][j]-1-(i?t[i-1]:0));A=d.slice(1,-1).map(x=>x-1);B=t.map((x,i)=>x-A[i]+1)}else{A=Array.from({length:n},(_,i)=>R.H[0][i+1]-2+rand(4));B=A.map((x,i)=>Math.max(R.H[i+1][n+1]-2,2-x,...Array.from({length:n-i-1},(_,k)=>R.H[i+1][i+k+2]-A[i+k+1])))}assert(pinned(R,A.map((x,i)=>x+B[i]-1))<=2);return{A,B}}
function runPrefix(mode){let S={stocks:0,potentials:0,nMax:0,TMax:0,byKind:{},prefixPairs:0,coefChecks:0},target=mode==="small"?60:360;
 function test(P,num){let R=ranksAll(P);if(R.H[0][P.length-1]>4)return false;let found=false;for(let i=0;i<num;i++){let{A,B}=randomPot(P,R,i===0),Z=proofCode(P,A,B);if(!Z)return false;found=true;S.potentials++;S.nMax=Math.max(S.nMax,Z.n);S.TMax=Math.max(S.TMax,Z.T);S.byKind[Z.kind]=(S.byKind[Z.kind]||0)+1;S.prefixPairs+=Z.n*(Z.n-1)/2;S.coefChecks+=Z.coeffCount}if(found)S.stocks++;return found}
 for(let i=0;i<target/2;i++){let k=1+rand(mode==="small"?4:7),counts=Array.from({length:k},()=>1+rand(mode==="small"?3:4));assert(test(constructLayers(counts),mode==="small"?2:5))}
 let trials=0;while(S.stocks<target){let P=arbitrary(2+rand(mode==="small"?8:13));test(P,mode==="small"?2:5);trials++}
 return{mode,...S,trials}}
if(typeof process!=="undefined")console.log(JSON.stringify(runPrefix(process.argv[2]||"default"),null,2));
