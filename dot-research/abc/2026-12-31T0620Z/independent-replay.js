'use strict';
const ok=(x,m)=>{if(!x)throw Error(m)};
const bits=x=>{const L=[];for(let i=0;x;i++,x>>>=1)if(x&1)L.push(i);return L;};
function allRows(){
 const out=[];function rec(Q,L){if(Q.every((a,i)=>Q.slice(i+1).every(b=>bits(a).every(u=>bits(b).every(v=>u>=v||(a&1<<v)&&(b&1<<u))))))out.push(Q);
  for(let i=0;i<L.length;i++)rec(Q.concat(L[i]),L.slice(0,i).concat(L.slice(i+1)));
 }rec([],Array.from({length:7},(_,i)=>i+1));return out;
}
function crossing(e,f,n){let[a,b]=e,[c,d]=f;if(a===c||a===d||b===c||b===d)return false;let h=(x)=>(x-a+n)%n;return (h(c)<h(b))!==(h(d)<h(b));}
function stock(A,B,C,km){
 const n=3+A.length+B.length+C.length,K=[0,1+A.length,2+A.length+B.length],H=Array.from({length:n},()=>new Uint8Array(n)),E=[];
 function add(a,b){H[a][b]=H[b][a]=1;E.push([a,b]);}
 for(let i=0,k=0;i<3;i++)for(let j=i+1;j<3;j++,k++)if(km>>k&1)add(K[i],K[j]);
 for(let i=0;i<3;i++)for(let j=0,U=[A,B,C][i];j<U.length;j++)for(let k=0;k<3;k++)if(U[j]>>k&1)add(K[i]+1+j,K[(i+1+k)%3]);return{n,H,E};
}
function local({n,H,E}){for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(crossing(E[i],E[j],n)){
 let[a,b]=E[i],[c,d]=E[j];if(!(H[a][c]&&H[b][d])&&!(H[a][d]&&H[b][c]))return false;
 }return true;}
const comb=(n,k)=>{let L=[];function go(A,i){if(A.length===k){L.push(A);return;}for(let j=i;j<=n-k+A.length;j++)go(A.concat(j),j+1);}go([],0);return L;};

const cache=new Map;
function forbid({n,H}){
 if(!cache.has(n)){
  const F=[],G=[];for(let V of comb(n,5))for(let r=0;r<5;r++)for(let d of[1,-1])F.push(Array.from({length:5},(_,j)=>V[(r+d*j+10)%5]));
  for(let V of comb(n,6))for(let j of[0,1])G.push([...V.filter((_,i)=>i%2===j),...V.filter((_,i)=>i%2!==j)]);
  cache.set(n,[F,G]);
 }
 const[F,G]=cache.get(n);
 for(let[a,s,b,c,e]of F)if(H[a][b]&&H[s][c]&&H[s][e]&&!H[a][c]&&!H[b][e])return 5;
 for(let[a,b,c,x,y,z]of G)if(!H[a][b]&&!H[a][c]&&!H[b][c]&&H[a][x]&&H[a][y]&&H[a][z]&&H[b][x]&&H[b][y]&&H[b][z]&&H[c][x]&&H[c][y]&&H[c][z]&&(H[x][y]||H[x][z]||H[y][z]))return 6;
 return 0;
}
function collapse({n,H,E}){
 for(let i=0;i<n;i++){let j=(i+1)%n,yes=true;for(let v=0;v<n;v++)if(v!==i&&v!==j&&H[i][v]!==H[j][v]){yes=false;break;}if(yes)return H[i][j]?1:2;}
 const L=E.map(e=>new Set(e));function merge(A,B){if([...A].filter(x=>B.has(x)).length>=3)return true;let AA=[...A],BB=[...B];for(let i=0;i<AA.length;i++)for(let j=i+1;j<AA.length;j++)for(let k=0;k<BB.length;k++)for(let l=k+1;l<BB.length;l++)if(crossing([AA[i],AA[j]],[BB[k],BB[l]],n))return true;return false;}
 while(true){let p=null;outer:for(let i=0;i<L.length;i++)for(let j=0;j<i;j++)if(merge(L[i],L[j])){p=[i,j];break outer;}
  if(!p)return 3;let[i,j]=p,B=new Set([...L[i],...L[j]]);if(B.size===n)return 0;L.splice(i,1);L.splice(j,1);L.push(B);
 }
}
function run(){
 const R=allRows(),S={chains:R.length,lengths:{},triples:0,localBipartiteTriples:0,stocks:0,localPass:0,forbid5:0,forbid6:0,pass:0,byN:{},bad:[]};
 for(let L of R)S.lengths[L.length]=(S.lengths[L.length]||0)+1;
 for(let A of R)for(let B of R)for(let C of R){S.triples++;let X=stock(A,B,C,0);if(!local(X))continue;S.localBipartiteTriples++;
  for(let km=0;km<8;km++){const G=km?stock(A,B,C,km):X;S.stocks++;if(!local(G))continue;S.localPass++;
   const f=forbid(G);if(f){S['forbid'+f]++;continue;}S.pass++;
   let T=S.byN[G.n]||(S.byN[G.n]={pass:0,trueTwin:0,falseTwin:0,properClusters:0,irreducible:0});T.pass++;
   if(G.n<=9)continue;let x=collapse(G);if(x===1)T.trueTwin++;else if(x===2)T.falseTwin++;else if(x===3)T.properClusters++;else{T.irreducible++;S.bad.push({A,B,C,km});}
  }}
 return S;
}
console.log(JSON.stringify(run()));
