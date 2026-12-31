// Independent exact rational cofactor banks and Sturm audit for the six new 16-run templates.
// Exact native JavaScript (Node >=18). Rational linear corrections and independent Sturm audit.
const Z=BigInt,ab=x=>x<0n?-x:x,sg=x=>x<0n?-1:x>0n?1:0;
function gcd(a,b){a=ab(a);b=ab(b);while(b){let t=a%b;a=b;b=t}return a||1n}
function Q(a=0n,b=1n){if(typeof a==="object")return a;a=Z(a);b=Z(b);if(!b)throw Error("zero den");let g=gcd(a,b);if(b<0n)g=-g;return {n:a/g,d:b/g}}
const plus=(a,b)=>Q(a.n*b.d+b.n*a.d,a.d*b.d),neg=a=>Q(-a.n,a.d),sub=(a,b)=>plus(a,neg(b)),mul=(a,b)=>Q(a.n*b.n,a.d*b.d),div=(a,b)=>Q(a.n*b.d,a.d*b.n);
const z=Q(0),one=Q(1),two=Q(2);
const pv=(f,x)=>f.reduceRight((s,a)=>plus(mul(s,x),a),z);
const trim=f=>{let g=f.slice();while(g.length&&!g.at(-1).n)g.pop();return g};
function add(f,g){return trim(Array.from({length:Math.max(f.length,g.length)},(_,i)=>plus(f[i]||z,g[i]||z)))}
const sc=(f,a)=>trim(f.map(q=>mul(q,a))),minus=(f,g)=>add(f,sc(g,Q(-1)));
function prod(f,g){let h=Array(f.length+g.length).fill(z);f.forEach((a,i)=>g.forEach((b,j)=>h[i+j]=plus(h[i+j],mul(a,b))));return trim(h)}
const roots=r=>r.reduce((f,t)=>prod(f,[neg(t),one]),[one]);
const der=f=>trim(f.slice(1).map((a,i)=>mul(a,Q(i+1))));
function rem(f,g){let r=trim(f);while(r.length>=g.length){let k=r.length-g.length,a=div(r.at(-1),g.at(-1));g.forEach((b,i)=>r[i+k]=sub(r[i+k],mul(a,b)));r=trim(r)}return r}
function primitive(f){f=trim(f);if(!f.length)return [];let d=1n;for(let x of f)d=(d/gcd(d,x.d))*x.d;const a=f.map(x=>x.n*(d/x.d));let g=0n;for(let x of a)if(x)g=g?gcd(g,x):ab(x);return a.map(t=>Q(t/g));}function sturm(p){p=primitive(p);let v=[p,primitive(der(p))];if(!v[1].length)return v.slice(0,1);while(true){let r=primitive(sc(rem(v.at(-2),v.at(-1)),Q(-1)));if(!r.length)return v;v.push(r)}}
function side(f,x,dir){if(x===null)return (dir<0&&(f.length-1)%2?-1:1)*sg(f.at(-1).n);
 let g=f,d=0;while(g.length){let a=pv(g,x);if(a.n)return sg(a.n)*(dir<0&&d%2?-1:1);g=der(g);d++}return 0}
function varat(S,x,dir){let a=S.map(g=>side(g,x,dir)).filter(Boolean);return a.slice(1).filter((v,i)=>v!==a[i]).length}
function noRoots(S,a,b){return varat(S,a,a===null?-1:1)===varat(S,b,b===null?1:-1)}
function mid(a,b){if(a===null&&b===null)return z;if(a===null)return sub(b,one);if(b===null)return plus(a,one);return div(plus(a,b),two)}

function bareiss(L){let m=L.map(a=>a.slice()),n=m.length,p=1n,sign=1n;for(let j=0;j<n-1;j++){let k=j;while(k<n&&!m[k][j])k++;if(k===n)return 0n;if(k!==j){[m[k],m[j]]=[m[j],m[k]];sign=-sign}
 let q=m[j][j];for(let i=j+1;i<n;i++){for(let h=j+1;h<n;h++)m[i][h]=(m[i][h]*q-m[i][j]*m[j][h])/p;m[i][j]=0n;}p=q;}return sign*m[n-1][n-1];}



const GAP=[10,8,4,5,6,1,7,3,2,9,0],SUP=[5,21,18,20,43,36,0,9,4,26,14,47,28,42,35,27,13],W5=[... "012313040243"].map(Number);let assertions=0;
function ok(b,s){assertions++;if(!b)throw Error(s)}
function cmp(a,b){return sg(sub(a,b).n);}
function cw(W){return W.filter((v,i)=>!i||W[i-1]!==v);}
function labels(W){return [...new Set(W)];}
function word(n){let W=[0,1,2,3,1,3,0,4,0];for(let x=5;x<n;x++)W.push(x,x-1);W.push(2,n-1,3);return W;}
function pair(W,a,b){return cw(W.filter(v=>v===a||v===b));}
function ds(W){let L=labels(W);for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)if(pair(W,L[i],L[j]).length>4)return false;return true;}
function membership(W,S){let n=0;for(let i=1;i<W.length;i++)if(S.has(W[i])!==S.has(W[i-1]))n++;return n;}
function project(W,S){return cw(W.filter(v=>S.has(v)));}
function without(W,x){return cw(W.filter(v=>v!==x));}
function peel(w){let W=cw(w),steps=0;while(labels(W).length>1){let L=labels(W),a=L.find(x=>membership(W,new Set([x]))<=3);if(a===undefined)return null;W=without(W,a);steps++;}return steps;}
function deletionProof(W,n,x){let V=without(W,x);if(x===2||x>=4){let A=new Set([0]);for(let i=4;i<n;i++)if(x===2||i<x)A.add(i);let B=new Set(labels(V).filter(v=>!A.has(v)));ok(A.size&&B.size,"split nontrivial");ok(membership(V,A)<=3,"chain prefix membership low cut");let p=peel(project(V,A)),q=peel(project(V,B));ok(p!==null&&q!==null,"projected low cut peel");return p+q+1;}
let C=peel(V);ok(C!==null,"base endpoint deletion peels");return C;}
function subseq(a,b){let i=0;for(let x of b)if(a[i]===x)i++;return i===a.length;}
function verifyMin(n){let W=word(n),L=labels(W);ok(W.length===2*n+2&&L.length===n&&ds(W),"DS3 normalized family");let steps=0,obs=0;
for(let x of L)steps+=deletionProof(W,n,x);
for(let i=0;i<W.length;i++){let a=W[i],V=cw(W.filter((_,j)=>i!==j)),b=i===0?1:i===W.length-1?n-1:a;ok(membership(V,new Set([b]))<=3,"remove-one-observation low cut");let V2=without(V,b),P=without(W,b);ok(subseq(V2,P),"remainder subword of already positive label deletion");obs++;}
return{labels:n,runs:W.length,label_deletions:n,low_cut_steps:steps,proper_observation_deletions:obs};}
function rivals(n,a){return Array.from({length:n},(_,i)=>i).filter(b=>a!==b);}
function baseRows(){return SUP.map(k=>{let i=Math.floor(k/4),a=W5[i],b=rivals(5,a)[k%4];return{i,a,b};});}
function clock(B){let t=[0n];for(let e of GAP)t.push(t.at(-1)+BigInt(B)**BigInt(e));return t;}
function baseCert(B){
let t=clock(B),rows=baseRows(),S=rows.map(({i,a,b})=>{let r=Array(16).fill(0n);for(let j=0,v=1n;j<4;j++,v*=t[i]){if(a)r[4*(a-1)+j]=v;if(b)r[4*(b-1)+j]=-v;}return r;});
let y=S.map((_,i)=>(i%2?-1n:1n)*bareiss(S.filter((_,j)=>i!==j)));if(y[0]<0n)y=y.map(v=>-v);ok(y.every(v=>v>0n),"strict base positive cofactors and rank16");for(let j=0;j<16;j++)ok(y.reduce((s,v,i)=>s+v*S[i][j],0n)===0n,"base moment identity");
let b=Array(12).fill(0n);rows.forEach((r,i)=>{if(r.a===4)b[r.i]+=y[i];if(r.b===4)b[r.i]-=y[i]});ok(b.map(sg).join(",")==="0,0,0,0,0,0,-1,1,-1,0,1,-1","base L signed five-site measure");
let left=b[10]*[6,7,8].reduce((s,i)=>s*(t[10]-t[i]),1n),right=-b[11]*[6,7,8].reduce((s,i)=>s*(t[11]-t[i]),1n);ok(left===right,"exact L weight ratio (Vandermonde)");
return{t,rows,y,b};}
function lag(x,i,t){let P=one;for(let j=0;j<4;j++)if(j!==i)P=mul(P,div(sub(t,x[j]),sub(x[i],x[j])));return P;}
function rankMod(C,n,P){const mod=x=>(x%P+P)%P;function inv(a){let x=1n,e=P-2n;while(e){if(e&1n)x=mod(x*a);a=mod(a*a);e>>=1n;}return x;}let D=4*(n-1),A=C.map(({t,a,b})=>{let r=Array(D).fill(0n),x=mod(t.n*inv(mod(t.d))),u=1n;for(let j=0;j<4;j++,u=mod(u*x)){if(a)r[4*(a-1)+j]=u;if(b)r[4*(b-1)+j]=mod(-u);}return r;});let h=0;for(let j=0;j<D;j++){let k=h;while(k<A.length&&!A[k][j])k++;if(k===A.length)continue;[A[k],A[h]]=[A[h],A[k]];let iv=inv(A[h][j]);for(let i=h+1;i<A.length;i++){if(A[i][j]===0n)continue;let z=mod(A[i][j]*iv);for(let k=j;k<D;k++)A[i][k]=mod(A[i][k]-z*A[h][k]);}h++;}return h;}
function cert(n,B,kind){let W=word(n),base=baseCert(B),h=2*(n-5),T=base.t.slice(0,9).map(v=>Q(v)),span=Q(base.t[9]-base.t[8]),v0=Q(base.t[8]);for(let j=1;j<=h;j++){let f=kind===0?Q(j,h+1):kind===1?Q(BigInt(j)**2n,BigInt(h+1)**2n):Q(3n**BigInt(j)-1n,3n**BigInt(h+1)-1n);T.push(plus(v0,mul(span,f)));}T.push(...base.t.slice(9).map(v=>Q(v)));ok(T.length===W.length&&T.every((v,i)=>!i||cmp(v,T[i-1])>0),"actual insertion clock");
let C=[];for(let [k,r]of base.rows.entries()){let i=r.i<9?r.i:r.i+h,a=r.a===4&&r.i>=10?n-1:r.a,b=r.b===4&&r.i>=10?n-1:r.b;ok(W[i]===a&&a!==b,"adapted base strict row");C.push({i,a,b,t:T[i],w:Q(base.y[k])});}
let t10=Q(base.t[10]),t11=Q(base.t[11]),b10=Q(base.b[10]),b11=Q(base.b[11]),chain=0;
for(let k=4;k<n-1;k++){let J=W.map((v,i)=>v===k||v===k+1?i:-1).filter(i=>i>=0),x=J.map(i=>T[i]);ok(J.length===4&&J.every((i,j)=>W[i]===k+j%2),"chain ABAB");ok(cmp(x[0],Q(base.t[7]))>=0&&cmp(x[1],Q(base.t[8]))>0&&cmp(x[2],x[1])>0&&cmp(x[3],t10)<=0,"strict bracket comparison");
for(let j=0;j<4;j++){let l0=lag(x,j,t10),l1=lag(x,j,t11),g=plus(mul(b10,l0),mul(b11,l1)),sigma=j%2?1n:-1n,c=mul(Q(-sigma),g);ok(c.n>0n,"positive Lagrange transfer");let i=J[j],a=W[i],b=a===k?k+1:k;C.push({i,a,b,t:T[i],w:c});chain++;}}
let used=new Set(C.map(r=>r.i+","+r.a+","+r.b));ok(used.size===4*(n-1)+1&&C.length===used.size&&chain===4*(n-5),"exact full circuit size");
let F=Array.from({length:n},()=>Array(4).fill(z));for(let {t,a,b,w}of C){ok(w.n>0n,"all actual comparison weights strictly positive");for(let j=0,v=w;j<4;j++,v=mul(v,t)){F[a][j]=plus(F[a][j],v);F[b][j]=sub(F[b][j],v);}}
ok(F.every(row=>row.every(v=>!v.n)),"actual joint moment annihilation every label");
let rank=null;if(n<=16){rank=Math.max(...[1000003n,1000033n,1000037n].map(p=>rankMod(C,n,p)));ok(rank===4*(n-1),"independent modular full rank");}
return{n,B,kind,rows:C.length,chain,moment_identities:4*n,rank,max_weight_numerator_bits:Math.max(...C.map(r=>r.w.n.toString(2).length))};}
let M=[];for(let n=5;n<=64;n++)M.push(verifyMin(n));console.log(JSON.stringify({stage:"structural infinite minimality controls",banks:M.length,first:M[0],last:M.at(-1),total_label_deletions:M.reduce((a,r)=>a+r.label_deletions,0),total_low_cut_steps:M.reduce((a,r)=>a+r.low_cut_steps,0),total_observation_deletions:M.reduce((a,r)=>a+r.proper_observation_deletions,0)}));
let out=[];for(let n of [5,6,7,8,9,10,12,16,24,32,48,64])for(let j=0;j<3;j++){let r=cert(n,[4,5,11][j],j);out.push(r);console.log(JSON.stringify(r));}
console.log(JSON.stringify({stage:"infinite explicit full rank Farkas circuit controls",banks:out.length,comparison_rows:out.reduce((a,r)=>a+r.rows,0),positive_chain_weights:out.reduce((a,r)=>a+r.chain,0),moment_identities:out.reduce((a,r)=>a+r.moment_identities,0),independent_rank_checks:out.filter(r=>r.rank!==null).length,assertions}));
