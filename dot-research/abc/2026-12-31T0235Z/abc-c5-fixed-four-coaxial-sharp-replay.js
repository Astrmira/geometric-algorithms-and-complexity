function* comb(n,k,st=0,a=[]){if(!k){yield a;return}for(let i=st;i<=n-k;i++)yield*comb(n,k-1,i+1,[...a,i])}
function mask(a){return a.reduce((s,x)=>s|(1<<x),0)}
function abs(x){return x<0n?-x:x}
function cmp(a,b){let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z>0n?1:0}
function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a}function f(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}if(!b)throw Error('zero');let d=gcd(a,b);return[a/d,b/d]}
function bank(I){let A=I.t.map(a=>a.map(BigInt)),Q=I.q.map(a=>a.map(BigInt)),w=I.weights.map(BigInt),K=Q.reduce((s,p,i)=>s+w[i]*p.reduce((s,x)=>s+x*x,0n),0n),n=A.reduce((s,a)=>s+a.length,0),L=A.flatMap((r,i)=>r.map(t=>({i,t,f:[t*t,-2n*t]}))),G=[],bad=0;
if(w.reduce((s,x)=>s+x,0n)||Q[0].some((_,j)=>Q.reduce((s,p,i)=>s+w[i]*p[j],0n)))throw Error('relation');return {A,Q,w,K,n,L,G,bad}}
function test(B,T){let {L,w,K,n}=B,m=mask(T),Y=[[],[],[],[]],N=[[],[],[],[]],lo=null,hi=null,ok=true;
for(let j=0;j<n;j++)((m&(1<<j))?Y:N)[L[j].i].push(L[j].f);
function lt(a,b){let p=a[0]-b[0],q=a[1]-b[1];if(!q){if(p>=0n)ok=false}else{let x=f(-p,q);if(q>0n){if(hi===null||cmp(x,hi)<0)hi=x}else if(lo===null||cmp(x,lo)>0)lo=x}}
for(let i=0;i<4;i++)for(let a of Y[i])for(let b of N[i])lt(a,b);
let [a,b,c,d]=w;
for(let u of Y[0])for(let v of Y[1])for(let x of N[2])for(let y of N[3])lt([a*u[0]+b*v[0]+K,a*u[1]+b*v[1]],[-c*x[0]-d*y[0],-c*x[1]-d*y[1]]);
for(let u of Y[2])for(let v of Y[3])for(let x of N[0])for(let y of N[1])lt([-c*u[0]-d*v[0]-K,-c*u[1]-d*v[1]],[a*x[0]+b*y[0],a*x[1]+b*y[1]]);
return {ok:ok&&(!lo||!hi||cmp(lo,hi)<0),lo,hi}}

function add(a,b){return f(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}function neg(a){return[-a[0],a[1]]}function mul(a,b){return f(a[0]*b[0],a[1]*b[1])}function div(a,b){return f(a[0]*b[1],a[1]*b[0])}
function avg(a,b){return div(add(a,b),f(2))}function str(a){return a[0]+'/'+a[1]}function sq(a){return a.reduce((s,x)=>add(s,mul(x,x)),f(0))}
function max(a,b){return cmp(a,b)>=0?a:b}function min(a,b){return cmp(a,b)<=0?a:b}
function choose(lo,hi){if(lo&&hi){if(cmp(lo,hi)>=0)throw Error('empty interval');return avg(lo,hi)}return lo?add(lo,max(f(1),div(f(abs(lo[0]),lo[1]),f(100)))):hi?add(hi,neg(max(f(1),div(f(abs(hi[0]),hi[1]),f(100))))):f(0)}
function det(M){let N=M.map(r=>r.map(BigInt)),n=N.length,sg=1n,d=1n;if(!n)return 1n;for(let k=0;k<n-1;k++){let j=k;while(j<n&&!N[j][k])j++;if(j===n)return 0n;if(j!==k){[N[k],N[j]]=[N[j],N[k]];sg=-sg}for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)N[i][j]=(N[i][j]*N[k][k]-N[i][k]*N[k][j])/d;d=N[k][k];for(let i=k+1;i<n;i++)N[i][k]=0n}return sg*N[n-1][n-1]}
const I=JSON.parse(require('fs').readFileSync(process.argv[2]||'input.json','utf8')),B=bank(I),n=B.n,P=B.L.map(a=>[a.t,...B.Q[a.i]]),Pr=P.map(p=>p.map(x=>f(x))),G=new Set,W=[];let stats={triples:0,strictBalls:0,physicalSigns:0,affineIndependent:0,affineDependent:0,contactZero:0,physicalContactPowers:0,subset8:0,subset9:0},weight=B.w.map(abs),half=[[0,1],[2,3]];
function sumBound(a,i,j,upper){if(!a[i]||!a[j])return null;return add(mul(f(weight[i]),a[i]),mul(f(weight[j]),a[j]))}
function split(H,i,j,lo,hi){let a=f(weight[i]),b=f(weight[j]),L=div(add(H,neg(mul(b,hi[j]))),a),U=lo[j]?div(add(H,neg(mul(b,lo[j]))),a):null;
if(lo[i])L=max(L,lo[i]);if(hi[i])U=U?min(U,hi[i]):hi[i];let x=choose(L,U),y=div(add(H,neg(mul(a,x))),b);return[x,y]}
function check(P,T,c,R2,key){let S=new Set(T);for(let i=0;i<P.length;i++){let v=add(sq(P[i].map((x,j)=>add(x,neg(c[j])))),neg(R2));if(!cmp(v,f(0))||((cmp(v,f(0))<0)!==S.has(i)))throw Error('actual power '+key);stats[key]++}}
for(let T of comb(n,3)){stats.triples++;let q=test(B,T);if(!q.ok)continue;let m=mask(T);G.add(m);let v=choose(q.lo,q.hi),lo=Array(4).fill(null),hi=Array(4).fill(null);
for(let j=0;j<n;j++){let o=B.L[j],s=add(f(o.t*o.t),mul(f(-2n*o.t),v));if(m&(1<<j))lo[o.i]=lo[o.i]?max(lo[o.i],s):s;else hi[o.i]=hi[o.i]?min(hi[o.i],s):s}
let lp=sumBound(lo,0,1),ln=sumBound(lo,2,3),up=sumBound(hi,0,1),un=sumBound(hi,2,3),K=f(B.K),a=ln?add(ln,neg(K)):null,l=lp&&a?max(lp,a):lp||a,u=min(up,add(un,neg(K))),hP=choose(l,u),hN=add(hP,K),h=[...split(hP,0,1,lo,hi),...split(hN,2,3,lo,hi)];
for(let i=0;i<4;i++)if((lo[i]&&cmp(h[i],lo[i])<=0)||(hi[i]&&cmp(h[i],hi[i])>=0))throw Error('line cutoff');
let y0=B.Q[0][0],y1=B.Q[1][0],z0=B.Q[2][1],z1=B.Q[3][1],cy=div(add(add(h[0],neg(h[1])),f(y0*y0-y1*y1)),f(2n*(y0-y1))),cz=div(add(add(h[2],neg(h[3])),f(z0*z0-z1*z1)),f(2n*(z0-z1))),b=add(add(neg(h[0]),f(-y0*y0)),mul(f(2n*y0),cy)),C=[v,cy,cz],R2=add(sq(C),neg(b));if(cmp(R2,f(0))<=0)throw Error('radius');check(Pr,T,C,R2,'physicalSigns');stats.strictBalls++;W.push({T,C,R2})}
// Independent exact physical contact sphere enumeration.
let U=P.map(p=>[1n,...p]),N=P.map(p=>p.reduce((s,x)=>s+x*x,0n)),G0=new Set;for(let T of comb(n,4)){let M=T.map(i=>U[i]),d=det(M);if(!d){stats.affineDependent++;continue}stats.affineIndependent++;let c=Array.from({length:4},(_,j)=>det(M.map((r,i)=>r.map((x,k)=>k===j?-N[T[i]]:x)))),sg=d>0n?1n:-1n,J=[];
for(let i=0;i<n;i++){let v=sg*(d*N[i]+U[i].reduce((s,x,j)=>s+x*c[j],0n));if(T.includes(i)){if(v)throw Error('contact zero');stats.contactZero++}else{if(!v)throw Error('non-simple physical contact');stats.physicalContactPowers++;if(v<0n)J.push(i)}}
if(J.length<=3)for(let a of comb(4,3-J.length))G0.add(mask([...J,...a.map(j=>T[j])]))}
if(G0.size!==G.size||[...G0].some(x=>!G.has(x)))throw Error('independent physical catalogue mismatch');
let safe8=[],safe9=0,hist8={},hist9={};for(let k of [8,9])for(let T of comb(n,k)){let m=mask(T),a=0;for(let t of G)if((t&m)===t)a++;let H=k===8?hist8:hist9;H[a]=(H[a]||0)+1;if(k===8){stats.subset8++;if(!a)safe8.push(m)}else{stats.subset9++;if(!a)safe9++}}
if(G.size!==153||safe8.length!==1512||safe9)throw Error('extremal catalogue');

if(B.K!==0n)throw Error('meridian not concyclic');
function determinant(A){let n=A.length,d=f(0);function go(i,used,sg,v){if(i===n){d=add(d,sg<0?neg(v):v);return}for(let j=0;j<n;j++)if(!(used&(1<<j))){let p=0;for(let k=j+1;k<n;k++)if(used&(1<<k))p++;go(i+1,used|(1<<j),p%2?-sg:sg,mul(v,A[i][j]))}}go(0,0,1,f(1));return d}
function solve3(A,b){let d=determinant(A);if(!d[0])throw Error('singular circle cutoff rows');return [0,1,2].map(k=>div(determinant(A.map((r,i)=>r.map((x,j)=>j===k?b[i]:x))),d))}
function stereo(t,D){let s=div(t,f(2n*D)),a=mul(s,s),den=add(f(1),a);return [div(add(f(1),neg(a)),den),div(mul(f(2),s),den)]}

let original=W.map(w=>B.Q.map(q=>add(w.R2,neg(sq([add(f(q[0]),neg(w.C[1])),add(f(q[1]),neg(w.C[2]))]))))),Rbound=f(B.Q.flat().map(abs).reduce((a,b)=>a>b?a:b)*2n);
for(let k=0;k<W.length;k++){let w=W[k],y=original[k],num=y.reduce((s,x,i)=>add(s,mul(x,f(B.w[i]*B.Q[i][0]))),f(0)),gamma=null;
for(let p of B.L)if(p.i===0){let d=add(f(p.t),neg(w.C[0])),g=add(mul(d,d),neg(y[0]));g=f(abs(g[0]),g[1]);gamma=gamma?min(gamma,g):g}
let v=div(mul(f(2),f(abs(num[0]),num[1])),mul(f(abs(B.w[0])),gamma));Rbound=max(Rbound,v)}
let R0=10n;while(cmp(f(R0),Rbound)<=0)R0*=10n;
let Dtrans=10n**24n,R=B.Q.map(q=>R0+q[0]),Z=B.Q.map(q=>q[1]),lambda=B.w.map((w,i)=>w*R[i]),mat=R.slice(0,3).map((r,i)=>[f(r*r+Z[i]*Z[i]),f(-2n*Z[i]),f(1)]);
if(lambda.reduce((s,x)=>s+x,0n))throw Error('lambda sum');
let Deltas=original.map(y=>{y=y.slice();let sum=y.reduce((s,x,i)=>add(s,mul(x,f(B.w[i]))),f(0));if(sum[0])throw Error('old concyclic cutoff relation');sum=y.reduce((s,x,i)=>add(s,mul(x,f(lambda[i]))),f(0));y[0]=add(y[0],neg(div(sum,f(lambda[0]))));if(y.reduce((s,x,i)=>add(s,mul(x,f(lambda[i]))),f(0))[0])throw Error('new circle relation');return y});
let Db=f(1);
for(let j=0;j<2;j++)for(let k=0;k<W.length;k++){let w=W[k],y=Deltas[k],v=add(w.C[0],f(BigInt(j)*Dtrans)),v2=mul(v,v);
for(let l=0;l<2;l++)for(let i=0;i<n;i++){let p=B.L[i],t=p.t+BigInt(l)*Dtrans,tt=f(t*t),d=add(f(t),neg(v)),d2=mul(d,d),gap=add(d2,neg(y[p.i]));if(!cmp(gap,f(0))||((cmp(gap,f(0))<0)!==(l===j&&w.T.includes(i))))throw Error('parallel adjustment');gap=f(abs(gap[0]),gap[1]);Db=max(Db,max(tt,v2));Db=max(Db,div(mul(mul(f(2),d2),add(tt,v2)),gap))}}
let D0=10n;while(cmp(f(D0*D0),Db)<=0)D0*=10n;D0*=10n;
let copies=[];
for(let m of [1,2]){
let pts=Array.from({length:m},(_,j)=>B.L.map(t=>({i:t.i,x:t.t+BigInt(j)*Dtrans}))).flat(),U=pts.map(p=>stereo(f(p.x),D0)),Pcircle=pts.map((p,j)=>[mul(f(R[p.i]),U[j][0]),mul(f(R[p.i]),U[j][1]),f(Z[p.i])]),stats2={adjustedParallelSigns:0,unitCircleSigns:0,physicalSigns:0,balls:0},oldStats=stats;stats=stats2;
for(let j=0;j<m;j++)for(let k=0;k<W.length;k++){let w=W[k],y=Deltas[k],T=w.T.map(i=>i+j*n),SS=new Set(T),v=add(w.C[0],f(BigInt(j)*Dtrans)),phi=stereo(v,D0),h=y.map(x=>add(f(1),neg(div(x,f(2n*D0*D0)))));
if(h.reduce((s,x,i)=>add(s,mul(x,f(lambda[i]))),f(0))[0])throw Error('cosine relation');
for(let i=0;i<pts.length;i++){let p=pts[i],x=add(f(p.x),neg(v)),q=add(mul(x,x),neg(y[p.i]));if(!cmp(q,f(0))||((cmp(q,f(0))<0)!==SS.has(i)))throw Error('adjusted parallel cutoff');stats2.adjustedParallelSigns++;
let z=U[i].reduce((s,x,l)=>add(s,mul(x,phi[l])),f(0));let sign=cmp(z,h[p.i]);if(!sign||((sign>0)!==SS.has(i)))throw Error('circle cosine cutoff');stats2.unitCircleSigns++}
let [X,Y,Zb]=solve3(mat,h.slice(0,3).map((x,i)=>mul(f(2n*R[i]),x)));if(cmp(X,f(0))<=0)throw Error('nonpositive center rho');
let z=add(add(mul(f(R[3]*R[3]+Z[3]*Z[3]),X),mul(f(-2n*Z[3]),Y)),Zb);if(cmp(z,mul(f(2n*R[3]),h[3])))throw Error('fourth cutoff equation');
let rho=div(f(1),X),c=[mul(rho,phi[0]),mul(rho,phi[1]),div(Y,X)],b=div(Zb,X),R2=add(sq(c),neg(b));if(cmp(R2,f(0))<=0)throw Error('circle radius');for(let i=0;i<Pcircle.length;i++){let p=Pcircle[i],power=add(add(mul(X,sq(p)),mul(f(-2),add(add(mul(p[0],phi[0]),mul(p[1],phi[1])),mul(Y,p[2])))),Zb);if(!cmp(power,f(0))||((cmp(power,f(0))<0)!==SS.has(i)))throw Error('scaled physical circle power');stats2.physicalSigns++}stats2.balls++}
stats=oldStats;copies.push({m,stats2})
}
console.log(JSON.stringify({n,stats,traceMasks:[...G],safe8,safe9,hist8,hist9,meridianOffset:String(R0),widthParameter:String(D0),radii:R.map(String),heights:Z.map(String),translations:String(Dtrans),witnesses:W.map(w=>({T:w.T,center:w.C.map(str),radius2:str(w.R2)})),copies},null,2));
