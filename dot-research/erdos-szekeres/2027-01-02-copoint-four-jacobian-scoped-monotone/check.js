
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

const C=[[null,1,2,2],[0,null,2,0],[0,1,null,1],[0,1,2,null]];
function f(D,i,t){return fiber(D[i],i,(i+1)%3,t);}
function amap(D,x){let W=[0,1,2].map(i=>width(D[i],i)),j=[0,1,2].find(i=>x[i]>W[i]);if(j===undefined){A([0,1,2].every(i=>x[(i+1)%3]<=f(D,i,x[i])));return {p:x.slice(),j:-1};}
 let q=x.slice(),k=(j+1)%3,l=(j+2)%3;q[l]+=f(D,k,q[k]);q[j]+=f(D,l,q[l]);A(q.every((v,i)=>v-f(D,(i+2)%3,q[(i+2)%3])===x[i]));return {p:q,j};}
let Q={stocks:0,basePoints:0,low:0,forced:0,constrainedWitnesses:0,baseDegenerate:0};
for(let t=0;t<1200;t++){let D=[0,1,2].map(()=>maxima(Array.from({length:1+rand(4)},()=>Array.from({length:3},()=>rand(8))))),W=[0,1,2].map(i=>width(D[i],i)),K=maxima(Array.from({length:1+rand(4)},()=>Array.from({length:3},()=>rand(9))));
 // truncate K to the largest downward subset satisfying the low condition on the width box:
 // a point p is admissible iff its clipped core rectangle's upper corner with positive coords is all-low.
 K=maxima(pts(K).filter(p=>{let c=p.map((x,i)=>Math.min(x,W[i]));return c.some(x=>!x)||c.every((_,i)=>c[(i+1)%3]<=f(D,i,c[i]));}));if(!K.length)K=[[0,0,0]];
 // Include alternate sufficient-condition examples with arbitrary center and zero-width base axes.
 if(t%3===0){D=D.map((P,i)=>maxima(P.concat([[0,1,2].map(j=>j===i?W[i]:j===(i+1)%3?W[j]:0)])));K=maxima(Array.from({length:1+rand(4)},()=>Array.from({length:3},()=>rand(9))));}
 D.push(K);let T=compose(C,D),S=new Set;Q.stocks++;if(D.slice(0,3).some(p=>count(p)===0))Q.baseDegenerate++;
 for(let i=0;i<4;i++)for(let x of pts(D[i])){let R=i===3?amap(D,x):{p:map2(D,i,x)},p=R.p;A(p.every((v,j)=>v>=x[j])&&get(T,p));let s=p.join();A(!S.has(s));S.add(s);
  if(i<3)Q.basePoints++;else if(R.j<0)Q.low++;else{Q.forced++;let J=[0,1,2].filter(i=>p[i]<=width(D[i],i)),a=x.map((v,i)=>J.includes(i)?0:v),W=[[3,a]];for(let j of J){let z=[0,0,0];z[j]=p[j];let k=(j+1)%3;if(!J.includes(k))z[k]=f(D,j,p[j]);W.push([j,z]);}
 let sum=[0,0,0];for(let [j,z]of W){A(get(D[j],z)&&W.every(([k])=>k===j||z[C[j][k]]===0));sum=sum.map((v,k)=>v+z[k]);}A(sum.every((v,k)=>v===p[k]));Q.constrainedWitnesses++;}
 }
}
console.log(JSON.stringify(Q,null,2));