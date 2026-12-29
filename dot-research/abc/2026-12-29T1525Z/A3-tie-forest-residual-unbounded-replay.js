'use strict';
function A(a,b){const c=Array(Math.max(a.length,b.length)).fill(0n);for(let i=0;i<c.length;i++)c[i]=(a[i]??0n)+(b[i]??0n);return c;}
const N=a=>a.map(x=>-x),S=(a,b)=>A(a,N(b));
function M(a,b){const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c;}
function sign(a){for(let x of a)if(x)return x>0n?1:-1;return 0;}
const B=a=>a.map(BigInt),P=a=>a.map(B),Q=[
P([[0],[0]]),
P([[0,-10,0,-10],[0,0,4,0,4]]),
P([[0,20],[0,0,20]]),
P([[0,20,10,0,10],[0,0,20,11,0,11]]),
P([[0],[10,0,10]]),
P([[0,-4,0,-4],[21,0,21]])
];
const sq=a=>M(a,a),ds=(a,b)=>A(sq(S(a[0],b[0])),sq(S(a[1],b[1]))),ori=(a,b,c)=>sign(S(M(S(b[0],a[0]),S(c[1],a[1])),M(S(b[1],a[1]),S(c[0],a[0]))));
let D=Q.map(a=>Q.map(b=>ds(a,b))),F=new Set(),orders=[],unpaid=[];
const key=(a,b)=>a<b?a+','+b:b+','+a;
for(let t=0;t<6;t++){
 let o=[0,1,2,3,4,5].sort((a,b)=>sign(S(D[t][a],D[t][b])));orders.push(o.map((v,i)=>({v,tied:i>0&&!sign(S(D[t][v],D[t][o[i-1]]))})));
 for(let s=0;s<6;s++)if(s!==t){let u=o.filter(x=>x!==s&&sign(S(D[t][x],D[t][s]))<0);if(u.length===1)F.add(key(s,u[0]));}
}
for(let t=0;t<6;t++)for(let s=0;s<6;s++)if(s!==t){let u=[0,1,2,3,4,5].filter(x=>x!==s&&sign(S(D[t][x],D[t][s]))<0);if(!u.some(x=>F.has(key(s,x))))unpaid.push({s,t,u});}
let triples=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++){let o=ori(Q[i],Q[j],Q[k]);if(!o)throw Error("collinear");triples.push(o);}
const hullOrder=[1,0,2,3,5];for(let i=0;i<hullOrder.length;i++)for(let j=i+1;j<hullOrder.length;j++)for(let k=j+1;k<hullOrder.length;k++)if(ori(Q[hullOrder[i]],Q[hullOrder[j]],Q[hullOrder[k]])!==1)throw Error('hull orientation');for(let i=0;i<hullOrder.length;i++)if(ori(Q[hullOrder[i]],Q[hullOrder[(i+1)%hullOrder.length]],Q[4])!==1)throw Error('b not interior');
let E=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)E.push([i,j]);
let f=[...F],localEdges=E.filter(([i,j])=>i<4&&j<4).map(e=>key(...e));let G=new Set([...F,...localEdges]);
function cover(G){for(let t=0;t<6;t++)for(let s=0;s<6;s++)if(s!==t&&![0,1,2,3,4,5].some(x=>x!==s&&G.has(key(s,x))&&sign(S(D[t][x],D[t][s]))<0))return false;return true;}
const cross=(e,f)=>ori(Q[e[0]],Q[e[1]],Q[f[0]])*ori(Q[e[0]],Q[e[1]],Q[f[1]])<0&&ori(Q[f[0]],Q[f[1]],Q[e[0]])*ori(Q[f[0]],Q[f[1]],Q[e[1]])<0;
let plane=new Set([...F,"0,2","1,4"]),pl=[...plane].map(s=>s.split(',').map(Number));if(!cover(G)||!cover(plane)||pl.some(e=>pl.some(f=>cross(e,f))))throw Error("coverage/plane fail");
const evalP=(p,K)=>p.reduce((s,a,i)=>s+a*K**BigInt(5-i),0n); // all degrees <=5, common K^5
const numeric=[];
function isqrt(x){let l=0n,h=x+1n;while(h-l>1n){let m=(l+h)/2n;if(m*m<=x)l=m;else h=m;}return l;}
for(let K0 of [10,100,1000]){
 let K=BigInt(K0),V=Q.map(q=>q.map(p=>evalP(p,K))),d=V.map(a=>V.map(b=>(a[0]-b[0])**2n+(a[1]-b[1])**2n));let orient=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),cr=(e,f)=>orient(V[e[0]],V[e[1]],V[f[0]])*orient(V[e[0]],V[e[1]],V[f[1]])<0n&&orient(V[f[0]],V[f[1]],V[e[0]])*orient(V[f[0]],V[f[1]],V[e[1]])<0n;
 let demands=[];for(let s=0;s<6;s++)for(let t=0;t<6;t++)if(s!==t){let mask=0;for(let i=0;i<E.length;i++){let[a,b]=E[i],u=a===s?b:b===s?a:-1;if(u>=0&&d[u][t]<d[s][t])mask|=1<<i;}demands.push(mask);}
 let conflicts=E.map(e=>E.reduce((m,f,j)=>cr(e,f)?m|(1<<j):m,0)),forced=(1<<15)-1,feasible=0,planar=0,bestU=null,bestC=null,winU=[],winC=[];
 // Cost interval lower/upper with common 1e-6 factor in scaled integer coordinates.
 const L=E.map(([a,b])=>isqrt(d[a][b]*1000000000000n)),U=L.map((x,j)=>x*x===d[E[j][0]][E[j][1]]*1000000000000n?x:x+1n);
 function measure(mask){let l=0n,u=0n;for(let i=0;i<15;i++)if(mask>>i&1){l+=L[i];u+=U[i]}return[l,u];}
 let masks=[];for(let mask=0;mask<1<<15;mask++)if(demands.every(q=>q&mask)){feasible++;forced&=mask;let plane=E.every((_,i)=>!(mask>>i&1)||!(conflicts[i]&mask));if(plane)planar++;masks.push([mask,plane]);}
 let want=E.reduce((m,e,i)=>F.has(key(...e))?m|(1<<i):m,0);if(forced!==want)throw Error("finite F mismatch");
 for(let [mask,plane]of masks){let [l,u]=measure(mask&~forced);if(bestU===null||u<bestU)bestU=u;if(plane&&(bestC===null||u<bestC))bestC=u;}
 for(let [mask,plane]of masks){let[l,u]=measure(mask&~forced);if(l<=bestU)winU.push(mask);if(plane&&l<=bestC)winC.push(mask);}
 let lowerU=winU.reduce((m,x)=>{let v=measure(x&~forced)[0];return m===null||v<m?v:m},null),lowerC=winC.reduce((m,x)=>{let v=measure(x&~forced)[0];return m===null||v<m?v:m},null);
 const coords=V.map(p=>p.map(String));
 numeric.push({K:K0,feasible,planar,forced:f,unrestrictedOptMasks:winU,planeOptMasks:winC,unrestrictedEdges:winU.map(m=>E.filter((_,i)=>(m&~forced)>>i&1)),planeEdges:winC.map(m=>E.filter((_,i)=>(m&~forced)>>i&1)),ratioLower:Number(lowerC)/Number(bestU),ratioUpper:Number(bestC)/Number(lowerU),scaledCoords:coords});
}
const data={orders,F:f,unpaid,triples,constructiveG:[...G],constructivePlane:[...plane],numeric,edgeOrder:E};if(typeof console!=='undefined')console.log(JSON.stringify(data));data;