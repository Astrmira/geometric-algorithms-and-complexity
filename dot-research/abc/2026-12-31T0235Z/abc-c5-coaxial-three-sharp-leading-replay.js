function parse(x){let a=x.split('/').map(BigInt);return f(a[0],a[1])}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let r=a%b;a=b;b=r}return a}
function f(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}if(!b)throw Error('zero');let d=gcd(a,b);return[a/d,b/d]}
function add(a,b){return f(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}function neg(a){return[-a[0],a[1]]}
function mul(a,b){return f(a[0]*b[0],a[1]*b[1])}function div(a,b){return f(a[0]*b[1],a[1]*b[0])}
function cmp(a,b){let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z>0n?1:0}function avg(a,b){return div(add(a,b),f(2))}function str(a){return a[0]+'/'+a[1]}
function dot(a,b){return a.reduce((s,x,i)=>add(s,mul(x,b[i])),f(0))}function sq(a){return dot(a,a)}
function F(t,b){return div(add(f(t*t),b),f(2n*t))}
const I=JSON.parse(require('fs').readFileSync(process.argv[2]||'input.json','utf8')),A=I.radii.map(a=>a.map(BigInt)),S=BigInt(I.scale),R=[8n,5n,5n],Z=[0n,3n,-3n],oldLab=A.flatMap((a,i)=>a.map((t,j)=>({i,j,t}))),results=[];
for(let O of I.cases){let m=O.copies,labels=A.flatMap((a,i)=>Array.from({length:m},(_,j)=>a.map((t,k)=>({i,j,k,t:t*S**BigInt(j)}))).flat()),U=O.unitDirs.map(a=>a.map(parse)),P=labels.map((o,i)=>[mul(f(R[o.i]),U[i][0]),mul(f(R[o.i]),U[i][1]),f(Z[o.i])]),stats={raySigns:0,cosSigns:0,physicalSigns:0,balls:0},certs=[];if(U.length!==labels.length||U.some(u=>cmp(sq(u),f(1))))throw Error('unit circle');
let wi=0;for(let j=0;j<m;j++)for(let W of I.triples){let T=W.map(x=>{let o=oldLab[x];return labels.findIndex(x=>x.i===o.i&&x.j===j&&x.k===o.j)}),sel=new Set(T),lo=0n,hi=null;
for(let i=0;i<3;i++){let a=labels.map((t,j)=>({t,j})).filter(x=>x.t.i===i),J=a.map((x,j)=>sel.has(x.j)?j:-1).filter(j=>j>=0);if(!J.length)continue;
let u=J[0],v=J[J.length-1];if(v-u+1!==J.length)throw Error('nonblock');if(u){let x=a[u-1].t.t*a[v].t.t;if(x>lo)lo=x}if(v+1<a.length){let x=a[u].t.t*a[v+1].t.t;if(hi===null||x<hi)hi=x}}
if(hi!==null&&lo>=hi)throw Error('ray copy interval');let beta=hi===null?f(lo?2n*lo:1n):f(lo+hi,2n),cc=[];
for(let i=0;i<3;i++){let yes=[],no=[];for(let t=0;t<labels.length;t++)if(labels[t].i===i)(sel.has(t)?yes:no).push(F(labels[t].t,beta));if(!yes.length){cc.push(f(0));continue}let lo=yes.reduce((a,b)=>cmp(a,b)>0?a:b),hi=no.length?no.reduce((a,b)=>cmp(a,b)<0?a:b):null;if(hi&&cmp(lo,hi)>=0)throw Error('ray threshold');cc.push(hi?avg(lo,hi):add(lo,f(1)))}
for(let t=0;t<labels.length;t++){let o=labels[t],s=add(add(f(o.t*o.t),mul(f(-2n*o.t),cc[o.i])),beta);if(!cmp(s,f(0))||((cmp(s,f(0))<0)!==sel.has(t)))throw Error('ray copy witness');stats.raySigns++}
let phi=O.phis[wi++].map(parse),h=[];if(cmp(sq(phi),f(1)))throw Error('unit azimuth');
for(let i=0;i<3;i++){let yes=[],no=[];for(let t=0;t<labels.length;t++)if(labels[t].i===i)(sel.has(t)?yes:no).push(dot(phi,U[t]));let low=no.length?no.reduce((a,b)=>cmp(a,b)>0?a:b):null,hi=yes.length?yes.reduce((a,b)=>cmp(a,b)<0?a:b):null;
if(low&&hi){if(cmp(low,hi)>=0)throw Error('cos order');h.push(avg(low,hi))}else if(!hi)h.push(f(1000001,1000000));else h.push(add(hi,f(-1,1000000)));
for(let t=0;t<labels.length;t++)if(labels[t].i===i){let c=cmp(dot(phi,U[t]),h[i]);if(!c||((c>0)!==sel.has(t)))throw Error('threshold order');stats.cosSigns++}}
let X=div(add(mul(f(16),h[0]),neg(mul(f(5),add(h[1],h[2])))),f(30)),Y=mul(f(5,6),add(h[2],neg(h[1]))),Z0=add(mul(f(16),h[0]),neg(mul(f(64),X)));if(cmp(X,f(0))<=0)throw Error('negative rho inverse');
let rho=div(f(1),X),c=[mul(rho,phi[0]),mul(rho,phi[1]),div(Y,X)],b=div(Z0,X),R2=add(sq(c),neg(b));if(cmp(R2,f(0))<=0)throw Error('not physical sphere');for(let t=0;t<P.length;t++){let d=add(sq(P[t].map((x,i)=>add(x,neg(c[i])))),neg(R2));if(!cmp(d,f(0))||((cmp(d,f(0))<0)!==sel.has(t)))throw Error('actual circle ball');stats.physicalSigns++}stats.balls++;certs.push({T,center:c.map(str),radius2:str(R2)})}
results.push({copies:m,n:P.length,stats,points:P.map(p=>p.map(str)),witnesses:certs})}
console.log(JSON.stringify(results,null,2));
