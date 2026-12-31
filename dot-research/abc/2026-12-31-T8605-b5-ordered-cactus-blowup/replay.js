
"use strict";const ck=(b,s)=>{if(!b)throw Error(s||'assert')},cross=(a,b,c,d)=>a!==c&&a!==d&&b!==c&&b!==d&&((Math.min(a,b)<c&&c<Math.max(a,b))!==(Math.min(a,b)<d&&d<Math.max(a,b)));
function baseBlocks(n,E){
 let A=Array.from({length:n},()=>[]);for(let[a,b]of E){A[a].push(b);A[b].push(a)}
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j]))return null;
 let key=(a,b)=>[Math.min(a,b),Math.max(a,b)].join(','),id=new Map(E.map((e,i)=>[key(...e),i])),used=Array(E.length).fill(false),blocks=[],bad=false;
 // For each edge, find any alternate simple path; cactus iff at most one per edge.
 for(let i=0;i<E.length;i++)if(!used[i]){let[a,b]=E[i],paths=[];
  function dfs(u,P,Q){if(paths.length>=2)return;if(u===b){paths.push(Q);return}for(let v of A[u]){let k=id.get(key(u,v));if(k===i||P.includes(v))continue;dfs(v,[...P,v],[...Q,k])}}
  dfs(a,[a],[]);if(paths.length>=2)return null;let X=[i,...(paths[0]||[])];if(X.some(j=>used[j]))return null;for(let j of X)used[j]=true;
  let V=[...new Set(X.flatMap(j=>E[j]))].sort((a,b)=>a-b);if(X.length>1)for(let j=0;j<V.length;j++)ck(id.has(key(V[j],V[(j+1)%V.length]))&&X.includes(id.get(key(V[j],V[(j+1)%V.length]))),'outer cycle order');blocks.push({V,X,square:X.length===4})
 }return {A,blocks,key,id}
}
function squareCover(n,E,mass,br=null){
 let G=br||baseBlocks(n,E);ck(G,'not ordered cactus');let {A,blocks,key,id}=G,Q=blocks.filter(B=>B.square),sqEdge=Array(E.length).fill(-1),sqAt=Array(n).fill(-1),forced=Array(n).fill(false);
 for(let i=0;i<Q.length;i++){for(let j of Q[i].X){ck(sqEdge[j]===-1);sqEdge[j]=i}for(let v of Q[i].V)if(A[v].length===2){ck(sqAt[v]===-1);sqAt[v]=i}}
 for(let v=0;v<n;v++)if(mass[v]>=2&&A[v].length>=2&&sqAt[v]<0)forced[v]=true;
 let best=Infinity,win=null;
 for(let x=0;x<1<<n;x++){if(forced.some((f,i)=>f&&!(x>>i&1)))continue;for(let y=0;y<1<<Q.length;y++){
  let good=E.every(([a,b],i)=>(x>>a&1)||(x>>b&1)||(sqEdge[i]>=0&&(y>>sqEdge[i]&1)));if(!good)continue;
  if(sqAt.some((q,v)=>q>=0&&mass[v]>=2&&!(x>>v&1)&&!(y>>q&1)))continue;
  let c=0;for(let i=0;i<n;i++)c+=x>>i&1;for(let i=0;i<Q.length;i++)c+=2*(y>>i&1);if(c<best){best=c;win=[x,y]}
 }}
 ck(win);let [x,y]=win,U=Array.from({length:n},(_,i)=>!!(x>>i&1)),T=Q.map((_,i)=>!!(y>>i&1));return {...G,Q,sqEdge,sqAt,forced,U,T,best}
}
function squareWitness(n,E,mass,G=null,details=false){
 G=G||squareCover(n,E,mass);let {A,Q,sqEdge,sqAt,U,T}=G,off=[0],grp=[],F=[];
 for(let i=0;i<n;i++){off.push(off.at(-1)+mass[i]);F.push([]);for(let j=0;j<mass[i];j++){grp.push(i);F[i].push('o'+(off[i]+j))}}
 let N=off.at(-1);if(N===1)return {n,N,price:0,stars:0,squares:0,darts:0,reaches:0,oldChecks:1};let rot={},pairs=[],D=[],fans=Array.from({length:n},()=>[]),oldAdj=Array.from({length:N},()=>[]),bnd=[],pn=i=>'p'+i,nn=i=>'m'+i;
 function wire(a,b){D.push([a,b]);if(a[0]==='o')oldAdj[+a.slice(1)].push(b);if(b[0]==='o')oldAdj[+b.slice(1)].push(a)}
 for(let i=0;i<n;i++)if(U[i]){pairs.push([pn(i),nn(i)]);for(let a of F[i])wire(a,nn(i));rot[nn(i)]=[pn(i),...F[i]]}
 let rel=(a,b)=>(b-a+n)%n,slot=(i,C)=>{let R=C.filter(j=>j!==i).map(j=>rel(i,j)).sort((a,b)=>a-b);return (R[0]+R.at(-1))/2};
 let moduleVertices=[];
 for(let q=0;q<Q.length;q++)if(T[q]){let C=Q[q].V,V=['a'+q,'b'+q,'c'+q,'d'+q];pairs.push([V[0],V[1]],[V[2],V[3]]);wire(V[1],V[2]);wire(V[3],V[0]); 
  for(let j=0;j<4;j++){let i=C[j],v=V[j],Z=U[i]?[pn(i)]:F[i];for(let a of Z)wire(v,a);fans[i].push([slot(i,C),v]);
   rot[v]=[V[(j+3)%4],...Z,V[(j+1)%4]];
  }
 }
 for(let ei=0;ei<E.length;ei++){let[i,j]=E[ei],q=sqEdge[ei];if(q>=0&&T[q])continue;ck(U[i]||U[j]);if(U[i]&&U[j]){wire(pn(i),pn(j));fans[i].push([rel(i,j),pn(j)]);fans[j].push([rel(j,i),pn(i)])}
  else if(U[i]){for(let a of F[j]){wire(pn(i),a);fans[i].push([rel(i,j),a])}fans[j].push([rel(j,i),pn(i)])}
  else{for(let a of F[i]){wire(pn(j),a);fans[j].push([rel(j,i),a])}fans[i].push([rel(i,j),pn(j)])}}
 for(let i=0;i<n;i++){let L=fans[i].sort((a,b)=>a[0]-b[0]||(+a[1].slice(1))-(+b[1].slice(1))).map(z=>z[1]);if(U[i])rot[pn(i)]=[nn(i),...L];else if(mass[i]>=2)ck(L.length<=1,'nontrivial unique module');for(let a=off[i];a<off[i+1];a++){let prev='k'+((a+N-1)%N),next='k'+a,Z=U[i]?[nn(i)]:L;ck(Z.length===oldAdj[a].length&&Z.every(v=>oldAdj[a].includes(v)));rot['o'+a]=[prev,next,...Z];rot[next]=['o'+a,'o'+((a+1)%N)];bnd.push('o'+a,next)}}
 let seen=new Set,darts=0,Faces=[];for(let a of Object.keys(rot))for(let b of rot[a]){ck(rot[b]?.includes(a),'reverse');darts++;let d=a+'>'+b;if(seen.has(d))continue;let x=a,y=b,Q=[];do{let k=x+'>'+y;ck(!seen.has(k));seen.add(k);Q.push(x);let L=rot[y],z=L[(L.indexOf(x)+1)%L.length];x=y;y=z}while(x+'>'+y!==d);Faces.push(Q)}
 ck(darts===2*(D.length+pairs.length+2*N));ck(Object.keys(rot).length-darts/2+Faces.length===2,'Euler '+JSON.stringify({n,E,mass,U,T,rot,Faces}));ck(Faces.some(F=>F.length===bnd.length&&F.every(v=>bnd.includes(v))));ck(pairs.length===G.best);
 let opp=new Map;for(let[a,b]of pairs){opp.set(a,b);opp.set(b,a)}let neg=a=>a[0]==='o'?'z'+a.slice(1):opp.get(a),O=new Map;function arc(a,b){ck(b);let L=O.get(a)||[];L.push(b);O.set(a,L)}for(let[a,b]of D){arc(a,neg(b));arc(b,neg(a))}
 let reaches=0;for(let a=0;a<N;a++){let q=['o'+a],S=new Set(q);for(let j=0;j<q.length;j++)for(let b of O.get(q[j])||[])if(!S.has(b)){S.add(b);q.push(b)}for(let b=0;b<N;b++){let want=A[grp[a]].includes(grp[b]),got=S.has('z'+b);ck(got===want,'square literal reach');reaches+=+got}}
 return {n,N,price:G.best,stars:U.filter(Boolean).length,squares:T.filter(Boolean).length,darts,reaches:reaches/2,oldChecks:N*N,...(details?{E,mass,U,T,Q,pairs,D,rot}: {})}
}

function squareDP(n,E,mass,G=null){
 G=G||baseBlocks(n,E);ck(G);let {A,blocks}=G,inc=Array.from({length:n},()=>[]),seen=new Set;
 for(let j=0;j<blocks.length;j++)for(let v of blocks[j].V)inc[v].push(j);
 let force=v=>mass[v]>=2&&A[v].length>=2&&!(A[v].length===2&&inc[v].some(j=>blocks[j].square));
 function vertex(v,p){ck(!seen.has(v),'block forest');seen.add(v);let d=[force(v)?Infinity:0,1];for(let j of inc[v])if(j!==p){let b=block(j,v);d[0]+=b[0];d[1]+=b[1]}return d}
 function block(j,v){let B=blocks[j],C=B.V,p=C.indexOf(v);C=C.slice(p).concat(C.slice(0,p));let D=C.slice(1).map(u=>vertex(u,j)),r=[];
  for(let x=0;x<2;x++){let z=[Infinity,Infinity];z[x]=0;for(let i=0;i<D.length;i++){let w=[Infinity,Infinity];for(let a=0;a<2;a++)for(let b=0;b<2;b++)if(a||b){let y=C[i+1],u=B.square&&mass[y]>=2&&A[y].length===2&&!b?Infinity:0;w[b]=Math.min(w[b],z[a]+D[i][b]+u)}z=w}
   let cost=Math.min(x?z[0]:Infinity,z[1]);if(B.square){if(!x&&mass[v]>=2&&A[v].length===2)cost=Infinity;cost=Math.min(cost,2+D.reduce((c,d)=>c+Math.min(...d),0))}r[x]=cost;
  }return r
 }
 let ans=0;for(let v=0;v<n;v++)if(!seen.has(v))ans+=Math.min(...vertex(v,-1));return ans
}
function allStocks(){
 let result=[],global={g:0,s:0,price:0,darts:0,reaches:0,oldChecks:0,squares:0,squareStock:0,large:0};
 function stock(n,E,G,mass,large=false){let B=squareCover(n,E,mass,G),c=squareDP(n,E,mass,G);ck(c===B.best,'dp vs brute '+JSON.stringify({E,mass,c,b:B.best}));let R=squareWitness(n,E,mass,B);global.s++;global.price+=R.price;global.darts+=R.darts;global.reaches+=R.reaches;global.oldChecks+=R.oldChecks;global.squares+=R.squares;global.squareStock+=+G.blocks.some(b=>b.square);global.large+=+large;return R}
 for(let n=1;n<=6;n++){
  let L=[],g=0,s=0,Q=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)L.push([i,j]);
  for(let m=0;m<1<<L.length;m++){let E=L.filter((e,i)=>m>>i&1),G=baseBlocks(n,E);if(!G)continue;g++;global.g++;Q+=+G.blocks.some(B=>B.square);
   for(let mm=0;mm<1<<n;mm++){let mass=Array.from({length:n},(_,i)=>1+(mm>>i&1));stock(n,E,G,mass);s++}
  }result.push({n,g,s,Q})
 }
 let seed=3923,R=()=>seed=(Math.imul(seed,1664525)+1013904223)>>>0;
 // Chains of square blocks, with occasional bridge/triangle/pentagon, all cyclically noncrossing.
 for(let k=2;k<=7;k++){let E=[],off=0;
  for(let j=0;j<k;j++){let m=j%3===0?4:j%3===1?4:3;for(let i=0;i<m-1;i++)E.push([off+i,off+i+1]);E.push([off,off+m-1]);off+=m-1}
  let n=off+1,G=baseBlocks(n,E);ck(G);for(let z=0;z<15;z++){let mass=Array.from({length:n},()=>1+R()%4);
   // For large chains avoid exponential brute; test DP, use brute only n<=14. 
   if(n<=14)stock(n,E,G,mass,true);
  }
 }return {result,global}
}
if(typeof process!=='undefined'&&process.argv.includes('--all'))console.log(JSON.stringify(allStocks(),null,2));
