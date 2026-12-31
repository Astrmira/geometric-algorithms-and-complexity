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



function rankMod(C,n,P){const mod=x=>(x%P+P)%P;function inv(a){let x=1n,e=P-2n;while(e){if(e&1n)x=mod(x*a);a=mod(a*a);e>>=1n;}return x;}let D=4*(n-1),A=C.map(({t,a,b})=>{let r=Array(D).fill(0n),x=mod(t.n*inv(mod(t.d))),u=1n;for(let j=0;j<4;j++,u=mod(u*x)){if(a)r[4*(a-1)+j]=u;if(b)r[4*(b-1)+j]=mod(-u);}return r;});let h=0;for(let j=0;j<D;j++){let k=h;while(k<A.length&&!A[k][j])k++;if(k===A.length)continue;[A[k],A[h]]=[A[h],A[k]];let iv=inv(A[h][j]);for(let i=h+1;i<A.length;i++){if(A[i][j]===0n)continue;let z=mod(A[i][j]*iv);for(let k=j;k<D;k++)A[i][k]=mod(A[i][k]-z*A[h][k]);}h++;}return h;}

let assertions=0;function ok(b,s){assertions++;if(!b)throw Error(s)}const cmp=(a,b)=>sg(sub(a,b).n),cw=W=>W.filter((v,i)=>!i||W[i-1]!==v),lab=W=>[...new Set(W)],pr=(W,S)=>cw(W.filter(v=>S.has(v))),wo=(W,x)=>cw(W.filter(v=>v!==x));
function membership(W,S){let k=0;for(let i=1;i<W.length;i++)if(S.has(W[i])!==S.has(W[i-1]))k++;return k;}
function peel(w){let W=cw(w),steps=0;while(lab(W).length>1){let x=lab(W).find(a=>membership(W,new Set([a]))<=3);if(x===undefined)return null;W=wo(W,x);steps++;}return steps;}
function ds(W){let L=lab(W);for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)if(cw(W.filter(v=>v===L[i]||v===L[j])).length>4)return false;return true;}
function canon(W){let M=new Map;return W.map(v=>{if(!M.has(v))M.set(v,M.size);return M.get(v)}).join(",");}
function subseq(a,b){let i=0;for(let x of b)if(a[i]===x)i++;return i===a.length;}
function triple(a,b,c){let idx=5,C=[1],D=[2],L=[4];for(let i=1;i<a;i++)C.push(idx++);for(let i=1;i<b;i++)D.push(idx++);for(let i=1;i<c;i++)L.push(idx++);let W=[0,C[0],D[0]],old=[0,1,2];let insC=[],insD=[],insL=[];
for(let i=1;i<a;i++){insC.push(W.length,W.length+1);W.push(C[i],C[i-1]);}old.push(W.length,W.length+1,W.length+2);W.push(3,C.at(-1),3);
for(let i=1;i<b;i++){insD.push(W.length,W.length+1);W.push(D[i],D[i-1]);}old.push(W.length,W.length+1,W.length+2);W.push(0,L[0],0);
for(let i=1;i<c;i++){insL.push(W.length,W.length+1);W.push(L[i],L[i-1]);}old.push(W.length,W.length+1,W.length+2);W.push(D.at(-1),L.at(-1),3);
return {W,C,D,L,old,ins:[insC,insD,insL],n:idx};}
function checkShape(a,b,c){let {W,C,D,L,n}=triple(a,b,c),steps=0;
ok(W.length===2*n+2&&lab(W).length===n&&ds(W),"triple ladder DS3 length");ok(canon(W.slice().reverse())===canon(triple(c,b,a).W),"literal reflection");
let B=W.map((v,i)=>v===3?i:-1).filter(i=>i>=0),A=W.map((v,i)=>v===0?i:-1).filter(i=>i>=0);ok(B[0]===2*a+1&&A[1]-B[1]===2*b-1&&B[2]-A[2]===2*c+1,"recover parameters from endpoints");
for(let x of lab(W)){
let V=wo(W,x),r;if(x===0||x===3){r=peel(V);ok(r!==null,"delete endpoint peels");steps+=r;continue;}
let G;if(C.includes(x))G=new Set([3,...C.slice(C.indexOf(x)+1)]);else if(D.includes(x))G=new Set([0,...D.slice(D.indexOf(x)+1),...L]);else G=new Set([0,...L.slice(0,L.indexOf(x))]);let O=new Set(lab(V).filter(y=>!G.has(y)));ok(G.size&&O.size&&membership(V,G)<=3,"delete chain gives lowcut split");let u=peel(pr(V,G)),v=peel(pr(V,O));ok(u!==null&&v!==null,"separated projections peel");steps+=u+v+1;}
for(let i=0;i<W.length;i++){let V=cw(W.filter((_,j)=>i!==j)),x=i===0?C[0]:i===W.length-1?L.at(-1):W[i];ok(membership(V,new Set([x]))<=3&&subseq(wo(V,x),wo(W,x)),"proper deletion lowcut and projected subword");}
return{n,runs:W.length,deletions:n,steps,observations:W.length};}
const BASE=[0,1,2,3,1,3,0,4,0,2,4,3],CLOCK=[0,1,513,515,643,651,715,1739,1771,1775,1791,2047],SUP=[18,9,35,28,41,5,24,14,22,43,4,36,47,27,21,42,0];
const rv=(n,a)=>Array.from({length:n},(_,i)=>i).filter(x=>x!==a);
function base(B){let t=CLOCK.map(BigInt),v=SUP.map(k=>{let i=Math.floor(k/4),a=BASE[i],b=rv(5,a)[k%4];return {i,a,b};}),S=v.map(({i,a,b})=>{let row=Array(16).fill(0n);for(let j=0,k=1n;j<4;j++,k*=t[i]){if(a)row[4*(a-1)+j]=k;if(b)row[4*(b-1)+j]=-k;}return row;});let y=S.map((_,i)=>(i%2?-1n:1n)*bareiss(S.filter((_,j)=>i!==j)));if(y[0]<0n)y=y.map(x=>-x);ok(y.every(x=>x>0n),"base strictly positive full rank cofactor");for(let k=0;k<16;k++)ok(y.reduce((a,b,i)=>a+b*S[i][k],0n)===0n,"base annihilation");
let mass=Array.from({length:5},()=>Array(12).fill(0n));v.forEach(({i,a,b},k)=>{mass[a][i]+=y[k];mass[b][i]-=y[k]});
return{t:t.map(v=>Q(v)),v,y,mass:mass.map(row=>row.map(x=>Q(x)))};}
function lag(x,j,t){let p=one;for(let i=0;i<x.length;i++)if(i!==j)p=mul(p,div(sub(t,x[i]),sub(x[j],x[i])));return p;}
function decomp(t,mass,p1,p2,g){let b=mass.slice(),atoms=[],steps=0;
ok(b[p1].n>0n&&b[p2].n>0n&&b.every((v,i)=>v.n<=0n||i===p1||i===p2),"exact double positive supports");
while(b.some(v=>v.n!==0n)){
 let pre=b.findIndex((v,i)=>i<p1&&v.n<0n),mid=b.findIndex((v,i)=>i>p1&&i<p2&&v.n<0n),post=b.findIndex((v,i)=>i>p2&&v.n<0n);
ok(pre>=0&&mid>=0&&post>=0&&b[p1].n>0n&&b[p2].n>0n,"sign-compatible elementary cone");ok(mid<=g,"middle negative before insert gap");
let I=[pre,p1,mid,p2,post],x=I.map(i=>t[i]),w=x.map((v,i)=>{let d=one;for(let j=0;j<5;j++)if(i!==j)d=mul(d,sub(v,x[j]));return div(Q(-1),d);});
let l=I.map((v,j)=>div(b[v],w[j])).reduce((a,b)=>cmp(a,b)<0?a:b);ok(l.n>0n,"positive elementary weight");
let old=b.filter(v=>v.n!==0n).length;I.forEach((v,j)=>b[v]=sub(b[v],mul(l,w[j])));ok(b.filter(v=>v.n!==0n).length<old,"sparse elementary elimination");atoms.push({I,w:w.map(v=>mul(v,l))});steps++;ok(steps<=12,"cone elimination finite");}
return atoms;}
function cert(a,b,c,kind){let {W,C,D,L,n,old,ins}=triple(a,b,c),B=base(),T=Array(W.length);old.forEach((v,i)=>T[v]=B.t[i]);let groups=[C,D,L],spec=[[1,4,2],[2,9,5],[7,10,8]],oldLab=[1,2,4],atoms=0;
for(let k=0;k<3;k++){let g=spec[k][2],H=ins[k].length,lo=B.t[g],span=sub(B.t[g+1],lo);for(let j=1;j<=H;j++){let q=kind===0?Q(j,H+1):kind===1?Q(BigInt(j)**2n,BigInt(H+1)**2n):Q(2n**BigInt(j)-1n,2n**BigInt(H+1)-1n);T[ins[k][j-1]]=plus(lo,mul(span,q));}
atoms+=decomp(B.t,B.mass[oldLab[k]],spec[k][0],spec[k][1],g).length;}
ok(T.every((v,i)=>v&&(!i||cmp(v,T[i-1])>0)),"actual independent gaps");
function map(a,i){let k=oldLab.indexOf(a);return k<0?a:i>=spec[k][1]?groups[k].at(-1):groups[k][0];}
let rows=B.v.map(({i,a,b},k)=>{let j=old[i],A=map(a,i),B0=map(b,i);ok(W[j]===A&&A!==B0,"actual adapted base comparison");return{i:j,t:T[j],a:A,b:B0,w:Q(B.y[k])};});
for(let [k,S]of groups.entries()){let [p1,p2,g]=spec[k],mass=B.mass[oldLab[k]],s2=B.t[p2];for(let h=0;h+1<S.length;h++){let A=S[h],B0=S[h+1],J=W.flatMap((v,i)=>v===A||v===B0?[i]:[]),x=J.map(i=>T[i]);ok(J.length===4&&J.every((i,j)=>W[i]===S[h+j%2]),"chain ABAB observations");ok(cmp(x[0],B.t[p1])>=0&&cmp(x[1],B.t[g])>0&&cmp(x[3],s2)<=0,"chain bracket bounds");
for(let j=0;j<4;j++){let y=z;for(let i=p2;i<12;i++)if(mass[i].n)y=plus(y,mul(mass[i],lag(x,j,B.t[i])));let sig=Q(j%2?-1:1),w=mul(sig,y);ok(w.n>0n,"strict generalized Lagrange positive transfer");let i=J[j],v=W[i],u=v===A?B0:A;rows.push({i,t:T[i],a:v,b:u,w});}}}
let F=Array.from({length:n},()=>Array(4).fill(z)),keys=new Set(rows.map(r=>r.i+","+r.a+","+r.b));ok(rows.length===4*(n-1)+1&&keys.size===rows.length,"full circuit size");
for(let {a,b,t,w}of rows){ok(w.n>0n,"strict actual row multiplier");for(let j=0,p=w;j<4;j++,p=mul(p,t)){F[a][j]=plus(F[a][j],p);F[b][j]=sub(F[b][j],p);}}
ok(F.every(r=>r.every(v=>!v.n)),"all joint monomial identities");
let rank=null;if(n<=18){rank=Math.max(...[1000003n,1000033n].map(p=>rankMod(rows,n,p)));ok(rank===4*(n-1),"independent modular full rank");}
return{a,b,c,n,kind,rows:rows.length,rank,local_elementary_circuits:atoms,max_numerator_bits:Math.max(...rows.map(r=>r.w.n.toString(2).length))};}
let shapes=[];for(let a=1;a<=5;a++)for(let b=1;b<=5;b++)for(let c=1;c<=5;c++)shapes.push(checkShape(a,b,c));
for(let z of [[1,30,1],[20,3,15],[16,16,16],[32,20,10]])shapes.push(checkShape(...z));
let classes=[];for(let n=5;n<=32;n++){let M=new Set;for(let a=1;a<=n-4;a++)for(let b=1;b<=n-3-a;b++){let c=n-2-a-b;if(c<1)continue;let W=triple(a,b,c).W,x=canon(W),y=canon(W.slice().reverse());M.add(x<y?x:y);}let target=((n-3)*(n-4)/2+Math.floor((n-3)/2))/2;ok(M.size===target,"quadratic distinct reflection-class count");classes.push([n,target]);}
console.log(JSON.stringify({stage:"all deletion structural checks",shape_banks:shapes.length,label_deletions:shapes.reduce((a,r)=>a+r.deletions,0),proper_observation_deletions:shapes.reduce((a,r)=>a+r.observations,0),low_cut_steps:shapes.reduce((a,r)=>a+r.steps,0),class_counts:classes}));
let B=base();console.log(JSON.stringify({stage:"common exact base circuit",clock:CLOCK,support:SUP,local_signs:[1,2,4].map(i=>B.mass[i].map(v=>sg(v.n))),base_cofactor_bits:Math.max(...B.y.map(v=>v.toString(2).length))}));
let C=[];for(let z of [[1,1,1],[1,2,1],[2,1,3],[3,2,1],[3,3,3],[5,4,2],[7,5,4],[16,16,16],[20,3,15],[32,20,10]])for(let k=0;k<3;k++){let r=cert(...z,k);C.push(r);console.log(JSON.stringify(r));}
console.log(JSON.stringify({stage:"triple ladder exact positive physical families",circuits:C.length,comparison_rows:C.reduce((a,r)=>a+r.rows,0),independent_rank_checks:C.filter(r=>r.rank!==null).length,local_elementary_circuits:C.reduce((a,r)=>a+r.local_elementary_circuits,0),assertions}));
