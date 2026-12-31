const A=(q,m)=>{if(!q)throw Error(m||"assert")},key=(a,b)=>a<b?a+","+b:b+","+a;
function isqrt(x){let a=0n,b=x+1n;while(a+1n<b){let c=(a+b)/2n;if(c*c<=x)a=c;else b=c;}return a;}
const P0=1000000n;
let out=[];
for(let m of[1,2,3,4,5,8])for(let K0 of[100,1000,10000]){
 let K=BigInt(K0),M=BigInt(m>1?m*(m-1):1),T=Array.from({length:m},(_,i)=>10n*3n**BigInt(i)),Tm=T.at(-1),S=20n*Tm*M*M;
 let P=[[0n,0n],[0n,S*K*K],[2n*S*K,3n*S/2n]],ci=[],ti=[];
 for(let i=1;i<=m;i++){let r=M+BigInt(i*(i-1));ci.push(P.length);P.push([-r*S*K/M,r*S/(10n*M)+r*r*S/(4n*Tm*M*M)]);}
 for(let i=1;i<=m;i++){let r=M+BigInt(i*(i-1)),A0=T[i-1]*S/10n-r*S/M+T[i-1]*r*S/(2n*Tm*M);ti.push(P.length);P.push([A0*K,T[i-1]*S*K*K]);}
 let n=P.length,D=P.map(p=>P.map(q=>(p[0]-q[0])**2n+(p[1]-q[1])**2n));let F=new Set();
 for(let s=0;s<n;s++){let a=P.map((_,i)=>i).filter(i=>i!==s).sort((a,b)=>D[s][a]<D[s][b]?-1:D[s][a]>D[s][b]?1:0);A(D[s][a[0]]<D[s][a[1]],"nearest");F.add(key(s,a[0]));}
 let W=new Set([key(0,1),key(0,2),key(0,ci[0]),key(1,ti[0])]);for(let i=1;i<m;i++){W.add(key(ci[i-1],ci[i]));W.add(key(ti[i-1],ti[i]));}A([...W].sort().join("|")===[...F].sort().join("|"),"F");
 let U=new Set([...F,key(1,2),...ci.map(s=>key(s,2))]),C=new Set([...F,key(1,2),...ci.map(s=>key(s,1))]),d=(a,b)=>D[a][b],o=(a,b,c)=>(P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0]);
 const cross=(e,f)=>o(e[0],e[1],f[0])*o(e[0],e[1],f[1])<0n&&o(f[0],f[1],e[0])*o(f[0],f[1],e[1])<0n;
 for(let G of[U,C])for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t)A(P.some((_,u)=>u!==s&&G.has(key(s,u))&&d(u,t)<d(s,t)),"row");
 for(let i=0;i<m;i++){A([0,...ci].every(s=>s===ci[i]||d(s,ti[i])>d(ci[i],ti[i]))&&d(2,ti[i])<d(ci[i],ti[i]),"local choices");A(cross([ci[i],2],[0,1]),"barrier");}
 let CE=[...C].map(k=>k.split(",").map(Number));A(CE.every((e,i)=>CE.slice(0,i).every(f=>!cross(e,f))),"plane");
 function lb(a,b){return isqrt(d(a,b)*P0*P0);}function ub(a,b){let z=lb(a,b);return z*z===d(a,b)*P0*P0?z:z+1n;}
 let shortUB=ci.reduce((q,s)=>q+ub(s,2),0n),UUB=shortUB+ub(1,2),UUB2=UUB;
 A(ci.every(s=>shortUB<lb(s,1))&&ti.every(t=>UUB<lb(2,t)),"finite unrestricted domination");
 for(let s of[2,...ci])for(let t of ti)A(d(s,1)<d(s,t),"finite plane cheapest b");
 let ratio=(Math.sqrt(Number(d(2,1)))+ci.reduce((q,s)=>q+Math.sqrt(Number(d(s,1))),0))/(Math.sqrt(Number(d(2,1)))+ci.reduce((q,s)=>q+Math.sqrt(Number(d(s,2))),0));
 out.push({m,K:K0,beta:U.size-n+1,ratio,shortUB:String(shortUB),UUB:String(UUB),minCbLB:String(ci.map(s=>lb(s,1)).reduce((a,b)=>a<b?a:b)),minDtLB:String(ti.map(t=>lb(2,t)).reduce((a,b)=>a<b?a:b))});
}
console.log(JSON.stringify(out,null,2));