"use strict";const ck=(b,s)=>{if(!b)throw Error(s||"assert")};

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

const rectTypeMemo=new Map;
function coverTypes(types){
 let mask=0;for(let a of types)if(a)mask|=1<<(a-1);if(rectTypeMemo.has(mask))return rectTypeMemo.get(mask);
 let all=Array.from({length:7},(_,i)=>i+1).filter(v=>mask>>(v-1)&1),best=4;
 for(let p=0;p<128;p++){let c=p.toString(2).replace(/0/g,'').length;if(c>=best)continue;let good=true;for(let t of all){let u=0;for(let s=1;s<=7;s++)if((p>>(s-1)&1)&&(s&t)===s)u|=s;if(u!==t){good=false;break}}if(good)best=c}
 rectTypeMemo.set(mask,best);return best
}
function independentRank3(kind,H){
 let n=kind.length,A=Array.from({length:n},(_,i)=>i).filter(i=>!kind[i]),k=A.length,T=Array.from({length:n},()=>Array(n+1).fill(0));
 for(let i=0;i<n;i++){T[i][n]=k;for(let l=1;l<n;l++){let S=new Set(Array.from({length:l},(_,j)=>(i+j)%n)),q=[];for(let b of S)if(kind[b])q.push(A.reduce((s,a,j)=>s|((!S.has(a)&&H[a][b]?1:0)<<j),0));T[i][l]=A.filter(a=>S.has(a)).length+coverTypes(q)}}
 let f=Array(n);for(let i=0;i<n;i++){let j=0;while(j<n&&T[i][j+1]-T[(i+1)%n][j]===1)j++;f[i]=i+j}
 let inv=0;for(let i=0;i<n;i++)for(let j=i+1;j<=i+n;j++)inv+=+(f[i]>f[j%n]+(j>=n?n:0));return{f,dim:k*(n-k)-inv,T}
}
function directGapTypes(k,j){
 let order=Array.from({length:k},(_,i)=>(j+1+i)%k),R=[[]],K=(1<<k)-1;
 function visit(P,seen){if(P.length){let S=P.reduce((s,v)=>s|v,0),A=order.filter(v=>S>>v&1),prevL=-1,prevR=-1,ok=true;for(let b of P){let L=A.findIndex(a=>b>>a&1),U=A.findLastIndex(a=>b>>a&1);if(L<prevL||U<prevR||A.slice(L,U+1).some(a=>!(b>>a&1))){ok=false;break}prevL=L;prevR=U}if(ok)R.push(P.slice().reverse())}
  if(P.length>=2*k-1)return;for(let b=1;b<=K;b++)if(!(seen>>(b-1)&1))visit(P.concat(b),seen|1<<(b-1))
 }visit([],0);return R
}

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
 let G=Array.from({length:k},(_,j)=>gapTypes(k,j));for(let j=0;j<k;j++){let x=new Set(G[j].map(Z=>Z.join(','))),y=new Set(directGapTypes(k,j).map(Z=>Z.join(',')));ck(x.size===y.size&&[...x].every(v=>y.has(v)),'independent gap generation')}let st={k,gapTypes:G.map(L=>L.length),candidates:0,active:0,feasible:0,byR:{},byN:{},byNR:{},maxGap:-Infinity,best:null};
 function check(T){st.candidates++;let kind=[],A=[],B=[],masks=[];for(let i=0;i<k;i++){A.push(kind.length);kind.push(0);for(let m of T[i]){B.push(kind.length);masks.push(m);kind.push(1)}}
  if(!B.length||masks.reduce((s,t)=>s|t,0)!==(1<<k)-1)return;st.active++;
  let n=kind.length,edges=[],H=Array.from({length:n},()=>Array(n).fill(false));for(let i=0;i<k;i++)for(let j=0;j<B.length;j++)if(masks[j]>>i&1){H[A[i]][B[j]]=H[B[j]][A[i]]=true;edges.push([A[i],B[j]])}
  const cross=(a,b,c,d)=>a!==c&&a!==d&&b!==c&&b!==d&&((Math.min(a,b)<c&&c<Math.max(a,b))!==(Math.min(a,b)<d&&d<Math.max(a,b)));
  for(let i=0;i<edges.length;i++)for(let j=0;j<i;j++){let[a,b]=edges[i],[c,d]=edges[j];if(cross(a,b,c,d)&&(!H[a][d]||!H[c][b]))return}
  st.feasible++;let d=leastDimFast(n,kind,H),dd=independentRank3(kind,H);ck(d.dim===dd.dim&&d.f.every((x,i)=>x===dd.f[i]),'independent exact cover ranks');st.intervalRanks=(st.intervalRanks||0)+n*(n-1);let rho=T.filter(x=>x.length).length,sep=maxFormula(k,n-k,true).best,gap=d.dim-n,v={T,n,rho,dim:d.dim,sep,gap,kind,edges,f:d.f},r=st.byR[rho]||(st.byR[rho]={count:0,maxGap:-Infinity,maxRunDefect:-Infinity,best:null}),b=st.byN[n]||(st.byN[n]={count:0,maxGap:-Infinity,best:null});r.count++;b.count++;let key=n+','+rho,bnr=st.byNR[key]||(st.byNR[key]={count:0,maxGap:-Infinity});bnr.count++;bnr.maxGap=Math.max(bnr.maxGap,gap);if(gap>r.maxGap){r.maxGap=gap;r.best=v}if(gap>b.maxGap){b.maxGap=gap;b.best=v}r.maxRunDefect=Math.max(r.maxRunDefect,d.dim-sep-rho+1);if(gap>st.maxGap){st.maxGap=gap;st.best=v}
 }
 function go(T){if(T.length===k){check(T);return}for(let L of G[T.length])go(T.concat([L]))}go([]);return st;
}

if(typeof process==='object')console.log(JSON.stringify([rankKGapCensus(2),rankKGapCensus(3)],null,2));
