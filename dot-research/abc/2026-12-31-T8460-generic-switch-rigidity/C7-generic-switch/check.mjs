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
function control(n,k,E,T){
 let F=greedy(n,k,E),M=matrix(n,k,E,T),R=rank(M,k*(n-1)).r;
 ck(F.length===R,"specific modular rank equals generic forest rank");
 if(R===k*(n-1))fullRank++;
 if(E.length<=8){forestBanks++;ck(maxForestUnion(n,k,E)===R,"literal forest split")}
 let packedSets=[];for(let S=1;S<(1<<n);S++)if(pop(S)>=2&&packed(n,k,E,S))packedSets.push(S);
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){
  let m=(1<<a)|(1<<b),tight=false;
  for(let S=m;S<(1<<n);S++)if((S&m)===m&&inside(F,S)===k*(pop(S)-1)){tight=true;break}
  const tn=packedSets.some(S=>(S&m)===m);
  ck(tight===tn,"greedy tight iff partition packing");
  let Q=Array.from({length:k},(_,j)=>row(n,k,a,b,Array.from({length:k},(_,l)=>l===j?1:0)));
  let forced=rank([...M,...Q],k*(n-1)).r===R;
  ck(forced===tight,"individual coefficient identity vs packed subset");
  let z=T.at(-1)+17,v=[1];for(let j=1;j<k;j++)v.push(v.at(-1)*z%P);
  ck((rank([...M,row(n,k,a,b,v)],k*(n-1)).r===R)===tight,"new switch row vs forced block");
  if(forced)forcedPairs++;pairTests++
 }
 banks++
}
for(let n=2;n<=7;n++)for(let k=1;k<=4;k++)for(let j=0;j<33;j++){
 let m=1+rng()%20,E=[];for(let i=0;i<m;i++){let a=rng()%n,b=rng()%(n-1);if(b>=a)b++;E.push([a,b])}
 let T=[],t=0;for(let i=0;i<m;i++){t+=1+rng()%97;T.push(t)}
 control(n,k,E,T)
}
function edges(w){return [...w].slice(1).map((b,i)=>[Number(w[i]),Number(b)])}
function ds3(w){for(let a=0;a<10;a++)for(let b=a+1;b<10;b++){let v=[...w].filter(x=>x==a||x==b).join("").replace(/(.)\1+/g,"$1");ck(v.length<=4,"DS3 pair")}}
let w="01020303214142434",E=edges(w);ds3(w);let T=E.map((_,i)=>i+1);
let rr=rank(matrix(5,4,E,T),16);ck(rr.r===16,"all 5 forced equality");control(5,4,E,T);
let w2=w+"5",E2=edges(w2);ds3(w2);let T2=E2.map((_,i)=>i+1);
let r2=rank(matrix(6,4,E2,T2),20);ck(r2.r===17,"five collapsed, new independent label");control(6,4,E2,T2);
const e0=[...Array(5)].map(()=>[0,0,0,0]),p5=[-17,1,0,0];
for(let t=-100;t<=100;t++){let q=p5[0]+t;ck(t<17?q<0:t===17?q===0:q>0,"quotient AB clock17")}
console.log(JSON.stringify({banks,forestBanks,partTests,pairTests,fullRank,forcedPairs,assertions,case5:{word:w,rank:rr.r,pivots:rr.piv},case6:{word:w2,rank:r2.r,pivots:r2.piv},status:"PASS"}))
