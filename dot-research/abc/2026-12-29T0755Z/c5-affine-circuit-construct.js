
function catalogue(r0,z0,K=1n){
const r=r0.map(BigInt),z=z0.map(BigInt);
const add=([a,b],[c,d])=>[a+c,b+d],neg=([a,b])=>[-a,-b],sub=(a,b)=>add(a,neg(b)),mul=([a,b],[c,d])=>[a*c+3n*b*d,a*d+b*c],scale=([a,b],c)=>[a*c,b*c],N0=()=>[0n,0n],sgn=([a,b])=>{if(!a)return b>0n?1:b<0n?-1:0;if(!b)return a>0n?1:-1;if((a>0n)===(b>0n))return a>0n?1:-1;return a*a>3n*b*b?(a>0n?1:-1):(b>0n?1:-1)};
const dot=(x,y)=>x.reduce((s,a,j)=>add(s,mul(a,y[j])),N0()),vecsub=(x,y)=>x.map((a,i)=>sub(a,y[i]));
const cross=(x,y)=>[sub(mul(x[1],y[2]),mul(x[2],y[1])),sub(mul(x[2],y[0]),mul(x[0],y[2])),sub(mul(x[0],y[1]),mul(x[1],y[0]))];
const vol=(A,B,C,D)=>dot(vecsub(B,A),cross(vecsub(C,A),vecsub(D,A)));
// Twice each angular unit-vector coordinate, using a+b sqrt(3).
const unit={2:[[0n,1n],[1n,0n]],6:[[0n,0n],[2n,0n]],10:[[0n,-1n],[1n,0n]],14:[[0n,-1n],[-1n,0n]],18:[[0n,0n],[-2n,0n]],22:[[0n,1n],[-1n,0n]],8:[[-1n,0n],[0n,1n]],20:[[1n,0n],[0n,-1n]],12:[[-2n,0n],[0n,0n]],0:[[2n,0n],[0n,0n]],16:[[-1n,0n],[0n,-1n]],4:[[1n,0n],[0n,1n]]};
const angles=[[2,6,10,14,18,22],[8,20],[12,0],[16,4]],P=angles.flatMap((row,i)=>row.map(t=>[scale(unit[t][0],r[i]),scale(unit[t][1],r[i]),[2n*z[i],0n]])),norm=P.map(u=>dot(u,u)),n=P.length;
const comb=(n,k)=>{let L=[];function f(s,a,m){if(a.length===k){L.push([a,m]);return}for(let i=s;i<n;i++)f(i+1,[...a,i],m|1<<i)}f(0,[],0);return L},pc=m=>m.toString(2).replaceAll("0","").length;
const D=new Map();for(let [I,m] of comb(n,4))D.set(m,vol(...I.map(i=>P[i])));
const forb=new Map(),T=comb(n,3).map(x=>x[1]);let circuits=0,zeroR=0,nonzeroR=0,rankSkips=0;
function forbid(p,q,I,W,R){if(pc(p)>3)return;for(let t of T)if((t&p)===p&&!(t&q)&&!forb.has(t))forb.set(t,{I,W:W.map(w=>w.map(String)),res:R.map(String)})}
for(let [I,m] of comb(n,5)){
 const W=I.map((i,j)=>{let w=D.get(m^(1<<i));return j%2?neg(w):w});
 let p=0,q=0,R=N0();
 for(let j=0;j<5;j++){let s=sgn(W[j]);if(s>0)p|=1<<I[j];if(s<0)q|=1<<I[j];R=add(R,mul(W[j],norm[I[j]]))}
 if(!p&&!q){rankSkips++;continue}
 if(!p||!q)throw Error("invalid circuit signs");
 for(let j=0;j<4;j++){let s=W.reduce((u,w,k)=>add(u,mul(w,j===3?[1n,0n]:P[I[k]][j])),N0());if(sgn(s)!==0)throw Error("not a dependency")}
 circuits++;
 let sig=sgn(R);
 if(sig===0){zeroR++;forbid(p,q,I,W,R);forbid(q,p,I,W.map(neg),neg(R))}
 else{nonzeroR++;if(sig>0)forbid(p,q,I,W,R);else forbid(q,p,I,W.map(neg),neg(R))}
}
const traces=T.filter(m=>!forb.has(m)),safe5=comb(n,5).map(x=>x[1]).filter(m=>!traces.some(t=>(m&t)===t)),safe6=comb(n,6).map(x=>x[1]).filter(m=>!traces.some(t=>(m&t)===t));
return {r:r.map(String),z:z.map(String),traces,safe5,safe6,circuits,zeroR,nonzeroR,rankSkips,forbiddenCount:forb.size,nonzeroFour:[...D.values()].filter(x=>sgn(x)!==0).length};
}

if(typeof require!=="undefined"&&require.main===module) console.log(JSON.stringify(catalogue([55229,21252,31247,932111],[2611,-11525,103793,-28995]),null,2));