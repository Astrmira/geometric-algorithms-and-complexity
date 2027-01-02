function fastkit(){
function norm(P){let all=[0,1,2].map(r=>P.map(p=>p[r]).sort((a,b)=>a-b));return P.map(p=>p.map((x,r)=>all[r].indexOf(x))).sort((a,b)=>a[0]-b[0])}
function B(P,r){let n=P.length,a=new Int32Array(n);for(let p of P)a[p[(r+1)%3]]=p[r];let old=new Int32Array(n+1),f=[];for(let u=n-1;u>=0;u--){let fen=new Int32Array(n+1),prev=0,cur=new Int32Array(n+1);for(let v=0;v<n;v++){let x=a[v];if(x>=u){let t=0;for(let i=x;i;i-=i&-i)t=Math.max(t,fen[i]);for(let i=x+1;i<=n;i+=i&-i)fen[i]=Math.max(fen[i],t+1);prev=Math.max(prev,t+1)}cur[v+1]=prev;let z=cur[v+1]-cur[v]-old[v+1]+old[v];if(z===1)f.push([u,v]);else if(z!==0)throw Error("bad mixed")}old=cur;}return f}
function K(P){let F=[0,1,2].map(r=>B(P,r)),K=0;for(let x of F[0])for(let y of F[1])if(x[1]<=y[0])for(let z of F[2])if(y[1]<=z[0]&&z[1]<=x[0])K++;return K}
function join(A,B,h,r){let k=A.length,m=B.length;A=norm(A.map(p=>[p[r],p[(r+1)%3],p[(r+2)%3]]));B=norm(B.map(p=>[p[r],p[(r+1)%3],p[(r+2)%3]]));return norm(A.map(([a,c,d])=>[a,c+m,d+(d>=h?m:0)]).concat(B.map(([a,c,d])=>[a+k,c,d+h])).map(p=>[p[(3-r)%3],p[(4-r)%3],p[(5-r)%3]]))}
function key(P){return P.map(p=>p.slice(1).join(",")).join(";")}
function ok(P){for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){if(P[i][1]<P[j][1]&&P[i][2]<P[j][2])return false;for(let k=j+1;k<P.length;k++)if(P[j][1]<P[k][1]&&P[k][1]<P[i][1]&&P[k][1]<P[i][1]&&P[k][2]<P[i][2]&&P[i][2]<P[j][2])return false}return true}
return {norm,B,K,join,key,ok}}


function run(){let f=fastkit(),seed=0x117790;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}function ht(P,r,u=-Infinity,v=Infinity){P=P.filter(p=>p[r]>=u&&p[(r+1)%3]<=v).sort((a,b)=>a[r]-b[r]);let z=[],m=0;for(let i=0;i<P.length;i++){let t=1;for(let j=0;j<i;j++)if(P[j][(r+1)%3]<P[i][(r+1)%3])t=Math.max(t,z[j]+1);z.push(t);m=Math.max(m,t)}return m}
let st={stocks:0,gaps:0,lowOrdinary0:0,rootTypes:0,profileChecks:0,localGain:0,globalDualGain:0};
function check(P){st.stocks++;let n=P.length;for(let h=1;h<n;h++){st.gaps++;let L=P.filter(x=>x[2]<h),R=P.filter(x=>x[2]>=h);if(ht(L,1)!==1||ht(L,2)!==1)continue;st.lowOrdinary0++;let x=L.reduce((a,b)=>a[2]>b[2]?a:b),T1=R.filter(y=>y[1]>x[1]),T2=R.filter(y=>y[0]>x[0]),q=ht(R,2),k=ht(T2,2);
for(let y of R){if((T1.includes(y)&&T2.includes(y))||L.some(z=>z[1]<y[1])!==T1.includes(y)||L.some(z=>z[0]<y[0])!==T2.includes(y))throw Error("type");st.rootTypes++}
let gain=false;for(let t=h;t<n;t++){let a=ht(P,1,-Infinity,t),b=ht(R,1,-Infinity,t),c=ht(T1,1,-Infinity,t);if(a!==Math.max(1,b,1+c))throw Error("G profile");if(a>b)gain=true;st.profileChecks++}
for(let t=0;t<h;t++){if(ht(P,2,t)!==Math.max(q,1+k))throw Error("H profile");st.profileChecks++}
if(gain){st.localGain++;if(ht(P,2)!==q)throw Error("exclusive")}
if(ht(P,2)>q){st.globalDualGain++;if(gain)throw Error("dual exclusive")}
}}
function gen(n){if(n===1)return [[0,0,0]];let k=1+rnd(n-1);return f.join(gen(k),gen(n-k),rnd(k+1),rnd(3))}
for(let i=0;i<2500;i++){let A=gen(2+rnd(19));check(A);check(f.norm(A.map(x=>[-x[1],-x[0],-x[2]])))}
for(let i=0;i<2500;i++){let n=2+rnd(19),P=[],S=[new Set,new Set,new Set];while(P.length<n){let a=rnd(100000),c=rnd(100000),p=[a,c,-a-c];if(p.some((x,r)=>S[r].has(x)))continue;p.forEach((x,r)=>S[r].add(x));P.push(p)}P=f.norm(P);check(P);check(f.norm(P.map(x=>[-x[1],-x[0],-x[2]])))}
return st}
console.log(JSON.stringify(run()));