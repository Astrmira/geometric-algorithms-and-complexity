// The first physical cubic DS3 obstruction, exact all-clock and geometric-clock separation.
const W12="012313040243",W13="0120302414234",GAPS=[10,8,4,5,6,1,7,3,2,9,0],NEG=[5,21,18,20,43,36,0,9,4,26,14,47,28,42,35,27,13],NEAR=[4,5,18,25,9,22,21,35,42,13,28,47,43,27,39,0],TAIL=[42,21,4,0,39,22,43,10,28,25,27,35,18,9,5,14];
const bad13=[["0102303141243",11,[6,10,3,5,1,2,7,8,4,9,11,0],[14,18,29,31,22,33,47,4,8,24,16,39,51,46,9,43,0]],["0120302414234",3,[0,4,2,9,5,6,1,8,11,7,10,3],[37,12,22,4,9,47,16,0,38,51,14,26,30,13,35,42,17]],["0121313040243",5,[11,8,0,6,5,3,10,1,7,2,4,9],[4,37,22,9,17,32,47,0,31,46,25,43,51,29,5,21,1]],["012313040243",11,[10,8,4,5,6,1,7,3,2,9,0],[5,21,18,20,43,36,0,9,4,26,14,47,28,42,35,27,13]],["0123130402434",11,[2,5,3,1,9,6,11,4,8,7,10,0],[27,18,25,0,28,43,20,39,13,42,21,4,10,35,14,47,1]],["0123130404243",5,[11,8,0,6,5,3,10,1,7,2,4,9],[4,21,18,13,42,28,50,5,14,26,10,43,0,35,27,46,51]],["0123132040243",5,[11,8,0,6,5,3,10,1,7,2,4,9],[47,46,31,18,4,51,9,37,21,13,43,29,22,5,0,32,1]]];
{
// Node 18+, combinatorial exact tests of the priority-class sharp odd-degree capacity.
function run(n,minL){let N=n*(n-1)/2,edges=Array.from({length:n},()=>[]),M=0;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){edges[a].push([M,1]);edges[b].push([M,2]);M++}let hist=[],last=new Int8Array(N),len=new Int8Array(N),entries=new Int8Array(n*(n-1)),sides=new Int8Array(n*(n-1));for(let i=0;i<n;i++)for(let j=0;j<n-1;j++){entries[i*(n-1)+j]=edges[i][j][0];sides[i*(n-1)+j]=edges[i][j][1];}
let W=new Uint8Array(100),save=new Uint8Array(100*n),old=new Uint8Array(100*n),calls=0,candidates=[],all=0;
function dfs(k,L){calls++;if(k===n){all++;hist[L]=(hist[L]||0)+1;if(L>=minL){let s="";for(let i=0;i<L;i++)s+=W[i];candidates.push(s)}}for(let x=0;x<k+(k<n);x++){if(L&&W[L-1]===x)continue;let pos=L*n,ok=true,from=x*(n-1),end=from+n-1;for(let j=from;j<end;j++){let e=entries[j],s=sides[j];if(last[e]!==s){if(len[e]===4){ok=false;break}save[pos]=e;old[pos++]=last[e];last[e]=s;len[e]++;}}if(ok){W[L]=x;dfs(Math.max(k,x+1),L+1)}while(pos>L*n){let e=save[--pos];last[e]=old[pos];len[e]--;}}}dfs(0,0);return {hist,calls,all,candidates};}
function rangeRows(w,d){let r=d+1,L=w.length,S=new Set,n=Math.max(...w)+1;for(let a=0;a<n;a++)for(let i=0;i+r<L;i++){let start=w[i]===a,j=i+1,need=!start,run=1;while(run<r&&j<L){if((w[j]===a)===need){run++;need=!need;}j++}if(run!==r)continue;for(let k=j;k<L;k++)if((w[k]===a)===need){let sign=(start? -1:1)*(r%2===0?1:-1);S.add(i+"|"+(k-r)+"|"+sign);}}return [...S].map(v=>v.split("|").map(Number));}
function bruteRows(w,d){let C=new Set,r=d+1,I=[];function rec(a){if(I.length===r+1){let p=w[I[0]],q=w[I[1]];if(I.every((i,j)=>(w[i]===p)===(j%2===0)))C.add(I[0]+"|"+(I.at(-1)-r)+"|"+(r%2===0?-1:1));if(I.every((i,j)=>(w[i]===q)===(j%2===1)))C.add(I[0]+"|"+(I.at(-1)-r)+"|"+(r%2===0?1:-1));return;}for(let j=a;j<=w.length-(r+1-I.length);j++){I.push(j);rec(j+1);I.pop();}}rec(0);return C;}
function recogn(R,m){let count=Array.from({length:Math.max(0,m)},()=>[0,0]),ids=new Set(R.map((_,j)=>j)),order=[];for(let [a,b,s] of R)for(let h=a;h<=b;h++)count[h][s>0?1:0]++;while(ids.size){let k=count.findIndex(([x,y])=>!!x!==!!y);if(k<0)return{ok:false,order,remaining:ids.size};let sg=count[k][0]?-1:1;order.push([k,sg]);for(let j of [...ids]){let [a,b,s]=R[j];if(a<=k&&k<=b){ids.delete(j);for(let h=a;h<=b;h++)count[h][s>0?1:0]--;}}}return{ok:true,order};}
function checked(R,m,O){let rank=Array(m).fill(0),s=Array(m).fill(0);O.forEach(([i,v],j)=>{rank[i]=O.length-j;s[i]=v});for(let [a,b,v] of R){let t=a;for(let j=a+1;j<=b;j++)if(rank[j]>rank[t])t=j;if(!rank[t]||s[t]!==v)return false;}return true;}
function lower(n,d){let r=d+1,m=r/2,w=[0];for(let a=2;a<n;a++)for(let j=0;j<m-1;j++)w.push(a,0);for(let j=0;j<d;j++)w.push(j%2?0:1);for(let a=2;a<n;a++)w.push(a,1);let k=(r-2)*(n-2)-1,O=[];if(k>=0){O.push([k,1]);for(let j=0;j<k;j++)O.push([j,j%2?1:-1]);for(let j=k+1;j<w.length-r;j++)O.push([j,j%2?-1:1]);}return{w,O};}

function compress(w){return [...w].filter((a,i)=>!i||a!==w[i-1]);}
function ds(w){let n=Math.max(...w)+1,p=Array.from({length:n},()=>Array(n).fill(-1)),r=Array.from({length:n},()=>Array(n).fill(0));for(let x of w)for(let y=0;y<n;y++)if(x!==y){let a=Math.min(x,y),b=Math.max(x,y);if(p[a][b]!==x){p[a][b]=x;if(++r[a][b]>4)return false}}return true;}
function parts(n){let A=[],w=[];function go(k,h){if(k===n){if(h>1&&h<n)A.push(w.slice());return;}for(let a=0;a<=h;a++){w.push(a);go(k+1,Math.max(h,a+1));w.pop()}}go(0,0);return A;}
function coarse(w,n){let P=parts(n);for(let p of P)if(ds(compress(w.map(a=>p[a]))))return p;return null;}
let W=run(5,5).candidates,ct=[0,0,0],bad=[],near=[],hist={};for(let s of W){let w=[...s].map(Number),status;if(coarse(w,5))status=0;else if(recogn(rangeRows(w,3),w.length-4).ok)status=1;else status=2;ct[status]++;if(s.length<=13){let h=hist[s.length]||[0,0,0];h[status]++;hist[s.length]=h;if(status===2)bad.push(s);if(status===1)near.push(s);}}
if(ct.join(",")!=="17189,62,170"||bad.slice().sort().join("|")!==bad13.map(x=>x[0]).sort().join("|")||near.some(w=>w.length<13))throw Error("inventory mismatch");
console.log(JSON.stringify({stage:"full five-label stock and classification through length 13",words:W.length,proper_DS3_coarsening:ct[0],priority_only:ct[1],undecided_by_those:ct[2],low_histogram_coarse_priority_residual:hist,only_length_12_residual:bad.filter(s=>s.length===12),length_13_residual:bad.filter(s=>s.length===13),priority_only_length_13:near}));}
{
function bareiss(L){let m=L.map(a=>a.slice()),n=m.length,p=1n,sign=1n;for(let j=0;j<n-1;j++){let k=j;while(k<n&&!m[k][j])k++;if(k===n)return 0n;if(k!==j){[m[k],m[j]]=[m[j],m[k]];sign=-sign}
 let q=m[j][j];for(let i=j+1;i<n;i++){for(let h=j+1;h<n;h++)m[i][h]=(m[i][h]*q-m[i][j]*m[j][h])/p;m[i][j]=0n;}p=q;}return sign*m[n-1][n-1];}

function rows(W,T){let n=Math.max(...W)+1;return W.flatMap((a,i)=>Array.from({length:n},(_,j)=>j).filter(b=>b!==a).map(b=>{let r=Array(4*(n-1)).fill(0n),v=1n;for(let k=0;k<4;k++){if(a)r[4*(a-1)+k]=v;if(b)r[4*(b-1)+k]=-v;v*=T[i]}return r}))}

const prime=1000003n,mod=x=>(x%prime+prime)%prime;
function inv(a){let s=1n,e=prime-2n;while(e){if(e&1n)s=mod(s*a);a=mod(a*a);e>>=1n}return s}
function piv(S){let A=S.map(row=>row.map(mod)),cols=[];for(let j=0;j<A[0].length&&cols.length<A.length;j++){
 let u=cols.length,k=u;while(k<A.length&&!A[k][j])k++;if(k===A.length)continue;[A[k],A[u]]=[A[u],A[k]];let iq=inv(A[u][j]);for(let i=u+1;i<A.length;i++){let s=mod(A[i][j]*iq);for(let h=j;h<A[i].length;h++)A[i][h]=mod(A[i][h]-s*A[u][h]);}cols.push(j)
}return cols}

function adj(M){let n=M.length,A=M.map((row,i)=>row.concat(Array.from({length:n},(_,j)=>i===j?1n:0n))),D=1n;for(let k=0;k<n;k++){let t=k;while(t<n&&!A[t][k])t++;if(t===n)throw Error("singular");[A[t],A[k]]=[A[k],A[t]];
let p=A[k][k];for(let i=0;i<n;i++)if(i!==k){let z=A[i][k];for(let j=0;j<2*n;j++)if(j!==k)A[i][j]=(p*A[i][j]-z*A[k][j])/D;A[i][k]=0n;}D=p;}let sig=D<0n?-1n:1n;return [D*sig,A.map(row=>row.slice(n).map(v=>v*sig))];}

function fastNeg(W,I,T){let A=rows(W,T),S=I.map(i=>A[i]),cs=piv(S);if(cs.length!==I.length-1)return false;let H=S.map(row=>cs.map(k=>row[k])),r=cs.length;let D,Z;try{[D,Z]=adj(H.slice(1))}catch{return false}let y=[D,...Array.from({length:r},(_,j)=>-H[0].reduce((s,z,k)=>s+z*Z[k][j],0n))];if(y.some(v=>v<=0n))return false;return S[0].every((v,j)=>y.reduce((s,z,i)=>s+z*S[i][j],0n)===0n);}

function causalFit(target,pattern){let W=[...target].map(Number),P=[...pattern].map(Number),M=Array(7).fill(-1),inv=Array(7).fill(-1),U=[];function go(k,i){if(k===P.length)return U.slice();let a=P[k],b=M[a];for(let j=i;j<=W.length-(P.length-k);j++){let x=W[j];if(x!==b&&(b!==-1||inv[x]!==-1))continue;let fresh=b===-1;if(fresh){M[a]=x;inv[x]=a}U.push(j);let q=go(k+1,j+1);if(q)return q;U.pop();if(fresh){M[a]=-1;inv[x]=-1}}return null}return go(0,0);}
function partial(s,I,n){let U=[...new Set(I.map(j=>Math.floor(j/(n-1))))].sort((a,b)=>a-b),P=U.map(i=>s[i]).join("");return [P,U];}
let verified=0;for(let [s,R,g,I] of bad13){let t=[0n];for(let a of g)t.push(t.at(-1)+BigInt(R)**BigInt(a));if(!fastNeg([...s].map(Number),I,t))throw Error("bad physical Farkas");verified++;}
let minimal=bad13.map(x=>x[0]).filter(w=>w.length===12||!causalFit(w,W12));if(minimal.sort().join("|")!==[W12,W13].sort().join("|"))throw Error("minimal templates mismatch");
console.log(JSON.stringify({stage:"exact literal bad clocks",witnesses:verified,minimal_DS3_obstructions_through_length_13_on_five_labels:minimal,globally_shortest_bad_length:12,unique_canonical_word_at_length_12:W12}));}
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

let B=1n<<256n,w=[...W12].map(Number),t=[0n],fac=1n;for(let e of GAPS)t.push(t.at(-1)+B**BigInt(e));for(let k=2n;k<=17n;k++)fac*=k;let bound=fac*(11n**3n)**17n;if(bound>=B/2n)throw Error("unsafe symbolic base");
let A=rows(w,t),S=NEG.map(i=>A[i]),y=S.map((_,j)=>(j%2?-1n:1n)*bareiss(S.filter((_,i)=>i!==j))),ps=y.map(v=>balanced(v,B));let dir=ev(ps[0],4n)>0n?1n:-1n;for(let j=0;j<16;j++)if(y.reduce((a,v,i)=>a+v*S[i][j],0n))throw Error("bad polynomial dependence");let ct=0,deg=0;
for(let p of ps){let a=shifted(cut(p.map(v=>v*dir)),4n);if(a[0]<=0n||a.some(v=>v<0n))throw Error("negative tail sign");ct+=a.length;deg=Math.max(deg,p.length-1);}
console.log(JSON.stringify({stage:"negative physical gap family for every base B >= 4",gap_exponents:GAPS,comparisons:NEG.length,nonnegative_shifted_coefficients:ct,max_degree:deg,balanced_base_bits:256}));}
{
function matrix(w,t){let n=Math.max(...w)+1;return t.map((s,i)=>{let row=Array(4*(n-1)).fill(0n);for(let j=0,v=1n;j<4;j++,v*=s){if(w[i])row[4*(w[i]-1)+j]=v;if(w[i+1])row[4*(w[i+1]-1)+j]=-v;}return row;});}
function bareiss(L){let m=L.map(a=>a.slice()),n=m.length,p=1n,sign=1n;for(let j=0;j<n-1;j++){let k=j;while(k<n&&!m[k][j])k++;if(k===n)return 0n;if(k!==j){[m[k],m[j]]=[m[j],m[k]];sign=-sign}
 let q=m[j][j];for(let i=j+1;i<n;i++){for(let h=j+1;h<n;h++)m[i][h]=(m[i][h]*q-m[i][j]*m[j][h])/p;m[i][j]=0n;}p=q;}return sign*m[n-1][n-1];}

function rows(W,T){let n=Math.max(...W)+1;return W.flatMap((a,i)=>Array.from({length:n},(_,j)=>j).filter(b=>b!==a).map(b=>{let r=Array(4*(n-1)).fill(0n),v=1n;for(let k=0;k<4;k++){if(a)r[4*(a-1)+k]=v;if(b)r[4*(b-1)+k]=-v;v*=T[i]}return r}))}

const W=[..."012313040243"].map(Number),B=1n<<80n,P=rows(W,W.map((_,i)=>B**BigInt(i)));

function decode(v){let p=[];while(v){let k=v%B;if(k>B/2n)k-=B;if(k<-(B/2n))k+=B;p.push(k);v=(v-k)/B;}return p}
function shift(p,base){let v=[];for(let c of p.slice().reverse()){let u=Array(v.length+1).fill(0n);v.forEach((a,i)=>{u[i]+=base*a;u[i+1]+=a});u[0]+=c;v=u}return v}
function sh(p,A,H=1n){return shift(p.map((c,j)=>c*H**BigInt(p.length-1-j)),A)}
function evalp(p,a,b=1n){let v=0n,h=1n;for(let i=p.length-1;i>=0;i--){v=v*a+p[i]*h;h*=b}return v}
function polys(ids,a,b){let M=ids.map(i=>P[i]),det=decode(bareiss(M)),z=evalp(det,a,b)>0n?1n:-1n;
 let xx=Array.from({length:16},(_,j)=>z*bareiss(M.map(row=>row.map((q,h)=>h===j?1n:q))));
 return {D:det.map(v=>z*v),XX:xx.map(decode),G:P.map(row=>decode(row.reduce((s,v,j)=>s+v*xx[j],0n)))}
}


function clean(p){p=p.slice();while(p.length&&!p[0])p.shift();if(!p.length)throw Error("identically zero margin");
 while(evalp(p,1n)===0n){let q=Array(p.length-1).fill(0n),a=0n;for(let i=p.length-1;i>=1;i--){a+=p[i];q[i-1]=a}p=q;}return p;}
function bern(p,a,b,h){let q=sh(p,a,h);return shift(q.map((v,j)=>v*(b-a)**BigInt(j)).reverse(),1n).reverse();}
function verifyRange(G,a,b,h){
 let bad=[],ncoef=0,uni=new Map;for(let [i,p] of G.entries()){let key=p.join(",");if(!uni.has(key)){let f=clean(p),q=bern(f,a,b,h);uni.set(key,q);ncoef+=q.length;}let q=uni.get(key);if(q.some(c=>c<0n)||q[0]<=0n||q.at(-1)<=0n)bad.push(i);}
 return {bad,ncoef,sites:uni.size};
}

let a=polys(NEAR,101n,100n),b=polys(TAIL,2n,1n),m=verifyRange(a.G,2n,3n,2n);if(m.bad.length)throw Error("near-one actual primal");let ct=0;for(let p of b.G){let H=sh(clean(p),3n,2n);if(H[0]<=0n||H.some(x=>x<0n))throw Error("tail actual primal");ct+=H.length;}
console.log(JSON.stringify({stage:"same shortest bad word is feasible at every geometric ratio R>1",strict_actual_comparisons:a.G.length,near_1_to_3over2_nonnegative_Bernstein_coefficients:m.ncoef,tail_from_3over2_nonnegative_shifted_coefficients:ct,joined_ranges:"(1,3/2] + [3/2,infinity)"}));}
