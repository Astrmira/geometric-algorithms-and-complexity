'use strict';
// Pure full-rank positive Markov quartet flattening and cherry reconstruction.
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function rank(A){const R=A.map(v=>v.slice());let k=0;for(let j=0;j<R[0].length&&k<R.length;j++){const i=R.findIndex((v,t)=>t>=k&&v[j]);if(i<0)continue;[R[i],R[k]]=[R[k],R[i]];for(let h=k+1;h<R.length;h++){if(!R[h][j])continue;const a=R[h][j],b=R[k][j];R[h]=R[h].map((v,t)=>b*v-a*R[k][t]);let g=0n;for(const v of R[h])g=gcd(g,v);if(g>1n)R[h]=R[h].map(v=>v/g)}k++}return k}
function tuples(r,n){let A=[[]];for(let i=0;i<n;i++)A=A.flatMap(x=>Array.from({length:r},(_,j)=>[...x,j]));return A}
const key=x=>x.slice().sort((a,b)=>a-b).join(','),splitKey=(a,b,c,d)=>[key([a,b]),key([c,d])].sort().join('|');
function adjacency(E){const A=new Map;for(const[i,j]of E){if(!A.has(i))A.set(i,[]);if(!A.has(j))A.set(j,[]);A.get(i).push(j);A.get(j).push(i)}return A}
function split(E,a,b,c,d){const A=adjacency(E);function dist(x,y){const Q=[[x,-1,0]];for(let t=0;t<Q.length;t++){const [u,p,k]=Q[t];if(u===y)return k;for(const v of A.get(u))if(v!==p)Q.push([v,u,k+1])}throw Error('tree')}
 const L=[[dist(a,b)+dist(c,d),splitKey(a,b,c,d)],[dist(a,c)+dist(b,d),splitKey(a,c,b,d)],[dist(a,d)+dist(b,c),splitKey(a,d,b,c)]].sort((a,b)=>a[0]-b[0]);if(L[0][0]===L[1][0])throw Error('not binary');return L[0][1]}
function reconstruct(V,Q){let next=100;function rec(S){if(S.length===3){const h=next++;return S.map(i=>[i,h])}
 let pair=null;for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){const a=S[i],b=S[j],R=S.filter(x=>x!==a&&x!==b);let ok=true;for(let u=0;u<R.length;u++)for(let v=u+1;v<R.length;v++)if(Q.get(key([a,b,R[u],R[v]]))!==splitKey(a,b,R[u],R[v]))ok=false;if(ok&&!pair)pair=[a,b]}
 if(!pair)throw Error('no cherry');const[a,b]=pair,E=rec(S.filter(x=>x!==b)),z=E.findIndex(e=>e.includes(a)),u=E[z].find(x=>x!==a),h=next++;E.splice(z,1,[a,h],[b,h],[u,h]);return E}return rec(V)}
function test(r,shape){
 const n=6,H=[6,7,8,9],inter=shape===0?[[6,7],[7,8],[8,9]]:[[6,7],[6,8],[6,9]],leafParents=shape===0?[6,6,7,8,9,9]:[7,7,8,8,9,9],E=[...inter,...leafParents.map((h,i)=>[i,h])],bank=[];
 for(const x of tuples(r,n)){let w=0n;for(const z of tuples(r,4)){let p=1n;for(const[i,j]of inter)p*=BigInt(z[i-6]===z[j-6]?3:1);for(let i=0;i<n;i++)p*=BigInt(x[i]===z[leafParents[i]-6]?4:1);w+=p}bank.push({x,w})}
 function flat(a,b,c,d){const M=Array.from({length:r*r},()=>Array(r*r).fill(0n));for(const{x,w}of bank)M[x[a]*r+x[b]][x[c]*r+x[d]]+=w;return rank(M)}
 const Q=new Map,V=Array.from({length:n},(_,i)=>i);let checks=0;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){const M=[[flat(a,b,c,d),splitKey(a,b,c,d)],[flat(a,c,b,d),splitKey(a,c,b,d)],[flat(a,d,b,c),splitKey(a,d,b,c)]].sort((a,b)=>a[0]-b[0]);if(M[0][0]!==r||M[1][0]!==r*r||M[2][0]!==r*r||M[0][1]!==split(E,a,b,c,d))throw Error('quartet rank');Q.set(key([a,b,c,d]),M[0][1]);checks+=3}
 const E2=reconstruct(V,Q);for(const[k,v]of Q){const a=k.split(',').map(Number);if(split(E2,...a)!==v)throw Error('topology mismatch')}
 return{r,shape,terms:bank.length,quartets:Q.size,rankChecks:checks}
}
function run(){return[2,3].flatMap(r=>[0,1].map(s=>test(r,s)))}
if(typeof module!=='undefined')module.exports={run};
if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
