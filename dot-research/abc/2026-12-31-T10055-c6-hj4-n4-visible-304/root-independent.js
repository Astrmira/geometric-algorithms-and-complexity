const fs=require("fs");
const P=JSON.parse(fs.readFileSync("coordinates.json","utf8")).map(p=>p.map(BigInt));
const L=JSON.parse(fs.readFileSync("generated-meta.json","utf8")).lines.map(x=>x.e);
function assert(t,s){if(!t)throw Error(s)}
assert(P.length===256 && new Set(P.map(p=>p.join(","))).size===256,"distinct");
const expected=new Set();for(let mask=1;mask<16;mask++){let fixed=[0,1,2,3].filter(i=>!(mask&(1<<i)));for(let k=0;k<4**fixed.length;k++){let z=[];for(let a=0;a<4;a++){let t=[a,a,a,a];fixed.forEach((j,i)=>t[j]=(k>>(2*i))&3);z.push(t[0]*64+t[1]*16+t[2]*4+t[3])}expected.add(z.sort((a,b)=>a-b).join(","))}}
assert(expected.size===369 && L.length===304 && new Set(L.map(l=>[...l].sort((a,b)=>a-b).join(","))).size===304 && L.every(l=>expected.has([...l].sort((a,b)=>a-b).join(","))),"named lines");
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a};const prim=a=>{let g=gcd(gcd(a[0],a[1]),a[2]);return g?a.map(x=>x/g):a};
for(const l of L){let [a,b,c]=l.slice(1).map(i=>sub(P[i],P[l[0]]));assert(dot(a,cross(b,c))!==0n,"volume")}
let dis=0,share=0,axes=0,constructed=0,tests=0;
for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){
 let A=L[i],B=L[j],C=A.filter(v=>B.includes(v));assert(C.length<=1,"shared labels");
 let R=[];if(C.length===0){dis++;for(let a of A)for(let b of B)R.push(prim(sub(P[a],P[b])))}else{share++;let v=C[0];for(let a of A)if(a!==v)R.push(prim(sub(P[a],P[v])));for(let b of B)if(b!==v)R.push(prim(sub(P[v],P[b])))}
 let ok=false;for(let k=0;k<3;k++)if(R.every(r=>r[k]>0n)||R.every(r=>r[k]<0n)){ok=true;axes++;break}
 if(ok)continue;
 let n=[0n,0n,0n];for(let x=0;x<R.length;x++)for(let y=x+1;y<R.length;y++){
  let z=cross(R[x],R[y]);if(z[0]===0n&&z[1]===0n&&z[2]===0n)continue;
  let sign=0,good=true;for(const r of R){let q=dot(z,r);tests++;let s=q>0n?1:q<0n?-1:0;if(s&&sign&&s!==sign){good=false;break}if(s)sign=s}
  if(good&&sign){z=prim(z);if(sign<0)z=z.map(v=>-v);n=[n[0]+z[0],n[1]+z[1],n[2]+z[2]];if(R.every(r=>dot(n,r)>0n)){ok=true;break}}
  if(ok)break;
 }
 assert(ok||R.every(r=>dot(n,r)>0n),"pair "+i+","+j);constructed++;
}
assert(dis===43644&&share===2412,"counts");
console.log(JSON.stringify({points:P.length,namedLines:L.length,allPossible:369,strictPairs:dis+share,disjoint:dis,shared:share,axisCertificates:axes,reconstructed:constructed,exactDotTests:tests}));