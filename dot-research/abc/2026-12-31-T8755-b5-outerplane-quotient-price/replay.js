
"use strict";const ck=(b,s)=>{if(!b)throw Error(s||'assert')},cross=(a,b,c,d)=>a!==c&&a!==d&&b!==c&&b!==d&&((Math.min(a,b)<c&&c<Math.max(a,b))!==(Math.min(a,b)<d&&d<Math.max(a,b)));

function outerRegions(n,E){
 let A=Array.from({length:n},()=>[]);for(let[a,b]of E){A[a].push(b);A[b].push(a)}
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j]))return null;
 let key=(a,b)=>[Math.min(a,b),Math.max(a,b)].join(','),id=new Map(E.map((e,i)=>[key(...e),i])),Q=[];
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){let X=[[a,b],[b,c],[c,d],[d,a]].map(e=>id.get(key(...e)));if(X.some(v=>v===undefined)||id.has(key(a,c))||id.has(key(b,d)))continue;Q.push({V:[a,b,c,d],X,square:true})}
 let sqEdge=Array.from({length:E.length},()=>[]),sqAt=Array(n).fill(-1);for(let i=0;i<Q.length;i++){for(let j of Q[i].X)sqEdge[j].push(i);for(let v of Q[i].V)if(A[v].length===2){ck(sqAt[v]===-1);sqAt[v]=i}}
 let Faces=[],adj=[],owner=Array(n).fill(-1);if(n>=3){
  let U=A.map(Z=>new Set(Z));for(let i=0;i<n;i++){U[i].add((i+1)%n);U[i].add((i+n-1)%n)}let rot=U.map((Z,i)=>[...Z].sort((a,b)=>(a-i+n)%n-(b-i+n)%n)),seen=new Set;
  for(let i=0;i<n;i++)for(let j of rot[i]){if(seen.has(i+','+j))continue;let p=i,q=j,L=[];do{let k=p+','+q;ck(!seen.has(k));seen.add(k);L.push(p);let W=rot[q],r=W[(W.indexOf(p)+1)%W.length];p=q;q=r}while(p!==i||q!==j);if(L.length===n&&L.every((v,k)=>L[(k+1)%n]===(v+1)%n))continue;Faces.push(L)}
  let fedge=new Map;for(let i=0;i<Faces.length;i++){let V=Faces[i];for(let j=0;j<V.length;j++){let k=key(V[j],V[(j+1)%V.length]),L=fedge.get(k)||[];L.push(i);fedge.set(k,L)}}
  adj=Faces.map(V=>V.map((v,j)=>{let k=key(v,V[(j+1)%V.length]),L=fedge.get(k);ck(L.length<=2);return L.length===1?-1:L[0]===Faces.indexOf(V)?L[1]:L[0]}));
  let Fq=Faces.map(V=>Q.findIndex(S=>S.V.length===V.length&&V.every(x=>S.V.includes(x))));for(let q=0;q<Q.length;q++)ck(Fq.filter(x=>x===q).length===1,'induced square is face');ck(adj.flat().filter(x=>x>=0).length===2*(Faces.length-1),'dual tree');
  let stack=[0],depth=Array(Faces.length).fill(-1);depth[0]=0;for(let i=0;i<stack.length;i++){let f=stack[i];for(let v of Faces[f])if(owner[v]<0)owner[v]=f;for(let g of adj[f])if(g>=0&&depth[g]<0){depth[g]=depth[f]+1;stack.push(g)}}ck(stack.length===Faces.length);
  return {A,Q,key,id,sqEdge,sqAt,Faces,adj,owner,Fq}
 }
 return {A,Q,key,id,sqEdge,sqAt,Faces,adj,owner,Fq:[]}
}
function squareCover(n,E,mass,G=null){
 G=G||outerRegions(n,E);ck(G&&G.Q.length<25);let {A,Q,sqEdge,sqAt}=G,forced=Array.from({length:n},(_,i)=>mass[i]>=2&&A[i].length>=2&&sqAt[i]<0),best=Infinity,win=null;
 for(let x=0;x<1<<n;x++){if(forced.some((f,i)=>f&&!(x>>i&1)))continue;for(let y=0;y<1<<Q.length;y++){if(!E.every(([a,b],i)=>(x>>a&1)||(x>>b&1)||sqEdge[i].some(q=>y>>q&1)))continue;if(sqAt.some((q,v)=>q>=0&&mass[v]>=2&&!(x>>v&1)&&!(y>>q&1)))continue;
  let c=0;for(let i=0;i<n;i++)c+=x>>i&1;for(let i=0;i<Q.length;i++)c+=2*(y>>i&1);if(c<best){best=c;win=[x,y]}
 }}
 ck(win);let[x,y]=win;return{...G,forced,U:Array.from({length:n},(_,i)=>!!(x>>i&1)),T:Q.map((_,i)=>!!(y>>i&1)),best}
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
 for(let ei=0;ei<E.length;ei++){let[i,j]=E[ei];if(sqEdge[ei].some(q=>T[q]))continue;ck(U[i]||U[j]);if(U[i]&&U[j]){wire(pn(i),pn(j));fans[i].push([rel(i,j),pn(j)]);fans[j].push([rel(j,i),pn(i)])}
  else if(U[i]){for(let a of F[j]){wire(pn(i),a);fans[i].push([rel(i,j),a])}fans[j].push([rel(j,i),pn(i)])}
  else{for(let a of F[i]){wire(pn(j),a);fans[j].push([rel(j,i),a])}fans[i].push([rel(i,j),pn(j)])}}
 for(let i=0;i<n;i++){let L=fans[i].sort((a,b)=>a[0]-b[0]||(+a[1].slice(1))-(+b[1].slice(1))).map(z=>z[1]);if(U[i])rot[pn(i)]=[nn(i),...L];else if(mass[i]>=2)ck(L.length<=1,'nontrivial unique module');for(let a=off[i];a<off[i+1];a++){let prev='k'+((a+N-1)%N),next='k'+a,Z=U[i]?[nn(i)]:L;ck(Z.length===oldAdj[a].length&&Z.every(v=>oldAdj[a].includes(v)));rot['o'+a]=[prev,next,...Z];rot[next]=['o'+a,'o'+((a+1)%N)];bnd.push('o'+a,next)}}
 let seen=new Set,darts=0,Faces=[];for(let a of Object.keys(rot))for(let b of rot[a]){ck(rot[b]?.includes(a),'reverse');darts++;let d=a+'>'+b;if(seen.has(d))continue;let x=a,y=b,Q=[];do{let k=x+'>'+y;ck(!seen.has(k));seen.add(k);Q.push(x);let L=rot[y],z=L[(L.indexOf(x)+1)%L.length];x=y;y=z}while(x+'>'+y!==d);Faces.push(Q)}
 ck(darts===2*(D.length+pairs.length+2*N));ck(Object.keys(rot).length-darts/2+Faces.length===2,'Euler '+JSON.stringify({n,E,mass,U,T,rot,Faces}));ck(Faces.some(F=>F.length===bnd.length&&F.every(v=>bnd.includes(v))));ck(pairs.length===G.best);
 let opp=new Map;for(let[a,b]of pairs){opp.set(a,b);opp.set(b,a)}let neg=a=>a[0]==='o'?'z'+a.slice(1):opp.get(a),O=new Map;function arc(a,b){ck(b);let L=O.get(a)||[];L.push(b);O.set(a,L)}for(let[a,b]of D){arc(a,neg(b));arc(b,neg(a))}
 let reaches=0;for(let a=0;a<N;a++){let q=['o'+a],S=new Set(q);for(let j=0;j<q.length;j++)for(let b of O.get(q[j])||[])if(!S.has(b)){S.add(b);q.push(b)}for(let b=0;b<N;b++){let want=A[grp[a]].includes(grp[b]),got=S.has('z'+b);ck(got===want,'square literal reach');reaches+=+got}}
 return {n,N,price:G.best,stars:U.filter(Boolean).length,squares:T.filter(Boolean).length,darts,reaches:reaches/2,oldChecks:N*N,...(details?{E,mass,U,T,Q,pairs,D,rot}: {})}
}


function dualDP(n,E,mass,G=null){
 G=G||outerRegions(n,E);ck(G);if(n<3)return E.length?1:0;
 let {A,Q,sqAt,Faces,adj,owner,Fq,key,id}=G,memo=new Map;
 function solve(f,parent,pv,pw,px,py,oy){
  let V=Faces[f],k=V.length,cache=[f,parent,px,py,oy].join(',');if(memo.has(cache))return memo.get(cache);
  let start=parent<0?0:V.findIndex((v,i)=>adj[f][(i+k-1)%k]===parent),J=Array.from({length:k},(_,i)=>(start+i)%k),B=J.map(i=>V[i]);ck(parent<0||((B[0]===pv&&B[k-1]===pw)||(B[0]===pw&&B[k-1]===pv)));
  let f0=parent<0?-1:B[0]===pv?px:py,f1=parent<0?-1:B[k-1]===pv?px:py,best=Infinity;
  for(let y=0;y<=(Fq[f]>=0?1:0);y++){
   function unary(i,x){let v=B[i];if(i===0&&f0>=0&&x!==f0||i===k-1&&f1>=0&&x!==f1)return Infinity;
    if(owner[v]===f&&mass[v]>=2&&A[v].length>=2&&sqAt[v]<0&&!x)return Infinity;
    if(mass[v]>=2&&sqAt[v]>=0&&sqAt[v]===Fq[f]&&!x&&!y)return Infinity;
    return owner[v]===f?x:0
   }
   function edge(i,x,z){let v=B[i],w=B[(i+1)%k],g=adj[f][J[i]],actual=id.has(key(v,w));if(g===parent&&parent>=0)return actual&&!x&&!z&&!y&&!oy?Infinity:0;if(g>=0)return solve(g,f,v,w,x,z,y);
    return actual&&!x&&!z&&!y?Infinity:0
   }
   for(let x0=0;x0<2;x0++){let D=[Infinity,Infinity];D[x0]=unary(0,x0);for(let i=1;i<k;i++){let W=[Infinity,Infinity];for(let x=0;x<2;x++)for(let z=0;z<2;z++)W[z]=Math.min(W[z],D[x]+edge(i-1,x,z)+unary(i,z));D=W}
    for(let z=0;z<2;z++)best=Math.min(best,D[z]+edge(k-1,z,x0)+2*y)
   }
  }memo.set(cache,best);return best
 }
 return solve(0,-1,-1,-1,-1,-1,0)
}
function outerSquareStocks(){
 let out=[],st={g:0,s:0,price:0,darts:0,reaches:0,oldChecks:0,squares:0,squareStock:0,multiple:0,shared:0,large:0};
 function stock(n,E,G,mass,large=false){let B=squareCover(n,E,mass,G),d=dualDP(n,E,mass,G);ck(d===B.best,'dual vs brute '+JSON.stringify({n,E,mass,d,b:B.best}));let R=squareWitness(n,E,mass,B);st.s++;st.price+=R.price;st.darts+=R.darts;st.reaches+=R.reaches;st.oldChecks+=R.oldChecks;st.squares+=R.squares;st.squareStock+=+(G.Q.length>0);st.multiple+=+(G.Q.length>1);st.shared+=+(G.sqEdge.some(Z=>Z.length===2));st.large+=+large;return R}
 for(let n=1;n<=6;n++){let L=[],g=0,s=0,Q=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)L.push([i,j]);for(let mask=0;mask<1<<L.length;mask++){let E=L.filter((_,i)=>mask>>i&1),G=outerRegions(n,E);if(!G)continue;g++;st.g++;Q+=+(G.Q.length>0);for(let m=0;m<1<<n;m++){stock(n,E,G,Array.from({length:n},(_,i)=>1+(m>>i&1)));s++}}
  out.push({n,g,s,Q})
 }
 let seed=1932,R=()=>seed=(Math.imul(seed,1664525)+1013904223)>>>0;
 // strip of quadrilateral faces sharing a full edge: n=2k+2 along top row then reversed bottom row.
 for(let k=2;k<=6;k++){let n=2*k+2,E=[],a=i=>i,b=i=>n-1-i;for(let i=0;i<k;i++)E.push([a(i),a(i+1)],[b(i+1),b(i)]);for(let i=0;i<=k;i++)E.push([a(i),b(i)]);let G=outerRegions(n,E);ck(G&&G.Q.length===k);for(let j=0;j<4;j++)stock(n,E,G,Array.from({length:n},()=>1+R()%4),true)}
 return {out,st}
}

if(typeof process!=='undefined'&&process.argv.includes('--all'))console.log(JSON.stringify(outerSquareStocks(),null,2));
