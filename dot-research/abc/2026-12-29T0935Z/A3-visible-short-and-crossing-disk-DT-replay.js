// Independent exact integer-coordinate Delaunay triangle audit.
"use strict";
const ok=(b,s)=>{if(!b)throw Error(s)}, dot=([x,y],[u,v])=>x*u+y*v,sub=(p,q)=>p.map((x,i)=>x-q[i]),D=(p,q)=>dot(sub(p,q),sub(p,q)),det=(u,v)=>u[0]*v[1]-u[1]*v[0],ori=(p,q,r)=>det(sub(q,p),sub(r,p)),sg=a=>a>0n?1:a<0n?-1:0;
function circleSign(p,q,r,s){let u=sub(p,s),v=sub(q,s),w=sub(r,s),a=dot(u,u),b=dot(v,v),c=dot(w,w);return sg(a*det(v,w)-b*det(u,w)+c*det(u,v))*sg(ori(p,q,r))}
let data=[];for(let N of [2,10,100,1000,10000]){let m=BigInt(N),P=[[0n,0n],[49n*m,-20n],[100n*m,0n],[0n,100n*m*m],[60n*m,100n*m*m+100n]],n=P.length,Q=P.map(a=>P.map(b=>D(a,b))); // scale original by 100M
 let C=[0,1,2,4,3];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)ok(ori(P[C[i]],P[C[j]],P[C[k]])>0n,"strict cyclic convexity");
 for(let i=0;i<n;i++){let v=P.map((_,j)=>j).filter(j=>j!==i).sort((j,k)=>sg(Q[i][j]-Q[i][k]));ok(Q[i][v[0]]<Q[i][v[1]],"unique nearest")}
 let T=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(P.every((p,a)=>a===i||a===j||a===k||circleSign(P[i],P[j],P[k],p)<0))T.push([i,j,k]);
 ok(T.some(t=>t.join(",")==="0,1,3"),"strict empty triangle");
 let Nbr=new Set(T.filter(t=>t.includes(0)).flat().filter(v=>v!==0));ok(Nbr.size===2&&Nbr.has(1)&&Nbr.has(3),"unique Delaunay fan at x");
 ok(Q[4][1]>Q[4][0]&&Q[4][3]<Q[4][0]&&Q[4][2]<Q[4][0],"actual row");
 let closest=P.map((_,i)=>i).filter(i=>Q[4][i]<Q[4][0]).reduce((a,b)=>Q[0][a]<Q[0][b]?a:b);ok(closest===2,"true shortest improving helper");data.push({M:N,DT:T,DTshortest:3,freeShortest:2,squaredFactor:String(Q[0][3]/Q[0][2])})
}console.log(JSON.stringify(data,null,2));