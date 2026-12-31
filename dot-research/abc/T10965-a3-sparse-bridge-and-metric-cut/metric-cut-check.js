const P=[[10,12],[8,20],[28,5],[17,3],[25,30],[6,30]],A=[0,2,3],B=[1,4,5],a=0,b=1,n=P.length;
const assert=q=>{if(!q)throw Error("assertion")},d=(a,b)=>(P[a][0]-P[b][0])**2+(P[a][1]-P[b][1])**2,o=(a,b,c)=>(P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0]);
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)assert(o(i,j,k)!==0);
for(let t of A){assert(d(a,t)<d(b,t));for(let y of B)if(y!==b)assert(d(b,t)<d(y,t));}
for(let t of B){assert(d(b,t)<d(a,t));for(let x of A)if(x!==a)assert(d(a,t)<d(x,t));}
let E=[],rows=[],all=0n;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){all|=1n<<BigInt(rows.length);rows.push([s,t]);}
let C=E.map(e=>rows.reduce((m,[s,t],k)=>e.includes(s)&&d(e[0]===s?e[1]:e[0],t)<d(s,t)?m|1n<<BigInt(k):m,0n)),F=[...new Set(rows.map((r,k)=>E.map((e,i)=>(C[i]>>BigInt(k)&1n)?i:-1).filter(i=>i>=0)).filter(h=>h.length===1).flat())].sort((x,y)=>x-y);
assert(F.map(i=>E[i].join("")).join(",")==="01,15,23,45");
const S=1000000000n;function isqrt(x){let a=0n,b=x+1n;while(b-a>1n){let m=(a+b)/2n;if(m*m<=x)a=m;else b=m;}return a;}
let lo=E.map(e=>isqrt(BigInt(d(...e))*S*S)),hi=E.map((e,i)=>lo[i]*lo[i]===BigInt(d(...e))*S*S?lo[i]:lo[i]+1n);
const sum=g=>g.reduce(([l,h],i)=>[l+lo[i],h+hi[i]],[0n,0n]),ids=ss=>ss.map(s=>E.findIndex(e=>e.join("")===s));
let U=ids(["01","15","23","45","03","24"]),K=ids(["01","15","23","45","03","02","14"]),ub=sum(U),kb=sum(K);assert(ub[1]<kb[0]);
const planar=g=>!g.some((i,k)=>g.slice(0,k).some(j=>{let[a,b]=E[i],[c,d]=E[j];return o(a,b,c)*o(a,b,d)<0&&o(c,d,a)*o(c,d,b)<0;}));
assert(planar(U)&&planar(K));
function same(x,y){return x.length===y.length&&x.every(i=>y.includes(i));}
let free=E.map((_,i)=>i).filter(i=>!F.includes(i)),counts={all:0,plane:0,cut:0,cutPlane:0,opt:0,cutOpt:0};
let uf=F.reduce((m,i)=>m|C[i],0n);
for(let z=0;z<1<<free.length;z++){let g=F.slice(),m=uf;for(let i=0;i<free.length;i++)if((z>>i)&1){g.push(free[i]);m|=C[free[i]];}if(m!==all)continue;counts.all++;let b=sum(g);if(same(g,U))counts.opt++;else assert(b[0]>ub[1]);if(planar(g))counts.plane++;
if(g.every(i=>{let[x,y]=E[i];return A.includes(x)===A.includes(y)||x===0&&y===1;})){counts.cut++;if(planar(g))counts.cutPlane++;if(same(g,K))counts.cutOpt++;else assert(b[0]>kb[1]);}}
assert(counts.opt===1&&counts.cutOpt===1);
console.log(JSON.stringify({P,A,B,F:F.map(i=>E[i].join("")),U:U.map(i=>E[i].join("")),K:K.map(i=>E[i].join("")),ub:ub.map(String),kb:kb.map(String),S:String(S),counts,masks:1<<free.length},null,2));