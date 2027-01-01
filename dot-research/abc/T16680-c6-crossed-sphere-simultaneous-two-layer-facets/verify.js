"use strict";
const fs=require("fs"),assert=require("assert");
const actual=JSON.parse(fs.readFileSync(process.argv[2],"utf8")),expected=JSON.parse(fs.readFileSync(process.argv[3],"utf8"));
function dot(x,y){return x.reduce((s,a,i)=>s+a*y[i],0n)}
function abs(x){return x<0n?-x:x}
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function rank4(A){ // exact independently implemented rational elimination by cross multiplication
 let B=A.map(row=>row.slice()),r=0;
 for(let j=0;j<B[0].length;j++){let k=B.findIndex((row,i)=>i>=r&&row[j]!==0n);if(k<0)continue;[B[r],B[k]]=[B[k],B[r]];
  for(let i=r+1;i<B.length;i++){let t=B[i][j],p=B[r][j];if(!t)continue;B[i]=B[i].map((z,l)=>p*z-t*B[r][l]);let g=B[i].reduce(gcd,0n);if(g)B[i]=B[i].map(z=>z/g)}
  r++;if(r===B.length)break;
 }return r===4;
}
assert.strictEqual(actual.length,expected.length);let sums={banks:0,vertices:0,facets:0,strict:0};
for(let b of actual){
 const {m,k,N,coordinates,facets,markedIndependent,...rest}=b;let s={m,k,N,...rest};assert.deepStrictEqual(s,expected[sums.banks]);
 let H=coordinates.map(r=>r.map(BigInt));assert(H.length===N&&new Set(coordinates.map(r=>r.join(","))).size===N);
 H.forEach(p=>assert(p.length===5&&p[0]>0n&&p.reduce(gcd,0n)===1n&&p[0]**2n===dot(p.slice(1),p.slice(1))));
 let want=new Set();for(let a=0;a<m;a++)for(let x=0;x<k;x++)for(let y=x+1;y<k;y++){let p=4*(a*k+x),q=4*(a*k+y);want.add("R:"+[p,p+1,q,q+1].join(","))}
 for(let b=0;b<k;b++)for(let x=0;x<m;x++)for(let y=x+1;y<m;y++){let p=4*(x*k+b),q=4*(y*k+b);want.add("C:"+[p+2,p+3,q+2,q+3].join(","))}
 let I=new Set(markedIndependent);assert(I.size===2*m*k+m+k);
 for(let f of facets){assert(want.delete(f.typ+":"+f.I.join(",")));let c=f.c.map(BigInt);assert(c.reduce(gcd,0n)===1n);assert(rank4(f.I.map(i=>H[i])));assert(!f.I.every(i=>I.has(i)));
  for(let i=0;i<N;i++){let p=dot(c,H[i]);if(f.I.includes(i)){assert(p===0n)}else{assert(p>0n);sums.strict++}}
 }assert(want.size===0);sums.banks++;sums.vertices+=N;sums.facets+=facets.length;
}
console.log("CROSSED TWO-LAYER EXACT MATCH",JSON.stringify(sums));