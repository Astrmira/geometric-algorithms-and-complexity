// Exact six-label maximum-language classification and general shortest new obstruction motifs.
// New literal bad clocks, each support rows zero-based with increasing rival and time order.
const badNew=[{"s":"01231304054253","gaps":[7,9,8,6,11,1,5,4,3,2,10,0,12],"R":11,"I":[62,34,22,10,1,16,69,0,43,25,33,53,35,59,11,54,5,68,49,31,26],"P":"01231304054253"},{"s":"01231342050453","gaps":[7,9,8,6,11,1,5,4,3,2,10,0,12],"R":11,"I":[5,57,58,38,54,44,3,32,1,11,22,16,41,59,64,27,45,26,0,69,2],"P":"01231342050453"},{"s":"012030241545235","gaps":[3,10,6,12,7,0,9,1,11,2,8,13,5,4],"R":5,"I":[10,43,20,69,54,49,59,73,52,36,8,46,17,0,5,62,30,27,44,16,21],"P":"012030241545235"},{"s":"012030414252354","gaps":[13,8,4,11,3,7,10,9,5,12,1,2,0,6],"R":3,"I":[59,0,20,38,10,27,16,5,68,62,33,12,54,48,52,41,74,37,49,25,1],"P":"012030414252354"},{"s":"0120302414525435","gaps":[0,3,4,14,1,8,10,12,6,9,2,11,13,7,5],"R":4,"I":[5,78,11,59,52,17,49,54,0,6,43,30,27,46,36,20,73,16,69,62,31],"seed":0,"P":"0120302414525435"}];
const badOld=["012313040243","0120302414234"];
const excursion=["01020303242415154345","01210303132425254345","01210303141425254345","01210303141425254535"];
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
function orderedChain(V,i,j,a,z){let L=[...new Set(V)],E=[];for(let u of L)for(let v of L)if(u!==v){let A=[];for(let k=i;k<=j;k++)if(V[k]===u||V[k]===v){if(!A.length||A.at(-1).name!==V[k])A.push({name:V[k],first:k,last:k});else A.at(-1).last=k;}if(A.length===4&&A[0].name===u&&A[3].name===v)E.push({u,v,lo:A[2].last,hi:A[3].first});}
let visited=new Set([a]);function go(x,k,P){if(x===z)return P;for(let e of E)if(e.u===x&&e.lo>=k&&!visited.has(e.v)){visited.add(e.v);let p=go(e.v,e.hi,[...P,e]);visited.delete(e.v);if(p)return p;}return null;}return go(a,i-1,[]);}
function canon(s){let M=new Map;return [...s].map(a=>{if(!M.has(a))M.set(a,M.size);return M.get(a)}).join("");}
const oldPat=s=>s.length>=12&&badOld.some(p=>causalFit(s,p)),
newPat=s=>s.length>=14&&badNew.some(z=>causalFit(s,z.P)||causalFit(s,[...z.P].reverse().join("")));
const oldTemplates=new Set(run(5,16).candidates.filter(s=>s.length===16&&!oldPat(s)));
if(oldTemplates.size!==49)throw Error("five exact primitives");
function isbad(V){return oldPat(V.join(""));}
// Actual paired-pulse recognition to a universally repeat-sampleable five-label old stock.
function pulse5(w){for(let b=0;b<6;b++){let J=[];w.forEach((x,i)=>{if(x===b)J.push(i)});if(J.length!==2)continue;for(let a=0;a<6;a++)for(let z=0;z<6;z++)if(a!==z&&a!==b&&z!==b){let W=w.slice();W[J[0]]=a;W[J[1]]=z;let k=1;for(let j=J[0]+1;j<J[1]&&k<3;j++)if(W[j]===(k%2?z:a))k++;if(k<3)continue;let V=comp(W);if(ds(V)&&!isbad(V))return [b,a,z];}}return null;}
function merged(w,a,b){let last=Array(6).fill(-1),runs=Array(6).fill(0);for(let x of w){if(x===a||x===b){for(let j=0;j<6;j++)if(j!==a&&j!==b&&last[j]!==1){last[j]=1;if(++runs[j]>4)return null;}}else if(last[x]!==0){last[x]=0;if(++runs[x]>4)return null;}}return comp(w.map(x=>x===b?a:x));}
let W=run(6,6).candidates,oldNeg=0,counts=[0,0,0,0],R=[],max20=[],shortResidual=[],P4=parts(6).filter(p=>Math.max(...p)+1<5);
for(let s of W){if(oldPat(s)){oldNeg++;continue;}if(s.length===20)max20.push(s);let w=[...s].map(Number),N=Array(6).fill(0);for(let x of w)N[x]++;
if(N.some((c,i)=>c===1||c===2&&(w[0]===i||w.at(-1)===i))){counts[0]++;continue;}
let ok=false;outer:for(let a=0;a<6;a++)for(let b=a+1;b<6;b++){let V=merged(w,a,b);if(V&&!isbad(V)){ok=true;break outer;}}if(ok){counts[1]++;continue;}
if(pulse5(w)){counts[2]++;continue;}
if(P4.some(p=>ds(comp(w.map(x=>p[x]))))){counts[1]++;continue;}
if(recogn(rangeRows(w,3),w.length-4).ok){counts[3]++;continue;}
R.push(s);if(s.length<=15)shortResidual.push(s);}
if(W.length!==862663||oldNeg!==12046||counts.join(",")!=="718833,117355,13863,0"||R.length!==566||shortResidual.length!==25||shortResidual.some(s=>!newPat(s)))throw Error("coverage counts");
console.log(JSON.stringify({stage:"full six-letter initial reduction",all_canonical:W.length,old_subsequence_negatives:oldNeg,singleton_boundary_cut:counts[0],proper_macro_coarsening:counts[1],ordinary_paired_pulse:counts[2],priority_only:counts[3],residual:R.length,short_residual_negatives:shortResidual.length,shortest_new_bad_length:Math.min(...shortResidual.map(s=>s.length))}));

function terminal(s){let B=[...s];for(let rev=0;rev<2;rev++){let V=rev?B.slice().reverse():B,tail=V.slice(-6);if(canon(tail)==="010121"){let H=tail[0],Z=tail[4],b=tail[1];if(V.filter(x=>x===b).length===3){let old=V.slice(0,-6).concat(H,Z);if(oldTemplates.has(canon(old))&&comp(old.filter(x=>x===H||x===Z)).length===4)return true;}}}return false;}
function exactPulse(s,stack){let V=[...s];for(let b of new Set(V)){let J=V.map((v,i)=>v===b?i:-1).filter(i=>i>=0);if(J.length!==2)continue;let [i,j]=J;if(i===0||j===V.length-1||V[i-1]!==V[i+1]||V[j-1]!==V[j+1]||V[i-1]===V[j-1])continue;
let a=V[i-1],z=V[j-1],B=V.slice();B[i]=a;B[j]=z;if(!oldTemplates.has(canon(comp(B))))continue;if(!stack){let pair=comp(B.slice(i,j+1).filter(v=>v===a||v===z));if(pair.length===4&&pair[0]===a&&pair[3]===z)return true;}else{let p=orderedChain(B,i,j,a,z);if(p)return p;}}return null;}
let exact=[],exCounts=[0,0,0,0],maxBad=0;
for(let s of max20){if(newPat(s)){maxBad++;continue;}let k=terminal(s)?0:exactPulse(s,false)?1:exactPulse(s,true)?2:excursion.includes(s)?3:-1;if(k<0)throw Error("unknown max20 "+s);exCounts[k]++;exact.push(s);}
if(exCounts.join(",")!=="93,588,41,4"||maxBad!==16)throw Error("exact switch language counts");
for(let s of excursion.slice(0,3)){let V=[...s],J=V.map((x,i)=>x==="5"?i:-1).filter(i=>i>=0),H=V[J[0]-1],Z=V.at(-2);if(J.join(",")!=="13,15,19")throw Error("excursion template");V[J[0]]=H;V[J[1]]=H;V[J[2]]=Z;let old=comp(V);if(!oldTemplates.has(canon(old))||comp(old.filter(x=>x===H||x===Z)).join("")!==H+Z+H+Z)throw Error("no old excursion bank");}
let remain=[],negative=0,covered=0,minBad=[];
for(let s of R){if(newPat(s)){negative++;if(s.length<=15)minBad.push(s);continue;}if(exact.some(t=>causalFit(t,s)))covered++;else remain.push(s);}
if(exact.length!==726||negative!==427||covered!==137||remain.join("|")!=="0102030324215153545|0102030341425254535")throw Error("late residual classification");
let oldMaxBad=W.filter(s=>s.length===20&&oldPat(s)).length;
console.log(JSON.stringify({stage:"six-letter exact maximal language and additional residual coverage",all_length_20:oldMaxBad+max20.length,length20_actual_negatives:oldMaxBad+maxBad,exact_length20:exact.length,terminal_ears:exCounts[0],ordinary_ears:exCounts[1],ordered_chain_stacked_ears:exCounts[2],excursion_ears:exCounts[3],new_physical_negatives:negative,subword_of_exact20:covered,all_known_physical_positives:counts.reduce((a,b)=>a+b,0)+covered,all_known_physical_negatives:oldNeg+negative,unclassified:remain}));
console.log(JSON.stringify({stage:"short new minimal physical obstructions",all_residual_short_bad_words:minBad,minimal_new_patterns:badNew.filter(z=>z.s.length<=15).map(z=>z.s),reversal_orbits:"new length 14: 2; new length 15: 2"}));
{
function bareiss(L){let m=L.map(a=>a.slice()),n=m.length,p=1n,sign=1n;for(let j=0;j<n-1;j++){let k=j;while(k<n&&!m[k][j])k++;if(k===n)return 0n;if(k!==j){[m[k],m[j]]=[m[j],m[k]];sign=-sign}
 let q=m[j][j];for(let i=j+1;i<n;i++){for(let h=j+1;h<n;h++)m[i][h]=(m[i][h]*q-m[i][j]*m[j][h])/p;m[i][j]=0n;}p=q;}return sign*m[n-1][n-1];}

function rows(W,T){let n=Math.max(...W)+1;return W.flatMap((a,i)=>Array.from({length:n},(_,j)=>j).filter(b=>b!==a).map(b=>{let r=Array(4*(n-1)).fill(0n),v=1n;for(let k=0;k<4;k++){if(a)r[4*(a-1)+k]=v;if(b)r[4*(b-1)+k]=-v;v*=T[i]}return r}))}

const prime=1000003n,mod=x=>(x%prime+prime)%prime;
function inv(a){let s=1n,e=prime-2n;while(e){if(e&1n)s=mod(s*a);a=mod(a*a);e>>=1n}return s}
function piv(S){let A=S.map(row=>row.map(mod)),cols=[];for(let j=0;j<A[0].length&&cols.length<A.length;j++){
 let u=cols.length,k=u;while(k<A.length&&!A[k][j])k++;if(k===A.length)continue;[A[k],A[u]]=[A[u],A[k]];let iq=inv(A[u][j]);for(let i=u+1;i<A.length;i++){let s=mod(A[i][j]*iq);for(let h=j;h<A[i].length;h++)A[i][h]=mod(A[i][h]-s*A[u][h]);}cols.push(j)
}return cols}
function certify(word,sel,R=8n){let w=[...word].map(Number),T=w.map((_,s)=>R**BigInt(s)),A=rows(w,T),S=sel.map(i=>A[i]),cols=piv(S);
 if(cols.length!==S.length-1)throw Error("control prime cannot identify circuit");
 let M=S.map(r=>cols.map(i=>r[i])),y=M.map((_,i)=>(i%2?-1n:1n)*bareiss(M.filter((_,j)=>i!==j)));
 if(y[0]<0n)y=y.map(v=>-v);
 if(!y.every(q=>q>0n))throw Error("not positive");
 for(let j=0;j<A[0].length;j++)if(y.reduce((s,x,i)=>s+x*S[i][j],0n)!==0n)throw Error("not actual dual");
 return {size:S.length,cols};
}

function balanced(v,B){let p=[];while(v){let r=v%B;if(r>B/2n)r-=B;if(r<-(B/2n))r+=B;p.push(r);v=(v-r)/B}return p}
function ev(p,x){return p.reduceRight((s,v)=>s*x+v,0n)}
function cut(p){let a=p.slice();while(a.length&&!a[0])a.shift();if(!a.length)throw Error("zero");
 while(ev(a,1n)===0n){let v=0n,q=Array(a.length-1);for(let i=a.length-1;i>=1;i--){v+=a[i];q[i-1]=v}a=q}return a}
function shifted(p,x){let a=[];for(let z of p.slice().reverse()){let b=Array(a.length+1).fill(0n);for(let i=0;i<a.length;i++){b[i]+=x*a[i];b[i+1]+=a[i]}b[0]+=z;a=b}return a}

let out=[];for(let z of badNew){let B=1n<<384n,t=[0n],w=[...z.s].map(Number);for(let e of z.gaps)t.push(t.at(-1)+B**BigInt(e));let fact=1n;for(let k=2n;k<=21n;k++)fact*=k;let bound=fact*(BigInt(w.length-1)**3n)**21n;if(bound>=B/2n)throw Error("unsafe integer base");let A=rows(w,t),S=z.I.map(i=>A[i]),y=S.map((_,i)=>(i%2?-1n:1n)*bareiss(S.filter((_,j)=>i!==j))),p=y.map(v=>balanced(v,B)),sg=ev(p[0],BigInt(z.R))>0n?1n:-1n;
for(let j=0;j<20;j++)if(y.reduce((s,v,i)=>s+v*S[i][j],0n)!==0n)throw Error("wrong identity");let Z=p.map(q=>shifted(cut(q.map(v=>v*sg)),BigInt(z.R)));if(Z.some(a=>a[0]<=0n||a.some(v=>v<0n)))throw Error("negative signed dual");out.push([z.s,z.R,Z.reduce((a,b)=>a+b.length,0),Math.max(...p.map(q=>q.length-1))]);}
console.log(JSON.stringify({stage:"real irregular gap half-line negative families",supports:out,independent_cofactor_rows:21,balanced_base_bits:384}));}

{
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


let W=exact,seed=207544;function rnd(m){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%m;}
function scoreBank(w,T,den){let dimen=Math.max(...w)+1,M=matrix(w,T),n=M[0].length,P=Array.from({length:n},(_,j)=>(j%2?-1n:1n)*bareiss(M.map(row=>row.filter((_,k)=>k!==j))));if(!P.some(x=>x))throw Error("nonfull rank");let first=P.slice(0,4).reduceRight((s,a)=>s*(T[0]-1n)+a,0n);
if(!first)throw Error("no initial orientation");let dir=first<0n?1n:-1n;P=P.map(v=>v*dir);let F=[[],...Array.from({length:dimen-1},(_,i)=>P.slice(4*i,4*i+4).map((v,k)=>Q(v*den**BigInt(k))))];return{P,F,Tq:T.map(v=>Q(v,den))};}
function coeffSgn(f){return f.length===4?f[3].n:0n;}
function strictTail(F,w){let a=coeffSgn(F[w[0]]),b=coeffSgn(F[w.at(-1)]);return F.every((f,i)=>i===w[0]||coeffSgn(f)>a)&&F.every((f,i)=>i===w.at(-1)||coeffSgn(f)<b);}
function reverseCanon(s){let t=[...s].reverse(),N=[...new Set(t)];return t.map(v=>N.indexOf(v)).join("");}


let ct=0;for(let s of W){let w=[...s].map(Number),e=Array.from({length:19},(_,i)=>i);for(let i=e.length-1;i>0;i--){let j=rnd(i+1);[e[i],e[j]]=[e[j],e[i]]}let t=[],v=BigInt(-40+rnd(80));for(let k of e){v+=3n**BigInt(k);t.push(v);}let B=scoreBank(w,t,BigInt(1+rnd(11)));if(!audit(B.F,w,B.Tq)||!strictTail(B.F,w))throw Error("exact bank failed "+s);ct++;}
let first=auditChecks,exc=0;for(let s of excursion)for(let h=0;h<24;h++){let w=[...s].map(Number),t=[],v=BigInt(-40+rnd(80));for(let i=0;i<19;i++){v+=BigInt(1+rnd(1000));t.push(v);}let B=scoreBank(w,t,BigInt(1+rnd(11)));if(!audit(B.F,w,B.Tq)||!strictTail(B.F,w))throw Error("excursion bank failed");exc++;}
console.log(JSON.stringify({stage:"all 726 exact maximal six-label banks, independent rational/Sturm replay",full_rank_exact_banks:ct,all_max_template_interval_and_switch_checks:first,excursion_independent_rational_banks:exc,excursion_extra_checks:auditChecks-first}));}
