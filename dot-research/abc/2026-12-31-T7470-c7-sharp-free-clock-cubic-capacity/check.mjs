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
const tpl3=[0,1,0,2,0,2,1,2],tpl2=[0,1,0,1];
let auditChecks=0,linearSolves=0,attempts=0,refinements=0,nonzero_rhs=0,hidden=0;let stress=1n;
function audit(F,word,T){
 let k=F.length,bank=new Map;
 function reg(i,j){let h=i+","+j;if(!bank.has(h)){let p=minus(F[i],F[j]);bank.set(h,p.length?{p,S:sturm(p)}:null)}return bank.get(h)}
 for(let s=0;s<word.length;s++){
 let i=word[s],a=s?T[s-1]:null,b=s<T.length?T[s]:null,m=mid(a,b);
 for(let j=0;j<k;j++)if(j!==i){auditChecks++;let g=reg(i,j);if(!g||pv(g.p,m).n<=0n||!noRoots(g.S,a,b))return false}
 if(s<T.length){let j=word[s+1],t=T[s],g=reg(i,j);auditChecks++;if(pv(g.p,t).n||pv(der(g.p),t).n>=0n)return false;
 for(let u=0;u<k;u++)if(u!==i&&u!==j){auditChecks++;if(pv(reg(i,u).p,t).n<=0n)return false}}
 }return true;
}

function compile(n,d,t,ord,late){
 const m=n-2,h=(d-1)/2;const bbase=Array.from({length:m},()=>[]);let ix=0;
 for(let j of ord){bbase[j].push(t[ix++],t[ix++])}
 const cz=t.slice(ix,ix+d);ix+=d;const C=roots(cz),F=[[],...bbase.map(x=>null),C];
 for(const j of late){let P=roots(bbase[j]),v=t[ix++],w=t[ix++],cv=div(pv(C,v),pv(P,v)),cw=div(pv(C,w),pv(P,w));let k=div(sub(cw,cv),sub(w,v)),a=sub(cv,mul(k,v));
 if(k.n<=0n||sub(k,one).n>=0n)throw Error("bad secant");
 F[j+1]=prod(P,[a,k]);}
 if(ix!==t.length)throw Error("wrong clock count");
 const Zed=n-1,W=[0];for(const j of ord)W.push(1+j,0);
 for(let i=0;i<d;i++)W.push(i%2===0?Zed:0);
 for(let j of late)W.push(1+j,Zed);return {W,F};
}
function rankMod(n,d,W,T){
 const p=1000003n,mod=x=>(x%p+p)%p;
 function inv(a){let e=p-2n,r=1n;a=mod(a);while(e){if(e&1n)r=mod(r*a);a=mod(a*a);e>>=1n}return r}
 const D=(n-1)*(d+1),A=T.map((t,i)=>{let a=Array(D).fill(0n),x=mod(t.n*inv(t.d)),v=1n;
 for(let r=0;r<=d;r++){if(W[i])a[(W[i]-1)*(d+1)+r]=v;if(W[i+1])a[(W[i+1]-1)*(d+1)+r]=mod(-v);v=mod(x*v)}return a});
 let l=0;for(let j=0;j<D&&l<A.length;j++){let k=l;while(k<A.length&&!A[k][j])k++;if(k===A.length)continue;
 [A[l],A[k]]=[A[k],A[l]];let invp=inv(A[l][j]);for(let i=l+1;i<A.length;i++){let f=mod(A[i][j]*invp);if(f)for(let h=j;h<D;h++)A[i][h]=mod(A[i][h]-f*A[l][h]);}l++}return l;
}
let seed=347912134;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rnd()%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
let count=0,rankchecked=0,stats=[];
for(let d of [3]){
 let cases=0,rr=0,Lmax=0;
 for(let n of [2,3,4,5,7,9])for(let test=0;test<(d===3?5:2);test++){
 const m=n-2,h=(d-1)/2,leaves=Array.from({length:m},(_,j)=>j),ord=shuffle(Array.from({length:h},()=>leaves).flat()),late=shuffle(leaves.slice());
 let t=[],a=Q(-60+rnd()%41);for(let j=0;j<(d+1)*(n-1)-1;j++){a=plus(a,Q(1+rnd()%23,1+rnd()%7));t.push(a)}
 let {W,F}=compile(n,d,t,ord,late);if(!audit(F,W,t))throw Error("failed exact global envelope");
 if(W.length!==(n-1)*(d+1))throw Error("length");
 let r=rankMod(n,d,W,t);if(r!==t.length)throw Error("finite field rank drop in controlled samples");rankchecked++;cases++;Lmax=Math.max(Lmax,W.length);rr+=r;count++;
 }
 stats.push({degree:d,rational_banks:cases,max_labels:9,max_runs:Lmax,modular_full_rank_pivot_sum:rr});
}
for(let t of stats)console.log(JSON.stringify(t));
{
 let n=4,d=3,T=Array.from({length:11},(_,i)=>Q(1+i)),{W,F}=compile(n,d,T,[0,1],[0,1]);
 if(!audit(F,W,T))throw Error("example");
 console.log(JSON.stringify({example:"clocks 1..11, ascending monomial coefficients",word:W.join(""),rational_cubics:F.map(g=>g.map(q=>q.n+"/"+q.d))}));
}
console.log(JSON.stringify({rational_banks:count,full_row_ranks_mod_1000003:rankchecked,strict_interval_and_clock_checks:auditChecks}));
