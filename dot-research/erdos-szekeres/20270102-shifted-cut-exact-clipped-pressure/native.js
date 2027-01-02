function fastkit(){
function norm(P){let all=[0,1,2].map(r=>P.map(p=>p[r]).sort((a,b)=>a-b));return P.map(p=>p.map((x,r)=>all[r].indexOf(x))).sort((a,b)=>a[0]-b[0])}
function B(P,r){let n=P.length,a=new Int32Array(n);for(let p of P)a[p[(r+1)%3]]=p[r];let old=new Int32Array(n+1),f=[];for(let u=n-1;u>=0;u--){let fen=new Int32Array(n+1),prev=0,cur=new Int32Array(n+1);for(let v=0;v<n;v++){let x=a[v];if(x>=u){let t=0;for(let i=x;i;i-=i&-i)t=Math.max(t,fen[i]);for(let i=x+1;i<=n;i+=i&-i)fen[i]=Math.max(fen[i],t+1);prev=Math.max(prev,t+1)}cur[v+1]=prev;let z=cur[v+1]-cur[v]-old[v+1]+old[v];if(z===1)f.push([u,v]);else if(z!==0)throw Error("bad mixed")}old=cur;}return f}
function K(P){let F=[0,1,2].map(r=>B(P,r)),K=0;for(let x of F[0])for(let y of F[1])if(x[1]<=y[0])for(let z of F[2])if(y[1]<=z[0]&&z[1]<=x[0])K++;return K}
function join(A,B,h,r){let k=A.length,m=B.length;A=norm(A.map(p=>[p[r],p[(r+1)%3],p[(r+2)%3]]));B=norm(B.map(p=>[p[r],p[(r+1)%3],p[(r+2)%3]]));return norm(A.map(([a,c,d])=>[a,c+m,d+(d>=h?m:0)]).concat(B.map(([a,c,d])=>[a+k,c,d+h])).map(p=>[p[(3-r)%3],p[(4-r)%3],p[(5-r)%3]]))}
function key(P){return P.map(p=>p.slice(1).join(",")).join(";")}
function ok(P){for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){if(P[i][1]<P[j][1]&&P[i][2]<P[j][2])return false;for(let k=j+1;k<P.length;k++)if(P[j][1]<P[k][1]&&P[k][1]<P[i][1]&&P[k][1]<P[i][1]&&P[k][2]<P[i][2]&&P[i][2]<P[j][2])return false}return true}
return {norm,B,K,join,key,ok}}

function run(){
let s=fastkit(),seed=0x71233;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}function gen(n){if(n===1)return [[0,0,0]];let k=1+rnd(n-1);return s.join(gen(k),gen(n-k),rnd(k+1),rnd(3))}
function H(P,r,u=-Infinity,v=Infinity){P=P.filter(p=>p[r]>=u&&p[(r+1)%3]<=v).sort((a,b)=>a[r]-b[r]);let z=[],m=0;for(let i=0;i<P.length;i++){let t=1;for(let j=0;j<i;j++)if(P[j][(r+1)%3]<P[i][(r+1)%3])t=Math.max(t,z[j]+1);z.push(t);m=Math.max(m,t)}return m}
function prep(A,h){let n=A.length,L=A.filter(p=>p[2]<h),R=A.filter(p=>p[2]>=h),GG=[],HH=[],gl=[],hr=[],gh=[],hl=[];for(let t=0;t<n;t++){GG[t]=H(A,1,-Infinity,t);HH[t]=H(A,2,t,Infinity);gl[t]=H(L,1,-Infinity,t);hr[t]=H(R,2,t,Infinity);gh[t]=H(R,1,-Infinity,t);hl[t]=H(L,2,t,Infinity)}let Q=(u,v)=>{let pairs=0,Gprev=0;for(let t=0;t<=n;t++){if(t===h){let G=Math.max(h?gl[h-1]:0,u),H=Math.max(h<n?hr[h]:0,v);pairs+=(G-Gprev)*H;Gprev=G}if(t===n)break;let G=t<h?gl[t]:Math.max(GG[t],u+gh[t]),H=t<h?Math.max(HH[t],v+hl[t]):hr[t];pairs+=(G-Gprev)*H;Gprev=G}return pairs-u*v};let F=[0,1,2].map(r=>s.B(A,r)),cap=[];for(let g of F[1])for(let f of F[2])if(g[1]<=f[0])cap.push(H(A,0,f[1],g[0]));let clip=m=>cap.reduce((z,x)=>z+Math.max(0,x-m),0);let min=Infinity,best;for(let u=1;u<=n;u++)for(let v=1;v<=n;v++){let q=Q(u,v);if(q<min){min=q;best=[u,v]}}return {Q,clip,min,best,cap,F}}
function fullB(m,u,v){let word=[];for(let i=u-1;i>=0;i--)word.push(i);for(let i=u;i<u+v-1;i++)word.push(i);let k=word.length,B=[];for(let i=0;i<k;i++)for(let j=0;j<m;j++)B.push([i*m+j,(k-1-i)*m+j,word[i]*m+(m-1-j)]);return B}
function chainHeight(A){let t=[],h=0;for(let i=0;i<A.length;i++){let z=1;for(let j=0;j<i;j++)if(A[j][1]>A[i][1])z=Math.max(z,t[j]+1);t.push(z);h=Math.max(h,z)}return h}
function color(A,F,lim){let n=A.length,banks=[];for(let g of F[1])for(let h of F[2])if(g[1]<=h[0]){let m=0;for(let i=0;i<n;i++)if(A[i][0]>=h[1]&&A[i][1]<=g[0])m|=1<<i;if(m)banks.push(m)}let adj=A.map((p,i)=>A.reduce((m,q,j)=>m|((p[0]-q[0])*(p[1]-q[1])<0?1<<j:0),0)),lst=A.map((p,i)=>banks.reduce((L,b,j)=>(b>>i&1?L.concat(j):L),[])),col=new Int32Array(banks.length),calls=0,all=(1<<n)-1;
function go(mask,k){if(++calls>1e5)return null;if(mask===all)return true;let j=-1,L0=null;for(let i=0;i<n;i++)if(!(mask>>i&1)){let L=lst[i].filter(c=>(col[c]&adj[i])===0&&(col[c]||k<lim));if(!L.length)return false;if(!L0||L.length<L0.length){j=i;L0=L}}L0.sort((a,b)=>!!col[b]-!!col[a]);let seen=new Set;for(let c of L0){if(!col[c]){if(seen.has(banks[c]))continue;seen.add(banks[c])}let k1=k+(!col[c]);col[c]|=1<<j;let z=go(mask|1<<j,k1);col[c]^=1<<j;if(z!==false)return z}return false}return go(0,0)}
let stat={stocks:0,exactEquivalence:0,K_B_full:0,chainBoundChecks:0,tailChecks:0,clipCriterionChecks:0,clipFailures:0,integerColorAtMostQ:0,colorFailures:0,colorTimeout:0,firstClipFailure:null,firstColorFailure:null};
for(let t=0;t<3000;t++){let A=gen(1+rnd(12)),n=A.length,h=rnd(n+1),z=prep(A,h),f=chainHeight(A);stat.stocks++;
for(let u=1;u<=n+2;u++)for(let v=1;v<=n+2;v++){let q=z.Q(u,v);if(q<f)throw Error("chain bound");stat.chainBoundChecks++;if(q<z.min)throw Error("tail min");stat.tailChecks++}
for(let m=1;m<=z.F[0].length;m++){let w=z.clip(m)+m*z.min;stat.clipCriterionChecks++;if(w<n){stat.clipFailures++;if(!stat.firstClipFailure)stat.firstClipFailure={A,h,m,Q:z.min,w}}}
let u=1+rnd(5),v=1+rnd(5),m=1+rnd(4),B=fullB(m,u,v),kb=s.K(B),P=s.join(A,B,h,0),kp=s.K(P);
if(!s.ok(B)||kb!==m*u*v)throw Error("tile");stat.K_B_full++;
if(kp-kb!==z.clip(m)+m*z.Q(u,v))throw Error("equivalence");stat.exactEquivalence++;
let b=color(A,z.F,z.min);if(b===true)stat.integerColorAtMostQ++;else if(b===null)stat.colorTimeout++;else {stat.colorFailures++;if(!stat.firstColorFailure)stat.firstColorFailure={A,h,Q:z.min}}}
return stat}
console.log(JSON.stringify(run(),null,2));
