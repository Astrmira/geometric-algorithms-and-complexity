import fs from 'node:fs';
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


function cmp(a,b){return sg(a.n*b.d-b.n*a.d)}
function isign(p,x){let n=x.n,d=x.d,j=p.length-1,v=p[j].n,dp=d;for(j--;j>=0;j--){v=v*n+p[j].n*dp;dp*=d}return sg(v)}
function V(S,x){let w=x===null?S.map(p=>sg(p.at(-1).n)):S.map(p=>isign(p,x));let last=0,n=0;for(let x of w)if(x){if(last&&last!==x)n++;last=x}return n}
function Vneg(S){let w=S.map(p=>sg(p.at(-1).n)*((p.length-1)%2?-1:1));let n=0;for(let i=1;i<w.length;i++)if(w[i]!==w[i-1])n++;return n}
let asserts=0,isolationSplits=0;function ck(b,m){asserts++;if(!b)throw Error(m)}
function isolate(f,a,b,bits){let p=primitive(f.map(x=>Q(x))),S=sturm(p);
 ck(p.length>=2,"nonconstant pair");ck(S.at(-1).length===1,"simple pair roots");
 let bound=1n;for(let j=0;j<p.length-1;j++){let u=(ab(p[j].n)+ab(p.at(-1).n)-1n)/ab(p.at(-1).n);if(u+1n>bound)bound=u+1n}
 let l=Q(-bound-1n),r=Q(bound+1n);ck(isign(p,l)&&isign(p,r),"Cauchy open endpoint");let vL=V(S,l),vR=V(S,r),n=vL-vR;ck(n===Vneg(S)-V(S,null),"global root inventory");
 let out=[],limit=1n<<BigInt(bits);
 function rec(l,r,vL,vR){let k=vL-vR;if(!k)return;ck(k>0,"nonnegative root count");
 if(k===1&&(r.n*l.d-l.n*r.d)*limit<=r.d*l.d){out.push({l,r,a,b});return}
 let m=mid(l,r);if(!isign(p,m)){for(let h=3;h<=8;h++){m=plus(l,div(sub(r,l),Q(h)));if(isign(p,m))break}ck(isign(p,m)!==0,"non-root division point")}
 let v=V(S,m);isolationSplits++;rec(l,m,vL,v);rec(m,r,v,vR);
 }
 rec(l,r,vL,vR);ck(out.length===n,"all isolated roots");return out
}

function I(l,r=l){return {l,r}}
const pt=x=>I(Q(x));
function iadd(a,b){return I(plus(a.l,b.l),plus(a.r,b.r))}
function ineg(a){return I(neg(a.r),neg(a.l))}
function isub(a,b){return iadd(a,ineg(b))}
function imin(v){return v.reduce((x,y)=>cmp(x,y)<0?x:y)}
function imax(v){return v.reduce((x,y)=>cmp(x,y)>0?x:y)}
function imul(a,b){let v=[mul(a.l,b.l),mul(a.l,b.r),mul(a.r,b.l),mul(a.r,b.r)];return I(imin(v),imax(v))}
function isig(a){return a.l.n>0n?1:a.r.n<0n?-1:0}
function idiv(a,b){ck(isig(b)!==0,"denominator strict sign");return imul(a,I(div(one,b.r),div(one,b.l)))}
function IP(p,t){let z=pt(0);for(let i=p.length-1;i>=0;i--)z=iadd(imul(z,t),pt(p[i]));return z}
const d1=q=>q.slice(1).map((x,j)=>x*BigInt(j+1)),d2=q=>d1(d1(q));
function polsub(a,b){return Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)-(b[i]||0n))}
function polmul(a,b){let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function tr(a){a=a.slice();while(a.length&&!a.at(-1))a.pop();return a}
function exactQuotient(a,b){let p=trim(a),q=Array(Math.max(0,p.length-b.length+1)).fill(z);
 while(p.length>=b.length){let k=p.length-b.length,v=div(p.at(-1),b.at(-1));q[k]=v;for(let i=0;i<b.length;i++)p[i+k]=sub(p[i+k],mul(v,b[i]));p=trim(p)}ck(!p.length,"exact polynomial quotient");return trim(q)}
function sqrtFree(f){let p=primitive(f.map(x=>Q(x))),S=sturm(p),g=S.at(-1);if(g.length===1)return p.map(x=>x.n);
 repeatedCandidates++;return primitive(exactQuotient(p,g)).map(x=>x.n)}
function cand(f){f=tr(f);ck(f.length>0,"nonzero resultant");if(f.length<=1)return [];
 return isolate(sqrtFree(f),0,0,108).map(x=>I(x.l,x.r))}
function fmt(x){return [String(x.n),String(x.d)]}
const data=JSON.parse(fs.readFileSync(process.argv[2]||"data.json","utf8")),P=data.bank.coeff.map(p=>p.map(Z)),n=P.length;
let pairCandidates=0,tripleCandidates=0,nonTop=0,topPair=0,topTriple=0,pairTriple=0,compareCount=0,repeatedCandidates=0,events=[];
function checkTop(ids,t,h,kind){
 let a=ids[0],top=true;
 for(let j=0;j<n;j++)if(!ids.includes(j)){
  let q=polsub(P[a],P[j]),r=iadd(IP(q,t),imul(h,IP(d2(q),t))),s=isig(r);compareCount++;
  ck(s!==0,"undecided top gap");
  if(s<0){top=false;break}
 }
 if(!top){nonTop++;return}
 let delta,order=ids.slice();
 if(kind==="pair"){
  let q=tr(polsub(P[ids[0]],P[ids[1]])),m=2;
  if(q.length===4){let [D,C,B,A]=q;if(2n*B**3n-9n*A*B*C+27n*A*A*D===0n){m=3;pairTriple++;let r=Q(-B,3n*A);ck(cmp(t.l,r)<=0&&cmp(r,t.r)<=0,"exact cubic triple collision")}}
  if(m===2)ck(isig(IP(d2(q),t))!==0,"ordinary double collision");
  delta=-2;topPair++
 }else{
  function slope(a,b){let q=polsub(P[a],P[b]);return iadd(IP(d1(q),t),imul(h,IP(d1(d2(q)),t)))}
  order.sort((a,b)=>{let s=isig(slope(a,b));ck(s!==0,"distinct triple slopes");return s})
  let [a,b,c]=order,sa=slope(b,a),sb=slope(c,a);
  ck(isig(sa)>0&&isig(isub(sb,sa))>0,"strict slope order");
  let ha=IP(d2(polsub(P[b],P[a])),t),hb=IP(d2(polsub(P[c],P[a])),t);
  delta=isig(isub(imul(ha,sb),imul(hb,sa)));ck(delta!==0,"transverse top triple");topTriple++
 }
 ck(isig(h)!==0,"no top events at zero");events.push({t,h,kind,delta,labels:order.map(i=>String.fromCharCode(65+i)).join("")})
}
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){
 let q=tr(polsub(P[a],P[b]));ck(q.length>0,"distinct physical polynomials");if(q.length<=2)continue;
 let D=d2(q);
 if(q.length===3){let t=pt(Q(-q[1],2n*q[2]));let h=idiv(ineg(IP(q,t)),IP(D,t));pairCandidates++;checkTop([a,b],t,h,"pair")}
 else{let G=d1(D),F=polsub(polmul(q,G),polmul(d1(q),D));let R=cand(F);ck(R.length===1,"unique pair collision candidate");for(let t of R){let h=idiv(ineg(IP(d1(q),t)),IP(G,t));pairCandidates++;checkTop([a,b],t,h,"pair")}}
}
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){
 let q=polsub(P[a],P[b]),r=polsub(P[a],P[c]),D=d2(q),E=d2(r),F=tr(polsub(polmul(q,E),polmul(r,D)));
 ck(F.length<=4,"cubic eliminated degree");for(let t of cand(F)){
  let u=IP(D,t),v=IP(E,t),h;
  if(isig(u)!==0)h=idiv(ineg(IP(q,t)),u);
  else {ck(isig(v)!==0,"one nonzero heat denominator");h=idiv(ineg(IP(r,t)),v)}
  tripleCandidates++;checkTop([a,b,c],t,h,"triple")
 }
}
events.sort((a,b)=>cmp(a.h.l,b.h.l));
for(let i=1;i<events.length;i++)ck(cmp(events[i-1].h.r,events[i].h.l)<0,"top event parameter intervals disjoint");
let base=161,N=base,positive=[],negative=[],max=base;
for(let e of events)if(isig(e.h)>0){N+=e.delta;max=Math.max(N,max);positive.push(N)}
let endPos=N;N=base;
for(let e of events.slice().reverse())if(isig(e.h)<0){N-=e.delta;max=Math.max(N,max);negative.push(N)}
let endNeg=N;ck(endPos<=n,"positive heat limit root variation");ck(max===161,"global event sweep regular parameter max");
function floorQ(x,S){let a=x.n*S,b=x.d,v=a/b;if(a<0n&&a%b)v--;return v}
const S=10n**26n;
function compactI(x){return [String(floorQ(x.l,S)),String(-floorQ(neg(x.r),S))]}
let compactEvents=events.map(x=>({kind:x.kind,delta:x.delta,labels:x.labels,t:compactI(x.t),h:compactI(x.h)}));
for(let i=1;i<compactEvents.length;i++)ck(Z(compactEvents[i-1].h[1])<Z(compactEvents[i].h[0]),"rounded event intervals disjoint");
console.log(JSON.stringify({summary:{n,pairCandidates,tripleCandidates,nonTop,topPair,pairTriple,topTriple,compareCount,repeatedCandidates,topEvents:events.length,endPos,endNeg,max,asserts,isolationSplits,positive,negative,intervalScale:String(S)},events:compactEvents}))
