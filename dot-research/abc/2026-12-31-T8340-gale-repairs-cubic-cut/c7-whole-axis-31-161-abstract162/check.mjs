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
function verify(D){let den=Z(D.D),P=D.coeff.map(p=>p.map(Z)),T=D.times.map(Z),W=[...D.word].map(c=>c.charCodeAt(0)-65),n=P.length;
 let e=(p,t)=>p[0]*den**3n+p[1]*t*den**2n+p[2]*t*t*den+p[3]*t*t*t,mg=null;
 for(let i=0;i<W.length;i++){ck(!i||T[i]>T[i-1],"strict sample order");ck(!i||W[i]!==W[i-1],"sample neighbors");let v=e(P[W[i]],T[i]);for(let j=0;j<n;j++)if(j!==W[i]){let g=v-e(P[j],T[i]);ck(g>0n,"strict sample winner");if(mg===null||g<mg)mg=g}}
 ck(mg===Z(D.minGap),"stored gap");
 let old=0,fresh=0,roots=[],bits=70;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let f=P[a].map((x,j)=>x-P[b][j]);let Qs=isolate(f,a,b,bits);roots.push(...Qs);if(b<n-1)old+=Qs.length;else fresh+=Qs.length}
 roots.sort((a,b)=>cmp(a.l,b.l));for(let i=1;i<roots.length;i++)ck(cmp(roots[i-1].r,roots[i].l)<0,"all pair root intervals disjoint");
 const pol=P.map(p=>p.map(x=>Q(x)));
 function value(p,t){let [a,b,c,d]=p.map(x=>x.n),x=t.n,y=t.d;return a*y*y*y+b*x*y*y+c*x*x*y+d*x*x*x}
 let out=[],switches=[];
 for(let i=0;i<=roots.length;i++){let t=mid(i?roots[i-1].r:null,i<roots.length?roots[i].l:null),best=-1,v=null,tie=0;
 for(let a=0;a<n;a++){let x=value(pol[a],t);if(v===null||x>v){best=a;v=x;tie=1}else if(x===v)tie++}ck(tie===1,"unique open-cell winner");
 if(!out.length||out.at(-1)!==best){if(out.length){let q=roots[i-1],prev=out.at(-1);ck((q.a===prev&&q.b===best)||(q.b===prev&&q.a===best),"true switch pair");switches.push([prev,best])}out.push(best)}
 }
 let word=out.map(x=>String.fromCharCode(65+x)).join("");ck(word===D.word,"exact full-axis word");
 console.log(JSON.stringify({n,samples:W.length,sampleComparisons:W.length*(n-1),minGap:String(mg),oldRoots:old,newRoots:fresh,allRoots:roots.length,cells:roots.length+1,switches:switches.length,isolationSplits,assertions:asserts,word}))
}

function canon(w){let m=new Map;return [...w].map(c=>{if(!m.has(c))m.set(c,String.fromCharCode(65+m.size));return m.get(c)}).join("")}
function del(w,x){return canon([...w].filter(c=>c!==x).filter((c,i,a)=>!i||c!==a[i-1]).join(""))}
function ds(w,n,L){if(w.length!==L||new Set(w).size!==n)throw Error("abstract dimensions");if([...w].some((x,i)=>i&&x===w[i-1]))throw Error("adjacent repeat");let S=[...new Set(w)];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let r=0,p="";for(let x of w)if(x===S[i]||x===S[j]){if(p!==x)r++;p=x}if(r>4)throw Error("non-DS3")}}
function abstract(d){let A=d.abstract;ds(A.parent,30,156);ds(A.intermediate,29,150);ds(A.child,30,156);ds(A.word162,31,162);
 if(canon(A.parent)!==canon(d.parentWord)||del(A.parent,A.removed)!==A.intermediate)throw Error("old parent deletion");
 let X=[...new Set(A.child)].filter(x=>del(A.child,x)===A.intermediate),Y=[...new Set(A.word162)].filter(x=>del(A.word162,x)===A.child);
 if(!X.length||!Y.length)throw Error("alternate and new insertion witness");
 console.log(JSON.stringify({abstract:nothing(),alternateDeletion:X,word162Deletion:Y}));
 function nothing(){return 162}}

const data=JSON.parse(fs.readFileSync(process.argv[2]||"data.json","utf8"));verify(data.bank);abstract(data);
