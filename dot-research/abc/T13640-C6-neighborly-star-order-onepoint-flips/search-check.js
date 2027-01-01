"use strict";
function ck(x,s=""){if(!x)throw Error(s);}
const absBig=x=>x<0n?-x:x;
const pc=x=>{let s=0;while(x){s++;x&=x-1}return s}
function ids(m){let z=[];for(let k=0;m;m>>>=1,k++)if(m&1)z.push(k);return z}
function sub(m,r){let a=[];for(let t=m;t;t=(t-1)&m)if(pc(t)===r)a.push(t);return a}
function det(A){let a=A.map(r=>r.map(BigInt)),n=a.length,sg=1n,prev=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&a[j][i]===0n)j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];sg=-sg}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/prev;for(let j=i+1;j<n;j++)a[j][i]=0n;prev=p}return sg*a[n-1][n-1]}
let seed=1762382;function rnd(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k}

function faceCatalog(P,d){
 let n=P.length,N=(1<<n)-1,sg=new Int8Array(N+1),faces=new Set;
 for(let F of sub(N,d+1)){let z=det(ids(F).map(i=>[1,...P[i]]));if(!z)return null;sg[F]=z>0n?1:-1}
 for(let F of sub(N,d)){let sign=0,ok=true;for(let i of ids(N^F)){let s=sg[F|(1<<i)]*(pc(F&~((1<<(i+1))-1))%2?-1:1);if(sign&&s!==sign){ok=false;break}sign=s}if(ok)for(let A=F;A;A=(A-1)&F)faces.add(A)}
 ck(ids(N).every(i=>faces.has(1<<i)),"convex position");
 return {sg,faces};
}
function gale(P,d){
 let n=P.length,ell=n-d-1,H=P.map(row=>[1n,...row.map(BigInt)]),A=H[0].map((_,j)=>H.slice(0,d+1).map(row=>row[j])),D=det(A),Z=Array.from({length:n},()=>Array(ell).fill(0n)),sg=D>0n?1n:-1n;
 for(let j=0;j<ell;j++){for(let i=0;i<=d;i++)Z[i][j]=-sg*det(A.map((row,k)=>row.map((v,c)=>c===i?H[d+1+j][k]:v)));Z[d+1+j][j]=sg*D}
 for(let c=0;c<ell;c++)for(let k=0;k<=d;k++)ck(H.reduce((s,row,i)=>s+row[k]*Z[i][c],0n)===0n,"kernel");
 return Z
}


function gcd(a,b){a=absBig(a);b=absBig(b);while(b){[a,b]=[b,a%b]}return a}
function rat(a,b=1n){if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
function cmp([a,b],[c,d]){let z=a*d-c*b;return z<0n?-1:z>0n?1:0}
function add([a,b],[c,d]){return rat(a*d+c*b,b*d)}
function mid(a,b){if(a&&b){if(cmp(a,b)>=0)return null;let [c,d]=add(a,b);return rat(c,2n*d)}return a?add(a,[1n,1n]):b?add(b,[-1n,1n]):[0n,1n]}
function scalar(bounds){let lo=null,hi=null;for(let [a,b] of bounds){if(!a){if(b<=0n)return null;continue}let x=rat(-b,a);if(a>0n){if(!lo||cmp(x,lo)>0)lo=x}else if(!hi||cmp(x,hi)<0)hi=x}return mid(lo,hi)}
function feasible(rows){let Z=rows.filter(([a])=>a===0n).map(([,b,c])=>[b,c]),L=rows.filter(([a])=>a>0n),R=rows.filter(([a])=>a<0n);for(let [a,b,c] of L)for(let [d,e,f] of R)Z.push([a*e-d*b,a*f-d*c]);let y=scalar(Z);if(!y)return null;let Y=rows.map(([a,b,c])=>[a*y[1],b*y[0]+c*y[1]]),x=scalar(Y);if(!x)return null;for(let [a,b,c] of rows)ck(a*x[0]*y[1]+b*y[0]*x[1]+c*x[1]*y[1]>0n,"strict FM witness");return [x,y]}
function validFlip(chi,L,n){function ch(S,a,b){let x=S|(1<<a),F=x|(1<<b),p=pc(S&~((1<<(a+1))-1))+pc(x&~((1<<(b+1))-1));return chi.get(F)*(p%2?-1:1)*((F&L)===L?-1:1)}
 for(let S of sub((1<<n)-1,3))for(let T of sub(((1<<n)-1)^S,4)){let [a,b,c,d]=ids(T),x=ch(S,a,b)*ch(S,c,d),y=-ch(S,a,c)*ch(S,b,d),z=ch(S,a,d)*ch(S,b,c);if(x===y&&y===z)return false}
 return true
}
function solve(P,H,L,a,chi,n,res){let kk=ids(L^(1<<a)),rows=[],det0=[];
 for(let K of sub((1<<n)-1,5))if((K&(1<<a))&&(K&L)!==L){let ii=ids(K),s=BigInt(chi.get(K)),D=kk.map(k=>s*det(ii.map(i=>H[i===a?k:i])));rows.push([D[0]-D[2],D[1]-D[2],D[2]]);res.inequalities++}
 let X=feasible(rows);if(!X)return null;let [x,y]=X,Q=x[1]*y[1],s=Array.from({length:5},(_,j)=>x[0]*y[1]*H[kk[0]][j]+y[0]*x[1]*H[kk[1]][j]+(Q-x[0]*y[1]-y[0]*x[1])*H[kk[2]][j]);
 ck(s[0]===Q,"affine coefficients");let eps=2n;
 for(;;eps*=2n){let h=s.map((v,j)=>(eps+1n)*v-Q*H[a][j]),J=H.map((row,i)=>i===a?h:row),ok=true;
  for(let K of sub((1<<n)-1,5)){let z=det(ids(K).map(i=>J[i])),want=chi.get(K)*((K&L)===L?-1:1);if(!z||(z>0n?1:-1)!==want){ok=false;break}}
  if(ok){res.actualFlips++;return {a,coeff:[rat(x[0],x[1]).map(String),rat(y[0],y[1]).map(String)],eps:String(eps)}}
 }
}
const res={banks:[],inequalities:0,actualFlips:0,validOM:0,realizedFacets:0,unrealizedBySingle:0};
function check(P,tag){let n=P.length,N=(1<<n)-1,H=P.map(row=>[1n,...row.map(BigInt)]),fc=faceCatalog(P,4);ck(fc&&sub(N,2).every(E=>fc.faces.has(E)));
 let F=sub(N,4).filter(L=>fc.faces.has(L)),chi=new Map(sub(N,5).map(K=>[K,fc.sg[K]])),row={tag,n,facets:F.length,valid:0,realized:0,bad:[],witnesses:[]};
 for(let L of F){if(!validFlip(chi,L,n))continue;row.valid++;res.validOM++;let W=ids(L).map(a=>solve(P,H,L,a,chi,n,res)).filter(Boolean);
  if(W.length){row.realized++;res.realizedFacets++;row.witnesses.push([ids(L),W])}else{res.unrealizedBySingle++;row.bad.push(ids(L))}
 }
 res.banks.push(row)
}
function lex(G,I,ss){let r=G[0].length,n=G.length,max=0n;
 for(let F of sub((1<<n)-1,r-1))for(let i of I){let z=absBig(det([...ids(F),i].map(j=>G[j])));if(z>max)max=z}
 let M=2n,row;
 for(;;M++){
  row=Array.from({length:r},(_,k)=>I.reduce((s,i,j)=>s+BigInt(ss[j])*G[i][k]*M**BigInt(r-1-j),0n));
  let good=true;
  for(let F of sub((1<<n)-1,r-1)){let a=0n;for(let j=0;j<r&&!a;j++)a=BigInt(ss[j])*det([...ids(F),I[j]].map(i=>G[i]));let b=det([...ids(F).map(i=>G[i]),row]);if(a*b<=0n){good=false;break}}
  if(good)break;
 }
 return {row,M}
}

function actual(G,W){let r=G[0].length,n=G.length,d=n-r-1,X=G.map((row,i)=>row.map(x=>x*W[i]));for(let j=0;j<r;j++)ck(X.reduce((s,row)=>s+row[j],0n)===0n);let A=X[0].map((_,j)=>X.slice(0,r).map(row=>row[j])),D=det(A),sg=D>0n?1n:-1n,H=Array.from({length:n},()=>Array(d).fill(0n));for(let j=0;j<d;j++){for(let i=0;i<r;i++)H[i][j]=-sg*det(A.map((row,k)=>row.map((v,c)=>c===i?X[r+j][k]:v)));H[r+j][j]=sg*D}return H}
function fastLex(G,I,ss){let r=G[0].length,n=G.length,M=2n,F=sub((1<<n)-1,r-1),s0=F.map(F=>{let a=0n;for(let j=0;j<r&&!a;j++)a=BigInt(ss[j])*det([...ids(F),I[j]].map(i=>G[i]));return a>0n?1n:-1n});for(;;M*=2n){let row=Array.from({length:r},(_,k)=>I.reduce((s,i,j)=>s+BigInt(ss[j])*G[i][k]*M**BigInt(r-1-j),0n));if(F.every((f,k)=>det([...ids(f).map(i=>G[i]),row])*s0[k]>0n))return {row,M}}}
let rng=987123;function rn(k){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return (rng>>>8)%k}
outer:for(let r of [4,5,6])for(let l=0;l<10;l++){let G=Array.from({length:r},(_,i)=>Array.from({length:r},(_,j)=>i===j?1n:0n));G.push(Array(r).fill(-1n));let W=Array(r+1).fill(1n),hist=[];
 for(let m=1;m<=2;m++){let I=[],ss=[];while(I.length<r){let i=rn(G.length);if(!I.includes(i)){I.push(i);ss.push(rn(2)?1:-1)}}hist.push([I,ss]);let n=G.length,P=fastLex(G,I,ss);G.push(P.row);let Q=fastLex(G,[n,...I.slice(0,-1)],Array(r).fill(-1));G.push(Q.row);for(let j=0;j<r-1;j++)W[I[j]]+=Q.M**BigInt(r-2-j);W.push(Q.M**BigInt(r-1),1n)}
 let P=actual(G,W);check(P,"gale-"+r+"-"+l);let old=res.banks[res.banks.length-1];if(old.bad.length){old.history=hist;old.coords=P.map(row=>row.map(String));break outer}
}
console.log(JSON.stringify(res,null,2));
