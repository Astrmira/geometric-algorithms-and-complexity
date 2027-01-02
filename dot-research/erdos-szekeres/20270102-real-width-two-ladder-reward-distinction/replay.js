
const assert=(v,m="assert")=>{if(!v)throw Error(m)},check=assert;
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],cross=(a,b)=>a[0]*b[1]-a[1]*b[0],cmpSlope=(a,b)=>cross(a,b)>0n?-1:cross(a,b)<0n?1:0,cmp=cmpSlope;
let rseed=0x7be119;function rand(m){rseed^=rseed<<13;rseed^=rseed>>>17;rseed^=rseed<<5;rseed>>>=0;return rseed%m;}
function binom(a,b){if(a<b||b<0)return 0;let r=1;for(let i=1;i<=b;i++)r=r*(a-i+1)/i;return Math.round(r);}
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


function compute(P,l,h,b,pre=null){
 let n=P.length,{E,S}=pre||events(P,l,h),rr=ranks(P,S).map(q=>q.rank),make=()=>Array.from({length:n},(_,u)=>Array.from({length:n},(_,v)=>u===v?0:-99999));
 let U=make(),D=make(),LM=make(),MC=make(),H=make(),HC=make(),alpha=Array(n).fill(0),beta=alpha.slice(),Lout=alpha.slice(),Hin=alpha.slice();
 function relax(A,i,j){for(let u=0;u<=i;u++)if(A[u][i]>=0)A[u][j]=Math.max(A[u][j],A[u][i]+1);}
 for(let {i,j,s}of E){relax(U,i,j);if(s>0)beta[i]=Math.max(beta[i],beta[j]+1);if(s===2)Hin[j]=1;}
 for(let {i,j,s}of E.slice().reverse()){relax(D,i,j);if(s<2){relax(LM,i,j);alpha[j]=Math.max(alpha[j],alpha[i]+1);}if(s===0)Lout[i]=Math.max(Lout[i],Lout[j]+1);if(s===1)relax(MC,i,j);if(s===2)relax(HC,i,j);}
 let HEs=E.filter(e=>e.s===2).sort((a,b)=>a.i-b.i||a.j-b.j);for(let{i,j}of HEs)relax(H,i,j);assert(String(H)===String(HC));
 let C=0,pairs=[],sources=new Set(),targets=new Set(),K=b+2;
 for(let u=0;u<n;u++)for(let z=u+1;z<n;z++)C=Math.max(C,U[u][z]+D[u][z]);
 for(let u=0;u<n;u++)for(let w=u;w<n;w++)if(H[u][w]>=0){
  let q=-99999;for(let z=w;z<n;z++)if(U[u][z]>=0&&LM[w][z]>=0)q=Math.max(q,U[u][z]+LM[w][z]);
  if(H[u][w]+q===K){pairs.push([u,w,"max"]);sources.add(u);targets.add(w);}
  if(H[u][w]+Math.max(...MC[w])+Lout[u]===b){pairs.push([u,w,"rank"]);sources.add(u);targets.add(w);}
 }
 assert(Math.max(...beta.map((v,j)=>v+Lout[j]))===rr[2]&&Math.max(...alpha.map((v,j)=>v+Hin[j]))===rr[1]);
 return{rr,C,H,U,D,LM,MC,Lout,Hin,alpha,beta,pairs,sources:[...sources],targets:[...targets]};
}

function ladder(m,off=6){let P=[],meta=[],B=8n,L=4*m+off+12;for(let i=0;i<=m;i++){P.push({v:[B**BigInt(4*i),-(B**BigInt(L-4*i-off))],name:"A:"+i});P.push({v:[B**BigInt(4*i+off),-(B**BigInt(L-4*i))],name:"B:"+i});}P.sort((a,b)=>a.v[0]<b.v[0]?-1:1);return{P:P.map(x=>x.v),meta:P.map(x=>x.name),l:[1n,-(B**BigInt(L+10))],h:[1n,0n]};}

function packetOne(m,brute=true){let Q=ladder(m),P=Q.P,ev=events(P,Q.l,Q.h),b=ranks(P,ev.S)[2].rank,D=compute(P,Q.l,Q.h,b,ev),idx=new Map(Q.meta.map((s,i)=>[s,i])),I=(s,i)=>idx.get(s+":"+i),n=P.length;
 assert(String(D.rr)===String([2,2,m+1,0,1,1])&&D.C===m+3&&b===m+1);
 for(let a of ["A","B"])for(let c of ["A","B"])for(let i=0;i<=m;i++)for(let j=0;j<=m;j++){let expected=i===j&&a===c?0:a===c&&i<j?j-i:a!==c&&j>=i+2?j-i-1:-99999;assert(D.H[I(a,i)][I(c,j)]===expected);}
 let truePairs=D.pairs.map(([u,v,k])=>[Q.meta[u],Q.meta[v],k,D.H[u][v]]);assert(truePairs.length===2&&truePairs.every(([u,v])=>u==="A:0"&&v==="A:"+m));
 let family=[],pairs=[],pathgen=(u,w)=>{let out=[],h=D.H[u][w];function rec(V){let v=V.at(-1);if(v===w){assert(V.length===h+1);out.push(V.slice());return;}for(let q=v+1;q<=w;q++)if(D.H[v][q]===1&&D.H[q][w]>=0&&V.length+D.H[q][w]===h)rec(V.concat(q));}rec([u]);return out;};
 for(let u=0;u<n;u++)for(let w=u;w<n;w++)if(D.H[u][w]>=m-1){let W=pathgen(u,w);pairs.push([Q.meta[u],Q.meta[w],D.H[u][w],W.length]);family.push(...W);}
 assert(pairs.length===8&&family.length===6+2*(m-1));
 function hit(C){let S=new Set(C);return family.every(P=>P.some(v=>S.has(v)));}
 function convex(C){let S=new Set(C);return C.every(p=>C.every(q=>D.H[p][q]<1||Q.meta.every((_,v)=>D.H[p][v]<1||D.H[v][q]<1||S.has(v))));}
 let un=[I("A",1),I("A",3),I("B",2)],co=[I("A",1),I("A",2),I("B",1),I("B",2)];assert(hit(un)&&!convex(un)&&hit(co)&&convex(co));
 let counts=[];if(brute){for(let k=0;k<=4;k++){let hitCount=0,convexCount=0,tries=0;function rec(at,C){if(C.length===k){tries++;if(hit(C)){hitCount++;if(convex(C))convexCount++;}return;}for(let i=at;i<=n-(k-C.length);i++)rec(i+1,C.concat(i));}rec(0,[]);counts.push({k,tries,hitCount,convexCount});}
 assert(counts.slice(0,3).every(x=>!x.hitCount)&&counts[3].hitCount>0&&counts[3].convexCount===0&&counts[4].convexCount>0);}
 let actualCut=I("A",Math.floor(m/2)),R=compute(P.filter((_,i)=>i!==actualCut),Q.l,Q.h,b-1);assert(R.rr[2]===b-1&&R.C<=b+1);
 return{m,n,b,ranks:D.rr,polygon:D.C,truePairs,pairs,pathCount:family.length,arbitrary:un.map(v=>Q.meta[v]),convex:co.map(v=>Q.meta[v]),counts,actualCut:Q.meta[actualCut],after:[R.rr[2],R.C]};}
function packet(mode){let N=mode==="small"?[4,5,8,16]:[4,5,6,8,10,12,16,24,40];return{mode,out:N.map(m=>packetOne(m,m<=12))};}
if(typeof module!=="undefined"&&require.main===module){console.log(JSON.stringify(packet(process.argv[2]||"default")));}
