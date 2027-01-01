"use strict";
const fs=require("fs"),crypto=require("crypto"),hash=x=>crypto.createHash("sha256").update(JSON.stringify(x)).digest("hex");
const exact=function radialExact(Ps,scale,A){
 const P=Ps.map(p=>p.map(BigInt)),s=BigInt(scale),dot=(a,b)=>a.reduce((t,v,i)=>t+v*b[i],0n),X=P.map(p=>{let h=dot(p,p);return{num:[...p.map(v=>2n*s*v),h-s*s],den:h+s*s}});X.push({num:[0n,0n,0n,1n],den:1n});if(X.some(x=>x.num[3]<=0n))throw Error("hemisphere");A=A.map(r=>r.map(BigInt));
 function det(M){let A=M.map(r=>r.slice()),sg=1n,old=1n,n=A.length;for(let k=0;k<n-1;k++){let p=k;while(p<n&&!A[p][k])p++;if(p===n)return 0n;if(p!==k){[A[p],A[k]]=[A[k],A[p]];sg=-sg}let v=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)A[i][j]=(v*A[i][j]-A[i][k]*A[k][j])/old;for(let i=k+1;i<n;i++)A[i][k]=0n;old=v}return sg*A[n-1][n-1]}
 if(!det(A))throw Error("singular stretch");
 const n=17,Ts=[],idx=new Int16Array(1<<n);idx.fill(-1);let D=new Map(),F=[];
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){let m=(1<<a)|(1<<b)|(1<<c);if(c<16){idx[m]=Ts.length;Ts.push(m)}for(let d=c+1;d<n;d++){let v=det([a,b,c,d].map(i=>X[i].num));if(!v)throw Error("projected affine GP");D.set(m|(1<<d),v)}}
 const H=X.map(x=>{let y=A.map(r=>dot(r,x.num));return dot(y,y)});
 function isqrt(x){if(x<0n)throw Error();if(x<2n)return x;let y=1n<<BigInt(Math.ceil(x.toString(2).length/2));while(true){let z=(y+x/y)>>1n;if(z>=y)return y;y=z}}
 let bits=192n,K=1n<<bits,R=H.map(h=>isqrt(h*K*K)),L=new Uint16Array(Ts.length),U=new Uint16Array(Ts.length),minWidth=null;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)for(let e=d+1;e<n;e++){
  let ar=[a,b,c,d,e],m=ar.reduce((s,i)=>s|(1<<i),0),coef=ar.map((i,j)=>D.get(m^(1<<i))*(j%2?-1n:1n)),lo=0n,hi=0n;
  for(let j=0;j<5;j++){let q=coef[j],v=R[ar[j]],exact=(v*v===H[ar[j]]*K*K)?0n:1n;if(q>0n){lo+=q*v;hi+=q*(v+exact)}else{lo+=q*(v+exact);hi+=q*v}}
  if(lo<=0n&&hi>=0n)throw Error("unresolved radical determinant");
  let sig=lo>0n?1:-1,am=0,sz=0,out=[];for(let j=0;j<5;j++)if(coef[j]>0n){am|=1<<ar[j];sz++}for(let i=0;i<16;i++)if(!(m&(1<<i)))out.push(i);let bm=m^am;
  function add(mask,k,C){if(mask&(1<<16))return;if(k===3)C[idx[mask]]++;else if(k===2)for(let i of out)C[idx[mask|(1<<i)]]++;else if(k===1)for(let i=0;i<out.length;i++)for(let j=i+1;j<out.length;j++)C[idx[mask|(1<<out[i])|(1<<out[j])]]++}
  add(am,sz,sig>0?L:U);add(bm,5-sz,sig>0?U:L);F.push(sig);
 }
 let T=Ts.filter((_,i)=>!L[i]||!U[i]),set=new Set(T),holes=[];
 for(let a=0;a<16;a++)for(let b=a+1;b<16;b++)for(let c=b+1;c<16;c++)for(let d=c+1;d<16;d++)for(let e=d+1;e<16;e++){let ar=[a,b,c,d,e],m=ar.reduce((s,i)=>s|(1<<i),0),hit=false;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)if(set.has(m^(1<<ar[i])^(1<<ar[j])))hit=true;if(!hit)holes.push(m)}
 return{directions:n,quad:D.size,determinants:F.length,bits:String(bits),signs:F,traces:T,holes};
};
function rankChecks(Ps,scale,p){const P=Ps.map(a=>a.map(BigInt)),s=BigInt(scale),X=P.map(a=>{let q=a.reduce((s,v)=>s+v*v,0n);return{u:[...a.map(v=>2n*s*v),q-s*s],d:q+s*s}});X.push({u:[0n,0n,0n,1n],d:1n});const pp=BigInt(p);function md(A){A=A.map(r=>r.slice());let z=1;for(let i=0;i<A.length;i++){let k=i;while(k<A.length&&!A[k][i])k++;if(k===A.length)return 0;if(k!==i){[A[k],A[i]]=[A[i],A[k]];z=p-z;}let a=A[i][i];z=z*a%p;let x=1,b=a,e=p-2;while(e){if(e&1)x=x*b%p;b=b*b%p;e=Math.floor(e/2)}for(let j=i+1;j<A.length;j++){let t=A[j][i]*x%p;for(let h=i+1;h<A.length;h++){A[j][h]=(A[j][h]-t*A[i][h])%p;if(A[j][h]<0)A[j][h]+=p}A[j][i]=0}}return z%p}for(let d=2;d*d<=p;d++)if(p%d===0)throw Error("nonprime");const A=X.map(x=>[...x.u.map(v=>v*v),...[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]].map(([i,j])=>2n*x.u[i]*x.u[j]),...x.u.map(v=>-2n*v*x.d)].map(v=>Number((v%pp+pp)%pp)));let out=[];for(let i=0;i<16;i++)for(let j=i+1;j<16;j++)for(let k=j+1;k<16;k++){let omit=[i,j,k],d=md(A.filter((_,a)=>!omit.includes(a)));if(!d)throw Error("zero anchor det");out.push({omit,d})}return out}
const b=JSON.parse(fs.readFileSync(process.argv[2]||"control.json","utf8"));for(let x of b.rankChecks){const r=rankChecks(b.coordinates,b.scale,x.prime);if(r.length!==x.count||hash(r)!==x.hash)throw Error("rank mismatch");console.log("ANCHORS",x.prime,r.length,x.hash)}for(let x of b.transforms){const r=exact(b.coordinates,b.scale,x.A),e=x.expected;if(hash(r)!==e.hash||r.holes.length!==e.holes||r.traces.length!==e.traces||r.determinants!==e.determinants||r.quad!==e.quad)throw Error("radical mismatch");console.log("PHYSICAL",e.hash,e.holes,e.traces)}
