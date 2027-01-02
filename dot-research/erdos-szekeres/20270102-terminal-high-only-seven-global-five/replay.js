
const assert=(v,m)=>{if(!v)throw Error(m||"assert")};
const sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>a[0]*b[1]-a[1]*b[0],cmpSlope=(a,b)=>-Number(cross(a,b)>0n)+Number(cross(a,b)<0n);
function strictHull(P){
 if(P.length<=2)return P.length;
 const chain=Q=>{let a=[];for(let p of Q){while(a.length>1&&cross(sub(a.at(-1),a.at(-2)),sub(p,a.at(-1)))<=0n)a.pop();a.push(p)}return a};
 return chain(P).length+chain(P.slice().reverse()).length-2;
}
function events(P,l,h){
 let n=P.length,E=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  assert(P[i][0]<P[j][0]);
  for(let k=j+1;k<n;k++)assert(cross(sub(P[j],P[i]),sub(P[k],P[i]))!==0n);
  let e=sub(P[j],P[i]);assert(cmpSlope(e,l)!==0&&cmpSlope(e,h)!==0);let s=cmpSlope(e,l)<0?0:cmpSlope(e,h)>0?2:1;E.push({i,j,e,s});
 }
 E.sort((a,b)=>cmpSlope(a.e,b.e));
 const S=Array.from({length:6},(_,s)=>E.filter(q=>q.s===s%3).map(q=>s<3?[q.i,q.j]:[q.j,q.i]));
 return {E,S};
}
function ranks(P,S){
 function scan(start,len){
  let D=Array(P.length).fill(0),T=Array.from({length:P.length},()=>[]);
  for(let k=0;k<len;k++)for(let[i,j]of S[(start+k)%6])if(D[j]<D[i]+1){D[j]=D[i]+1;T[j]=T[i].concat([[i,j,(start+k)%6]])}
  let m=Math.max(...D);return{rank:m,path:T[D.indexOf(m)]};
 }
 return[scan(0,3),scan(2,3),scan(4,3),scan(0,1),scan(2,1),scan(4,1)]
}



function stock(k){
 let V=[[0,0],[1,0],[2,1],[4,-10],[5,-10],[6,-11]].map(([x,y])=>[BigInt(x),BigInt(y-50*x)]),P=[[-1000000000n,-1000000000000n],...V,[10n**15n,1n],[10n**15n+10n**10n,-2n*10n**12n],[10n**15n+10n**10n+10n**6n,-2n*10n**12n-10n**6n]],R=P.flat().reduce((a,v)=>a>(v<0n?-v:v)?a:v<0n?-v:v,1n)+1n,B=10n*R*R,K=BigInt(k),s0=B+2n*K+1n;
 let O=Array.from({length:k+1},(_,i)=>{let j=BigInt(i);return[j,s0*j-j*j];}),M=O.flat().reduce((a,v)=>a>v?a:v,1n)+1n,C=1000n*R*R*M*M;
 return{P:O.map(q=>P[0].map((v,i)=>C*v+q[i])).concat(P.slice(1).map(p=>p.map(v=>v*C))),l:[1n,-1000n],h:[1n,0n],k};
}
function calc(P,l,h){
 let n=P.length,{E,S}=events(P,l,h),rr=ranks(P,S).map(q=>q.rank),mk=()=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-999)),LM=mk(),MC=mk(),CAP=mk(),H0=Array(n).fill(0),T=Array.from({length:n},()=>Array(n).fill(-1));
 for(let{i,j,s}of E.slice().reverse()){T[i][j]=s;for(let u=0;u<=i;u++){if(CAP[u][i]>=0)CAP[u][j]=Math.max(CAP[u][j],CAP[u][i]+1);if(s<2&&LM[u][i]>=0)LM[u][j]=Math.max(LM[u][j],LM[u][i]+1);if(s===1&&MC[u][i]>=0)MC[u][j]=Math.max(MC[u][j],MC[u][i]+1);}}
 for(let{i,j,s}of E.filter(e=>e.s===2).sort((a,b)=>a.i-b.i||a.j-b.j))H0[j]=Math.max(H0[j],H0[i]+1);
 let L=LM.map(r=>Math.max(...r)),M=MC.map(r=>Math.max(...r)),p=Math.max(...H0.map((v,i)=>v+L[i])),s=Math.max(...H0.map((v,i)=>v+M[i])),cap=Math.max(...CAP.map(r=>Math.max(...r)));assert(cap===p);
 let W=[],roots=new Set();
 for(let k of["max","rank"])for(let u=0;u<n;u++){let len=(k==="max"?L:M)[u],target=k==="max"?p:s;if(H0[u]+len!==target)continue;roots.add(u);let good=(a,b)=>k==="max"?T[a][b]>=0&&T[a][b]<2:T[a][b]===1;
 if(!len)W.push([u]);else if(len===1){for(let j=u+1;j<n;j++)if(good(u,j))W.push([u,j]);}else{assert(len===2);for(let j=u+1;j<n;j++)if(good(u,j))for(let z=j+1;z<n;z++)if(good(j,z)&&cmpSlope(sub(P[j],P[u]),sub(P[z],P[j]))>0)W.push([u,j,z]);}}
 W=[...new Set(W.map(e=>e.join(",")))].map(e=>e.split(",").map(Number));return{rr,p,s,cap,LMmax:Math.max(...L),q:H0,L,M,W,roots:[...roots]};
}
function cover(W,allowed){
 let A=new Set(allowed),Q=W.map(e=>e.filter(v=>A.has(v)));assert(Q.every(e=>e.length));let nodes=0;function go(X,k){nodes++;let z=Q.find(e=>e.every(v=>!X.includes(v)));if(!z)return X;if(X.length===k)return null;for(let v of z){let r=go(X.concat(v),k);if(r)return r;}return null;}
 for(let k=0;k<=allowed.length;k++){let X=go([],k);if(X)return{cost:k,cut:X,nodes};}throw Error("none");
}
function packet(mode){
 let out=[];for(let k of mode==="small"?[0,2]:[0,1,3,8,20]){let Q=stock(k),D=calc(Q.P,Q.l,Q.h),p=k+3,n=Q.P.length,U=D.q.map((q,i)=>q>=p-2?i:-1).filter(i=>i>=0),Y=k+7,Z1=k+8,Z2=k+9;
 assert(D.p===p&&D.s===p&&D.LMmax===2&&D.rr[0]===3&&D.rr[3]===0&&D.rr[4]===1&&D.rr[5]===2&&D.rr[2]===p);
 assert(String(U)===String(Array.from({length:7},(_,i)=>k+1+i))&&String(D.roots.sort((a,b)=>a-b))===String(U));
 for(let v of U.slice(0,6))assert(D.W.some(q=>String(q)===String([v,Z1,Z2])));assert(D.W.some(q=>String(q)===String([Y,Z1]))&&D.W.some(q=>String(q)===String([Y,Z2])));
 let high=cover(D.W,U),all=cover(D.W,[...new Set(D.W.flat())]);assert(high.cost===7&&all.cost===5);
 let C=[k+4,k+5,k+6,Z1,Z2],I=Q.P.map((p,j)=>p).filter((p,j)=>!C.includes(j)),E=calc(I,Q.l,Q.h);
 // explicit upper-deletion checks against every original tail witness, not only recomputed P/S.
 assert(D.W.every(w=>w.some(v=>C.includes(v))));
 out.push({k,p,n,rr:D.rr,q:D.q,critical:D.roots,edges:D.W.length,highCost:high.cost,highNodes:high.nodes,globalCost:all.cost,globalNodes:all.nodes,chosenUpper:C,actualAfter:[E.p,E.s]});}
 return{mode,out};
}
if(typeof process!=="undefined")console.log(JSON.stringify(packet(process.argv[2]||"default")));
