// Exact control for bad-clock regularization by d+1 common translations.
const Z=BigInt,abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let z=a%b;a=b;b=z}return a||1n}
function Q(a=0n,b=1n){if(typeof a==="object")return a;a=Z(a);b=Z(b);if(!b)throw Error("zero denominator");let g=gcd(a,b);if(b<0n)g=-g;return {n:a/g,d:b/g}}
const z=Q(),one=Q(1),add=(a,b)=>Q(a.n*b.d+b.n*a.d,a.d*b.d),neg=a=>Q(-a.n,a.d),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a.n*b.n,a.d*b.d),div=(a,b)=>Q(a.n*b.d,a.d*b.n);
function bareiss(L){let m=L.map(a=>a.slice()),n=m.length,p=1n,sign=1n;for(let j=0;j<n-1;j++){let k=j;while(k<n&&!m[k][j])k++;if(k===n)return 0n;if(k!==j){[m[k],m[j]]=[m[j],m[k]];sign=-sign}
 let q=m[j][j];for(let i=j+1;i<n;i++){for(let h=j+1;h<n;h++)m[i][h]=(m[i][h]*q-m[i][j]*m[j][h])/p;m[i][j]=0n;}p=q;}return sign*m[n-1][n-1]}
function matrix(n,k,rows){return rows.map(({a,b,t})=>{let r=Array(k*(n-1)).fill(0n),p=1n;for(let j=0;j<k;j++,p*=t){if(a)r[(a-1)*k+j]=p;if(b)r[(b-1)*k+j]=-p}return r})}
function kernel(A,w){for(let c=0;c<A[0].length;c++){let q=z;for(let i=0;i<A.length;i++)q=add(q,mul(Q(A[i][c]),w[i]));ck(q.n===0n,"exact moment")}}
function solve(A,b){let n=b.length,C=A.map((r,i)=>r.map(x=>Q(x)).concat(b[i]));for(let c=0;c<n;c++){let j=c;while(j<n&&!C[j][c].n)j++;ck(j<n,"basis invertible");[C[c],C[j]]=[C[j],C[c]];let p=C[c][c];for(let h=c;h<=n;h++)C[c][h]=div(C[c][h],p);for(let i=0;i<n;i++){if(i===c||!C[i][c].n)continue;let x=C[i][c];for(let h=c;h<=n;h++)C[i][h]=sub(C[i][h],mul(x,C[c][h]));}}return C.map(r=>r[n])}
function rankMod(A){let P=1000003n,mod=x=>(x%P+P)%P;function inv(x){let y=1n,a=P-2n;while(a){if(a&1n)y=mod(y*x);x=mod(x*x);a>>=1n;}return y}let C=A.map(r=>r.map(mod)),R=0;for(let c=0;c<C[0].length&&R<C.length;c++){let j=R;while(j<C.length&&!C[j][c])j++;if(j===C.length)continue;[C[R],C[j]]=[C[j],C[R]];let p=inv(C[R][c]);for(let i=R+1;i<C.length;i++){let x=mod(C[i][c]*p);for(let h=c;h<C[i].length;h++)C[i][h]=mod(C[i][h]-x*C[R][h])}R++;}return R}
let assertions=0;function ck(b,m){assertions++;if(!b)throw Error(m)}
function regularize(n,k,rows,weights,desc){const D=k*(n-1);ck(weights.every(x=>x.n>0n),"old positive");const oldA=matrix(n,k,rows);kernel(oldA,weights);
const ts=[...new Set(rows.map(r=>r.t))].sort((a,b)=>a<b?-1:1);for(let i=1;i<ts.length;i++)ck(ts[i]-ts[i-1]>=1n,"old gaps");
let parent=Array.from({length:n},(_,i)=>i);function root(a){while(parent[a]!==a)a=parent[a];return a}
let tree=[];for(let i=0;i<rows.length;i++){let a=root(rows[i].a),b=root(rows[i].b);if(a!==b){tree.push(i);parent[a]=b}}
ck(tree.length===n-1,"connected support");
let E=[],w=[],B=[];for(let i=0;i<rows.length;i++)for(let j=0;j<k;j++){if(tree.includes(i))B.push(E.length);E.push({...rows[i],t:BigInt(k+1)*rows[i].t+BigInt(j)});w.push(weights[i])}
const A=matrix(n,k,E);kernel(A,w);ck(rankMod(A)===D,"full exact relative rank at replicated clock");
ck(B.length===D&&bareiss(B.map(i=>A[i]))!==0n,"tree interpolation basis");let t2=[...new Set(E.map(r=>r.t))].sort((a,b)=>a<b?-1:1);ck(t2.length===k*ts.length,"strict replicated clocks");
let perturbed=null,corrected=null,H=0;
for(const digits of [20,40,80,160,320]){const scale=10n**BigInt(digits),map=new Map(t2.map((t,i)=>[t,t*scale+BigInt((i*i*73+i*29+7)%997)]));
let C=E.map(r=>({...r,t:map.get(r.t)})),AA=matrix(n,k,C),rhs=Array(D).fill(z);
for(let i=0;i<AA.length;i++)if(!B.includes(i))for(let j=0;j<D;j++)rhs[j]=sub(rhs[j],mul(Q(AA[i][j]),w[i]));
let bb=Array.from({length:D},(_,j)=>B.map(i=>AA[i][j])),sol=solve(bb,rhs);
if(!sol.every(q=>q.n>0n))continue;
let v=w.slice();B.forEach((b,i)=>v[b]=sol[i]);kernel(AA,v);ck(v.every(q=>q.n>0n),"perturbed all positive");ck(rankMod(AA)===D,"perturbed full rank");for(let i=1;i<t2.length;i++)ck(map.get(t2[i])>map.get(t2[i-1]),"actual perturbed order");
perturbed=C;corrected=v;H=digits;break}
ck(perturbed!==null,"positive corrected weights");
let ratioLo=one,ratioHi=one;for(let i=0;i<w.length;i++){let ratio=div(corrected[i],w[i]);if(ratio.n*ratioLo.d<ratioLo.n*ratio.d)ratioLo=ratio;if(ratio.n*ratioHi.d>ratioHi.n*ratio.d)ratioHi=ratio;}
ck(ratioLo.n*2n>ratioLo.d&&ratioHi.n<2n*ratioHi.d,"perturbation weight bound");
return {desc,n,d:k-1,oldRows:rows.length,oldTimes:ts.length,oldRankMod:rankMod(oldA),replicatedRows:E.length,replicatedTimes:t2.length,rank:D,treeBasis:B.length,jitterDigits:H,weightRatioFloor:"1/2",weightRatioCeiling:"2"}}
// Base DS3 obstruction and ordinary all-degree theorem.
const W=[0,1,2,3,1,3,0,4,0,2,4,3],TT=[0,1,513,515,643,651,715,1739,1771,1775,1791,2047].map(Z),SUP=[18,9,35,28,41,5,24,14,22,43,4,36,47,27,21,42,0];
let R=SUP.map(h=>{let i=Math.floor(h/4),a=W[i],b=Array.from({length:5},(_,j)=>j).filter(j=>j!==a)[h%4];return{a,b,t:TT[i]}}),AA=matrix(5,4,R),w=R.map((_,i)=>(i%2?-1n:1n)*bareiss(AA.filter((_,j)=>i!==j)));if(w[0]<0n)w=w.map(v=>-v);
let records=[regularize(5,4,R,w.map(x=>Q(x)),"twelve-run DS3 base positive circuit")];
// K_{d+3}: a rank-deficient positive circuit from actual pair intersections of affine scores.
// Its selected winners need not form a DS_d word; control of the general theorem, not a DS counterexample.
for(let k=2;k<=5;k++){const n=k+2,L=60n,B=16n,rows=[],ww=[],all=[];function g(a,t){return BigInt(a)*t-L*B**BigInt(a)}
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let t=L*(B**BigInt(b)-B**BigInt(a))/BigInt(b-a);ck(g(a,t)===g(b,t),"actual affine contact");let p=BigInt(a-b);for(let c=0;c<n;c++)if(c!==a&&c!==b){let u=g(a,t)-g(c,t);ck(u!==0n,"no triple contact");p*=u}let x=Q(1n,p);rows.push(x.n>0n?{a,b,t}:{a:b,b:a,t});ww.push(x.n>0n?x:neg(x));all.push(t)}
ck(new Set(all).size===all.length,"all ordered pair times distinct");
let rank=rankMod(matrix(n,k,rows));ck(rank===rows.length-1,"rank deficient minimal circuit");
records.push(regularize(n,k,rows,ww,"exceptional all-pair affine contact circuit"));}
// k=1 case explicit impossible alternating constant winners at two distinct observations.
records.push(regularize(2,1,[{a:0,b:1,t:0n},{a:1,b:0,t:1n}],[one,one],"constant-score bad word"));
console.log(JSON.stringify({records,assertions}));
