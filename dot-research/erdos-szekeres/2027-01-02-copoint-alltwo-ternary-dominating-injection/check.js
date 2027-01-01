
let seed=0x165892;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function maxima(P){let M=new Map;for(let p of P)M.set(p.join(),p);let V=[...M.values()];return V.filter(p=>!V.some(q=>q.every((x,i)=>x>=p[i])&&q.some((x,i)=>x>p[i])));}
function count(P){let X=[0,...new Set(P.map(p=>p[0]).filter(x=>x>0))].sort((a,b)=>a-b),Y=[0,...new Set(P.map(p=>p[1]).filter(x=>x>0))].sort((a,b)=>a-b),N=0;for(let i=1;i<X.length;i++)for(let j=1;j<Y.length;j++)N+=(X[i]-X[i-1])*(Y[j]-Y[j-1])*Math.max(0,...P.filter(p=>p[0]>=X[i]&&p[1]>=Y[j]).map(p=>p[2]));return N;}
function matrix(P){let n=P.length,C=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let d=P[j].map((x,k)=>x-P[i][k]),Q=[0,1,2].sort((a,b)=>d[a]-d[b]);if(d[Q[0]]===d[Q[1]]||d[Q[1]]===d[Q[2]])return null;C[i][j]=Q[2];C[j][i]=Q[0];}return C;}
function compose(C,L){let n=C.length,P=[];for(let M=1;M<1<<n;M++){let Q=[[0,0,0]];for(let i=0;i<n;i++)if(M>>i&1){let E=0;for(let j=0;j<n;j++)if(i!==j&&(M>>j&1))E|=1<<C[i][j];let V=maxima(L[i].map(p=>p.map((x,r)=>E>>r&1?0:x)));Q=maxima(Q.flatMap(a=>V.map(b=>a.map((x,r)=>x+b[r]))));}P=maxima(P.concat(Q));}return P;}
function child(){if(rand(3)===0)return [[1+rand(12),1+rand(12),1+rand(12)]];return maxima(Array.from({length:1+rand(4)},()=>[1+rand(10),1+rand(10),1+rand(10)]));}

const A=(u,m)=>{if(!u)throw Error(m||'assert')};
function pts(P){let V=[];for(let x=1;x<=Math.max(0,...P.map(p=>p[0]));x++)for(let y=1;y<=Math.max(0,...P.map(p=>p[1]));y++)for(let z=1;z<=Math.max(0,...P.map(p=>p[2]));z++)if(P.some(p=>p.every((w,i)=>w>=[x,y,z][i])))V.push([x,y,z]);return V;}
function width(P,i){return Math.max(0,...P.map(p=>p[i]));}
function fiber(P,i,j,t){return Math.max(0,...P.filter(p=>p[i]>=t).map(p=>p[j]));}
function get(P,q){return P.some(p=>p.every((v,i)=>v>=q[i]));}
function map2(D,i,x){let j=(i+1)%3,k=(i+2)%3,q=x.slice();if(x[j]<=width(D[j],j))q[k]+=fiber(D[j],j,k,x[j]);return q;}
let Q={families:0,points:0,shifts:0,kept:0,degenerate:0,weighted:0};
const C=[[null,1,2],[0,null,2],[0,1,null]];
for(let t=0;t<2500;t++){let D=C.map(()=>maxima(Array.from({length:1+rand(5)},()=>Array.from({length:3},()=>rand(8))))),U=compose(C,D),S=new Set,I=0,O=0;Q.families++;if(D.some(p=>count(p)===0))Q.degenerate++;
 for(let i=0;i<3;i++)for(let x of pts(D[i])){let p=map2(D,i,x),j=(i+1)%3,k=(i+2)%3;A(p.every((v,r)=>v>=x[r])&&get(U,p));let s=p.join();A(!S.has(s));S.add(s);if(x[j]<=width(D[j],j)){Q.shifts++;let v=x.slice();v[j]=0;let w=[0,0,0];w[j]=x[j];w[k]=p[k]-x[k];A(get(D[i],v)&&get(D[j],w));}else{Q.kept++;A(p.every((v,r)=>v===x[r]));}I+=(x[0]+x[1]+x[2])**3;O+=(p[0]+p[1]+p[2])**3;Q.points++;}
 A(S.size===D.reduce((s,p)=>s+count(p),0)&&O>=I);Q.weighted++;
}
console.log(JSON.stringify(Q,null,2));