
let seed=0x165892;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function maxima(P){let M=new Map;for(let p of P)M.set(p.join(),p);let V=[...M.values()];return V.filter(p=>!V.some(q=>q.every((x,i)=>x>=p[i])&&q.some((x,i)=>x>p[i])));}
function count(P){let X=Math.max(0,...P.map(p=>p[0])),Y=Math.max(0,...P.map(p=>p[1])),N=0;for(let x=1;x<=X;x++)for(let y=1;y<=Y;y++)N+=Math.max(0,...P.filter(q=>q[0]>=x&&q[1]>=y).map(q=>q[2]));return N;}
function matrix(P){let n=P.length,C=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let d=P[j].map((x,k)=>x-P[i][k]),Q=[0,1,2].sort((a,b)=>d[a]-d[b]);if(d[Q[0]]===d[Q[1]]||d[Q[1]]===d[Q[2]])return null;C[i][j]=Q[2];C[j][i]=Q[0];}return C;}
function compose(C,L){let n=C.length,P=[];for(let M=1;M<1<<n;M++){let Q=[[0,0,0]];for(let i=0;i<n;i++)if(M>>i&1){let E=0;for(let j=0;j<n;j++)if(i!==j&&(M>>j&1))E|=1<<C[i][j];let V=maxima(L[i].map(p=>p.map((x,r)=>E>>r&1?0:x)));Q=maxima(Q.flatMap(a=>V.map(b=>a.map((x,r)=>x+b[r]))));}P=maxima(P.concat(Q));}return P;}

const A=(x,m)=>{if(!x)throw Error(m||'assert')};
function width(D,k){return Math.max(0,...D.map(p=>p[k]));}
function inside(D,p){return D.some(q=>q.every((x,i)=>x>=p[i]));}
function proper(D){return maxima(D.flatMap(p=>[0,1,2].map(r=>p.map((x,i)=>i===r?0:x))));}
function close(D){let W=[0,1,2].map(r=>width(D,r)),V=[];for(let x=0;x<=W[0];x++)for(let y=0;y<=W[1];y++)for(let z=0;z<=W[2];z++){let p=[x,y,z];if([0,1,2].every(r=>inside(D,p.map((v,i)=>i===r?0:v))))V.push(p);}return maxima(V);}
function child(){return maxima(Array.from({length:1+rand(5)},()=>[rand(5),rand(5),rand(5)]));}
function stock(n){let p;do{p=Array.from({length:n},()=>[rand(50001),rand(50001),0]);}while(!matrix(p));return p;}
function canon(V){return V.map(p=>p.join()).sort().join(';');}
let Q={stocks:0,children:0,closedChanged:0,properMaxima:0,intersectionPairs:0,intersectionPoints:0,weightedChecks:0,points:0,sharpSymmetric:null};
for(let n=1;n<=9;n++)for(let t=0;t<(n<=6?100:20);t++){let P=stock(n),C=matrix(P),D=Array.from({length:n},()=>child()),E=D.map(close),R=compose(C,D),S=compose(C,E),P0=compose(C,D.map(proper)),P1=compose(C,E.map(proper));A(canon(P0)===canon(P1));A(canon(R)===canon(maxima(P0.concat(D.flat()))));A(canon(S)===canon(maxima(P0.concat(E.flat()))));for(let i=0;i<n;i++){A(canon(proper(D[i]))===canon(proper(E[i])));if(canon(D[i])!==canon(E[i]))Q.closedChanged++;}Q.stocks++;Q.children+=n;Q.properMaxima+=P0.length;Q.intersectionPairs+=n*(n-1)/2;
 let W=[0,1,2].map(r=>width(S,r)),F=Array.from({length:5},()=>({R:0,S:0,P:0,D:0,E:0,Di:0,Ei:0})),th=Array.from({length:4},()=>[1+rand(4),1+rand(4),1+rand(4)]);
 for(let x=1;x<=W[0];x++)for(let y=1;y<=W[1];y++)for(let z=1;z<=W[2];z++){let p=[x,y,z],a=inside(R,p),b=inside(S,p),q=inside(P0,p),d=D.filter(V=>inside(V,p)).length,e=E.filter(V=>inside(V,p)).length;A(e<=1||q);A(a===(q||d>0)&&b===(q||e>0));A((a?1:0)-d===(q?1-d:0));A((b?1:0)-e===(q?1-e:0));if(e>=2)Q.intersectionPoints++;Q.points++;let weights=[1,...th.slice(0,3).map(t=>p.every((v,i)=>v>=t[i])?1:0),x*y+z];for(let i=0;i<5;i++){let w=weights[i],f=F[i];f.R+=w*a;f.S+=w*b;f.P+=w*q;f.D+=w*d;f.E+=w*e;f.Di+=w*(q?d:0);f.Ei+=w*(q?e:0);}}
 for(let f of F){A(f.R-f.D===f.P-f.Di&&f.S-f.E===f.P-f.Ei&&f.R-f.D>=f.S-f.E);Q.weightedChecks++;}}
let C=[[null,0],[0,null]],D=[[[1,1,1]],[[1,1,1]]],P0=compose(C,D.map(proper));A(!inside(P0,[1,1,1]));Q.sharpSymmetric={P0,D};console.log(JSON.stringify(Q,null,2));