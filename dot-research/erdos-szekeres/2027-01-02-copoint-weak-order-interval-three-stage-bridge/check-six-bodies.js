
let seed=0x165892;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function maxima(P){let M=new Map;for(let p of P)M.set(p.join(),p);let V=[...M.values()];return V.filter(p=>!V.some(q=>q.every((x,i)=>x>=p[i])&&q.some((x,i)=>x>p[i])));}
function count(P){let X=[0,...new Set(P.map(p=>p[0]).filter(x=>x>0))].sort((a,b)=>a-b),Y=[0,...new Set(P.map(p=>p[1]).filter(x=>x>0))].sort((a,b)=>a-b),N=0;for(let i=1;i<X.length;i++)for(let j=1;j<Y.length;j++)N+=(X[i]-X[i-1])*(Y[j]-Y[j-1])*Math.max(0,...P.filter(p=>p[0]>=X[i]&&p[1]>=Y[j]).map(p=>p[2]));return N;}
function matrix(P){let n=P.length,C=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let d=P[j].map((x,k)=>x-P[i][k]),Q=[0,1,2].sort((a,b)=>d[a]-d[b]);if(d[Q[0]]===d[Q[1]]||d[Q[1]]===d[Q[2]])return null;C[i][j]=Q[2];C[j][i]=Q[0];}return C;}
function compose(C,L){let n=C.length,P=[];for(let M=1;M<1<<n;M++){let Q=[[0,0,0]];for(let i=0;i<n;i++)if(M>>i&1){let E=0;for(let j=0;j<n;j++)if(i!==j&&(M>>j&1))E|=1<<C[i][j];let V=maxima(L[i].map(p=>p.map((x,r)=>E>>r&1?0:x)));Q=maxima(Q.flatMap(a=>V.map(b=>a.map((x,r)=>x+b[r]))));}P=maxima(P.concat(Q));}return P;}
function child(){if(rand(3)===0)return [[1+rand(12),1+rand(12),1+rand(12)]];return maxima(Array.from({length:1+rand(4)},()=>[1+rand(10),1+rand(10),1+rand(10)]));}

function fromOrder(b,c){let n=b.length,R=[b,c].map(p=>Array.from({length:n},(_,i)=>p.indexOf(i))),C=Array.from({length:n},()=>Array(n).fill(null));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let u=R[0][i]<R[0][j],v=R[1][i]<R[1][j];if(!u&&!v)throw Error('consistency');C[i][j]=v?0:1;C[j][i]=u?2:1;}return C;}
let b=[1,2,5,0,3,4],c0=[3,0,1,4,5,2],C=fromOrder(b,c0),unit=Array.from({length:6},()=>[[1,1,1]]),U=compose(C,unit),Q={C,unit:U,unitCount:count(U),tested:0,min:1e99,best:null,bad:null};
for(let t=0;t<20000;t++){let D=C.map(()=>maxima(Array.from({length:1+rand(4)},()=>Array.from({length:3},()=>rand(4)?1+rand(12):2**rand(12))))),T=compose(C,D),s=D.reduce((a,p)=>a+count(p),0),v=count(T),m=(v-s)/(1+s);Q.tested++;if(m<Q.min){Q.min=m;Q.best={D,T,s,v};}if(v<s){Q.bad=Q.best;break;}}console.log(JSON.stringify(Q,null,2));
