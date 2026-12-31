// Independent exact rational cofactor banks and Sturm audit for the six new 16-run templates.
// Exact native JavaScript (Node >=18). Rational linear corrections and independent Sturm audit.
const Z=BigInt,ab=x=>x<0n?-x:x,sg=x=>x<0n?-1:x>0n?1:0;
function gcd(a,b){a=ab(a);b=ab(b);while(b){let t=a%b;a=b;b=t}return a||1n}
function Q(a=0n,b=1n){if(typeof a==="object")return a;a=Z(a);b=Z(b);if(!b)throw Error("zero den");let g=gcd(a,b);if(b<0n)g=-g;return {n:a/g,d:b/g}}
const plus=(a,b)=>Q(a.n*b.d+b.n*a.d,a.d*b.d),neg=a=>Q(-a.n,a.d),sub=(a,b)=>plus(a,neg(b)),mul=(a,b)=>Q(a.n*b.n,a.d*b.d),div=(a,b)=>Q(a.n*b.d,a.d*b.n);
const z=Q(0),one=Q(1),two=Q(2);
function dualExact(A,limit=2000,bland=false){
 if(!A.length)return {neg:false,it:0};
 let D=A[0].length,n=A.length,m=D+1,tot=n+m,tab=Array.from({length:m},(_,i)=>{let r=Array(tot+1).fill(0n);for(let j=0;j<n;j++)r[j]=i===D?1n:A[j][i];r[n+i]=1n;r[tot]=i===D?1n:0n;return r}),basis=Array.from({length:m},(_,i)=>n+i),den=1n;
 for(let it=0;it<limit;it++){
 let used=new Set(basis),j=-1,best=0n,art=basis.flatMap((b,i)=>b>=n?[i]:[]);
 if(!art.length){for(let k=0;k<m;k++)if(tab[k][tot]>0n){} }
 for(let k=0;k<tot;k++){if(used.has(k))continue;let c=k<n?0n:den;for(let i of art)c-=tab[i][k];if(c<0n&&(j<0||c<best)){j=k;best=c;if(bland)break;}}
 if(j<0){let residual=art.reduce((s,i)=>s+tab[i][tot],0n),I=[],y=[];if(!residual){for(let[i,b]of basis.entries())if(b<n&&tab[i][tot]>0n){I.push(b);y.push(tab[i][tot]);}if(y.reduce((a,b)=>a+b,0n)!==den)throw Error("sum");for(let k=0;k<D;k++)if(y.reduce((a,b,i)=>a+b*A[I[i]][k],0n)!==0n)throw Error("actual moment balance");}
 return {neg:residual===0n,it,I,y:y.map(String),den:String(den),residual:String(residual)};}
 let k=-1;for(let i=0;i<m;i++)if(tab[i][j]>0n){let r=k<0?-1n:tab[i][tot]*tab[k][j]-tab[k][tot]*tab[i][j];if(r===0n&&k>=0){for(let h=n;h<tot;h++){r=tab[i][h]*tab[k][j]-tab[k][h]*tab[i][j];if(r!==0n)break;}}if(k<0||r<0n)k=i;}
 if(k<0)return{error:"bound",it};let q=tab[k][j],P=tab[k];
 for(let i=0;i<m;i++)if(i!==k){let R=tab[i],a=R[j];for(let u=0;u<=tot;u++){let z=R[u]*q-P[u]*a;if(z%den)throw Error("nondivisible");R[u]=z/den;}}
 den=q;basis[k]=j;
 }
 return{error:"pivots",limit};}

function ck(b,m){assertions++;if(!b)throw Error(m)}
const cmp=(a,b)=>sg(sub(a,b).n);
function comb(M,K,cb){let r=[];function rec(a){if(r.length===K){cb(r.slice());return}for(let i=a;i<=M-(K-r.length);i++){r.push(i);rec(i+1);r.pop()}}rec(0)}
function makeExpansion(T,k){let M=T.length,m=M-k,MEM=new Map();function expand(R){let key=R.join(",");if(MEM.has(key))return MEM.get(key);
 let a=R[0],b=R.at(-1),v=Array(m).fill(z);
 if(b-a===k)v[a]=one;
 else{let j=a+1;while(R.includes(j))j++;ck(j<b,"missing knot inside");let S=R.concat(j).sort((x,y)=>x-y),u=div(sub(T[j],T[a]),sub(T[b],T[a])),p=expand(S.slice(0,-1)),q=expand(S.slice(1));for(let h=0;h<m;h++)v[h]=plus(mul(u,p[h]),mul(sub(one,u),q[h]))}
 let sum=v.reduce(plus,z);ck(sum.n===sum.d,"convex sum");for(let h=0;h<m;h++)ck(v[h].n>0n? h>=a&&h<=b-k : !(h>=a&&h<=b-k),"exact positive full interval");MEM.set(key,v);return v}
 return expand}
function DD(T,H,R){let q=z;for(let i of R){let p=one;for(let j of R)if(i!==j)p=mul(p,sub(T[i],T[j]));q=plus(q,div(H[i],p))}return q}
function dot(a,b){return a.reduce((s,x,i)=>plus(s,mul(x,b[i])),z)}
function integ(A){return A.map(row=>{let d=1n;for(let x of row)d=(d/gcd(d,x.d))*x.d;return row.map(x=>x.n*(d/x.d))})}
function nullBasis(E,m){let A=E.map(r=>r.slice()),piv=[],r=0;
 for(let c=0;c<m&&r<A.length;c++){let j=r;while(j<A.length&&!A[j][c].n)j++;if(j===A.length)continue;[A[r],A[j]]=[A[j],A[r]];let p=A[r][c];for(let h=c;h<m;h++)A[r][h]=div(A[r][h],p);for(let i=0;i<A.length;i++)if(i!==r&&A[i][c].n){let u=A[i][c];for(let h=c;h<m;h++)A[i][h]=sub(A[i][h],mul(u,A[r][h]))}piv.push(c);r++}
 let out=[];for(let c=0;c<m;c++)if(!piv.includes(c)){let v=Array(m).fill(z);v[c]=one;piv.forEach((j,i)=>v[j]=neg(A[i][c]));out.push(v)}return out}
function heightRows(W,T,d){let k=d+1,m=T.length-k,E=[],S=[],C=[];if(m<=0)return{E,S,C,A:[],m:0};let expand=makeExpansion(T,k);
 comb(T.length,k+1,R=>{let pos=R.filter((x,i)=>((k-i)%2===0)),n=R.filter((x,i)=>((k-i)%2!==0)),pcol=pos.every(x=>W[x]===W[pos[0]])?W[pos[0]]:null,ncol=n.every(x=>W[x]===W[n[0]])?W[n[0]]:null;
 if(pcol===null&&ncol===null)return;let v=expand(R);
 if(pcol!==null&&ncol===pcol){E.push(v);return}
 if(ncol!==null){S.push(v);C.push({a:R[0],b:R.at(-1)-k,sign:1})}
 if(pcol!==null){S.push(v.map(neg));C.push({a:R[0],b:R.at(-1)-k,sign:-1})}
 });
 let K=nullBasis(E,m);let A=integ(S.map(v=>K.map(u=>dot(v,u))));return{E,S,C,A,m}}
function scoreRows(W,T,d){let n=Math.max(...W)+1,k=d+1;let A=[];for(let i=0;i<W.length;i++){let a=W[i],t=T[i].n;if(T[i].d!==1n)throw Error("integer clock expected");let v=[1n];for(let j=1;j<k;j++)v.push(v.at(-1)*t);for(let b=0;b<n;b++)if(a!==b){let r=Array((n-1)*k).fill(0n);for(let h=0;h<k;h++){if(a)r[(a-1)*k+h]=v[h];if(b)r[(b-1)*k+h]=-v[h]}A.push(r)}}return A}
function eliminate(C,m){let rows=C.slice(),path=[];while(rows.length){let found=-1,sg=0;for(let j=0;j<m;j++){let q=rows.filter(r=>r.a<=j&&j<=r.b);if(q.length&&q.every(x=>x.sign===q[0].sign)){found=j;sg=q[0].sign;break}}if(found<0)return null;path.push([found,sg]);rows=rows.filter(r=>!(r.a<=found&&found<=r.b))}return path}
let assertions=0,ddChecks=0,scoreBanks=0,equivBad=0,equalityBanks=0,hierarchy=0,pivots=0,clockRecords=[],seed=493267;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
for(let M=3;M<=13;M++)for(let k=1;k<=Math.min(6,M-1);k++){let T=[Q(0)];for(let i=1;i<M;i++)T.push(plus(T.at(-1),Q(1+rnd(10))));let H=Array.from({length:M},()=>Q(rnd(100)-50)),B=Array.from({length:M-k},(_,i)=>DD(T,H,Array.from({length:k+1},(_,j)=>i+j))),expand=makeExpansion(T,k);
 comb(M,k+1,R=>{let x=DD(T,H,R),y=dot(expand(R),B);ck(cmp(x,y)===0,"independent divided difference evaluation");ddChecks++})}
function check(W,T,d,desc){let n=Math.max(...W)+1;if(n===1)return;let H=heightRows(W,T,d),a=dualExact(scoreRows(W,T,d),5000),b=dualExact(H.A,5000);
 ck(!a.error&&!b.error,"exact phase-I completes");ck(a.neg===b.neg,"height-score equivalence "+JSON.stringify({W,d,desc,a,b}));scoreBanks++;pivots+=a.it+b.it;if(a.neg)equivBad++;if(H.E.length)equalityBanks++;
 if(!H.E.length){let q=eliminate(H.C,H.m);if(q){ck(!b.neg,"hierarchy is positive");hierarchy++}}
 if(desc)clockRecords.push({desc,d,word:W,length:W.length,scoreRows:W.length*(n-1),heightStrictRows:H.S.length,equalities:H.E.length,heightDim:H.m,bad:a.neg,pivots:a.it+b.it,hierarchy:!H.E.length&&!!eliminate(H.C,H.m)})
}
for(let d=1;d<=5;d++)for(let i=0;i<60;i++){let n=2+rnd(4),M=n+rnd(10-n),W=Array.from({length:M},()=>rnd(n));for(let j=0;j<n;j++)W[j]=j;for(let j=M-1;j>0;j--){let k=rnd(j+1);[W[j],W[k]]=[W[k],W[j]]}let T=[Q(0)];for(let j=1;j<M;j++)T.push(plus(T.at(-1),Q(1+rnd(6))));check(W,T,d,null)}
const WB=[0,1,2,3,1,3,0,4,0,2,4,3],TC=[0,1,513,515,643,651,715,1739,1771,1775,1791,2047];check(WB,TC.map(x=>Q(x)),3,"actual W12 bad clock");check(WB,WB.map((x,i)=>Q(i)),3,"W12 equal clock");
let W2=[0,1,2,0,2,1,3,0,4,3,4,2,5,0];check(W2,W2.map((x,i)=>Q(i)),3,"additional literal sample");
console.log(JSON.stringify({assertions,ddChecks,scoreBanks,equivBad,equalityBanks,hierarchy,pivots,clockRecords}));
