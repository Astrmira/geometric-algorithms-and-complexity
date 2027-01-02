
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
function maxTurn(P,E){
 let n=P.length,W=[],paths=[];
 for(let i=0;i<n;i++){
  let D=Array(n).fill(-999),T=Array.from({length:n},()=>[]);D[i]=0;
  for(let s=0;s<2;s++)for(let q of E){let[u,v]=s?[q.j,q.i]:[q.i,q.j];if(D[u]>=0&&D[u]+1>D[v]){D[v]=D[u]+1;T[v]=T[u].concat([[u,v,s]])}}
  W.push(D);paths.push(T);
 }
 let best=[0,1],p=[],v=0;
 for(let i=0;i<n;i++){
  let D=Array(n).fill(-999),T=Array.from({length:n},()=>[]);D[i]=0;
  for(let t=1;t<=n;t++){
   let N=Array(n).fill(-999),R=Array.from({length:n},()=>[]);
   for(let u=0;u<n;u++)for(let j=0;j<n;j++)if(D[u]>=0&&W[u][j]>=0&&D[u]+W[u][j]>N[j]){N[j]=D[u]+W[u][j];R[j]=T[u].concat([paths[u][j]])}
   D=N;T=R;
   if(D[i]*best[1]>best[0]*t){best=[D[i],t];p=T[i];v=i}
  }
 }
 // Independently check feasibility at the reported rational period using scaled difference constraints.
 let D=Array(n).fill(0), stable=false;
 for(let t=0;t<n;t++){
  let N=D.slice();for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(W[i][j]>=0)N[j]=Math.max(N[j],D[i]+best[1]*W[i][j]-best[0]);
  if(N.every((v,i)=>v===D[i])){stable=true;break;}D=N;
 }
 assert(stable,"period upper certificate");
 return{best,p,v,W,D};
}
function stock(P,A,a,b,d,l,h,expected){
 const n=P.length,{E,S}=events(P,l,h);let C=0,by=Array(n+1).fill(0),maxmask=0;
 for(let m=1;m<1<<n;m++){
  let X=P.filter((p,i)=>m>>i&1),sz=X.length;if(strictHull(X)===sz){by[sz]++;if(sz>C){C=sz;maxmask=m;}}
 }
 let R=ranks(P,S),rr=R.map(v=>v.rank),K=A+a+b-d-2;
 assert(rr.every((z,i)=>z<=[A,a,b,1,1,d][i])&&C<=K);
 let F=maxTurn(P,E),path=F.p.flat(),v=path[0][0];assert(path.at(-1)[1]===v&&F.best[0]===path.length&&F.best[0]===expected&&F.best[1]===2);
 let slopes=F.p.map(T=>T.map(([i,j,s])=>{let e=sub(P[j],P[i]);assert((s===0)===(e[0]>0n));if(s)e=e.map(x=>-x);return[i,j,s,String(e[1]),String(e[0])]}));
 for(let T of F.p){let cur=null;for(let[i,j,s]of T){assert(i===v);v=j;let e=sub(P[j],P[i]);if(s)e=e.map(x=>-x);if(cur)assert(s>cur.s||s===cur.s&&cmpSlope(cur.e,e)<0,"strict angle");cur={s,e}}}
 return{P:P.map(p=>p.map(String)),A,a,b,d,K,C,rr,by,maxmask,ranks:R,F,slopes};
}
function packet(){
 let P=[[1629,2863],[2557,2150],[3270,9720],[4277,7830],[4473,6160],[4658,9189],[5539,2989],[5615,3583],[7517,8759],[8142,6624],[9339,3381]].map(p=>p.map(BigInt)),l=[1n,-4n],h=[2n,7n];
 return{l:l.map(String),h:h.map(String),records:[stock(P.filter((p,i)=>1902>>i&1),2,4,4,3,l,h,11),stock(P.filter((p,i)=>1983>>i&1),3,4,4,3,l,h,13)]};
}
if(typeof process!=="undefined")console.log(JSON.stringify(packet()));
