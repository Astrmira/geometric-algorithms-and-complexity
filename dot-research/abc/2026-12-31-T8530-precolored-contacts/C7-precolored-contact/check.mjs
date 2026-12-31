// Generic switch equality rigidity: exact modular controls + independent tree-packing partition tests.
const P=1000003;
let assertions=0,banks=0,forestBanks=0,partTests=0,pairTests=0,fullRank=0,forcedPairs=0;
function ck(x,m){assertions++;if(!x)throw Error(m)}
let seed=852136701;function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
const inv=a=>{let z=1,k=P-2;while(k){if(k&1)z=z*a%P;a=a*a%P;k>>=1}return z}
function rank(A,ncol){A=A.map(x=>x.slice());let r=0,piv=[];
 for(let j=0;j<ncol&&r<A.length;j++){let i=A.findIndex((row,i)=>i>=r&&row[j]);if(i<0)continue;[A[i],A[r]]=[A[r],A[i]];let a=A[r][j];piv.push(a);let b=inv(a);
  for(let k=j;k<ncol;k++)A[r][k]=A[r][k]*b%P;
  for(let i=r+1;i<A.length;i++)if(A[i][j]){let b=A[i][j];for(let k=j;k<ncol;k++)A[i][k]=(A[i][k]-b*A[r][k]%P+P)%P}
  r++
 }return {r,piv}
}
function row(n,k,a,b,V){let z=Array(k*(n-1)).fill(0);for(let [x,s] of [[a,1],[b,-1]])if(x>0)for(let j=0;j<k;j++)z[k*(x-1)+j]=(s*V[j]+P)%P;return z}
function matrix(n,k,E,T){return E.map(([a,b],i)=>{let v=[1],t=T[i];for(let j=1;j<k;j++)v.push(v.at(-1)*t%P);return row(n,k,a,b,v)})}
function pop(s){let r=0;while(s){s&=s-1;r++}return r}
function inside(E,S){return E.reduce((a,[x,y])=>a+((S>>x&1)&&(S>>y&1)?1:0),0)}
function greedy(n,k,E){let F=[],sz=1<<n;for(let e of E){let G=[...F,e],yes=true;for(let S=1;S<sz;S++)if(inside(G,S)>k*(pop(S)-1)){yes=false;break}if(yes)F=G}return F}
function parts(ids){let A=[],lab=[];function rec(i,m){if(i===ids.length){A.push(lab.slice());return}for(let a=0;a<=m;a++){lab[i]=a;rec(i+1,Math.max(m,a+1))}}rec(0,0);return A}
const partCache=new Map();
function packed(n,k,E,S){
 let ids=Array.from({length:n},(_,i)=>i).filter(i=>S>>i&1);
 if(inside(E,S)<k*(ids.length-1))return false;
 let ps=partCache.get(ids.length);if(!ps){ps=parts(ids);partCache.set(ids.length,ps)}
 let R=E.filter(([a,b])=>(S>>a&1)&&(S>>b&1)).map(([a,b])=>[ids.indexOf(a),ids.indexOf(b)]);
 for(let p of ps){partTests++;let count=R.reduce((s,[a,b])=>s+(p[a]!==p[b]?1:0),0);if(count<k*Math.max(...p))return false}
 return true
}
// Literal forest assignment (separate from Nash-Williams counting).
function forestOK(n,E){let p=Array.from({length:n},(_,i)=>i);function rt(x){while(p[x]!==x)x=p[x];return x}
 for(let [a,b] of E){a=rt(a);b=rt(b);if(a===b)return false;p[a]=b}return true}
function maxForestUnion(n,k,E){let f=Array.from({length:k},()=>[]),best=0;function rec(i,c){if(c+E.length-i<=best)return;if(i===E.length){best=Math.max(best,c);return}for(let L of f){L.push(E[i]);if(forestOK(n,L))rec(i+1,c+1);L.pop();if(!L.length)break}rec(i+1,c)}rec(0,0);return best}

let strictBanks=0,addedAtSwitch=0,forestSpecializations=0,sameColorControls=0,cofactorControls=0;
function strict(n,k,E){for(let S=1;S<(1<<n);S++)if(pop(S)>=2&&inside(E,S)>k*(pop(S)-1)-1)return false;return true}
function partition(n,k,E,A=[]){let L=Array.from({length:k},(_,i)=>i===0?A.slice():[]),done=null;
 if(!forestOK(n,L[0]))return null;
 function rec(i){if(i===E.length){done=L.map(v=>v.slice());return true}
  for(let j=0;j<k;j++){L[j].push(E[i]);if(forestOK(n,L[j])&&rec(i+1))return true;L[j].pop();if(j>0&&L[j].length===0)break}return false}
 rec(0);return done
}
function comp(n,E,a){let V=new Set([a]);for(let i=0;i<n;i++)for(let [u,v] of E){if(V.has(u))V.add(v);if(V.has(v))V.add(u)}return V}
function val(p,t){let z=0n;for(let i=p.length-1;i>=0;i--)z=z*t+p[i];return z}
function mul(a,b){let p=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)p[i+j]+=a[i]*b[j];return p}
function checkBanks(n,k,E){
 ck(strict(n,k,E),"strict graph");strictBanks++;
 let T=[],t=0;for(let i=0;i<E.length;i++){t+=1+rng()%70;T.push(t)}let M=matrix(n,k,E,T),R=rank(M,k*(n-1)).r;ck(R===E.length,"original strict row rank");
 for(let i=0;i<E.length;i++){
  let [u,v]=E[i],s=T[i],V=[1];for(let j=1;j<k;j++)V.push(V.at(-1)*s%P);
  for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(!((a===u&&b===v)||(a===v&&b===u))){
   let f=[a,b];ck(rank([...M,row(n,k,a,b,V)],k*(n-1)).r===R+1,"no extra same-clock equality");
   addedAtSwitch++;
   if(E.length<=9){let F=partition(n,k,E.filter((_,j)=>j!==i),[E[i],f]);ck(F!==null,"literal precolored forests");for(let c=0;c<k;c++)ck(forestOK(n,F[c]),"each forest");sameColorControls++}
  }
 }
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){
  let f=[a,b],L=partition(n,k,[...E,f]);ck(L!==null,"extra edge partition");
  let j=L.findIndex(F=>F.includes(f));ck(j>=0,"new edge color");L[j]=L[j].filter(e=>e!==f);
  let C=comp(n,L[j],a);ck(!C.has(b),"new edge deletion disconnects");
  let anchor=Array.from({length:k},(_,i)=>i+1),Tm=E.map(e=>anchor[L.findIndex(F=>F.includes(e))]);let MA=matrix(n,k,E,Tm);ck(rank(MA,k*(n-1)).r===E.length,"rank-preserving anchor specialization");
  let p=[1n];for(let i=0;i<k;i++)if(i!==j)p=mul(p,[-BigInt(anchor[i]),1n]);
  ck(p.length===k&&p.at(-1)===1n,"degree d Lagrange difference");
  for(let i=0;i<k;i++)ck((val(p,BigInt(anchor[i]))===0n)===(i!==j),"d simple roots at distinct anchors");
  for(let i=0;i<E.length;i++){let [u,v]=E[i],q=(C.has(u)?1n:0n)-(C.has(v)?1n:0n);ck(q*val(p,BigInt(Tm[i]))===0n,"literal switch equality")}
  forestSpecializations++
 }
}
for(let n=2;n<=7;n++)for(let k=2;k<=4;k++)for(let j=0;j<12;j++){
 let E=[],m=1+rng()%Math.min(18,k*(n-1)+2);
 for(let it=0;it<4*m&&E.length<m;it++){let a=rng()%n,b=rng()%(n-1);if(b>=a)b++;let f=[a,b];if(strict(n,k,[...E,f]))E.push(f)}
 if(E.length)checkBanks(n,k,E)
}
console.log(JSON.stringify({strictBanks,addedAtSwitch,forestSpecializations,sameColorControls,assertions,status:"PASS"}))
