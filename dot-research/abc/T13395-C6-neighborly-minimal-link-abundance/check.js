"use strict";
function ck(x,s=""){if(!x)throw Error(s)}
function det(A){let a=A.map(r=>r.map(BigInt)),n=a.length,sg=1n,prev=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&!a[j][i])j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];sg=-sg}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/prev;for(let j=i+1;j<n;j++)a[i][j]=a[i][j];for(let j=i+1;j<n;j++)a[j][i]=0n;prev=p}return sg*a[n-1][n-1]}
const pc=x=>{let s=0;while(x){s++;x&=x-1}return s}
function ids(m){let a=[];for(let i=0;m;i++,m>>>=1)if(m&1)a.push(i);return a}
function sub(m,k){let out=[];for(let t=m;t;t=(t-1)&m)if(pc(t)===k)out.push(t);return out}
function C(n,k){if(k<0||k>n)return 0;let t=1;for(let j=1;j<=k;j++)t=t*(n-j+1)/j;return t}
let seed=106751;function rnd(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k}
const stats={banks:0,gp:0,cavities:0,visible:0,relHCoeff:0,shellings:0,shellingFaces:0,restrictionChecks:0,terminalDistinct:0,actualMinLinkTotal:0,foundMinLinkLocal:0,rows:[]};
function bank(P){let d=P[0].length-1,m=d/2,n=P.length,N=(1<<n)-1,sg=new Map;for(let t of sub(N,d+1)){let x=det(ids(t).map(i=>P[i]));stats.gp++;ck(x!==0n,"gp");sg.set(t,x)}
function orient(T,w){return sg.get(T|w)*(pc(T&~((w<<1)-1))%2?-1n:1n)}
function hull(S){let F=[];for(let T of sub(S,d)){let s=0n,ok=true;for(let x=S^T;x;x&=x-1){let z=orient(T,x&-x);if(s&&s*z<0n){ok=false;break}s=z}if(ok)F.push(T)}return F}
let H=hull(N),allFaces=new Set;for(let T of H)for(let x=T;x;x=(x-1)&T)allFaces.add(x);ck(sub(N,m).every(x=>allFaces.has(x)),"neighborly");
let local=0,global=new Set;
for(let v=0;v<n;v++){let V=1<<v,Q=hull(N^V),faces=[],row=[];for(let T of Q){let w=(N^V^T)&-(N^V^T),g=orient(T,V);if(g*orient(T,w)<0n){faces.push(T);row.push({T,g,sg:g>0n?1n:-1n})}}
stats.cavities++;stats.visible+=faces.length;let bd=new Map,all=new Set([0]);for(let T of faces){for(let R of sub(T,d-1))bd.set(R,(bd.get(R)||0)+1);for(let x=T;x;x=(x-1)&T)all.add(x)}
let boundary=new Set([0]);for(let [R,c] of bd)if(c===1)for(let x=R;x;x=(x-1)&R)boundary.add(x);let inner=Array.from(all).filter(x=>!boundary.has(x));ck(inner.every(x=>pc(x)>m),"neighborly low interior face");
function hvec(X){let a=new Array(d+1).fill(0);for(let T of X){let k=pc(T);for(let j=0;j<=d-k;j++)a[j+k]+=(j%2?-1:1)*C(d-k,j)}return a}
let h=hvec(all),hr=hvec(inner);for(let i=0;i<=d;i++){stats.relHCoeff++;ck(h[d-i]===hr[i],"relative h reversal");if(i>=m)ck(h[i]===0,"restriction high")}
function order(weights){let S=BigInt(weights.reduce((a,b)=>a+b,0)),R=row.map(F=>{let u=0n;for(let w=0;w<n;w++)if(w!==v&&!(F.T&(1<<w)))u+=BigInt(weights[w])*orient(F.T,1<<w)*F.sg;let a=F.g*F.sg*S,b=a-u;ck(a>0n&&b>a,"crossing");return {T:F.T,a,b}});R.sort((x,y)=>{let z=x.a*y.b-y.a*x.b;return z>0n?-1:z<0n?1:0});for(let i=1;i<R.length;i++)if(R[i-1].a*R[i].b===R[i].a*R[i-1].b)return null;return R.map(z=>z.T)}
let found=[],order0=null;for(let j=0;j<10000;j++){let w=Array.from({length:n},()=>1+rnd(1000));w[v]=0;let O=order(w);if(O){order0=O;break}}
ck(order0,"generic first ordering");
let last0=order0[order0.length-1],order1=null;for(let L=10;L<1e12;L*=10){for(let j=0;j<100;j++){let w=Array.from({length:n},(_,i)=>(last0&(1<<i)?L:0)+1+rnd(10));w[v]=0;let O=order(w);if(O&&(O[O.length-1]!==last0)){order1=O;break}}if(order1)break}
ck(order1,"second terminal");stats.terminalDistinct++;
for(let O of [order0,order1]){let old=new Set,h2=new Array(d+1).fill(0),lastF=0;stats.shellings++;
for(let T of O){let R=0;for(let w=T;w;w&=w-1)if(old.has(T^(w&-w)))R|=w&-w;for(let x=T;;x=(x-1)&T){stats.shellingFaces++;ck(old.has(x)===((x&R)!==R),"shelling interval");if(!x)break}
h2[pc(R)]++;stats.restrictionChecks++;ck(pc(R)<=m-1,"high terminal");lastF=R;for(let x=T;x;x=(x-1)&T)old.add(x);old.add(0)}
ck(h2.join(",")===h.join(","),"shell h");
let last=O[O.length-1],F=lastF;for(let w=last^lastF;w&&pc(F)<m-1;w&=w-1)F|=w&-w;ck(pc(F)===m-1&&faces.filter(T=>(T&F)===F).length===1,"unique terminal face");let R=F|V,A=last^F,star=H.filter(T=>(T&R)===R);
ck(star.length===m+1&&ids(A).every(a=>star.includes((R|A)^(1<<a))),"actual minimal link");found.push(R);global.add(R)}
ck(found[0]!==found[1],"same unique face");local+=2;stats.foundMinLinkLocal+=2;
}
let act=0;for(let R of sub(N,m)){let star=H.filter(T=>(T&R)===R),A=star.reduce((s,T)=>s|(T^R),0);if(pc(A)===m+1&&star.length===m+1&&ids(A).every(a=>star.includes((R|A)^(1<<a))))act++}
ck(act>=Math.ceil(2*n/m),"min abundance");stats.actualMinLinkTotal+=act;stats.banks++;stats.rows.push({d,n,act,witness:global.size,local});}
for(let d of [4,6,8])for(let n=d+3;n<=Math.min(d+6,13);n++)bank(Array.from({length:n},(_,i)=>Array.from({length:d+1},(_,j)=>BigInt(i+1)**BigInt(j))));
console.log(JSON.stringify(stats,null,2));