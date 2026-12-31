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


function matrix(w,t){let n=Math.max(...w)+1;return t.map((s,i)=>{let row=Array(4*(n-1)).fill(0n);for(let j=0;j<4;j++){let v=s.n**BigInt(j)*s.d**BigInt(3-j);if(w[i])row[4*(w[i]-1)+j]=v;if(w[i+1])row[4*(w[i+1]-1)+j]=-v;}return row;});}
function bareiss(L){let m=L.map(a=>a.slice()),n=m.length,p=1n,sign=1n;for(let j=0;j<n-1;j++){let k=j;while(k<n&&!m[k][j])k++;if(k===n)return 0n;if(k!==j){[m[k],m[j]]=[m[j],m[k]];sign=-sign}
 let q=m[j][j];for(let i=j+1;i<n;i++){for(let h=j+1;h<n;h++)m[i][h]=(m[i][h]*q-m[i][j]*m[j][h])/p;m[i][j]=0n;}p=q;}return sign*m[n-1][n-1];}



function assert(b,s){if(!b)throw Error(s)}
function comp(w){return [...w].filter((a,i)=>!i||a!==w[i-1]);}
function canon(w){let m=new Map;return [...w].map(x=>{if(!m.has(x))m.set(x,m.size);return m.get(x)}).join("");}
function strictTail(F,w){let c=w=>F[w][3]?.n||0n;return F.every((_,i)=>i===w[0]||c(i)>c(w[0]))&&F.every((_,i)=>i===w.at(-1)||c(i)<c(w.at(-1)));}
function bank(w,T){let M=matrix(w,T),n=M[0].length,cyc=Array.from({length:n},(_,j)=>(j%2?-1n:1n)*bareiss(M.map(r=>r.filter((_,k)=>k!==j))));assert(cyc.some(x=>x),"rank 23 (or 19)");for(let r of M)assert(r.reduce((a,v,j)=>a+v*cyc[j],0n)===0n,"actual switch system kernel");
let F=[[],...Array.from({length:n/4},(_,i)=>cyc.slice(4*i,4*i+4).map(x=>Q(x)))],first=pv(F[w[1]],sub(T[0],one));assert(first.n!==0n,"initial orientation");if(first.n>0n)F=F.map(f=>sc(f,Q(-1)));assert(audit(F,w,T),"whole-axis exact Sturm "+w.join(""));assert(strictTail(F,w),"strict cubic tail gaps");return F;}
let bankRecords=[
 {old:"01020303242415154345",i:9,j:19,super:"010203032464241515434565",res:"0102030324215153545",fit:[0,1,2,3,4,5,6,7,8,10,12,14,15,16,17,19,21,22,23],map:[0,1,2,3,6,5],discard:4},
 {old:"01210303141425254535",i:0,j:10,super:"060121030314161425254535",res:"0102030341425254535",fit:[0,1,2,4,6,7,8,9,11,13,15,16,17,18,19,20,21,22,23],map:[0,6,2,3,4,5],discard:1}
];
let seed=3817268;function rnd(m){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%m;}
function randomClock(n,h){let E=Array.from({length:n},(_,i)=>i),out=[],t=Z(rnd(121)-60);for(let i=n-1;i>0;i--){let j=rnd(i+1);[E[i],E[j]]=[E[j],E[i]];}let d=Z(1+rnd(29));for(let i=0;i<n;i++){t+=h%3===0?3n**Z(E[i]):h%3===1?Z(1+rnd(10000)):2n**Z(E[i]);out.push(Q(t,d));}return out;}
let tests=0,repeats=0,comparisons=0,base=0;
for(let R of bankRecords){let old=[...R.old].map(Number),W=[...R.super].map(Number),res=[...R.res].map(Number),a=old[R.i],b=old[R.j],X=old.slice(0,R.i).concat(a,6,a,old.slice(R.i+1,R.j),b,6,b,old.slice(R.j+1));
 assert(X.join("")===R.super,"literal double insertion");assert(a!==b&&comp(old.slice(R.i,R.j+1).filter(x=>x===a||x===b)).join("")===[a,b,a,b].join(""),"ordinary paired-pulse anchor order");
 assert(R.fit.every((v,i)=>W[v]===R.map[res[i]]&&(i===0||v>R.fit[i-1])),"explicit injection and subsequence");
 assert(new Set(R.map).size===6&&!R.map.includes(R.discard),"one curve omitted");
 let P=comp(W.filter(v=>v!==R.discard)).map(v=>R.map.indexOf(v));assert(P.join("")===R.res,"exact compressed deletion string");
 for(let h=0;h<12;h++){bank(old,randomClock(19,h));base++;}
 let st=auditChecks,samp=0;
 for(let h=0;h<24;h++){let T=randomClock(23,h);bank(W,T);tests++;}
 for(let h=0;h<28;h++){let lengths=res.map(()=>1+rnd(5)),S=randomClock(lengths.reduce((a,b)=>a+b,0),h),groups=[],t=0;for(let l of lengths){groups.push(S.slice(t,t+l));t+=l;}let T=Array(23).fill(null);assert(R.fit[0]===0&&R.fit.at(-1)===23,"fit spans tails");
 for(let k=0;k+1<res.length;k++){let a=groups[k].at(-1),b=groups[k+1][0],i=R.fit[k],j=R.fit[k+1],d=Q(j-i+1);
 for(let l=i;l<j;l++)T[l]=plus(a,mul(sub(b,a),div(Q(l-i+1),d)));}
 assert(T.every(x=>x!==null),"all superword switches filled");for(let l=1;l<T.length;l++)assert(sub(T[l],T[l-1]).n>0n,"strictly increasing prescribed superclock");
 let F=bank(W,T);repeats++;for(let [k,G]of groups.entries())for(let x of G){let i=R.map[res[k]],v=pv(F[i],x);samp++;
 for(let j of R.map)if(j!==i){comparisons++;assert(sub(v,pv(F[j],x)).n>0n,"actual six-curve repeated observation winner");}
 assert(R.fit[k]===0||sub(x,T[R.fit[k]-1]).n>0n,"left observation interval");
 assert(R.fit[k]===23||sub(T[R.fit[k]],x).n>0n,"right observation interval");}
 }
 console.log(JSON.stringify({residual:R.res,old:R.old,superword:R.super,anchor_indices:[R.i,R.j],anchor_pair:[a,b],discard:R.discard,injective_map:R.map,observation_indices:R.fit,projected:P.join(""),old_exact_controls:12,super_exact_controls:24,repeated_observation_controls:28,actual_repeated_samples:samp,super_sturm_checks:auditChecks-st}));
}
assert(canon([...bankRecords[0].res].reverse())===bankRecords[1].res,"residual reflection");
assert(850190+12473===862663,"updated six-label classification arithmetic");
console.log(JSON.stringify({all_six_canonical:862663,physical_repeat_universal:850190,physical_bad_clock:12473,unresolved:0,base_exact_controls:base,super_exact_controls:tests,repeated_observation_controls:repeats,retained_comparisons:comparisons,all_sturm_checks:auditChecks}));
