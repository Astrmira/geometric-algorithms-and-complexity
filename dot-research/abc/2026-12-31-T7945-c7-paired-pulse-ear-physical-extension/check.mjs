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
console.log(JSON.stringify({stage:"disjoint five-label stock",total:A.length,macro_coarsening:ct[0],priority_only:ct[1],physical_negative_by_two_templates:ct[2],paired_pulse_ear:ct[3],remaining_unclassified:unresolved}));
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function q(a,b=1n){if(b<0n){a=-a;b=-b}if(!a)return[0n,1n];let g=gcd(a,b);return[a/g,b/g];}
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]);
const ev=(P,t)=>P.reduceRight((s,a)=>add(mul(s,t),a),q(0n));
function polmul(P,Q){let A=Array.from({length:P.length+Q.length-1},()=>q(0n));for(let i=0;i<P.length;i++)for(let j=0;j<Q.length;j++)A[i+j]=add(A[i+j],mul(P[i],Q[j]));return A;}
function pulseBank(s,p,T){let W=[...s].map(Number),V=W.slice(),{b,a,z,J}=p;V[J[0]]=a;V[J[1]]=z;let names=[...new Set(V)],old=V.map(v=>names.indexOf(v)),get=farkas(old,T);if(get.okneg)throw Error("old bank unavailable");let x=get.scores.map(BigInt),bank=new Map;names.forEach((v,i)=>bank.set(v,i?x.slice(4*(i-1),4*i).map(t=>q(t)):Array.from({length:4},()=>q(0n))));
let Q=bank.get(z).map((v,i)=>sub(v,bank.get(a)[i]));if(Q[3][0]<=0n)throw Error("not cubic triple");
function edge(i,sg,Qsign){let base=q(T[i]),step=q(i+sg>=0&&i+sg<T.length?abs(T[i+sg]-T[i]):1n,2n),t=add(base,mul(q(BigInt(sg)),step));while((ev(Q,t)[0]>0n?1:ev(Q,t)[0]<0n?-1:0)!==Qsign){step=mul(step,q(1n,2n));t=add(base,mul(q(BigInt(sg)),step));}return t;}
let b1=edge(J[0],-1,-1),b2=edge(J[0],1,-1),v=edge(J[1],-1,1),u=edge(J[1],1,1),P=polmul([neg(b1),q(1n)],[neg(b2),q(1n)]),H=t=>div(ev(Q,t),ev(P,t)),m=div(sub(H(u),H(v)),sub(u,v)),L=[sub(H(v),mul(m,v)),m];
let D=polmul(P,L).map((c,i)=>add(c,bank.get(a)[i]));bank.set(b,D);
let ct=0;for(let i=0;i<W.length;i++){let x=ev(bank.get(W[i]),q(T[i]));for(let [a,f]of bank)if(a!==W[i]){if(sub(x,ev(f,q(T[i])))[0]<=0n)throw Error("actual ear bank invalid "+s);ct++;}}
return ct;}
let runs=0,comparisons=0;for(let [s,p] of ears)for(let k=0;k<2;k++){let t=s.split("").map((_,i)=>k?BigInt(i*i+i+1):3n**BigInt(i));comparisons+=pulseBank(s,p,t);runs++;}
console.log(JSON.stringify({stage:"actual exact pulse-insertion controls",banks:runs,physical_winner_comparisons:comparisons,remaining:unresolved.length}));
