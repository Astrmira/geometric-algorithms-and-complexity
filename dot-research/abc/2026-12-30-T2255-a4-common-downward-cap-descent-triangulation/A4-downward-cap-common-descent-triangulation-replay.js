
"use strict";
const B=(x)=>BigInt(x),abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a}, max=(a,b)=>a>b?a:b;
function gen(seed){let z=seed>>>0;return ()=>{z=(Math.imul(z,1664525)+1013904223)>>>0;return z/4294967296}}
const sign=x=>x<0n?-1:x>0n?1:0;
function solve(name,raw,extra=[]){
const P=raw.map(p=>p.map(B)),n=P.length;
const area=(a,b,c)=>(P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0]);
const check=(a,b,c)=>{if(!area(a,b,c))throw Error("collinear "+name)};
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)check(a,b,c);
const tri=(a,b,c)=>area(a,b,c)>0n?[a,b,c]:[a,c,b];
const res=(t,p)=>{const [a,b,c]=t,A=area(a,b,c);return [P[p][2]*A-P[a][2]*area(p,b,c)-P[b][2]*area(a,p,c)-P[c][2]*area(a,b,p),A]};
const contains=(t,p)=>area(t[0],t[1],p)>0n&&area(t[1],t[2],p)>0n&&area(t[2],t[0],p)>0n;
const faces=new Map;let lowerTests=0;
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){const t=tri(a,b,c),Z=[];let ok=true;for(let p=0;p<n;p++){const [x]=res(t,p);lowerTests++;if(x<0n)ok=false;if(x===0n)Z.push(p)}if(ok)faces.set(Z.join(","),Z)}
const hull=I=>{const S=[...I].sort((a,b)=>P[a][0]===P[b][0]?sign(P[a][1]-P[b][1]):sign(P[a][0]-P[b][0]));const L=[],U=[];for(const p of S){while(L.length>=2&&area(L.at(-2),L.at(-1),p)<0n)L.pop();L.push(p)}for(const p of [...S].reverse()){while(U.length>=2&&area(U.at(-2),U.at(-1),p)<0n)U.pop();U.push(p)}return L.slice(0,-1).concat(U.slice(0,-1))};
function split(T,p){let at=-1;for(let i=0;i<T.length;i++)if(contains(T[i],p)){if(at>=0)throw Error("nonunique face");at=i}if(at<0)throw Error("no containing face "+name+" "+p);const [a,b,c]=T[at];T.splice(at,1,tri(a,b,p),tri(b,c,p),tri(c,a,p));return [a,b,c]}
let T=[],lower=new Set;
for(const Z of faces.values()){for(const p of Z)lower.add(p);const H=hull(Z);let local=[];for(let j=1;j<H.length-1;j++)local.push(tri(H[0],H[j],H[j+1]));for(const p of Z)if(!H.includes(p))split(local,p);T.push(...local)}
if(!T.length)throw Error("no lower faces");
const key=(i,j)=>Math.min(i,j)+","+Math.max(i,j);
const edges=()=>{let E=new Set;for(const [a,b,c]of T){E.add(key(a,b));E.add(key(b,c));E.add(key(c,a))}return E};
let unused=Array.from({length:n},(_,i)=>i).filter(i=>!lower.has(i)),insertion=[],resChecks=0,retainedChecks=0;
while(unused.length){const candidate=[];for(const p of unused){const tt=T.filter(t=>contains(t,p));if(tt.length!==1)throw Error("nonunique parent");const [u,v]=res(tt[0],p);if(u<=0n)throw Error("unused nonpositive residual");candidate.push({p,u,v});resChecks++}candidate.sort((x,y)=>sign(x.u*y.v-y.u*x.v)||x.p-y.p);const {p,u,v}=candidate[0],old=edges(),parent=split(T,p),ne=edges();for(const e of old){retainedChecks++;if(!ne.has(e))throw Error("old edge disappeared")}insertion.push({p,parent,residual:[u.toString(),v.toString()]});unused=unused.filter(i=>i!==p)}
const E=[...edges()].map(k=>k.split(',').map(Number)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
let ncross=0;for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){const [a,b]=E[i],[c,d]=E[j];if(new Set([a,b,c,d]).size!==4)continue;ncross++;if(sign(area(a,b,c))*sign(area(a,b,d))<0&&sign(area(c,d,a))*sign(area(c,d,b))<0)throw Error("cross")}
const adj=Array.from({length:n},()=>[]);for(const[a,b]of E){adj[a].push(b);adj[b].push(a)}
const connected=S=>{if(!S.size)return true;let seen=new Set([S.values().next().value]),q=[...seen];for(let i=0;i<q.length;i++)for(const b of adj[q[i]])if(S.has(b)&&!seen.has(b)){seen.add(b);q.push(b)}return seen.size===S.size};
const L=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)L.push([P[b][0]-P[a][0],P[b][1]-P[a][1],P[a][2]-P[b][2]]);
const vertices=new Map;
for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const[a,b,c]=L[i],[u,v,w]=L[j];let D=a*v-b*u;if(!D)continue;let X=b*w-c*v,Y=c*u-a*w;if(D<0n){D=-D;X=-X;Y=-Y}const g=gcd(gcd(X,Y),D);X/=g;Y/=g;D/=g;vertices.set([X,Y,D].join(","),[X,Y,D])}
const R=new Set,modes=new Map;let probes=0,certs=0,tied=0,maxMin=0,capChecks=0,traceSet=new Set;
function inspect(X,Y,D){probes++;const F=P.map(p=>p[2]*D-p[0]*X-p[1]*Y),I=Array.from({length:n},(_,i)=>i).sort((a,b)=>sign(F[a]-F[b])||a-b);const G=[];for(const i of I){if(!G.length||F[i]!==F[G.at(-1)[0]])G.push([i]);else G.at(-1).push(i)}const k=G.map(g=>g.join(",")).join("|");if(modes.has(k))return;modes.set(k,G);const m=F[I[0]];maxMin=Math.max(maxMin,G[0].length);if(G[0].length>1)tied++;for(const i of I)if(F[i]>m){certs++;if(!adj[i].some(j=>F[j]<F[i]))throw Error("no descent "+name+" "+k+" p="+i)}if(!connected(new Set(G[0])))throw Error("min disconnected");const S=new Set;for(const g of G){for(const p of g)S.add(p);capChecks++;if(!connected(S))throw Error("cap disconnected");traceSet.add([...S].sort((a,b)=>a-b).join(","))}}
const half=([x,y])=>(y>0n||y===0n&&x>0n)?0:1;
for(const [X,Y,D]of vertices.values()){inspect(X,Y,D);const rr=new Map;for(const [a,b,c]of L){if(a*X+b*Y+c*D)continue;const g=gcd(a,b);for(const s of [1n,-1n]){const v=[s*b/g,-s*a/g];rr.set(v.join(","),v)}}const rays=[...rr.values()].sort((u,v)=>half(u)-half(v)||-sign(u[0]*v[1]-u[1]*v[0]));let dirs=[...rays];for(let i=0;i<rays.length;i++){let u=rays[i],v=rays[(i+1)%rays.length];if(u[0]*v[1]-u[1]*v[0]<=0n)throw Error("bad rays");dirs.push([u[0]+v[0],u[1]+v[1]])}for(const [x,y]of dirs){let K=1n;for(const [a,b]of L)K=max(K,abs(a*x+b*y)+1n);inspect(X*K+x,Y*K+y,D*K)}}
let extraChecks=0;for(const {a,b,d2,scale,mask}of extra){const got=[];for(let i=0;i<n;i++)if(2n*(P[i][2]-B(a)*P[i][0]-B(b)*P[i][1])<B(d2)*B(scale))got.push(i);if(got.join(",")!==mask.join(","))throw Error("strict trace not preserved");if(!connected(new Set(mask)))throw Error("preserved trace disconnected");extraChecks++}
return {name,points:raw,n,lower:[...lower].sort((a,b)=>a-b),initialFaces:[...faces.values()],insertion,edges:E,lowerTests,resChecks,retainedChecks,ncross,arrangementVertices:vertices.size,probes,weakModes:modes.size,tiedModes:tied,maxMin,descentChecks:certs,capChecks,traceCount:traceSet.size,extraChecks}}
function general(P){const Q=P.map(p=>p.map(B));for(let a=0;a<P.length;a++)for(let b=a+1;b<P.length;b++)for(let c=b+1;c<P.length;c++)if((Q[b][0]-Q[a][0])*(Q[c][1]-Q[a][1])===(Q[b][1]-Q[a][1])*(Q[c][0]-Q[a][0]))return false;return true}
function main(){let banks=[];const rand=gen(777);for(let z=0;z<14;z++){let n=5+z%8,P;do{P=Array.from({length:n},()=>[Math.floor(rand()*1000)-500,Math.floor(rand()*1000)-500,Math.floor(rand()*1000)-500])}while(!general(P));banks.push(solve("random-"+z,P))}
const F=[[0,0,0],[100,3,0],[96,101,0],[2,96,0],[42,45,0],[19,28,17],[73,24,5],[76,80,53],[28,77,22],[50,60,7]];
if(!general(F))throw Error("fix tie bank");banks.push(solve("coplanar-lower-plus-hidden",F));
const F2=F.map(p=>[p[0],p[1],0]);banks.push(solve("all-coplanar",F2));
const O=[[0,0,2],[0,0,2],[0,0,5],[-5,0,0],[5,0,0],[0,6,2],[1,3,7],[2,2,-1]],scale=1000000;let P;do{P=O.map(p=>[p[0]*scale+Math.floor(rand()*101)-50,p[1]*scale+Math.floor(rand()*101)-50,p[2]*scale])}while(!general(P));const extra=[];for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++){const f=O.map(p=>p[2]-a*p[0]-b*p[1]),u=[...new Set(f)].sort((a,b)=>a-b);for(let i=0;i<u.length;i++){const d2=i+1<u.length?u[i]+u[i+1]:2*u[i]+1,mask=Array.from({length:O.length},(_,p)=>p).filter(p=>2*f[p]<d2);extra.push({a,b,d2,scale,mask})}}banks.push(solve("perturbed-original-repeated-projection",P,extra));
let totals={};for(const k of ["lowerTests","resChecks","retainedChecks","ncross","arrangementVertices","probes","weakModes","tiedModes","descentChecks","capChecks","traceCount","extraChecks"])totals[k]=banks.reduce((s,b)=>s+b[k],0);totals.inserted=banks.reduce((s,b)=>s+b.insertion.length,0);return {banks,totals,original:O,originalScale:scale}}
if(typeof module!=="undefined")console.log(JSON.stringify(main()));