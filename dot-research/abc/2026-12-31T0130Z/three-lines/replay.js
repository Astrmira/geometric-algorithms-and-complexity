// Exact threshold-three Euclidean sphere catalogue on three orthogonal full axes.
function* comb(n,k,st=0,a=[]){if(!k){yield a;return}for(let i=st;i<=n-k;i++)yield*comb(n,k-1,i+1,[...a,i])}
function mask(A){return A.reduce((s,i)=>s|(1<<i),0)}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function f(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b}let d=gcd(a,b);return[a/d,b/d]}
function add(a,b){return f(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function neg(a){return[-a[0],a[1]]}
function mul(a,b){return f(a[0]*b[0],a[1]*b[1])}
function div(a,b){return f(a[0]*b[1],a[1]*b[0])}
function cmp(a,b){let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0}
function avg(a,b){return div(add(a,b),f(2))}
function str(a){return a[0]+'/'+a[1]}
const I=JSON.parse(require('fs').readFileSync(process.argv[2]||'input.json','utf8')),A=I.rays.map(a=>a.map(BigInt)),V=I.directions.map(a=>a.map(BigInt)),L=A.flatMap((a,i)=>a.map((s,j)=>({i,j,s}))),n=L.length,P=L.map(t=>V[t.i].map(x=>x*t.s));
if(n!==16||A.length!==6)throw Error('input');
let POS=new Set,NEG=new Set,witness=[],stats={triples:0,positiveWitness:0,negativeWitness:0,powerSigns:0,posCells:0,negCells:0,posAlloc:0,negAlloc:0,subset6:0,subset7:0},types={pos:0,neg:0,both:0};
function F(t,b){return div(add(f(t*t),b),f(2n*t))}
function choice(lo,hi){if(lo&&hi&&cmp(lo,hi)>=0)throw Error('empty center interval');return lo&&hi?avg(lo,hi):lo?add(lo,f(1)):hi?add(hi,f(-1)):f(0)}
function tests(T){let selected=Array.from({length:6},(_,i)=>T.map(j=>L[j]).filter(t=>t.i===i)),count=selected.map(x=>x.length),prefix=true,pos=true,pl=0n,ph=null;
for(let i=0;i<6;i++){let s=selected[i],r=A[i];if(!s.length)continue;let a=s[0].j,b=s[s.length-1].j;if(a||b+1!==s.length)prefix=false;if(b-a+1!==s.length){pos=false;continue}
if(a){let v=r[a-1]*r[b];if(v>pl)pl=v}if(b+1<r.length){let v=r[a]*r[b+1];if(ph===null||v<ph)ph=v}}
for(let i=0;i<3;i++)if(count[2*i]&&count[2*i+1])pos=false;
pos&&=ph===null||pl<ph;let nl=0n,nh=null,ng=prefix;
if(ng)for(let i=0;i<3;i++){let p=count[2*i],q=count[2*i+1],a=A[2*i],b=A[2*i+1];if(p&&q){let x=a[p-1]*b[q-1];if(x>nl)nl=x}
if(p<a.length&&q<b.length){let x=a[p]*b[q];if(nh===null||x<nh)nh=x}}
ng&&=nh===null||nl<nh;return {pos,ng,pl,ph,nl,nh,count}}
function actual(T,b,positive,count){
let z=mask(T),c=[];
for(let i=0;i<3;i++){
if(positive){let ray=count[2*i]?2*i:count[2*i+1]?2*i+1:null;if(ray===null){c.push(f(0));continue}let yes=[],no=[];for(let j=0;j<n;j++)if(L[j].i===ray)((z&(1<<j))?yes:no).push(F(L[j].s,b));let lo=yes.reduce((a,b)=>cmp(a,b)>0?a:b),hi=no.length?no.reduce((a,b)=>cmp(a,b)<0?a:b):null;let x=choice(lo,hi);c.push(ray%2?neg(x):x)}
else{let a=A[2*i],d=A[2*i+1],p=count[2*i],q=count[2*i+1],L1=p?F(a[p-1],b):null,U1=p<a.length?F(a[p],b):null,L2=q?neg(F(d[q-1],b)):null,U2=q<d.length?neg(F(d[q],b)):null;
let lo=L1&&U2?(cmp(L1,U2)>0?L1:U2):L1||U2,hi=U1&&L2?(cmp(U1,L2)<0?U1:L2):U1||L2;c.push(choice(lo,hi))}}
let R2=add(c.reduce((s,x)=>add(s,mul(x,x)),f(0)),neg(b));if(cmp(R2,f(0))<=0)throw Error('nonpositive radius');
for(let i=0;i<n;i++){let v=P[i].reduce((s,x,j)=>add(s,mul(add(f(x),neg(c[j])),add(f(x),neg(c[j])))),neg(R2));if(!cmp(v,f(0))||((cmp(v,f(0))<0)!==Boolean(z&(1<<i))))throw Error('actual power');stats.powerSigns++}
witness.push({T,positive,b:str(b),center:c.map(str),radius2:str(R2)});if(positive)stats.positiveWitness++;else stats.negativeWitness++}
for(let T of comb(n,3)){stats.triples++;let q=tests(T),z=mask(T);if(q.pos){POS.add(z);let b=q.ph===null?f(q.pl+1n):f(q.pl+q.ph,2n);actual(T,b,true,q.count)}
if(q.ng){NEG.add(z);let b=q.nh===null?f(-q.nl-1n):f(-q.nl-q.nh,2n);actual(T,b,false,q.count)}if(q.pos||q.ng)types[q.pos&&q.ng?'both':q.pos?'pos':'neg']++}
// Independent exact cell catalogue: positive b threshold orders, negative q two-prefix center interval intersections.
function cells(B){let u=[0n,...[...new Set(B.map(String))].map(BigInt).sort((a,b)=>a<b?-1:a>b?1:0)];return u.map((x,i)=>i+1<u.length?f(x+u[i+1],2n):f(x+1n))}
let posCells=cells(A.flatMap(a=>[...comb(a.length,2)].map(J=>a[J[0]]*a[J[1]]))),negCells=cells([0,2,4].flatMap(i=>A[i].flatMap(a=>A[i+1].map(b=>a*b)))),XP=new Set,XN=new Set;
function con(options,E,key){for(let a of options[0])for(let b of options[1])for(let c of options[2])if(a.k+b.k+c.k===3){E.add(a.m|b.m|c.m);stats[key]++}}
for(let beta of posCells){stats.posCells++;let ord=Array.from({length:6},(_,i)=>L.map((t,j)=>({t,j})).filter(x=>x.t.i===i).sort((a,b)=>cmp(F(a.t.s,beta),F(b.t.s,beta))).map(x=>x.j));
let O=Array.from({length:3},(_,i)=>[{k:0,m:0},...[2*i,2*i+1].flatMap(j=>Array.from({length:Math.min(3,ord[j].length)},(_,k)=>({k:k+1,m:mask(ord[j].slice(0,k+1))})))]);con(O,XP,'posAlloc')}
let lab=Array.from({length:6},(_,i)=>L.map((t,j)=>t.i===i?j:-1).filter(j=>j>=0));
for(let q of negCells){stats.negCells++;let beta=neg(q),O=Array.from({length:3},()=>[]);for(let i=0;i<3;i++){let a=A[2*i],b=A[2*i+1];
for(let p=0;p<=a.length;p++)for(let r=0;r<=b.length;r++){if(p+r>3)continue;let l=p?F(a[p-1],beta):null,u=p<a.length?F(a[p],beta):null,x=r?neg(F(b[r-1],beta)):null,y=r<b.length?neg(F(b[r],beta)):null,lo=l&&y?(cmp(l,y)>0?l:y):l||y,hi=u&&x?(cmp(u,x)<0?u:x):u||x;
if(!lo||!hi||cmp(lo,hi)<0)O[i].push({k:p+r,m:mask(lab[2*i].slice(0,p))|mask(lab[2*i+1].slice(0,r))})}}
con(O,XN,'negAlloc')}
let same=(A,B)=>A.size===B.size&&[...A].every(x=>B.has(x));if(!same(POS,XP)||!same(NEG,XN))throw Error('independent catalogue');
let G=new Set([...POS,...NEG]),safe6=[],safe7=0,hist6={},hist7={};
for(let k of [6,7])for(let S of comb(n,k)){let z=mask(S),cnt=0;for(let t of G)if((z&t)===t)cnt++;let h=k===6?hist6:hist7;h[cnt]=(h[cnt]||0)+1;if(k===6){stats.subset6++;if(!cnt)safe6.push(z)}else{stats.subset7++;if(!cnt)safe7++}}
if(G.size!==138||safe6.length!==137||safe7||types.pos!==96||types.neg!==6||types.both!==36)throw Error('expected exact stock');console.log(JSON.stringify({stats,types,positiveMasks:[...POS],negativeMasks:[...NEG],safe6,safe7,hist6,hist7,witness},null,2));
