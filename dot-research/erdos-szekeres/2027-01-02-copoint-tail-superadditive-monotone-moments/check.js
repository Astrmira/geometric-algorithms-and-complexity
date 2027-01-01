
let seed=0x165892;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function maxima(P){let M=new Map;for(let p of P)M.set(p.join(),p);let V=[...M.values()];return V.filter(p=>!V.some(q=>q.every((x,i)=>x>=p[i])&&q.some((x,i)=>x>p[i])));}
function count(P){let X=Math.max(0,...P.map(p=>p[0])),Y=Math.max(0,...P.map(p=>p[1])),N=0;for(let x=1;x<=X;x++)for(let y=1;y<=Y;y++)N+=Math.max(0,...P.filter(q=>q[0]>=x&&q[1]>=y).map(q=>q[2]));return N;}
function matrix(P){let n=P.length,C=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let d=P[j].map((x,k)=>x-P[i][k]),Q=[0,1,2].sort((a,b)=>d[a]-d[b]);if(d[Q[0]]===d[Q[1]]||d[Q[1]]===d[Q[2]])return null;C[i][j]=Q[2];C[j][i]=Q[0];}return C;}
function compose(C,L){let n=C.length,P=[];for(let M=1;M<1<<n;M++){let Q=[[0,0,0]];for(let i=0;i<n;i++)if(M>>i&1){let E=0;for(let j=0;j<n;j++)if(i!==j&&(M>>j&1))E|=1<<C[i][j];let V=maxima(L[i].map(p=>p.map((x,r)=>E>>r&1?0:x)));Q=maxima(Q.flatMap(a=>V.map(b=>a.map((x,r)=>x+b[r]))));}P=maxima(P.concat(Q));}return P;}
function child(){if(rand(3)===0)return [[1+rand(12),1+rand(12),1+rand(12)]];return maxima(Array.from({length:1+rand(4)},()=>[1+rand(10),1+rand(10),1+rand(10)]));}

const A=(u,m)=>{if(!u)throw Error(m||'assert')};
function tail(D,p){return maxima(D.filter(q=>q.every((x,i)=>x>=p[i])).map(q=>q.map((x,i)=>x-p[i])));}
function inside(D,p){return D.some(q=>q.every((x,i)=>x>=p[i]));}
function countWeighted(D,w){let N=0;for(let x=1;x<=Math.max(0,...D.map(p=>p[0]));x++)for(let y=1;y<=Math.max(0,...D.map(p=>p[1]));y++)for(let z=1;z<=Math.max(0,...D.map(p=>p[2]));z++)if(inside(D,[x,y,z]))N+=w[0](x)*w[1](y)*w[2](z);return N;}
let Q={stocks:0,tails:0,containment:0,weights:0,types:{}};
function check(C,D,key){let U=compose(C,D),B=Math.max(...D.flat(2));Q.stocks++;Q.types[key]=(Q.types[key]||0)+1;
 for(let t=0;t<35;t++){let p=Array.from({length:3},()=>rand(B+2)),R=D.map(x=>tail(x,p)),S=compose(C,R),T=tail(U,p),s=R.reduce((n,x)=>n+count(x),0);A(count(S)>=s&&count(T)>=count(S));Q.tails++;for(let x of S)if(x.every(y=>y>0)){A(inside(T,x));Q.containment++;}}
 for(let w of [[x=>1,x=>1,x=>1],[x=>x,x=>x*x,x=>1],[x=>x>2?2:0,x=>x,x=>x>3?1:0],[x=>x*x,x=>x*x,x=>x*x]]){A(countWeighted(U,w)>=D.reduce((s,R)=>s+countWeighted(R,w),0));Q.weights++;}
}
for(let t=0;t<500;t++){let b=Array.from({length:2+rand(4)},(_,i)=>i);for(let i=b.length-1;i>0;i--){let j=rand(i+1);[b[i],b[j]]=[b[j],b[i]];}let P=b.map((x,i)=>[100*i,x,0]),C=matrix(P),D=P.map(child);check(C,D,'two-color');}
const types=[[[null,0,0],[1,null,1],[2,2,null]],[[null,1,2],[0,null,2],[0,1,null]],[[null,0,0,0],[1,null,1,1],[2,2,null,2],[1,2,0,null]]];for(let i=0;i<types.length;i++)for(let t=0;t<200;t++)check(types[i],types[i].map(child),'prime'+i);
console.log(JSON.stringify(Q,null,2));