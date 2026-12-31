
"use strict";
const ck=(b,s)=>{if(!b)throw Error(s||'assert')};
function liftPhysical(n,h,E){
 let N=n+2*h,opp=v=>v<n?v+N: n+((v-n)^1),O=Array.from({length:N+n},()=>[]);
 // Physical comparisons only; matching pairs implicit.
 for(let[a,b]of E){ck(!(a<n&&b<n));O[a].push(opp(b));O[b].push(opp(a))}
 let R=Array.from({length:n},()=>Array(n).fill(false));for(let a=0;a<n;a++){let S=new Uint8Array(N+n),Q=[a];S[a]=1;for(let j=0;j<Q.length;j++)for(let v of O[Q[j]])if(!S[v]){S[v]=1;Q.push(v)}for(let b=0;b<n;b++)R[a][b]=!!S[b+N]}
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)ck(R[a][b]===R[b][a],'mate reachable symmetry');
 return R
}
function graphMatrix(n,h,E){
 let N=n+2*h,A=Array.from({length:N},()=>Array(N).fill(0));for(let[a,b]of E)A[a][b]=A[b][a]=1;for(let i=0;i<h;i++)A[n+2*i][n+2*i+1]=A[n+2*i+1][n+2*i]=1;return A
}
function selected(n,h,S){return [...S,...Array.from({length:2*h},(_,i)=>n+i)]}
function doublePerfect(A,V){
 let N=V.length,B=V.map(a=>V.map((b,j)=>A[a][b]?j:-1).filter(j=>j>=0)),P=Array(N).fill(-1),size=0;
 for(let i=0;i<N;i++){let seen=new Uint8Array(N);function go(a){for(let b of B[a])if(!seen[b]){seen[b]=1;if(P[b]<0||go(P[b])){P[b]=a;return true}}return false}size+=+go(i)}
 return size===N
}
function perfectCount(A,V){ck(V.length<31);let B=V.map(a=>V.reduce((s,b,j)=>s|(A[a][b]?(1<<j):0),0)),memo=new Map([[0,1n]]);function run(m){if(memo.has(m))return memo.get(m);if((m.toString(2).replace(/0/g,'').length&1)===1)return 0n;let a=31-Math.clz32(m&-m),r=0n,L=m&~(1<<a),k=L&B[a];for(let v=k;v;v&=v-1){let b=31-Math.clz32(v&-v);r+=BigInt(A[V[a]][V[b]])*run(L&~(1<<b))}memo.set(m,r);return r}return run((1<<V.length)-1)}
function enumerateLift(n,h){
 let E0=[],N=n+2*h;for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)if(b>=n&&!(a>=n&&((a-n)^1)===b-n))E0.push([a,b]);ck(E0.length<25);let st={n,h,all:1<<E0.length,selfFree:0,selfCases:0,singleton:0,fractionalPair:0,integralPair:0,reach:0,cleanPair:0,uncleanReachNoIntegral:0,uncleanReachNoFrac:0,fracNoReach:0,examples:{}};
 for(let m=0;m<st.all;m++){let E=E0.filter((_,i)=>m>>i&1),R=liftPhysical(n,h,E),A=graphMatrix(n,h,E),hasSelf=false;for(let a=0;a<n;a++){let V=selected(n,h,[a]),f=doublePerfect(A,V);ck(f===R[a][a],'singleton doublecover');ck(perfectCount(A,V)===0n,'odd integral');st.singleton+=+f;hasSelf||=R[a][a]}
  if(hasSelf)st.selfCases++;else st.selfFree++;
  for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let V=selected(n,h,[a,b]),f=doublePerfect(A,V),p=perfectCount(A,V)>0n,r=R[a][b];st.fractionalPair+=+f;st.integralPair+=+p;st.reach+=+r;if(p)ck(r&&f,'integral implies cross');if(!R[a][a]&&!R[b][b]){ck(f===r&&r===p,'clean pair equivalence');st.cleanPair++;}else{
    for(let [key,c]of [['uncleanReachNoIntegral',r&&!p],['uncleanReachNoFrac',r&&!f],['fracNoReach',f&&!r]])if(c){st[key]++;if(!st.examples[key])st.examples[key]={m,E,R,a,b,f,p}}
  }}
 }return st
}
function verifyPlane(n,h,E,rot){
 let N=n+2*h,boundary=Array.from({length:n},(_,i)=>[i,N+i]).flat(),bset=new Set(boundary),G=new Map;function add(a,b){let L=G.get(a)||new Set;L.add(b);G.set(a,L);let M=G.get(b)||new Set;M.add(a);G.set(b,M)}
 for(let[a,b]of E)add(a,b);for(let i=0;i<h;i++)add(n+2*i,n+2*i+1);for(let i=0;i<n;i++){add(i,N+i);add(N+i,(i+1)%n)}
 for(let a=0;a<N+n;a++){let R=rot[a]||[];ck(R.length===G.get(a)?.size&&R.every(b=>G.get(a).has(b)),'physical graph rotation')}
 let seen=new Set,darts=0,F=[];for(let a=0;a<N+n;a++)for(let b of rot[a]){darts++;let d=a+','+b;if(seen.has(d))continue;let x=a,y=b,Q=[];do{let k=x+','+y;ck(!seen.has(k));seen.add(k);Q.push(x);let Z=rot[y],z=Z[(Z.indexOf(x)+1)%Z.length];x=y;y=z}while(x+','+y!==d);F.push(Q)}
 ck(N+n-darts/2+F.length===2,'plane Euler');ck(F.some(Q=>Q.length===boundary.length&&Q.every(v=>bset.has(v))),'outer boundary');return {darts,faces:F.length}
}
function makeBlowPlane(k,mass,Ebase){
 let off=[0],group=[],A=Array.from({length:k},()=>[]);for(let i=0;i<k;i++){off.push(off.at(-1)+mass[i]);for(let j=0;j<mass[i];j++)group.push(i)}let n=off.at(-1),h=k,N=n+2*h,E=[],rot=Array.from({length:N+n},()=>[]),p=i=>n+2*i,m=i=>n+2*i+1;
 for(let[a,b]of Ebase){E.push([p(a),p(b)]);A[a].push(b);A[b].push(a)}
 for(let a=0;a<n;a++){E.push([a,m(group[a])]);rot[a]=[N+(a+n-1)%n,N+a,m(group[a])];rot[N+a]=[a,(a+1)%n]}
 for(let i=0;i<k;i++){rot[p(i)]=[m(i),...A[i].sort((a,b)=>((a-i+k)%k)-((b-i+k)%k)).map(p)];rot[m(i)]=[p(i),...Array.from({length:mass[i]},(_,j)=>off[i]+j)]}
 return {n,h,E,rot,tag:'blow'+k,mass,Ebase}
}
function makeGridPlane(a,b){
 // Old order top increasing, right increasing, bottom decreasing, left decreasing.
 let n=2*(a+b),h=a*b,N=n+2*h,E=[],rot=Array.from({length:N+n},()=>[]),p=(i,j)=>n+2*(i*b+j),m=(i,j)=>p(i,j)+1,T=j=>j,R=i=>b+i,B=j=>b+a+(b-1-j),L=i=>2*b+a+(a-1-i);
 let neg=(i,j)=>[(j? p(i,j-1):L(i)),(i?p(i-1,j):T(j)),p(i,j)],pos=(i,j)=>[(j+1<b?m(i,j+1):R(i)),(i+1<a?m(i+1,j):B(j)),m(i,j)];
 for(let i=0;i<a;i++)for(let j=0;j<b;j++){let P=p(i,j),M=m(i,j);rot[P]=pos(i,j);rot[M]=neg(i,j);for(let u of pos(i,j).slice(0,2))E.push([P,u]);if(!j)E.push([L(i),M]);if(!i)E.push([T(j),M])}
 for(let v=0;v<n;v++){let e=E.find(Z=>Z.includes(v)),w=e[0]===v?e[1]:e[0];rot[v]=[N+(v+n-1)%n,N+v,w];rot[N+v]=[v,(v+1)%n]}return{n,h,E,rot,tag:'grid'+a+'x'+b}
}
function countAll(A,n,h){
 let N=n+2*h;ck(N<31);let B=A.map((Z,a)=>Z.reduce((s,w,b)=>s|(w?(1<<b):0),0)),memo=new Map([[0,1n]]);
 function count(m){if(memo.has(m))return memo.get(m);let a=31-Math.clz32(m&-m),L=m&~(1<<a),r=0n;for(let u=L&B[a];u;u&=u-1){let b=31-Math.clz32(u&-u);r+=BigInt(A[a][b])*count(L&~(1<<b))}memo.set(m,r);return r}
 let hid=((1<<N)-1)^((1<<n)-1),D=Array.from({length:1<<n},(_,s)=>{if(s.toString(2).replace(/0/g,'').length%2)return 0n;return count(hid|s)});return{D,states:memo.size}
}
function planeMatchingStock(G){
 let {n,h,E,rot,tag}=G,w=verifyPlane(n,h,E,rot),R=liftPhysical(n,h,E),A=graphMatrix(n,h,E),N=n+2*h;
 // Deterministic positive weights on the actual physical graph preserve matching support.
 for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)if(A[a][b])A[a][b]=A[b][a]=1+((a*37+b*13+a*b*7)%5);
 let {D,states}=countAll(A,n,h),F=Array(1<<n),st={tag,n,h,darts:w.darts,matchingStates:states,evenChecks:0,pairChecks:0,self:0,clean:0,uncleanReachNoIntegral:0,uncleanReachNoFrac:0,fracNoReach:0,pfPositive:0,pfZero:0,Dempty:String(D[0])};F[0]=1n;for(let a=0;a<n;a++){let b=doublePerfect(A,selected(n,h,[a]));ck(b===R[a][a]);st.self+=+b}
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let V=selected(n,h,[a,b]),f=doublePerfect(A,V),p=D[(1<<a)|(1<<b)]>0n,r=R[a][b];st.pairChecks++;if(!R[a][a]&&!R[b][b]){ck(f===p&&p===r);st.clean++;}else{st.uncleanReachNoIntegral+=+(r&&!p);st.uncleanReachNoFrac+=+(r&&!f);st.fracNoReach+=+(f&&!r)}}
 let W=Array.from({length:n},(_,a)=>Array.from({length:n},(_,b)=>a<b?D[(1<<a)|(1<<b)]:0n));
 for(let s=1;s<(1<<n);s++){let bits=s.toString(2).replace(/0/g,'').length;if(bits%2)continue;let a=31-Math.clz32(s&-s),t=s&~(1<<a),sum=0n,sg=1n;
  for(let u=t;u;u&=u-1){let b=31-Math.clz32(u&-u);sum+=sg*W[a][b]*F[t&~(1<<b)];sg=-sg}F[s]=sum;ck(sum===D[s]*(D[0]**BigInt(bits/2-1)),'weighted Speyer Pfaffian');st.evenChecks++;st.pfPositive+=+(sum>0n);st.pfZero+=+(sum===0n)}
 return {...st,E,rot,weighted:A.map((Z,a)=>Z.map((v,b)=>a<b&&v?[a,b,v]:null).filter(Boolean)).flat(),pairCounts:W.map((Z,a)=>Z.map((v,b)=>a<b&&v?[a,b,String(v)]:null).filter(Boolean)).flat(),selfLabels:R.map((Z,a)=>Z[a]?a:-1).filter(a=>a>=0)}
}
function planeMatchingControls(){
 let out=[];for(let k of [3,5,6]){let E=[[0,k-1],...Array.from({length:k-1},(_,i)=>[i,i+1])],mass=Array(k).fill(k===6?1:2);out.push(planeMatchingStock(makeBlowPlane(k,mass,E)))}
 for(let[a,b]of [[1,1],[2,2],[2,3]])out.push(planeMatchingStock(makeGridPlane(a,b)));
 // n=2,h=2: old a,b share physical pole 3; a hidden odd blossom at 2.
 let E=[[0,3],[1,3],[2,4],[2,5]],rot=[[7,6,3],[6,7,3],[3,4,5],[0,1,2],[2,5],[4,2],[0,1],[1,0]];
 out.push(planeMatchingStock({n:2,h:2,E,rot,tag:'old-cross-with-self-no-fractional'}));
 // n=2,h=2: two disjoint old triangles; each has fractional PM, no cross reach.
 E=[[0,4],[0,5],[1,2],[1,3]];rot=[[7,6,4,5],[6,7,2,3],[1,3],[2,1],[0,5],[4,0],[0,1],[1,0]];
 out.push(planeMatchingStock({n:2,h:2,E,rot,tag:'two-fractional-triangles-no-cross'}));
 return out
}
function fastBC(M){
 if(!M.length||!M[0].length)return 0;let A=M.filter(Z=>Z.some(Boolean));if(!A.length)return 0;let J=Array.from({length:M[0].length},(_,j)=>j).filter(j=>A.some(Z=>Z[j]));A=A.map(Z=>J.map(j=>Z[j]));let m=A.length,n=J.length,L=A.map(Z=>Z.indexOf(1)),R=A.map(Z=>Z.lastIndexOf(1)),D=Array.from({length:m+1},()=>new Int16Array(n+1)),U=new Int16Array(n);
 for(let i=0;i<m;i++)ck(L[i]>=0&&R[i]>=L[i]&&(!i||L[i]>=L[i-1]&&R[i]>=R[i-1])&&A[i].every((v,j)=>!!v===(L[i]<=j&&j<=R[i])));
 for(let j=0,i=0;j<n;j++){while(i<m&&R[i]<j)i++;U[j]=i}
 for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)D[i][j]=Math.max(D[i-1][j],D[i][j-1],A[i-1][j-1]?1+Math.max(D[U[j-1]][j-1],D[i-1][L[i-1]]):0);
 return D[m][n]
}
function leastDimFast(n,kind,H){
 let A=Array.from({length:n},(_,i)=>i).filter(i=>kind[i]===0),k=A.length,T=Array.from({length:n},()=>Array(n+1).fill(0)),I=[];
 for(let i=0;i<n;i++){T[i][n]=k;for(let len=1;len<n;len++){let a=[],b=[],c=0;for(let j=len;j<n;j++){let v=(i+j)%n;if(kind[v]===0)a.push(v)}for(let j=len-1;j>=0;j--){let v=(i+j)%n;if(kind[v]===1)b.push(v);else c++}T[i][len]=c+fastBC(a.map(x=>b.map(y=>+H[x][y])))}
 let S=new Set;for(let j=1;j<=n;j++)if(T[i][j]>T[i][j-1])S.add((i+j-1)%n);I.push(S)}
 let f=[];for(let i=0;i<n;i++){let X=I[i],Y=I[(i+1)%n];if(!X.has(i))f.push(i);else{let L=[...Y].filter(v=>v===i||!X.has(v));ck(L.length===1);let j=L[0];f.push(j>i?j:j+n)}}
 let inv=0;for(let i=0;i<n;i++)for(let j=i+1;j<=i+n;j++)if(f[i]>f[j%n]+(j>=n?n:0))inv++;
 return {n,k,dim:k*(n-k)-inv,inv,f}
}

function stairRect(A){
 let m=A.length,n=A[0].length,L=[],R=[];for(let i=0;i<m;i++){let k=A[i].indexOf(1),j=A[i].lastIndexOf(1);if(k<0||j<0)return null;if(A[i].some((v,r)=>!!v!==(k<=r&&r<=j)))return null;L.push(k);R.push(j);if(i&&(L[i]<L[i-1]||R[i]<R[i-1]))return null}
 if(Array.from({length:n},(_,j)=>A.every(Z=>!Z[j])).some(Boolean))return null;
 let I=Array.from({length:m},(_,i)=>i).filter(i=>!i||R[i]!==R[i-1]),J=Array.from({length:m},(_,i)=>i).filter(i=>i===m-1||L[i]!==L[i+1]),V=[],ix=new Map,src=[],sink=[];
 for(let p=0;p<I.length;p++)for(let q=0;q<J.length;q++){let i=I[p],j=J[q];if(i>j||L[j]>R[i])continue;ix.set(p+','+q,V.length);V.push({p,q,i,j,l:L[j],r:R[i],A:j-i+1,B:R[i]-L[j]+1})}
 for(let a=0;a<m;a++){let p=I.findIndex(i=>R[i]===R[a]),q=J.findIndex(j=>L[j]===L[a]);src.push(ix.get(p+','+q));ck(src.at(-1)!==undefined)}
 for(let b=0;b<n;b++){let p=I.findIndex(i=>R[i]>=b),q=J.findLastIndex(j=>L[j]<=b);sink.push(ix.get(p+','+q));ck(sink.at(-1)!==undefined)}
 let residual=[];for(let a=0;a<m;a++)for(let b=0;b<n;b++)if(A[a][b]&&!V.some(v=>v.A>=2&&v.B>=2&&v.i<=a&&a<=v.j&&v.l<=b&&b<=v.r))residual.push([a,b]);
 return {m,n,L,R,I,J,V,ix,src,sink,residual}
}
function rectCover(G,brute=true){
 let {m,n,V,src,sink,residual}=G,L=Array.from({length:m},()=>[]);for(let[a,b]of residual)L[a].push(b);let P=Array(n).fill(-1),sz=0;
 for(let a=0;a<m;a++){let S=new Set;function dfs(i){for(let b of L[i])if(!S.has(b)){S.add(b);if(P[b]<0||dfs(P[b])){P[b]=i;return true}}return false}sz+=+dfs(a)}
 let T=Array(m).fill(-1);for(let b=0;b<n;b++)if(P[b]>=0)T[P[b]]=b;let A=new Set(Array.from({length:m},(_,i)=>i).filter(i=>T[i]<0)),B=new Set,Q=[...A];for(let i=0;i<Q.length;i++)for(let b of L[Q[i]])if(T[Q[i]]!==b&&!B.has(b)){B.add(b);if(P[b]>=0&&!A.has(P[b])){A.add(P[b]);Q.push(P[b])}}
 let U=new Set(Array.from({length:m},(_,i)=>i).filter(i=>!A.has(i))),W=B;
 for(let a of [...U])if(V[src[a]].A!==1){ck(L[a].length===1&&V[sink[L[a][0]]].B===1);U.delete(a);W.add(L[a][0])}
 for(let b of [...W])if(V[sink[b]].B!==1){let F=residual.filter(Z=>Z[1]===b);ck(F.length===1&&V[src[F[0][0]]].A===1);W.delete(b);U.add(F[0][0])}
 ck(U.size+W.size===sz&&residual.every(([a,b])=>U.has(a)||W.has(b)),'normalized min vertex cover');
 if(brute&&m+n<=12){let z=Infinity;for(let t=0;t<1<<(m+n);t++)if(residual.every(([a,b])=>t>>a&1||t>>(m+b)&1))z=Math.min(z,t.toString(2).replace(/0/g,'').length);ck(z===sz,'cover brute')}
 let keep=new Set(V.map((v,i)=>v.A>=2&&v.B>=2?i:-1).filter(i=>i>=0));for(let a of U)keep.add(src[a]);for(let b of W)keep.add(sink[b]);ck(keep.size===V.filter(v=>v.A>=2&&v.B>=2).length+sz,'cost duplicate');
 return {U,W,keep,sz}
}
function staircaseWitness(A,doBrute=true,details=false){
 let G=stairRect(A);ck(G);let {m,n,V,ix,src,sink}=G,Nold=m+n,{U,W,keep,sz}=rectCover(G,doBrute),active=[...keep].sort((a,b)=>a-b),h=active.length,N=Nold+2*h,p=i=>Nold+2*active.indexOf(i),neg=i=>p(i)+1,E=[],rot=Array.from({length:N+Nold},()=>[]),oldB=b=>m+n-1-b,replace=new Map,neighbors=V.map(v=>({right:ix.get((v.p+1)+','+v.q),up:ix.get(v.p+','+(v.q+1)),left:ix.get((v.p-1)+','+v.q),down:ix.get(v.p+','+(v.q-1)),A:[],B:[]}));
 for(let i=0;i<m;i++)neighbors[src[i]].A.push(i);for(let j=n-1;j>=0;j--)neighbors[sink[j]].B.push(oldB(j));
 for(let i=0;i<V.length;i++)if(!keep.has(i)){let v=V[i],Z=neighbors[i];if(v.A===1){ck(Z.right===undefined&&Z.down===undefined&&Z.A.length===1&&Z.B.length===0,'source suppression side');replace.set(i,Z.A[0])}else{ck(v.B===1&&Z.up===undefined&&Z.left===undefined&&Z.B.length===1&&Z.A.length===0,'sink suppression');replace.set(i,Z.B[0])}}
 function outVertex(i){return keep.has(i)?p(i):replace.get(i)}function inVertex(i){return keep.has(i)?neg(i):replace.get(i)}
 function add(a,b){ck(a!==undefined&&b!==undefined&&!(a<Nold&&b<Nold),'old-old after suppression');E.push([a,b])}
 for(let i=0;i<V.length;i++){let Z=neighbors[i];for(let j of [Z.up,Z.left])if(j!==undefined)add(outVertex(i),inVertex(j));if(keep.has(i)){for(let a of Z.A)add(a,neg(i));for(let b of Z.B)add(p(i),b)}
  if(keep.has(i)){
   rot[neg(i)]=[...(Z.down===undefined?[]:[outVertex(Z.down)]),...Z.A,...(Z.right===undefined?[]:[outVertex(Z.right)]),p(i)];
   rot[p(i)]=[...(Z.up===undefined?[]:[inVertex(Z.up)]),...Z.B,...(Z.left===undefined?[]:[inVertex(Z.left)]),neg(i)];
  }else{let a=replace.get(i);if(V[i].A===1)rot[a]=[N+(a+Nold-1)%Nold,N+a,...(Z.up===undefined?[]:[inVertex(Z.up)]),...(Z.left===undefined?[]:[inVertex(Z.left)])];else rot[a]=[N+(a+Nold-1)%Nold,N+a,...(Z.down===undefined?[]:[outVertex(Z.down)]),...(Z.right===undefined?[]:[outVertex(Z.right)])]}
 }
 for(let a=0;a<Nold;a++){if(!rot[a].length){let v=a<m?src[a]:sink[Nold-1-a];ck(keep.has(v));rot[a]=[N+(a+Nold-1)%Nold,N+a,a<m?neg(v):p(v)]}rot[N+a]=[a,(a+1)%Nold]}
 let w=verifyPlane(Nold,h,E,rot),R=liftPhysical(Nold,h,E);for(let a=0;a<Nold;a++)for(let b=0;b<Nold;b++){let want=(a<m&&b>=m)?!!A[a][Nold-1-b]:(a>=m&&b<m)?!!A[b][Nold-1-a]:false;ck(R[a][b]===want,'staircase exact')}
 if(doBrute&&m+n<=10){let M=[];for(let x=1;x<1<<m;x++)for(let y=1;y<1<<n;y++){let X=Array.from({length:m},(_,i)=>i).filter(i=>x>>i&1),Y=Array.from({length:n},(_,j)=>j).filter(j=>y>>j&1);if(X.some(i=>Y.some(j=>!A[i][j])))continue;
  if(Array.from({length:m},(_,i)=>i).some(i=>!(x>>i&1)&&Y.every(j=>A[i][j])))continue;if(Array.from({length:n},(_,j)=>j).some(j=>!(y>>j&1)&&X.every(i=>A[i][j])))continue;
  M.push(X.join(',')+';'+Y.join(','))}
  ck(M.length===V.length&&V.every(v=>M.includes(Array.from({length:v.A},(_,i)=>v.i+i).join(',')+';'+Array.from({length:v.B},(_,i)=>v.l+i).join(','))),'all maximal rectangles independent')
 }
 return{m,n,h,rectangles:V.length,nontriv:V.filter(v=>v.A>=2&&v.B>=2).length,cover:sz,residual:G.residual.length,checks:Nold*Nold,darts:w.darts,...(details?{A,V,src,sink,U:[...U],W:[...W],E,rot}: {})}
}
function staircaseControls(){let st={small:0,large:0,concepts:0,nontriv:0,price:0,cover:0,residual:0,checks:0,darts:0,example:null};function stock(A,small){let r=staircaseWitness(A,small);st[small?'small':'large']++;for(let k of ['nontriv','cover','residual','checks','darts'])st[k]+=r[k];st.concepts+=r.rectangles;st.price+=r.h;if(!st.example&&r.nontriv>=2&&r.cover>=2)st.example=staircaseWitness(A,small,true)}
 for(let m=1;m<=4;m++)for(let n=1;n<=4;n++)for(let mask=1;mask<1<<(m*n);mask++){let A=Array.from({length:m},(_,i)=>Array.from({length:n},(_,j)=>mask>>(i*n+j)&1));if(stairRect(A))stock(A,true)}
 let seed=84129,R=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0};for(let z=0;z<500;z++){let m=5+R()%18,n=5+R()%17,L=Array.from({length:m},()=>R()%n).sort((a,b)=>a-b),U=Array.from({length:m},()=>R()%n).sort((a,b)=>a-b),A=Array.from({length:m},(_,i)=>Array.from({length:n},(_,j)=>+(Math.min(L[i],U[i])<=j&&j<=Math.max(L[i],U[i]))));let J=Array.from({length:n},(_,j)=>j).filter(j=>A.some(Z=>Z[j]));A=A.map(Z=>J.map(j=>Z[j]));stock(A,false)}
 return st
}

function pathMatrix(m,n,X,Y){
 let d=Math.max(0,X+Y-(m-1)),e=Math.max(0,X+Y-(n-1));ck(d<=Math.min(X,Y)&&e<=Math.min(X,Y));
 function path(first,D,last,lower){let L=[[0,0]],x=0,y=0;for(let i=0;i<first;i++){if(lower)x++;else y++;L.push([x,y])}for(let i=0;i<D;i++)L.push([++x,++y]);for(let i=0;i<last;i++){if(lower)y++;else x++;L.push([x,y])}ck(x===X&&y===Y);return L}
 let A=path(X-d,d,Y-d,true),B=path(Y-e,e,X-e,false);
 let L=A.map(([p,q])=>B.findIndex(([u,v])=>v>=q)),R=A.map(([p,q])=>B.findLastIndex(([u,v])=>u<=p));let M=A.map((_,i)=>B.map((_,j)=>+(L[i]<=j&&j<=R[i])));return {M,A,B,X,Y,d,e}
}
function pathControls(){
 let out=[];for(let s=3;s<=36;s+=3){let X=2*(s/3)-1,Y=X,A=pathMatrix(s,s,X,Y),G=stairRect(A.M),n=G.m+G.n,k=G.m,kind=Array(n).fill(1).fill(0,0,k),H=Array.from({length:n},()=>Array(n).fill(false));
 for(let i=0;i<k;i++)for(let j=0;j<G.n;j++)if(A.M[i][j])H[i][n-1-j]=H[n-1-j][i]=true;let d=leastDimFast(n,kind,H),r=rectCover(G,false);out.push({s,m:G.m,n:G.n,X,Y,diagonal:A.d,V:G.V.length,h:r.keep.size,dim:d.dim,f:s<=9?d.f:undefined,ratio:d.dim/s**2,nontriv:G.V.filter(v=>v.A>=2&&v.B>=2).length})
 }return out
}

function fullConceptCheck(M){
 let G=stairRect(M);ck(G);let {m,n,I,J,V,ix,src,sink}=G,N=m+n,h=V.length,z=N+2*h,P=i=>N+2*i,Q=i=>P(i)+1,E=[],rot=Array.from({length:z+N},()=>[]),R=[],S=[],adj=[];
 for(let i=0;i<h;i++){let v=V[i],at=(p,q)=>ix.get(p+','+q),up=at(v.p,v.q+1),left=at(v.p-1,v.q),down=at(v.p,v.q-1),right=at(v.p+1,v.q);adj.push({up,left,down,right,As:[],Bs:[]});}
 for(let i=0;i<m;i++){adj[src[i]].As.push(i);E.push([i,Q(src[i])]);rot[i]=[z+(i+N-1)%N,z+i,Q(src[i])]}
 for(let b=n-1;b>=0;b--){let i=N-1-b;adj[sink[b]].Bs.push(i);E.push([P(sink[b]),i]);rot[i]=[z+(i+N-1)%N,z+i,P(sink[b])]}
 for(let i=0;i<N;i++)rot[z+i]=[i,(i+1)%N];
 for(let i=0;i<h;i++){let {up,left,down,right,As,Bs}=adj[i];if(up!==undefined)E.push([P(i),Q(up)]);if(left!==undefined)E.push([P(i),Q(left)]);rot[Q(i)]=[...(down===undefined?[]:[P(down)]),...As,...(right===undefined?[]:[P(right)]),P(i)];rot[P(i)]=[...(up===undefined?[]:[Q(up)]),...Bs,...(left===undefined?[]:[Q(left)]),Q(i)];
  ck((down!==undefined&&right!==undefined)||As.length,'source boundary coverage');ck((up!==undefined&&left!==undefined)||Bs.length,'sink boundary coverage');ck(rot[P(i)].length>=2&&rot[Q(i)].length>=2,'leafless')
 }
 verifyPlane(N,h,E,rot);let reach=liftPhysical(N,h,E);for(let i=0;i<N;i++)for(let j=0;j<N;j++){let want=i<m&&j>=m?!!M[i][N-1-j]:i>=m&&j<m?!!M[j][N-1-i]:false;ck(reach[i][j]===want,'full grid reach')}
 let inner=rot.slice(0,z).map((Z,i)=>i<N?Z.filter(v=>v<z):Z),darts=new Map,perm=[],cross=new Map;
 for(let a=0;a<N;a++){let x=a,y=inner[a][0],steps=0;while(true){let key=x+','+y;ck(!darts.has(key),'round or repeated trip dart');darts.set(key,a);if(y<N){ck(y!==a,'fixed point');perm.push(y);break}let L=inner[y],u=L.indexOf(x),v=L[(u+((y-N)%2?1:-1)+L.length)%L.length];x=y;y=v;steps++;ck(steps<=2*(E.length+h),'trip terminates')}}
 let nr=0,nc=0;for(let i=0;i<z;i++)for(let j of inner[i]){ck(darts.has(i+','+j),'unseen round trip dart');if(i>=N&&j>=N&&i<j){let a=darts.get(i+','+j),b=darts.get(j+','+i);ck(a!==b,'self crossing');let k=Math.min(a,b)+','+Math.max(a,b);ck(!cross.has(k),'double essential crossing');cross.set(k,1);nc++}nr++}
 let d=leastDimFast(N,Array(N).fill(1).fill(0,0,m),reach),dim=E.length+h-2*h;ck(dim===V.length-I.length-J.length+N&&d.dim===dim,'cell dimension');
 return{m,n,P:I.length,Q:J.length,V:h,dim,price:rectCover(G,false).keep.size,tripDarts:nr,tripCrossings:nc}
}
function maxFormula(m,n,dim=false){
 let M=m-1,N=n-1,best=-1,params=null;for(let z=0;z<=2*Math.min(M,N);z++){let x=Math.floor(z/2),y=z-x,d=Math.max(0,z-M),e=Math.max(0,z-N),v=(x+1)*(y+1)-(d*(d+1)+e*(e+1))/2;let val=dim?v-z-2+m+n:v;if(val>best){best=val;params={x,y,z,d,e,V:v}}}return {best,params}
}
function exactDimensionControl(){
 let rows=[],counts={small:0,random:0,extremal:0,tripDarts:0,tripCrossings:0,V:0,dim:0};
 function check(A,mode){let x=fullConceptCheck(A);counts[mode]++;for(let k of ['tripDarts','tripCrossings','V','dim'])counts[k]+=x[k];return x}
 for(let m=1;m<=4;m++)for(let n=1;n<=4;n++){let v=-1,d=-1,p=-1;for(let mask=1;mask<1<<(m*n);mask++){let A=Array.from({length:m},(_,i)=>Array.from({length:n},(_,j)=>mask>>(i*n+j)&1));if(!stairRect(A))continue;let x=check(A,'small');v=Math.max(v,x.V);d=Math.max(d,x.dim);p=Math.max(p,x.price)}ck(v===maxFormula(m,n).best&&d===maxFormula(m,n,true).best,'exhaustive extremum');rows.push({m,n,maxV:v,maxDim:d,maxPrice:p})}
 let seed=841297,R=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0};for(let z=0;z<500;z++){let m=5+R()%15,n=5+R()%15,L=Array.from({length:m},()=>R()%n).sort((a,b)=>a-b),U=Array.from({length:m},()=>R()%n).sort((a,b)=>a-b),A=Array.from({length:m},(_,i)=>Array.from({length:n},(_,j)=>+(Math.min(L[i],U[i])<=j&&j<=Math.max(L[i],U[i]))));let J=Array.from({length:n},(_,j)=>j).filter(j=>A.some(Z=>Z[j]));A=A.map(Z=>J.map(j=>Z[j]));let x=check(A,'random');ck(x.V<=maxFormula(x.m,x.n).best&&x.dim<=maxFormula(x.m,x.n,true).best)}
 let ext=[];for(let m=1;m<=18;m++)for(let n=1;n<=18;n++)for(let dim of [false,true]){let {best,params:{x,y}}=maxFormula(m,n,dim),M=pathMatrix(m,n,x,y).M;while(M.length<m)M.unshift(M[0].slice());while(M[0].length<n)M.forEach(a=>a.unshift(a[0]));let z=check(M,'extremal');ck((dim?z.dim:z.V)===best,'exact extremal path');if(m===n&&m%3===0&&dim)ext.push(z)}
 return {counts,rows,ext}
}

if(typeof process==='object')console.log(JSON.stringify(exactDimensionControl(),null,2));
