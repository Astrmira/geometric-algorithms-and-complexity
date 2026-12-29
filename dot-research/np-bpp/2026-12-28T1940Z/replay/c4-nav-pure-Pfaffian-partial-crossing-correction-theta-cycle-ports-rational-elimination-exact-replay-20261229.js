function run(){
function ok(x,m){if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function Q(a,b=1n){if(b<0n){a=-a;b=-b}if(!a)return[0n,1n];let g=gcd(a,b);return[a/g,b/g]}
const add=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),sub=(x,y)=>Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1]),mul=(x,y)=>Q(x[0]*y[0],x[1]*y[1]),div=(x,y)=>Q(x[0]*y[1],x[1]*y[0]),neg=x=>[-x[0],x[1]];
function pf(A){let M=A.map(r=>r.map(x=>Q(x))),p=Q(1n);while(M.length){let n=M.length;if(n%2)return 0n;let j=M[0].findIndex((x,i)=>i>0&&x[0]!==0n);if(j<0)return 0n;if(j!==1){[M[j],M[1]]=[M[1],M[j]];for(let r of M)[r[j],r[1]]=[r[1],r[j]];p=neg(p)}let a=M[0][1];p=mul(p,a);let W=Array.from({length:n-2},()=>Array(n-2));for(let i=2;i<n;i++){W[i-2][i-2]=Q(0n);for(let j=i+1;j<n;j++){let z=sub(M[i][j],div(sub(mul(M[0][i],M[1][j]),mul(M[0][j],M[1][i])),a));W[i-2][j-2]=z;W[j-2][i-2]=neg(z)}}M=W}ok(p[1]===1n,"integer Pfaffian denominator");return p[0]}
function recpf(A){if(!A.length)return 1n;let s=0n;for(let j=1;j<A.length;j++)if(A[0][j]){let I=Array.from({length:A.length},(_,i)=>i).filter(i=>i!==0&&i!==j);s+=(j%2?1n:-1n)*A[0][j]*recpf(I.map(i=>I.map(k=>A[i][k])))}return s}
let seed=8463405;function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)/4294967296}
function shuffle(A){for(let i=A.length-1;i>0;i--){let j=Math.floor(rnd()*(i+1));[A[i],A[j]]=[A[j],A[i]]}return A}
const localEdges=[[0,2],[0,3],[0,4],[1,2],[1,3],[1,4]],cycle=[0,27,45,54];
function layout(m,random=false){let blocks=[],edges=[];for(let a=0;a<m;a++){let V=Array.from({length:5},(_,i)=>i);if(random)shuffle(V);let loc=Array.from({length:6},()=>[]);for(let v of V){let E=localEdges.map((p,i)=>p.includes(v)?i:-1).filter(i=>i>=0);if(random)shuffle(E);let B=[];for(let i of E){let j=blocks.reduce((a,b)=>a+b.length,0)+B.length;B.push(j);loc[i].push(j)}blocks.push(B)}for(let e of loc){e.sort((a,b)=>a-b);edges.push(e)}}return {blocks,edges,n:12*m}}
const cross=(e,f)=>e[0]<f[0]&&f[0]<e[1]&&e[1]<f[1]||f[0]<e[0]&&e[0]<f[1]&&f[1]<e[1];
function crossQ(L,z){let q=0;for(let i=0;i<L.edges.length;i++)if(z>>BigInt(i)&1n)for(let j=i+1;j<L.edges.length;j++)if((z>>BigInt(j)&1n)&&cross(L.edges[i],L.edges[j]))q^=1;return q}
function sign(b){return b?-1n:1n}
function pfWeight(L,G,mask=0n){let scale=Array(L.n).fill(1n);for(let i=0;i<L.edges.length;i++)scale[L.edges[i][0]]=G[i][1]*sign(mask>>BigInt(i)&1n);let M=Array.from({length:L.n},()=>Array(L.n).fill(0n));function put(i,j,v){M[i][j]+=v;M[j][i]-=v}for(let B of L.blocks)for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++)put(B[i],B[j],scale[B[i]]*scale[B[j]]);for(let i=0;i<L.edges.length;i++)put(...L.edges[i],G[i][0]);return sign(crossQ(L,(1n<<BigInt(L.edges.length))-1n))*pf(M)}
let pfchecks=0,coeffchecks=0,randomCases=0;
for(let t=0;t<80;t++){let n=2+2*(t%5);let A=Array.from({length:n},()=>Array(n).fill(0n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=BigInt(Math.floor(rnd()*7)-3);A[j][i]=-A[i][j]}ok(pf(A)===recpf(A),"Pfaffian recursion");pfchecks++}
for(let t=0;t<40;t++){let L=layout(1,t>0);for(let z=0;z<64;z++){let G=Array.from({length:6},(_,i)=>((z>>i)&1)?[0n,1n]:[1n,0n]);let p=pfWeight(L,G);let want=cycle.includes(z)?sign(crossQ(L,BigInt(z))):0n;ok(p===want,"port shuffle crossing coefficient");coeffchecks++}randomCases++}
function rank(rows,d){let a=rows.slice(),r=0;for(let i=0;i<d;i++){let j=a.findIndex((v,j)=>j>=r&&((v>>BigInt(i))&1n));if(j<0)continue;[a[r],a[j]]=[a[j],a[r]];for(let j=r+1;j<a.length;j++)if(a[j]>>BigInt(i)&1n)a[j]^=a[r];r++}return r}
function B(L,a,b){return crossQ(L,a)^crossQ(L,b)^crossQ(L,a^b)}
function blockEval(L,G,m,hidden){let ans=1n;for(let i=0;i<m;i++){let a=0n;for(let z of cycle){let zz=BigInt(z)<<BigInt(6*i);let q=hidden&&i===m-1?crossQ(L,(z&4)?45n<<BigInt(6*i):0n):crossQ(L,zz),v=sign(q);for(let j=0;j<6;j++)v*=G[6*i+j][z>>j&1];a+=v}ans*=a}return ans}
function correction(L,G,m){let off=BigInt(6*(m-1)),r=0n,a=27n<<off,b=45n<<off;let terms=[];for(let c=0;c<4;c++){let w=0n;for(let t=0;t<2;t++)for(let k=0;k<2;k++){let z=(t?b:0n)^(k?a:0n);let e=crossQ(L,z)^(t?crossQ(L,b):0);w+=sign(e^((c&1)&t)^((c>>1)&k))}if(w){let mask=((c&1)?1n<<(off+2n):0n)^((c&2)?1n<<(off+1n):0n);r+=w*pfWeight(L,G,mask);terms.push([c,w.toString()])}}ok(r%4n===0n,"Walsh correction denominator");return [r/4n,terms]}
let controls=[];for(let m of[1,2,4,8]){let L=layout(m),off=BigInt(6*(m-1)),basis=[];for(let i=0;i<m;i++)basis.push(27n<<BigInt(6*i),45n<<BigInt(6*i));let rows=basis.map(a=>basis.reduce((s,b,j)=>s|(BigInt(B(L,a,b))<<BigInt(j)),0n));let Rfull=rank(rows,2*m);ok(Rfull===2*m,"all-readout cycle crossing rank");let K=27n<<off;let R=0,S=+(basis.some(b=>B(L,K,b)));ok(S===1,"hidden mixed rank");for(let z=0;z<4;z++){let G=Array.from({length:6*m},()=>[1n,1n]);for(let j of[2,5])G[6*(m-1)+j]=((z>>(j===2?0:1))&1)?[0n,1n]:[1n,0n];let p=pfWeight(L,G),[v,T]=correction(L,G,m);ok(v===blockEval(L,G,m,true),"hidden coefficient correction");if(z===0)ok(p===0n,"literal uncorrected cancellation");coeffchecks++}
let nonzero=0,strict=0,terms=null;for(let t=0;t<20;t++){let G=Array.from({length:6*m},(_,i)=>i>=6*(m-1)&&[0,1,3,4].includes(i%6)?[1n,1n]:[BigInt(Math.floor(rnd()*9)-4),BigInt(Math.floor(rnd()*9)-4)]);let [p,T]=correction(L,G,m);let w=blockEval(L,G,m,true);ok(p===w,"weighted correction equality");if(p)nonzero++;if(p!==pfWeight(L,G))strict++;terms=T;coeffchecks++}controls.push({modules:m,ports:L.n,cycleRank:2*m,fullPolarRank:Rfull,hiddenVariationDim:1,restrictedHiddenPolarRank:R,mixedRadicalRank:S,dangerousRank:R+2*S,terms,weightedChecks:20,nonzero,strict})}
return {pfchecks,coeffchecks,randomCases,controls};
}

// Standalone exact BigInt replay; no external input.
console.log(JSON.stringify(run(),null,2));
