// Physical paired-pulse extension and 5-label partial exact language classification.
// Node 18+, combinatorial exact tests of the priority-class sharp odd-degree capacity.
function run(n,minL){let N=n*(n-1)/2,edges=Array.from({length:n},()=>[]),M=0;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){edges[a].push([M,1]);edges[b].push([M,2]);M++}let hist=[],last=new Int8Array(N),len=new Int8Array(N),entries=new Int8Array(n*(n-1)),sides=new Int8Array(n*(n-1));for(let i=0;i<n;i++)for(let j=0;j<n-1;j++){entries[i*(n-1)+j]=edges[i][j][0];sides[i*(n-1)+j]=edges[i][j][1];}
let W=new Uint8Array(100),save=new Uint8Array(100*n),old=new Uint8Array(100*n),calls=0,candidates=[],all=0;
function dfs(k,L){calls++;if(k===n){all++;hist[L]=(hist[L]||0)+1;if(L>=minL){let s="";for(let i=0;i<L;i++)s+=W[i];candidates.push(s)}}for(let x=0;x<k+(k<n);x++){if(L&&W[L-1]===x)continue;let pos=L*n,ok=true,from=x*(n-1),end=from+n-1;for(let j=from;j<end;j++){let e=entries[j],s=sides[j];if(last[e]!==s){if(len[e]===4){ok=false;break}save[pos]=e;old[pos++]=last[e];last[e]=s;len[e]++;}}if(ok){W[L]=x;dfs(Math.max(k,x+1),L+1)}while(pos>L*n){let e=save[--pos];last[e]=old[pos];len[e]--;}}}dfs(0,0);return {hist,calls,all,candidates};}
function rangeRows(w,d){let r=d+1,L=w.length,S=new Set,n=Math.max(...w)+1;for(let a=0;a<n;a++)for(let i=0;i+r<L;i++){let start=w[i]===a,j=i+1,need=!start,run=1;while(run<r&&j<L){if((w[j]===a)===need){run++;need=!need;}j++}if(run!==r)continue;for(let k=j;k<L;k++)if((w[k]===a)===need){let sign=(start? -1:1)*(r%2===0?1:-1);S.add(i+"|"+(k-r)+"|"+sign);}}return [...S].map(v=>v.split("|").map(Number));}
function bruteRows(w,d){let C=new Set,r=d+1,I=[];function rec(a){if(I.length===r+1){let p=w[I[0]],q=w[I[1]];if(I.every((i,j)=>(w[i]===p)===(j%2===0)))C.add(I[0]+"|"+(I.at(-1)-r)+"|"+(r%2===0?-1:1));if(I.every((i,j)=>(w[i]===q)===(j%2===1)))C.add(I[0]+"|"+(I.at(-1)-r)+"|"+(r%2===0?1:-1));return;}for(let j=a;j<=w.length-(r+1-I.length);j++){I.push(j);rec(j+1);I.pop();}}rec(0);return C;}
function recogn(R,m){let count=Array.from({length:Math.max(0,m)},()=>[0,0]),ids=new Set(R.map((_,j)=>j)),order=[];for(let [a,b,s] of R)for(let h=a;h<=b;h++)count[h][s>0?1:0]++;while(ids.size){let k=count.findIndex(([x,y])=>!!x!==!!y);if(k<0)return{ok:false,order,remaining:ids.size};let sg=count[k][0]?-1:1;order.push([k,sg]);for(let j of [...ids]){let [a,b,s]=R[j];if(a<=k&&k<=b){ids.delete(j);for(let h=a;h<=b;h++)count[h][s>0?1:0]--;}}}return{ok:true,order};}
function checked(R,m,O){let rank=Array(m).fill(0),s=Array(m).fill(0);O.forEach(([i,v],j)=>{rank[i]=O.length-j;s[i]=v});for(let [a,b,v] of R){let t=a;for(let j=a+1;j<=b;j++)if(rank[j]>rank[t])t=j;if(!rank[t]||s[t]!==v)return false;}return true;}
function lower(n,d){let r=d+1,m=r/2,w=[0];for(let a=2;a<n;a++)for(let j=0;j<m-1;j++)w.push(a,0);for(let j=0;j<d;j++)w.push(j%2?0:1);for(let a=2;a<n;a++)w.push(a,1);let k=(r-2)*(n-2)-1,O=[];if(k>=0){O.push([k,1]);for(let j=0;j<k;j++)O.push([j,j%2?1:-1]);for(let j=k+1;j<w.length-r;j++)O.push([j,j%2?-1:1]);}return{w,O};}

function comp(w){return [...w].filter((a,i)=>!i||a!==w[i-1]);}
function ds(w){let n=Math.max(...w)+1,p=Array.from({length:n},()=>Array(n).fill(-1)),r=Array.from({length:n},()=>Array(n).fill(0));for(let x of w)for(let y=0;y<n;y++)if(x!==y){let a=Math.min(x,y),b=Math.max(x,y);if(p[a][b]!==x){p[a][b]=x;if(++r[a][b]>4)return false}}return true;}
function parts(n){let A=[],w=[];function go(k,h){if(k===n){if(h>1&&h<n)A.push(w.slice());return;}for(let a=0;a<=h;a++){w.push(a);go(k+1,Math.max(h,a+1));w.pop()}}go(0,0);return A;}
function coarse(w,n){let P=parts(n);for(let p of P)if(ds(comp(w.map(a=>p[a]))))return p;return null;}
function pulse(w){let n=Math.max(...w)+1;for(let b=0;b<n;b++){let J=[];w.forEach((x,i)=>{if(x===b)J.push(i)});if(J.length!==2)continue;for(let a=0;a<n;a++)for(let z=0;z<n;z++)if(a!==z&&a!==b&&z!==b){let W=w.slice();W[J[0]]=a;W[J[1]]=z;if(!ds(comp(W)))continue;let k=1;for(let j=J[0]+1;j<J[1];j++){let x=W[j],need=k%2?z:a;if(x===need)k++;}if(k>=3)return{b,a,z,J};}}return null;}
function causalFit(target,pattern){let W=[...target].map(Number),P=[...pattern].map(Number),M=Array(7).fill(-1),inv=Array(7).fill(-1),U=[];function go(k,i){if(k===P.length)return U.slice();let a=P[k],b=M[a];for(let j=i;j<=W.length-(P.length-k);j++){let x=W[j];if(x!==b&&(b!==-1||inv[x]!==-1))continue;let fresh=b===-1;if(fresh){M[a]=x;inv[x]=a}U.push(j);let q=go(k+1,j+1);if(q)return q;U.pop();if(fresh){M[a]=-1;inv[x]=-1}}return null}return go(0,0);}
function partial(s,I,n){let U=[...new Set(I.map(j=>Math.floor(j/(n-1))))].sort((a,b)=>a-b),P=U.map(i=>s[i]).join("");return [P,U];}

function rows(W,T){let n=Math.max(...W)+1;return W.flatMap((a,i)=>Array.from({length:n},(_,j)=>j).filter(b=>b!==a).map(b=>{let r=Array(4*(n-1)).fill(0n),v=1n;for(let k=0;k<4;k++){if(a)r[4*(a-1)+k]=v;if(b)r[4*(b-1)+k]=-v;v*=T[i]}return r}))}
function farkas(W,t){let AS=rows(W,t.map(BigInt)),n=AS.length,m=AS[0].length+1,tot=n+m,D=1n,A=Array.from({length:m},(_,i)=>{let r=Array(tot+1).fill(0n);for(let j=0;j<n;j++)r[j]=i===m-1?1n:AS[j][i];r[n+i]=1n;r[tot]=i===m-1?1n:0n;return r}),B=Array.from({length:m},(_,i)=>n+i);
 for(let it=0;it<10000;it++){
 let j=0;for(;j<tot;j++){let c=j<n?0n:D;for(let i=0;i<m;i++)if(B[i]>=n)c-=A[i][j];if(c<0n)break}
 if(j===tot){let residual=B.reduce((s,b,i)=>s+(b>=n?A[i][tot]:0n),0n);let ids=B.flatMap((b,i)=>b<n&&A[i][tot]>0n?[b]:[]),y=ids.map(b=>A[B.indexOf(b)][tot]);
 let scores=Array.from({length:m-1},(_,j)=>-B.reduce((s,b,i)=>s+(b>=n?A[i][n+j]:0n),0n));return {scores:scores.map(String),okneg:residual===0n,it,support:ids,y:y.map(String),residual:String(residual),D:String(D)}}
 let k=-1;for(let i=0;i<m;i++)if(A[i][j]>0n){if(k===-1){k=i;continue}let a=A[i][tot]*A[k][j],b=A[k][tot]*A[i][j];if(a<b||a===b&&B[i]<B[k])k=i}
 if(k===-1)throw Error("unbounded");
 let P=A[k][j];for(let i=0;i<m;i++)if(i!==k){let v=A[i][j];for(let l=0;l<=tot;l++){let x=(P*A[i][l]-v*A[k][l]);A[i][l]=x/D;}}D=P;B[k]=j;
 }throw Error("Bland limit");
}

const badPatterns=["012313040243","0120302414234"];
let A=run(5,5).candidates,ct=[0,0,0,0,0],ears=[],unresolved=[];
for(let s of A){let w=[...s].map(Number),p;if(coarse(w,5)){ct[0]++;continue;}if(recogn(rangeRows(w,3),w.length-4).ok){ct[1]++;continue;}if(badPatterns.some(a=>causalFit(s,a))){ct[2]++;continue;}p=pulse(w);if(p){ct[3]++;ears.push([s,p]);continue;}ct[4]++;unresolved.push(s);}
if(ct.join(",")!=="17189,62,47,117,6")throw Error("coverage changed");
console.log(JSON.stringify({stage:"disjoint five-label stock",total:A.length,macro_coarsening:ct[0],priority_only:ct[1],physical_negative_by_two_templates:ct[2],paired_pulse_ear:ct[3],six_exact_template_residual:unresolved}));

const exact4=["010202131323","010203031323","010203032123","010203032313","012103031323"];
function canon(s){let L=[...new Set(s)];return [...s].map(v=>L.indexOf(v)).join("")}
let max5=A.filter(s=>s.length===16),negative=[],positive=[],extra=[];
for(let s of max5){if(badPatterns.some(w=>causalFit(s,w))){negative.push(s);continue;}positive.push(s);let w=[...s].map(Number),p=pulse(w);
if(recogn(rangeRows(w,3),w.length-4).ok||unresolved.includes(s))continue;
if(!p)throw Error("positive extremal not actual ear");let [i,j]=p.J;if(!(i>0&&j<w.length-1&&w[i-1]===p.a&&w[i+1]===p.a&&w[j-1]===p.z&&w[j+1]===p.z))throw Error("pulse endpoints not redundant old switches");let V=w.slice();V[i]=p.a;V[j]=p.z;let U=canon(comp(V).join(""));if(!exact4.includes(U))throw Error("not maximum smaller template");extra.push([s,U]);}
if(negative.length!==9||positive.length!==49||extra.length!==37)throw Error("wrong maximum-word count");
console.log(JSON.stringify({stage:"complete arbitrary exact switch capacity language at length sixteen",canonical_maximum_DS3_words:max5.length,negative_physical_clocks:negative.length,exact_15_switch_primitives:positive.length,additional_paired_pulse_primitives:extra.length}));
let chosen=positive;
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


function matrix(w,t){let n=Math.max(...w)+1;return t.map((s,i)=>{let row=Array(4*(n-1)).fill(0n);for(let j=0,v=1n;j<4;j++,v*=s){if(w[i])row[4*(w[i]-1)+j]=v;if(w[i+1])row[4*(w[i+1]-1)+j]=-v;}return row;});}
function bareiss(L){let m=L.map(a=>a.slice()),n=m.length,p=1n,sign=1n;for(let j=0;j<n-1;j++){let k=j;while(k<n&&!m[k][j])k++;if(k===n)return 0n;if(k!==j){[m[k],m[j]]=[m[j],m[k]];sign=-sign}
 let q=m[j][j];for(let i=j+1;i<n;i++){for(let h=j+1;h<n;h++)m[i][h]=(m[i][h]*q-m[i][j]*m[j][h])/p;m[i][j]=0n;}p=q;}return sign*m[n-1][n-1];}


let W=chosen,seed=207544;function rnd(m){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%m;}
function scoreBank(w,T,den){let dimen=Math.max(...w)+1,M=matrix(w,T),n=M[0].length,P=Array.from({length:n},(_,j)=>(j%2?-1n:1n)*bareiss(M.map(row=>row.filter((_,k)=>k!==j))));if(!P.some(x=>x))throw Error("nonfull rank");let first=P.slice(0,4).reduceRight((s,a)=>s*(T[0]-1n)+a,0n);
if(!first)throw Error("no initial orientation");let dir=first<0n?1n:-1n;P=P.map(v=>v*dir);let F=[[],...Array.from({length:dimen-1},(_,i)=>P.slice(4*i,4*i+4).map((v,k)=>Q(v*den**BigInt(k))))];return{P,F,Tq:T.map(v=>Q(v,den))};}
function coeffSgn(f){return f.length===4?f[3].n:0n;}
function strictTail(F,w){let a=coeffSgn(F[w[0]]),b=coeffSgn(F[w.at(-1)]);return F.every((f,i)=>i===w[0]||coeffSgn(f)>a)&&F.every((f,i)=>i===w.at(-1)||coeffSgn(f)<b);}
function reverseCanon(s){let t=[...s].reverse(),N=[...new Set(t)];return t.map(v=>N.indexOf(v)).join("");}

let rngs=0,checks=0;for(let s of W)for(let h=0;h<8;h++){let t=[],x=BigInt(40-rnd(80)),g=Array.from({length:15},(_,i)=>i);if(h%3===2)for(let i=g.length-1;i>0;i--){let j=rnd(i+1);[g[i],g[j]]=[g[j],g[i]]}for(let i of g){x+=h%3===0?BigInt(1+rnd(300)):h%3===1?BigInt(1+rnd(11)):3n**BigInt(i);t.push(x);}let w=[...s].map(Number),B=scoreBank(w,t,BigInt(1+rnd(11)));if(!audit(B.F,w,B.Tq)||!strictTail(B.F,w))throw Error("bad full maximum bank");rngs++;}
console.log(JSON.stringify({stage:"full extremal physical clock language exact controls",full_rank_rational_banks:rngs,rival_switch_and_all_interval_checks:auditChecks}));
let chain=[0,1,0,1],C=[],previous=auditChecks;for(let n=2;n<=12;n++){let w=chain.slice();for(let h=0;h<2;h++){let t=[],x=0n;for(let i=0;i<w.length-1;i++){x+=BigInt(1+rnd(100));t.push(x);}let B=scoreBank(w,t,BigInt(1+rnd(9)));if(!audit(B.F,w,B.Tq)||!strictTail(B.F,w))throw Error("terminal chain exact control");}if(w.length!==4*(n-1))throw Error("length");if(n>=4&&[...new Set(w)].some(v=>w.filter(x=>x===v).length<3))throw Error("lost multiplicity");C.push([n,w.length]);let H=w.at(-2),Z=w.at(-1);chain=w.slice(0,-2).concat(H,n,H,n,Z,n);}
let obstruction=[0,1,0,2,0,2,1,3,1,3,2,3],V=[...obstruction],first=[1,2,3,4,8],second=[1,2,6,7,8];if(first.some((i,j)=>(V[i]===0)!==(j%2===1))||second.some((i,j)=>(V[i]===1)!==(j%2===0)))throw Error("not opposite support");
console.log(JSON.stringify({stage:"arbitrary-size terminal ear chain",tested_n_runs:C,full_rank_banks:C.length*2,additional_exact_audits:auditChecks-previous,identical_interval_opposite_signs:[first,second],support_interval:[1,4]}));
