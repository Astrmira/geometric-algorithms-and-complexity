"use strict";const ck=(b,s)=>{if(!b)throw Error(s||"assert")};

function gapTypes(k,j){
 let src=Array.from({length:k},(_,i)=>(j+1+i)%k),out=[[]];
 for(let mask=1;mask<1<<k;mask++){let L=src.filter(a=>mask>>a&1),r=L.length;
  function rec(P,l,u,cover){if(cover===((1<<r)-1)){out.push(P.map(([a,b])=>L.slice(a,b+1).reduce((s,x)=>s|1<<x,0)).reverse())}
   for(let a=l;a<r;a++)for(let b=Math.max(a,u);b<r;b++){if(a===l&&b===u)continue;let c=cover|(((1<<(b-a+1))-1)<<a);rec(P.concat([[a,b]]),a,b,c)}
  }
  for(let b=0;b<r;b++)rec([[0,b]],0,b,(1<<(b+1))-1)
 }let seen=new Set(out.map(x=>x.join(',')));ck(seen.size===out.length,'unique single gap sequences');return out;
}
function rankKGapCensus(k){
 let G=Array.from({length:k},(_,j)=>gapTypes(k,j)),st={k,gapTypes:G.map(L=>L.length),candidates:0,active:0,feasible:0,byR:{},byN:{},maxGap:-Infinity,best:null};
 function check(T){st.candidates++;let kind=[],A=[],B=[],masks=[];for(let i=0;i<k;i++){A.push(kind.length);kind.push(0);for(let m of T[i]){B.push(kind.length);masks.push(m);kind.push(1)}}
  if(!B.length||masks.reduce((s,t)=>s|t,0)!==(1<<k)-1)return;st.active++;
  let n=kind.length,edges=[],H=Array.from({length:n},()=>Array(n).fill(false));for(let i=0;i<k;i++)for(let j=0;j<B.length;j++)if(masks[j]>>i&1){H[A[i]][B[j]]=H[B[j]][A[i]]=true;edges.push([A[i],B[j]])}
  const cross=(a,b,c,d)=>a!==c&&a!==d&&b!==c&&b!==d&&((Math.min(a,b)<c&&c<Math.max(a,b))!==(Math.min(a,b)<d&&d<Math.max(a,b)));
  for(let i=0;i<edges.length;i++)for(let j=0;j<i;j++){let[a,b]=edges[i],[c,d]=edges[j];if(cross(a,b,c,d)&&(!H[a][d]||!H[c][b]))return}
  st.feasible++;let d=leastDimFast(n,kind,H),rho=T.filter(x=>x.length).length,sep=maxFormula(k,n-k,true).best,gap=d.dim-n,v={T,n,rho,dim:d.dim,sep,gap,kind,edges,f:d.f},r=st.byR[rho]||(st.byR[rho]={count:0,maxGap:-Infinity,maxRunDefect:-Infinity,best:null}),b=st.byN[n]||(st.byN[n]={count:0,maxGap:-Infinity,best:null});r.count++;b.count++;if(gap>r.maxGap){r.maxGap=gap;r.best=v}if(gap>b.maxGap){b.maxGap=gap;b.best=v}r.maxRunDefect=Math.max(r.maxRunDefect,d.dim-sep-rho+1);if(gap>st.maxGap){st.maxGap=gap;st.best=v}
 }
 function go(T){if(T.length===k){check(T);return}for(let L of G[T.length])go(T.concat([L]))}go([]);return st;
}

function gapPairCompat(k,G){
 const cross=(a,b,c,d)=>a!==c&&a!==d&&b!==c&&b!==d&&((Math.min(a,b)<c&&c<Math.max(a,b))!==(Math.min(a,b)<d&&d<Math.max(a,b)));
 let C=Array.from({length:k},()=>Array(k).fill(null)),counts=[];
 for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){
   let compat=Array.from({length:1<<k},()=>Array(1<<k).fill(true));
   for(let x=1;x<1<<k;x++)for(let y=1;y<1<<k;y++)for(let a=0;a<k;a++)if(x>>a&1)for(let b=0;b<k;b++)if(y>>b&1&&cross(2*a,2*i+1,2*b,2*j+1)&&(!(x>>b&1)||!(y>>a&1)))compat[x][y]=false;
   let L=G[i].map(X=>G[j].map((Y,z)=>X.every(x=>Y.every(y=>compat[x][y]))?z:-1).filter(z=>z>=0));counts.push({i,j,pairs:L.reduce((s,M)=>s+M.length,0)});
   C[i][j]=L.map(M=>M.reduce((s,v)=>s|(1n<<BigInt(v)),0n))
 }
 return{C,counts}
}
function rankFourCount(){
 const k=4,G=Array.from({length:k},(_,i)=>gapTypes(k,i)),{C,counts}=gapPairCompat(k,G),full=(1n<<BigInt(G[0].length))-1n;let countsR=Array(5).fill(0),L=G[0].length,vis=[0,0,0,0,0],active=0,byMask={};
 let sourceUnion=G.map(L=>L.map(X=>X.reduce((s,m)=>s|m,0))),sz=G.map(L=>L.map(X=>X.length));
 function bits(v,fn){let i=0;while(v){let w=Number(v&0xffffffffn)>>>0;while(w){let b=31-Math.clz32(w&-w);fn(i+b);w=(w&(w-1))>>>0}v>>=32n;i+=32}}
 function rec(ch,dom,M,r,N){let i=ch.length;vis[i]++;if(i===k){countsR[r]++;if(M==15){active++;byMask[N+','+r]=(byMask[N+','+r]||0)+1}return}
  bits(dom[i],p=>{let D=dom.slice();for(let j=i+1;j<k;j++){D[j]&=C[i][j][p];if(!D[j])return}rec(ch.concat(p),D,M|sourceUnion[i][p],r+ +(sz[i][p]>0),N+sz[i][p])})
 }rec([],Array(k).fill(full),0,0,4);return{counts,countsR,vis,active,byMask}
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
function maxFormula(m,n,dim=false){
 let M=m-1,N=n-1,best=-1,params=null;for(let z=0;z<=2*Math.min(M,N);z++){let x=Math.floor(z/2),y=z-x,d=Math.max(0,z-M),e=Math.max(0,z-N),v=(x+1)*(y+1)-(d*(d+1)+e*(e+1))/2;let val=dim?v-z-2+m+n:v;if(val>best){best=val;params={x,y,z,d,e,V:v}}}return {best,params}
}

function precomputeFour(){
 let M=1<<15,D=new Uint8Array(M).fill(4),pop=new Uint8Array(M);for(let s=1;s<M;s++)pop[s]=pop[s&(s-1)]+1;
 for(let R=0;R<M;R++){let c=pop[R];if(c>4)continue;let good=0;for(let T=1;T<16;T++){let union=0;for(let s=T;s;s=(s-1)&T)if(R>>(s-1)&1)union|=s;if(union===T)good|=1<<(T-1)}D[good]=Math.min(D[good],c)}
 for(let i=0;i<15;i++)for(let s=0;s<M;s++)if(!(s>>i&1))D[s]=Math.min(D[s],D[s|(1<<i)]);
 let P=new Uint16Array(16*M);for(let a=0;a<16;a++)for(let s=1;s<M;s++){let l=s&-s,t=32-Math.clz32(l),v=t&a;P[a*M+s]=P[a*M+(s^l)]|(v?1<<(v-1):0)}
 return{D,P,M}
}
function dimFour(masks,pre,full=false){
 let n=masks.length,{D,P,M}=pre,T=new Uint8Array(n*(n+1)),f=new Int8Array(n),inv=0;
 for(let i=0;i<n;i++){let a=15,s=0,k=0;for(let l=1;l<=n;l++){let p=masks[(i+l-1)%n];if(p<0){a&=~(-p);k++}else s|=1<<(p-1);T[i*(n+1)+l]=k+D[P[a*M+s]]}}
 for(let i=0;i<n;i++){let l=0;while(l<n&&T[i*(n+1)+l+1]-T[((i+1)%n)*(n+1)+l]===1)l++;f[i]=i+l}
 for(let i=0;i<n;i++)for(let j=i+1;j<=i+n;j++)inv+=+(f[i]>f[j%n]+(j>=n?n:0));return full?{dim:4*(n-4)-inv,f:[...f],T}:4*(n-4)-inv
}
function rankFourDimensions(){
 const k=4,G=Array.from({length:k},(_,i)=>gapTypes(k,i));
 for(let j=0;j<4;j++){let order=Array.from({length:4},(_,i)=>(j+1+i)%4),S=new Set(['']);for(let mask=1;mask<16;mask++){let A=order.filter(a=>mask>>a&1),L=[];for(let a=0;a<A.length;a++)for(let b=a;b<A.length;b++)L.push({a,b,m:A.slice(a,b+1).reduce((s,x)=>s|1<<x,0)});for(let q=1;q<1<<L.length;q++){let P=L.filter((_,z)=>q>>z&1);if(P.some((v,z)=>z&&P[z-1].b>v.b))continue;if(P.reduce((s,v)=>s|v.m,0)!==mask)continue;S.add(P.slice().reverse().map(v=>v.m).join(','))}}ck(S.size===420&&G[j].every(X=>S.has(X.join(','))),'indep gap interval subsets')}
 const {C,counts}=gapPairCompat(k,G),full=(1n<<BigInt(G[0].length))-1n;let vis=[0,0,0,0,0],active=0,canonical=0,rankChecks=0,intervalChecks=0,byNR={},maxRunDefect=-Infinity,runExample=null,pre=precomputeFour();
 let sourceUnion=G.map(L=>L.map(X=>X.reduce((s,m)=>s|m,0))),sz=G.map(L=>L.map(X=>X.length)),map0=new Map(G[0].map((X,i)=>[X.join(','),i])),norm=G.map((L,j)=>L.map(X=>{let t=X.map(m=>((m>>j)|(m<<(4-j)))&15),v=map0.get(t.join(','));ck(v!==undefined,'normalized gap code');return v}));
 function bits(v,fn){let i=0;while(v){let w=Number(v&0xffffffffn)>>>0;while(w){let b=31-Math.clz32(w&-w);fn(i+b);w=(w&(w-1))>>>0}v>>=32n;i+=32}}
 function isCanon(A){for(let j=1;j<4;j++)for(let i=0;i<4;i++){if(A[i]<A[(i+j)%4])break;if(A[i]>A[(i+j)%4])return false}return true}
 function rec(ch,dom,M,r,N){let i=ch.length;vis[i]++;if(i===k){if(M!==15)return;active++;let codes=ch.map((p,j)=>norm[j][p]);if(!isCanon(codes))return;canonical++;
   let types=ch.map((p,j)=>G[j][p]),masks=types.flatMap((X,j)=>[-(1<<j),...X]),d=dimFour(masks,pre),sep=maxFormula(4,N-4,true).best,def=d-sep-r+1,key=N+','+r,Z=byNR[key]||(byNR[key]={count:0,maxGap:-Infinity,maxDef:-Infinity,best:null});Z.count++;if(d-N>Z.maxGap){Z.maxGap=d-N;Z.best={types,dim:d,n:N,rho:r,sep}}Z.maxDef=Math.max(Z.maxDef,def);if(def>maxRunDefect){maxRunDefect=def;runExample={types,dim:d,n:N,rho:r,sep}}
   if(canonical%2000===1||def>0){let kind=masks.map(v=>+(v>0)),A=masks.map((v,i)=>v<0?i:-1).filter(v=>v>=0),H=Array.from({length:N},()=>Array(N).fill(false));for(let j=0;j<N;j++)if(masks[j]>0)for(let a=0;a<4;a++)if(masks[j]>>a&1)H[A[a]][j]=H[j][A[a]]=true;let q=leastDimFast(N,kind,H),p=dimFour(masks,pre,true);ck(q.dim===p.dim&&q.f.every((v,i)=>v===p.f[i]),'independent k4 cover DP');rankChecks++;for(let i=0;i<N;i++)for(let l=1;l<N;l++){let rows=[],cols=[],base=0;for(let j=l;j<N;j++){let v=(i+j)%N;if(!kind[v])rows.push(v)}for(let j=l-1;j>=0;j--){let v=(i+j)%N;if(kind[v])cols.push(v);else base++}let want=base+fastBC(rows.map(a=>cols.map(b=>+H[a][b])));ck(want===p.T[i*(N+1)+l],'all rank comparison');intervalChecks++}}
   return}
  bits(dom[i],p=>{let D=dom.slice();for(let j=i+1;j<k;j++){D[j]&=C[i][j][p];if(!D[j])return}rec(ch.concat(p),D,M|sourceUnion[i][p],r+ +(sz[i][p]>0),N+sz[i][p])})
 }rec([],Array(k).fill(full),0,0,4);return{counts,vis,active,canonical,rankChecks,intervalChecks,maxRunDefect,runExample,byNR}
}

if(typeof process==='object')console.log(JSON.stringify(rankFourDimensions(),null,2));
