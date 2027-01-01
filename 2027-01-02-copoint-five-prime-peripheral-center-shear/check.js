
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

const C=[[null,0,0,0,0],[1,null,1,1,1],[1,2,null,0,0],[1,2,2,null,1],[2,2,2,2,null]],P0=[[6,6,0],[7,0,0],[8,4,0],[11,5,0],[12,7,0]];A(JSON.stringify(matrix(P0).map((r,i)=>r.map((x,j)=>i===j?null:x)))===JSON.stringify(C));
function sub(I){return I.map(i=>I.map(j=>C[i][j]));}
function mp(D,H,i,x){let [a,b,c]=x,q=x.slice(),g=fiber(D[1],2,0,c);
 if(i===0){q[2]+=fiber(H,0,2,a);return {p:q};}
 if(i===1)return {p:q};
 if(i===2){q[0]+=g;return {p:q};}
 if(i===3){q[1]+=fiber(D[2],2,1,c);q[0]+=g;return {p:q};}
 let dB=g,dE=fiber(D[3],2,0,c),d=dB+dE,Q=a+d,h=fiber(H,0,2,Q),z=c-h,v=fiber(D[2],2,1,c),w=z>0?fiber(D[0],2,1,z):0,e=Math.max(v,w);
 return {p:[Q,b+e,c],dB,dE,d,h,z,v,w,e};
}
let Q={stocks:0,points:0,basePoints:0,extraPoints:0,witnesses:0,noE:0,viaC:0,viaU:0,Bsupplies:0,Esupplies:0,Csupplies:0,pureMax:0,degenerate:0,weighted:0};
function check(D){let F=compose(C,D),H=compose(sub([1,2,3]),D.slice(1,4)),S=new Set,I=0,O=0;Q.stocks++;if(D.some(p=>count(p)===0))Q.degenerate++;
 for(let i=0;i<5;i++)for(let x of pts(D[i])){let R=mp(D,H,i,x),p=R.p;A(p.every((v,j)=>v>=x[j])&&get(F,p),'map '+JSON.stringify({D,i,x,R}));let s=p.join();A(!S.has(s),'collision');S.add(s);Q.points++;
 if(i<4)Q.basePoints++;else{Q.extraPoints++;let [a,b,c]=x,W=[],B=c<=width(D[1],2),E=c<=width(D[3],2);
 if(R.e===0){Q.noE++;if(!R.d)W.push([4,x]);else if(B){Q.Bsupplies++;W.push([4,[a,b,0]],[1,[R.dB,0,c]],[3,[R.dE,0,0]]);}else{Q.Esupplies++;A(E);W.push([4,[a,b,0]],[3,[R.dE,0,c]]);}}
 else if(R.v>=R.w){Q.viaC++;if(B){Q.Bsupplies++;W.push([4,[a,b,0]],[1,[R.dB,0,c]],[3,[R.dE,0,0]],[2,[0,R.e,0]]);}else{Q.Csupplies++;W.push([4,[a,b,0]],[2,[0,R.e,c]],[3,[R.dE,0,0]]);}}
 else {Q.viaU++;A(R.z>0);W.push([4,[a,b,0]],[0,[0,R.e,R.z]]);if(B){Q.Bsupplies++;W.push([1,[R.dB,0,R.h]],[3,[R.dE,0,0]]);}else if(E){Q.Esupplies++;W.push([3,[R.dE,0,R.h]]);}else{Q.pureMax++;let L=[1,2,3].find(j=>width(D[j],2)>=R.h);A(L!==undefined);W.push([L,[0,0,R.h]]);}}
 let X=[0,0,0];for(let [j,z] of W){A(get(D[j],z),'summands');A(W.every(([k])=>k===j||z[C[j][k]]===0),'face');X=X.map((v,k)=>v+z[k]);}A(X.every((v,k)=>v===p[k]));Q.witnesses++;
 }
 I+=(x[0]+x[1]+x[2])**3;O+=(p[0]+p[1]+p[2])**3;
 }
 A(S.size===D.reduce((s,p)=>s+count(p),0)&&O>=I);Q.weighted++;
}
for(let t=0;t<4000;t++)check(C.map(()=>maxima(Array.from({length:1+rand(5)},()=>Array.from({length:3},()=>rand(9))))));
console.log(JSON.stringify(Q,null,2));