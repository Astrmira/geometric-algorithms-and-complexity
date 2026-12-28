'use strict';
// Pure binary-view grouped-rank acquisition check with all single views rank <=2.
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function rank(A){const R=A.map(v=>v.map(BigInt));let k=0;for(let j=0;j<R[0].length&&k<R.length;j++){const i=R.findIndex((v,t)=>t>=k&&v[j]);if(i<0)continue;[R[i],R[k]]=[R[k],R[i]];for(let h=k+1;h<R.length;h++){if(!R[h][j])continue;const a=R[h][j],b=R[k][j];R[h]=R[h].map((v,t)=>b*v-a*R[k][t]);let g=0n;for(const v of R[h])g=gcd(g,v);if(g>1n)R[h]=R[h].map(v=>v/g)}k++}return k}
const pattern=(x,S)=>S.map(i=>x>>i&1).join(',');
function test(r,p){
 const n=2*r-1,V=Array.from({length:n},(_,i)=>i),weights=V.map(i=>Array.from({length:r},(_,z)=>[BigInt(z+i+1+p),BigInt(2*r+2*i+3+p-z)]));
 const bank=[];for(let x=0;x<1<<n;x++){let w=0n;for(let z=0;z<r;z++)w+=BigInt(z+1)*V.reduce((s,i)=>s*weights[i][z][x>>i&1],1n);bank.push({x,w})}
 let calls=0;
 function cut(S,T){const a=[...new Set(bank.map(z=>pattern(z.x,S)))],b=[...new Set(bank.map(z=>pattern(z.x,T)))],I=new Map(a.map((k,i)=>[k,i])),J=new Map(b.map((k,i)=>[k,i])),M=Array.from({length:a.length},()=>Array(b.length).fill(0n));for(const z of bank)M[I.get(pattern(z.x,S))][J.get(pattern(z.x,T))]+=z.w;calls++;return rank(M)}
 const S=[],T=[];let q=cut(S,V),first=[q],second=[];
 while(true){let b=-1,m=q;for(const i of V.filter(i=>!S.includes(i))){const U=[...S,i],v=cut(U,V.filter(i=>!U.includes(i)));if(v>m){m=v;b=i}}if(b<0)break;S.push(b);q=m;first.push(q)}
 if(q!==r||S.length>r-1)throw Error('first recovery');q=cut(T,S);second.push(q);
 while(q<r){let b=-1,m=q;for(const i of V.filter(i=>!S.includes(i)&&!T.includes(i))){const v=cut([...T,i],S);if(v>m){m=v;b=i}}if(b<0)throw Error('second recovery');T.push(b);q=m;second.push(q)}
 if(T.length>r-1||!V.some(i=>!S.includes(i)&&!T.includes(i)))throw Error('third good block missing');
 return{r,n,terms:bank.length,first,second,calls};
}
function run(){return[2,3,4].flatMap(r=>[0,1].map(p=>test(r,p)))}
if(typeof module!=='undefined')module.exports={run};
if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
