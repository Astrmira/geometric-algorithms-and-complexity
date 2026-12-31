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
const intm=new WeakMap;
function evalSign(f,x){let c=intm.get(f);if(!c){c=primitive(f).map(q=>q.n);intm.set(f,c)}let a=0n,b=1n;for(let i=c.length-1;i>=0;i--){a=a*x.n+c[i]*b;b*=x.d}return sg(a)}
function side(f,x,dir){if(x===null)return (dir<0&&(f.length-1)%2?-1:1)*sg(f.at(-1).n);
 let g=f,d=0;while(g.length){let a=evalSign(g,x);if(a)return a*(dir<0&&d%2?-1:1);g=der(g);d++}return 0}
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
 for(let j=0;j<k;j++)if(j!==i){auditChecks++;let g=reg(i,j);if(!g||evalSign(g.p,m)<=0||!noRoots(g.S,a,b))return false}
 if(s<T.length){let j=word[s+1],t=T[s],g=reg(i,j);auditChecks++;if(evalSign(g.p,t)||evalSign(der(g.p),t)>=0)return false;
 for(let u=0;u<k;u++)if(u!==i&&u!==j){auditChecks++;if(evalSign(reg(i,u).p,t)<=0)return false}}
 }return true;
}


{
function matrix(w,t){let n=Math.max(...w)+1;return t.map((s,i)=>{let row=Array(4*(n-1)).fill(0n);for(let j=0,v=1n;j<4;j++,v*=s){if(w[i])row[4*(w[i]-1)+j]=v;if(w[i+1])row[4*(w[i+1]-1)+j]=-v;}return row;});}
function bareiss(L){let m=L.map(a=>a.slice()),n=m.length,p=1n,sign=1n;for(let j=0;j<n-1;j++){let k=j;while(k<n&&!m[k][j])k++;if(k===n)return 0n;if(k!==j){[m[k],m[j]]=[m[j],m[k]];sign=-sign}
 let q=m[j][j];for(let i=j+1;i<n;i++){for(let h=j+1;h<n;h++)m[i][h]=(m[i][h]*q-m[i][j]*m[j][h])/p;m[i][j]=0n;}p=q;}return sign*m[n-1][n-1];}
const W=[..."01020303214142434"].map(Number),T=Array.from({length:16},(_,i)=>BigInt(i+1));
let M=matrix(W,T),det=bareiss(M);let rows=[];
for(let i=0;i<16;i++){let s=T[i],derivs=[[0n,1n,2n*s,3n*s*s],[0n,0n,1n,3n*s],[0n,0n,0n,1n]];
 const N=derivs.map(v=>{let row=Array(16).fill(0n);if(W[i])row.splice(4*(W[i]-1),4,...v);if(W[i+1])row.splice(4*(W[i+1]-1),4,...v.map(x=>-x));return row});
 let k=N.map(a=>{let sum=0n;for(let j=0;j<M.length;j++){let m=M.slice();m[j]=a;let h=bareiss(m);sum+=h<0n?-h:h}return sum});rows.push(k);
}

let r=20n,bdy=det*r**3n,nums=rows.map(([a,b,c])=>a*r*r+b*r+c),num=nums.reduce((a,b)=>a>b?a:b);
if(det!==373551264000n||num>=bdy)throw Error("singularity not excluded");
let ds=true;for(let a=0;a<5;a++)for(let b=a+1;b<5;b++){let s=-1,ct=0;for(let x of W){if(x!==a&&x!==b)continue;if(x!==s){ct++;s=x}}if(ct>4)ds=false}
if(!ds)throw Error("not DS3");
console.log(JSON.stringify({negative_word:W.join(""),gauge_A:0,centers:"1..16",closed_box_halfwidth:"1/20",determinant:String(det),cofactor_determinants:768,max_preconditioned_row_numerator:String(num),denominator:String(bdy),offending_rows_1_indexed:nums.flatMap((x,i)=>x===num?[i+1]:[])}));

}

{
 const W=[..."01020303214142434"].map(Number);
 const C=["-1955111040","1624419168","-362953296","19760736","-12225981390","4888598773","-632922502","26294439","-21959316000","7380770100","-823474350","30499050","-114562520640","20280607068","-1386995546","38379686"].map(BigInt),F=[[],...Array.from({length:4},(_,i)=>C.slice(i*4,i*4+4).map(q=>Q(q)))];
 const given=[2,4,6,7,8,9,10,null,15,16,18,21,22,25,27,30].map(v=>v==null?null:Q(v));
 let lo=Q(11),hi=Q(27,2),idx=7,x=W[idx],y=W[idx+1],p=minus(F[x],F[y]);
 const sign=(v,t)=>sg(pv(v,t).n),S=sturm(p);if(sign(p,lo)<=0||sign(p,hi)>=0||varat(S,lo,1)-varat(S,hi,-1)!==1)throw Error("not isolated");
 for(let q=0;q<8;q++){let m=mid(lo,hi);if(sign(p,m)>0)lo=m;else hi=m;}
 let tests=0;
 function positive(f,a,b){
 tests++;let m=mid(a,b),S=sturm(f);if(sign(f,m)<=0||!noRoots(S,a,b))throw Error("positivity cut failure")
 }
 for(let s=0;s<W.length;s++){let a=s?given[s-1]:null,b=s<given.length?given[s]:null;
 if(s===idx)b=lo;if(s===idx+1)a=hi;
 for(let j=0;j<5;j++)if(j!==W[s])positive(minus(F[W[s]],F[j]),a,b);
 if(s<given.length&&s!==idx){let t=given[s],a=W[s],b=W[s+1];tests++;if(sign(minus(F[a],F[b]),t)||sign(der(minus(F[a],F[b])),t)>=0)throw Error("bad rational switch");
 for(let j=0;j<5;j++)if(j!==a&&j!==b){tests++;if(sign(minus(F[a],F[j]),t)<=0)throw Error("third-party tie")}}
 }
 for(let j=0;j<5;j++)if(j!==x&&j!==y){positive(minus(F[x],F[j]),lo,hi);positive(minus(F[y],F[j]),lo,hi)}
 positive(sc(der(p),Q(-1)),lo,hi);if(sign(p,lo)<=0||sign(p,hi)>=0)throw Error("genuine crossing missing");
 console.log(JSON.stringify({positive_integer_scores:F.map(f=>f.map(a=>String(a.n))),exact_rational_switches:15,unfixed_switch_index:idx+1,isolated_algebraic_switch:[lo.n+"/"+lo.d,hi.n+"/"+hi.d],isolating_polynomial_ascending:p.map(v=>String(v.n)),whole_axis_winners:W.join(""),sturm_and_exact_switch_checks:tests}));
}
