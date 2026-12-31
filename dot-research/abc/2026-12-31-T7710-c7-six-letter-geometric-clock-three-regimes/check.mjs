// Native ESM, Node >=18, no packages and no input files. All polynomial checks use BigInt.
const supports=[["010202131414325253545",[83,42,5,53,31,43,79,62,104,72,36,15,21,10,11,89,82,0,63,46,99]],["010203031414325253545",[62,5,63,15,72,22,0,99,82,42,43,104,46,83,53,10,25,79,32,11,88]],["010203032141424353545",[51,10,61,0,25,5,15,41,58,62,78,42,98,22,21,32,67]],["010203032141425253545",[51,32,41,25,21,15,22,88,62,61,0,5,58,98,10,42,67]],["010203032141425254345",[42,32,21,67,15,93,22,98,51,0,5,62,61,10,25,58,41]],["010203032141425254535",[51,32,84,25,21,15,22,89,72,62,82,61,0,5,58,41,10,79,42,103,99]],["010203032141515253545",[25,42,22,61,15,32,93,41,0,10,72,79,71,5,21,69,89]],["010203032141515254345",[61,103,84,25,5,41,69,22,21,15,71,51,93,48,0,42,89,72,10,32,77]],["010203032141515254535",[32,98,15,3,5,79,71,25,21,72,84,22,61,42,103,0,89,41,10,69,51]],["010203032141515424345",[21,58,69,41,15,32,98,5,77,25,92,0,61,71,10,51,79,83,22,42,4]],["010203032141515424535",[25,21,82,69,0,72,5,103,22,15,32,42,10,71,99,61,41]],["010203032141515452535",[25,0,32,22,89,5,71,61,15,97,21,103,82,69,10,42,41]],["010203032421515253545",[42,93,32,72,10,0,5,71,69,15,51,25,79,21,22,61,87]],["010203032421515254345",[104,69,10,98,42,61,25,15,72,27,71,32,43,89,22,93,0,78,5,46,51]],["010203032421515254535",[10,89,3,51,25,61,22,32,71,98,5,84,69,42,103,15,21,72,0,79,46]],["010203032424315153545",[79,25,53,71,81,15,63,83,21,104,0,10,99,42,5,22,47,43,61,32,88]],["010203034321515253545",[32,93,10,22,5,69,71,0,61,15,51,72,21,25,52,79,89]],["010203040321515253545",[71,93,22,5,79,69,72,25,42,15,0,10,51,61,52,21,89]],["010203040414325253545",[89,56,5,83,72,79,35,53,0,11,32,15,62,63,25,10,82,43,104,33,99]],["010203040421515253545",[61,21,43,25,69,93,48,89,33,5,72,71,22,88,52,0,51,10,35,77,15]],["010203040421515254345",[35,0,22,61,69,72,43,25,21,5,53,71,15,93,33,51,77,10,89,103,74]],["010203040421515254535",[71,94,15,53,69,5,35,72,61,0,43,10,33,21,79,51,87]],["010203040424315153545",[71,63,61,89,10,32,35,0,104,83,33,43,5,81,79,25,99]],["010203040431325253545",[10,82,89,32,72,62,25,15,5,43,35,83,104,57,79,61,53,33,11,0,98]],["010203040431515253545",[71,89,51,69,53,10,33,43,104,5,25,35,0,61,98,32,83]],["010203040431515323545",[69,5,71,51,25,73,104,61,32,43,10,0,53,99,33,35,78]],["010203040431515352545",[0,33,43,35,71,61,97,82,73,53,5,32,25,69,1,10,79,89,51,104,15]],["010203040431515354245",[77,0,71,11,69,93,53,25,15,32,5,10,73,51,33,102,43,61,89,35,78]],["010203040431515354525",[71,94,51,32,25,69,5,0,33,73,43,10,79,61,53,35,89]],["010203040432125253545",[83,10,104,72,0,53,79,25,11,33,5,32,89,61,43,66,82,35,52,15,99]],["010203040432151253545",[33,52,11,10,83,35,66,25,43,15,32,0,5,82,76,104,89,53,74,56,99]],["010203040432151523545",[66,77,57,10,84,22,74,21,43,76,5,0,87,35,15,48,33,93,25,88,56]],["010203040432151525345",[74,56,15,10,22,25,33,48,43,76,5,0,77,93,21,66,57,103,35,84,94]],["010203040432151525354",[74,15,25,10,21,22,33,48,43,76,5,0,77,93,56,66,57,98,35,84,94]],["010203040432315153545",[81,61,83,71,33,5,0,104,10,53,35,89,43,79,25,32,98]],["010203040432515253545",[69,79,71,15,35,57,21,61,43,22,56,48,33,88,25,5,72,0,10,93,89]],["010203040432521253545",[15,71,0,11,62,104,76,43,35,89,82,10,25,83,52,32,53,5,69,33,98]],["010203040432525153545",[5,79,0,35,32,52,83,10,53,1,72,81,43,89,33,25,104,62,69,98,15]],["010203040432525313545",[35,78,104,5,33,52,1,73,72,25,43,86,99,82,0,10,32,62,53,69,15]],["010203040432525351545",[5,0,10,33,72,104,81,25,73,69,53,52,96,32,35,89,15,62,43,11,76]],["010203040432525354145",[5,96,10,33,62,93,52,101,32,25,43,0,89,69,11,53,73,72,35,15,76]],["010203040432525354515",[72,94,52,32,25,69,15,11,33,73,43,21,79,62,53,35,89]],["010203040434215152545",[21,81,43,5,33,10,63,82,0,79,61,104,35,71,89,15,97]],["010203404321515253545",[28,30,93,51,10,52,61,21,25,88,71,69,5,22,38,43,79,72,15,0,89]],["010203430321515253545",[71,93,21,10,72,69,52,35,5,22,42,0,61,51,79,15,87]],["010230404321515253545",[104,89,83,71,30,20,10,27,0,28,69,38,5,98,61,48,46]],["010232040421515253545",[104,17,51,53,33,61,5,15,89,98,31,10,22,0,43,35,72,71,77,69,83]],["010232040421515254345",[69,35,104,28,71,72,5,0,61,43,78,10,53,89,31,15,51]],["010232040421515254535",[61,33,0,53,10,5,35,72,15,31,43,94,51,71,79,69,89]],["010232040424315153545",[71,63,61,57,79,89,5,43,31,104,81,83,53,15,0,35,10,27,22,33,99]],["012030404321515253545",[89,17,30,43,71,52,28,69,0,61,6,16,93,38,11,77,5,20,74,72,51]],["012103031414325253545",[20,11,72,104,53,89,46,42,43,5,82,79,35,6,32,63,62,83,16,25,99]],["012103040414325253545",[82,16,46,35,53,11,25,0,6,63,32,15,62,43,83,72,89,79,104,33,99]],["012103040431325253545",[56,35,89,98,16,33,104,72,11,0,25,15,53,82,83,43,32,79,6,51,62]],["012103040431515253545",[25,61,11,0,43,33,53,89,6,98,79,32,83,82,16,104,15,69,35,51,71]],["012103040431515323545",[69,0,16,99,11,82,6,87,104,33,73,61,43,25,78,53,32,51,15,35,71]],["012103040431515352545",[97,35,6,25,33,69,32,73,51,61,53,104,43,11,0,82,16,15,71,89,77]],["012103040431515354245",[102,43,16,51,11,93,97,6,25,0,73,32,61,33,15,89,53,35,71,69,77]],["012103040431515354525",[5,94,20,73,43,53,51,32,71,35,25,79,33,69,61,0,89]],["012131040414325253545",[104,89,27,83,6,11,16,21,53,63,79,62,46,98,72,97,8]],["012131414320505253545",[69,48,56,11,47,5,99,38,82,28,79,21,31,6,60,27,104,89,83,59,0]],["0102030404321515253545",[74,15,25,10,21,22,33,48,43,76,5,0,77,93,56,66,57,98,35,84,94]]];
const maxWord="0102030404321515253545";
const Cramer22=[5,21,53,33,109,56,76,15,88,84,94,43,64,0,45,77,104,25,35,32];
const midWord="010202131414325253545",Cramer21=[15,62,11,53,82,63,46,83,42,69,43,36,0,21,104,31,10,99,5,89];
const no22=[5,21,10,53,43,35,0,15,94,88,74,33,84,103,57,56,77,76,109,66,2];
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
{
// Two exhaustive and independently formulated enumerators, no dependencies.
function canonical(n){
 let counts=[],longest=[],mx=0,calls=0,candidates=[];
 const run=Array.from({length:n},()=>Array(n).fill(0)),last=Array.from({length:n},()=>Array(n).fill(-1)),W=[];
 function go(k){calls++;if(k===n){let L=W.length;if(L>=21)candidates.push(W.join(""));counts[L]=(counts[L]||0)+1;if(L>mx){mx=L;longest=[]}if(L===mx)longest.push(W.join(""))}
 for(let x=0;x<Math.min(n,k+1);x++){
  if(x===W.at(-1))continue;let log=[],good=true;
  for(let y=0;y<n;y++)if(y!==x){let a=Math.min(x,y),b=Math.max(x,y);if(last[a][b]!==x){log.push([a,b,last[a][b]]);last[a][b]=x;run[a][b]++;if(run[a][b]>4)good=false}}
  if(good){W.push(x);go(Math.max(k,x+1));W.pop()}
  for(let [a,b,v] of log){run[a][b]--;last[a][b]=v}
 }
 }go(0);return{counts,longest:longest.sort(),mx,calls,candidates};
}
// Independent breadth-first DP tracks greedily matched prefixes of each forbidden ordered 5-subsequence.
// A state records no actual prior word string. The transition is accepted against automata, not run counters.
function automata(n){
 let init=Array(n*n).fill(0);let key=(k,l,s)=>[k,l,...s].join(",");
 let curr=new Map([[key(0,-1,init),{k:0,l:-1,s:init,num:1}]]),counts=[],states=0;
 for(let L=0;curr.size;L++){
  let next=new Map;
  for(let {k,l,s,num} of curr.values()){
   states++;if(k===n)counts[L]=(counts[L]||0)+num;
   for(let x=0;x<Math.min(n,k+1);x++)if(x!==l){
    let t=s.slice(),good=true;
    for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(a!==b){let h=a*n+b,need=(s[h]%2===0?a:b);
     if(x===need){t[h]++;if(t[h]>=5)good=false}}
    if(!good)continue;let k1=Math.max(k,x+1),ky=key(k1,x,t);
    let old=next.get(ky);if(old)old.num+=num;else next.set(ky,{k:k1,l:x,s:t,num});
   }
  }curr=next;
 }return{counts,states};
}

let f=canonical(6),d=automata(6),banks=supports.map(z=>z[0]).sort();
if(!eq(f.counts,d.counts)||f.candidates.length!==62||!eq(f.candidates.sort(),banks)||!eq(f.longest,[maxWord]))throw Error("inventory");
console.log(JSON.stringify({stage:"independent inventories",effective_labels:6,all_canonical:f.counts.reduce((a,b)=>a+b,0),abstract_max:f.mx,histogram:Object.fromEntries(f.counts.flatMap((v,i)=>v?[[i,v]]:[])),DFS_prefixes:f.calls,DP_states:d.states,unique_22:maxWord}));
}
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
function sym(word,sel,lower){
 let w=[...word].map(Number),s=sel.length,tick8=rows(w,w.map((_,h)=>8n**BigInt(h))),S8=sel.map(i=>tick8[i]),cols=piv(S8);if(cols.length!==s-1)throw Error("wrong support");
 let B=1n<<80n,ms=rows(w,w.map((_,h)=>B**BigInt(h))),A=sel.map(i=>ms[i]),M=A.map(r=>cols.map(k=>r[k]));
 let yc=M.map((_,j)=>(j%2?-1n:1n)*bareiss(M.filter((_,i)=>i!==j))),ps=yc.map(v=>balanced(v,B)),dir=ev(ps[0],BigInt(lower))>0n?1n:-1n;
 for(let j=0;j<20;j++)if(yc.reduce((a,b,i)=>a+b*A[i][j],0n)!==0n)throw Error("not identically zero");
 let fail=[],checks=0,deg=0;for(let j=0;j<s;j++){let p=ps[j].map(v=>v*dir),g=cut(p),t=shifted(g,BigInt(lower));if(t.some(q=>q<0n)||t[0]<=0n)fail.push([j,t[0]>0n,t.at(-1)>0n]);checks+=t.length;deg=Math.max(deg,p.length-1)}
 return {fail,checks,deg};
}

let checks=0,degree=0,sizes={};for(let [word,I] of supports){certify(word,I,3n);let z=sym(word,I,3);if(z.fail.length)throw Error(word+" has negative dual cofactors");checks+=z.checks;degree=Math.max(degree,z.deg);sizes[I.length]=1+(sizes[I.length]||0);}
console.log(JSON.stringify({stage:"all geometric R >= 3",word_count:supports.length,positive_circuits_by_size:sizes,cofactor_degree_max:degree,nonnegative_shifted_coefficients:checks,exact_max:20}));
}
{
function matrix(w,t){let n=Math.max(...w)+1;return t.map((s,i)=>{let row=Array(4*(n-1)).fill(0n);for(let j=0,v=1n;j<4;j++,v*=s){if(w[i])row[4*(w[i]-1)+j]=v;if(w[i+1])row[4*(w[i+1]-1)+j]=-v;}return row;});}
function bareiss(L){let m=L.map(a=>a.slice()),n=m.length,p=1n,sign=1n;for(let j=0;j<n-1;j++){let k=j;while(k<n&&!m[k][j])k++;if(k===n)return 0n;if(k!==j){[m[k],m[j]]=[m[j],m[k]];sign=-sign}
 let q=m[j][j];for(let i=j+1;i<n;i++){for(let h=j+1;h<n;h++)m[i][h]=(m[i][h]*q-m[i][j]*m[j][h])/p;m[i][j]=0n;}p=q;}return sign*m[n-1][n-1];}

function rows(W,T){let n=Math.max(...W)+1;return W.flatMap((a,i)=>Array.from({length:n},(_,j)=>j).filter(b=>b!==a).map(b=>{let r=Array(4*(n-1)).fill(0n),v=1n;for(let k=0;k<4;k++){if(a)r[4*(a-1)+k]=v;if(b)r[4*(b-1)+k]=-v;v*=T[i]}return r}))}

const B=1n<<80n; let P;

function decode(v){let p=[];while(v){let k=v%B;if(k>B/2n)k-=B;if(k<-(B/2n))k+=B;p.push(k);v=(v-k)/B;}return p}
function shift(p,base){let v=[];for(let c of p.slice().reverse()){let u=Array(v.length+1).fill(0n);v.forEach((a,i)=>{u[i]+=base*a;u[i+1]+=a});u[0]+=c;v=u}return v}
function sh(p,A,H=1n){return shift(p.map((c,j)=>c*H**BigInt(p.length-1-j)),A)}
function evalp(p,a,b=1n){let v=0n,h=1n;for(let i=p.length-1;i>=0;i--){v=v*a+p[i]*h;h*=b}return v}
function polys(ids,a,b){let M=ids.map(i=>P[i]),det=decode(bareiss(M)),z=evalp(det,a,b)>0n?1n:-1n;
 let xx=Array.from({length:20},(_,j)=>z*bareiss(M.map(row=>row.map((q,h)=>h===j?1n:q))));
 return {D:det.map(v=>z*v),XX:xx.map(decode),G:P.map(row=>decode(row.reduce((s,v,j)=>s+v*xx[j],0n)))}
}


function clean(p){p=p.slice();while(p.length&&!p[0])p.shift();if(!p.length)throw Error("identically zero margin");
 while(evalp(p,1n)===0n){let q=Array(p.length-1).fill(0n),a=0n;for(let i=p.length-1;i>=1;i--){a+=p[i];q[i-1]=a}p=q;}return p;}
function bern(p,a,b,h){let q=sh(p,a,h);return shift(q.map((v,j)=>v*(b-a)**BigInt(j)).reverse(),1n).reverse();}
function verifyRange(G,a,b,h){
 let bad=[],ncoef=0,uni=new Map;for(let [i,p] of G.entries()){let key=p.join(",");if(!uni.has(key)){let f=clean(p),q=bern(f,a,b,h);uni.set(key,q);ncoef+=q.length;}let q=uni.get(key);if(q.some(c=>c<0n)||q[0]<=0n||q.at(-1)<=0n)bad.push(i);}
 return {bad,ncoef,sites:uni.size};
}

for (let [word,ids,orientNum,orientDen,lo,hi,H] of [[maxWord,Cramer22,11,10,10,11,10],[midWord,Cramer21,2,1,19,21,10]]) {
 let W=[...word].map(Number);P=rows(W,W.map((_,i)=>B**BigInt(i)));let m=polys(ids,BigInt(orientNum),BigInt(orientDen));
 let out=verifyRange(m.G,BigInt(lo),BigInt(hi),BigInt(H));if(out.bad.length)throw Error("primal margin");
 console.log(JSON.stringify({stage:"joint actual polynomial bank",word,interval_numerators:[lo,hi],denominator:H,left_open:lo===H,actual_comparisons:m.G.length,distinct_margins:out.sites,nonnegative_Bernstein_coefficients:out.ncoef}));
}
}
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
function bernLocal(p,a,b,H){let q=shifted(p.map((v,j)=>v*H**BigInt(p.length-1-j)),a);return shifted(q.map((v,j)=>v*(b-a)**BigInt(j)).reverse(),1n).reverse();}function sym(word,sel,lower){
 let w=[...word].map(Number),s=sel.length,S8=sel.map(i=>rows(w,w.map((_,h)=>8n**BigInt(h)))[i]),cols=piv(S8);if(cols.length!==s-1)throw Error("wrong support");
 let B=1n<<80n,ms=rows(w,w.map((_,h)=>B**BigInt(h))),A=sel.map(i=>ms[i]),M=A.map(r=>cols.map(k=>r[k]));
 let yc=M.map((_,j)=>(j%2?-1n:1n)*bareiss(M.filter((_,i)=>i!==j))),ps=yc.map(v=>balanced(v,B)),dir=ev(ps[0],8n)>0n?1n:-1n;
 for(let j=0;j<20;j++)if(yc.reduce((a,b,i)=>a+b*A[i][j],0n)!==0n)throw Error("not identically zero");
 let fail=[],checks=0,deg=0;for(let j=0;j<s;j++){let p=ps[j].map(v=>v*dir),g=cut(p),t=shifted(g,BigInt(lower));if(t.some(q=>q<0n)||t[0]<=0n)fail.push([j,t[0]>0n,t.at(-1)>0n]);checks+=t.length;deg=Math.max(deg,p.length-1)}
 let sign=ev(ps[0],BigInt(lower))>0n?1n:-1n;return ps.map(p=>cut(p.map(z=>z*sign)));
}

certify(maxWord,no22,2n);let polys=sym(maxWord,no22,2),ncoef=0;for(let p of polys){let v=shifted(p.map((c,i)=>c*4n**BigInt(p.length-1-i)),7n);if(!v.every(c=>c>=0n)||v[0]<=0n)throw Error("22-word dual at 7/4");ncoef+=v.length;}
console.log(JSON.stringify({stage:"unique longest word obstruction",range:"R >= 7/4",positive_circuit:no22.length,nonnegative_shifted_coefficients:ncoef,exact_max_19over10_to_21over10:21,universal_6letter_one_sample_capacity:20}));
}
