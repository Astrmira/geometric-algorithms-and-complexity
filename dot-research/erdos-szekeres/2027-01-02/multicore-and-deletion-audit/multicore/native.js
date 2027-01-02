function fastkit(){
function norm(P){let all=[0,1,2].map(r=>P.map(p=>p[r]).sort((a,b)=>a-b));return P.map(p=>p.map((x,r)=>all[r].indexOf(x))).sort((a,b)=>a[0]-b[0])}
function B(P,r){let n=P.length,a=new Int32Array(n);for(let p of P)a[p[(r+1)%3]]=p[r];let old=new Int32Array(n+1),f=[];for(let u=n-1;u>=0;u--){let fen=new Int32Array(n+1),prev=0,cur=new Int32Array(n+1);for(let v=0;v<n;v++){let x=a[v];if(x>=u){let t=0;for(let i=x;i;i-=i&-i)t=Math.max(t,fen[i]);for(let i=x+1;i<=n;i+=i&-i)fen[i]=Math.max(fen[i],t+1);prev=Math.max(prev,t+1)}cur[v+1]=prev;let z=cur[v+1]-cur[v]-old[v+1]+old[v];if(z===1)f.push([u,v]);else if(z!==0)throw Error("bad mixed")}old=cur;}return f}
function K(P){let F=[0,1,2].map(r=>B(P,r)),K=0;for(let x of F[0])for(let y of F[1])if(x[1]<=y[0])for(let z of F[2])if(y[1]<=z[0]&&z[1]<=x[0])K++;return K}
function join(A,B,h,r){let k=A.length,m=B.length;A=norm(A.map(p=>[p[r],p[(r+1)%3],p[(r+2)%3]]));B=norm(B.map(p=>[p[r],p[(r+1)%3],p[(r+2)%3]]));return norm(A.map(([a,c,d])=>[a,c+m,d+(d>=h?m:0)]).concat(B.map(([a,c,d])=>[a+k,c,d+h])).map(p=>[p[(3-r)%3],p[(4-r)%3],p[(5-r)%3]]))}
function key(P){return P.map(p=>p.slice(1).join(",")).join(";")}
function ok(P){for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){if(P[i][1]<P[j][1]&&P[i][2]<P[j][2])return false;for(let k=j+1;k<P.length;k++)if(P[j][1]<P[k][1]&&P[k][1]<P[i][1]&&P[k][1]<P[i][1]&&P[k][2]<P[i][2]&&P[i][2]<P[j][2])return false}return true}
return {norm,B,K,join,key,ok}}


function run(){let f=fastkit(),seed=0x2e5793;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}function gen(n){if(n===1)return [[0,0,0]];let k=1+rnd(n-1);return f.join(gen(k),gen(n-k),rnd(k+1),rnd(3))}
function rank(P,r,u=-Infinity,v=Infinity){P=P.filter(p=>p[r]>=u&&p[(r+1)%3]<=v).sort((a,b)=>a[r]-b[r]);let z=[],m=0;for(let i=0;i<P.length;i++){let t=1;for(let j=0;j<i;j++)if(P[j][(r+1)%3]<P[i][(r+1)%3])t=Math.max(t,z[j]+1);z.push(t);m=Math.max(m,t)}return m}
let st={stocks:0,rotations:0,activeGraphs:0,activeVertexChecks:0,interiorCores:0,nonemptyCores:0,coreArcChecks:0,exactTripleChecks:0,shapes:{}};
function check(P){st.stocks++;for(let r=0;r<3;r++){let A=f.norm(P.map(x=>[x[r],x[(r+1)%3],x[(r+2)%3]])),F=f.B(A,0),G=f.B(A,1).sort((a,b)=>a[1]-b[1]),H=f.B(A,2).sort((a,b)=>b[0]-a[0]),K=f.K(A),p01=0,p20=0,core=0,edges=0;
for(let f0 of F){let gg=G.filter(x=>x[0]>=f0[1]),hh=H.filter(x=>x[1]<=f0[0]);if(!gg.length||!hh.length)throw Error("empty");let es=0,ex=0;for(let g of gg){if(!hh.some(h=>g[1]<=h[0]))throw Error("isolated G");st.activeVertexChecks++;for(let h of hh)if(g[1]<=h[0]){es++;if(g!==gg[0]&&h!==hh[0])ex++}}for(let h of hh){if(!gg.some(g=>g[1]<=h[0]))throw Error("isolated H");st.activeVertexChecks++}
if(es!==gg.length+hh.length-1+ex)throw Error("tree");p01+=gg.length;p20+=hh.length;edges+=es;st.activeGraphs++}
for(let i=1;i<G.length;i++)for(let j=1;j<H.length;j++)if(G[i][1]<=H[j][0]){let c=Math.min(G[i][0],Math.max(...G.slice(0,i).map(x=>x[0]))),a=Math.max(H[j][1],Math.min(...H.slice(0,j).map(x=>x[1]))),z=rank(A,0,a,c),sum=0;st.interiorCores++;if(z)st.nonemptyCores++;else throw Error('empty core');for(let f0 of F){let eligible=f0[0]>=a&&f0[1]<=c,extra=f0[1]<=G[i][0]&&f0[0]>=H[j][1]&&G.slice(0,i).some(g=>g[0]>=f0[1])&&H.slice(0,j).some(h=>h[1]<=f0[0]);if(eligible!==extra)throw Error("core");sum+=eligible?1:0;st.coreArcChecks++}if(sum!==z)throw Error("rank");core+=z}
if(K!==edges||K!==p01+p20-F.length+core)throw Error("decomposition");st.exactTripleChecks++;st.rotations++;
let shape=G.map(g=>H.filter(h=>g[1]<=h[0]).length).join(",");st.shapes[shape]=(st.shapes[shape]||0)+1}}
for(let i=0;i<3500;i++)check(gen(1+rnd(24)));for(let i=0;i<2500;i++){let n=1+rnd(22),P=[],S=[new Set,new Set,new Set];while(P.length<n){let a=rnd(1000000),c=rnd(1000000),p=[a,c,-a-c];if(p.some((x,r)=>S[r].has(x)))continue;p.forEach((x,r)=>S[r].add(x));P.push(p)}check(f.norm(P))}
st.shapeTypes=Object.keys(st.shapes).length;st.shapes=Object.entries(st.shapes).sort((a,b)=>b[1]-a[1]).slice(0,35);return st}
console.log(JSON.stringify(run()));