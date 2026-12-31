import fs from "node:fs";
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

function run(P,num,den,n=31){
 asserts=0;isolationSplits=0;num=Z(num);den=Z(den);P=P.map(p=>p.map(Z));P=P.map(([a,b,c,d])=>[den*a+2n*num*c,den*b+6n*num*d,den*c,den*d]);
 let roots=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let f=P[a].map((x,j)=>x-P[b][j]);if(f.slice(1).every(x=>!x)){ck(f[0]!==0n,"nonidentical constants");continue}roots.push(...isolate(f,a,b,85))}
 roots.sort((a,b)=>cmp(a.l,b.l));for(let i=1;i<roots.length;i++)ck(cmp(roots[i-1].r,roots[i].l)<0,"pair root intervals disjoint");
 function value(p,t){let [a,b,c,d]=p,x=t.n,y=t.d;return a*y*y*y+b*x*y*y+c*x*x*y+d*x*x*x}
 let out=[];
 for(let i=0;i<=roots.length;i++){let t=mid(i?roots[i-1].r:null,i<roots.length?roots[i].l:null),best=-1,v=null,tie=0;
 for(let a=0;a<n;a++){let x=value(P[a],t);if(v===null||x>v){best=a;v=x;tie=1}else if(x===v)tie++}ck(tie===1,"unique winner");
 if(!out.length||out.at(-1)!==best){if(out.length){let q=roots[i-1],prev=out.at(-1);ck((q.a===prev&&q.b===best)||(q.b===prev&&q.a===best),"true switch pair")}out.push(best)}
 }
 return {h:[String(num),String(den)],n,roots:roots.length,L:out.length,assertions:asserts,splits:isolationSplits,word:out.map(x=>String.fromCharCode(65+x)).join("")}
}
const data=JSON.parse(fs.readFileSync(process.argv[2]||"data.json","utf8"));
for(let [a,b] of [[-1,10000000000],[-1,1000000000],[-1,100000000],[1,100000000000000],[1,10000000000000],[1,1000000000],[1,1],[100,1]]){
 console.log(JSON.stringify(run(data.bank.coeff,a,b)))
}
// Tiny exact counterexample: positive heat can increase envelope length.
const P=[[0,0,1,0],[0,-1,0,0],[0,1,0,0]];
// At h=0 roots of multiple pairs coincide at zero: instead derive exact word by simple inequality.
// For h=1/20, A has four simple distinct transition roots, and the whole word ABACA.
let r=run(P,1,20,3);ck(r.word==="ABACA","actual positive heat creates run");console.log(JSON.stringify(r));

function hull(P,upper){let ids=P.map((_,i)=>i).sort((i,j)=>P[i][3]-P[j][3]);function cross(i,j,k){let a=P[i],b=P[j],c=P[k];return (b[3]-a[3])*(c[2]-a[2])-(b[2]-a[2])*(c[3]-a[3])}
 let S=[];for(let i of ids){while(S.length>=2&&(upper?cross(S.at(-2),S.at(-1),i)>=0:cross(S.at(-2),S.at(-1),i)<=0))S.pop();S.push(i)}return S
}
function path(S){return S.map(i=>String.fromCharCode(65+i)).join("")}
function genericAB(P){let slopes=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let a=P[j][3]-P[i][3],b=P[j][2]-P[i][2];if(!a)return false;if(slopes.some(([x,y])=>a*y===b*x))return false;slopes.push([a,b])}return true}
let seed=876115;function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
let banks=[];
for(let n=2;n<=8;n++){let P=Array.from({length:n},(_,i)=>[rng()%201-100,rng()%201-100,-((2**i)**2),2**i]);banks.push({kind:"sharp",P})}
for(let n=3;n<=8;n++)for(let z=0;z<2;z++){let P;do{P=Array.from({length:n},(_,i)=>[rng()%1001-500,rng()%1001-500,rng()%30001-15000,100*i])}while(!genericAB(P));banks.push({kind:"random",P})}
for(let B of banks){let P=B.P,n=P.length;ck(genericAB(P),"strict leading secants");let U=hull(P,true),L=hull(P,false).reverse(),wantP=path(U),wantN=path([...U,...L.slice(1),...U.slice(1)]);let rp=run(P,1000000000000,1,n),rn=run(P,-1000000000000,1,n);ck(rp.word===wantP&&rn.word===wantN,"three band exact limit");if(B.kind==="sharp")ck(rn.L===2*n,"sharp 2n");
 console.log(JSON.stringify({kind:B.kind,P,U:wantP,lower:path(L),positive:rp,negative:rn}))
}
