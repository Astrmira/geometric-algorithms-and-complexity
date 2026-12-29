
function exact16(P0){
const P=P0.map(p=>p.map(BigInt)),n=P.length,all=1<<n;
const sq=x=>x.reduce((s,a)=>s+a*a,0n);
const norm=P.map(sq),pc=new Uint8Array(all);for(let m=1;m<all;m++)pc[m]=pc[m>>1]+(m&1);
const comb=k=>{let out=[];function f(s,a,m){if(a.length===k){out.push([a,m]);return}for(let i=s;i<n;i++)f(i+1,[...a,i],m|1<<i)}f(0,[],0);return out};
function vol(A,B,C,D){let x1=B[0]-A[0],y1=B[1]-A[1],z1=B[2]-A[2],x2=C[0]-A[0],y2=C[1]-A[1],z2=C[2]-A[2],x3=D[0]-A[0],y3=D[1]-A[1],z3=D[2]-A[2];return x1*(y2*z3-z2*y3)-y1*(x2*z3-z2*x3)+z1*(x2*y3-y2*x3)}
const D=new Map(),bad=new Uint8Array(all),T=comb(3),F=comb(5);
for(let [I,m] of comb(4))D.set(m,vol(...I.map(i=>P[i])));
let zeros=0,rank=0;
function reject(p,q){let k=pc[p],r=(all-1)^(p|q);if(k===3){bad[p]=1;return}if(k===2)for(let m=r;m;m&=m-1)bad[p|(m&-m)]=1;else if(k===1)for(let m=r;m;m&=m-1)for(let j=m&(m-1);j;j&=j-1)bad[p|(m&-m)|(j&-j)]=1}
for(let [I,m] of F){let p=0,q=0,r=0n;for(let j=0;j<5;j++){let W=D.get(m^(1<<I[j]))*(j%2?-1n:1n);if(W>0)p|=1<<I[j];if(W<0)q|=1<<I[j];r+=W*norm[I[j]]}if(!p&&!q){rank++;continue}if(!p||!q)throw Error("bad circuit");if(r>=0n)reject(p,q);if(r<=0n)reject(q,p);if(r===0n)zeros++}
let traces=T.filter(([_,m])=>!bad[m]).map(x=>x[1]),safe5=[];
for(let [_,m] of F){let s=true;for(let t=m;t;t=(t-1)&m)if(pc[t]===3&&!bad[t]){s=false;break}if(s)safe5.push(m)}
return {score:safe5.length,traces:traces.length,traceMasks:traces,safe5,zeroR:zeros,rankDeficient:rank};
}

function run(){
 const B=[[-3,2,0],[0,-4,1],[-1,0,1],[4,3,2],[1,1,3],[-4,4,3],[2,-5,4],[5,0,5]],a=[0,0,7],h=exact16(B.slice(2));
 let missing=[];for(let m=0;m<64;m++)if(m.toString(2).replaceAll("0","").length===3&&!h.traceMasks.includes(m))missing.push(m);
 const P=[...B.map(p=>p.map((x,j)=>x+a[j])),...B.map(p=>p.map((x,j)=>x-a[j]))],R=exact16(P),omit=(missing[0]<<2)|(1<<8)|(1<<9);
 const gridBase=[[-2,1,-1],[3,-4,0],[1,2,1],[-5,-1,2]],grid=gridBase.flatMap(p=>[0,1,2,3].map(t=>p.map((x,j)=>x+t*a[j]))),gridOmit=(1<<4)|(1<<6)|(1<<8)|(1<<11)|(1<<13)|(1<<15),gridResult=exact16(grid);
 return {B,a,P,h,missing,omit,R,gridBase,grid,gridOmit,gridResult};
}
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run(),null,2));