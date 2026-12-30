const crypto=require('crypto')
let H=crypto.createHash('sha256')
for(let r of [1,2,3]){
 let P=[]
 for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)for(let c=-r;c<=r;c++)P.push([a,b,c])
 // Third coordinate is 3C, v=0; distinct-leading condition A differs.
 function nullEdge(x,y){let a=x[0]-y[0],b=x[1]-y[1],c=x[2]-y[2];return a!==0&&a*c===b*b}
 let Adj=P.map((p,i)=>{let m=0n;for(let j=0;j<P.length;j++)if(nullEdge(p,P[j]))m|=1n<<BigInt(j);return m})
 function pop3(m){m&=m-1n; if(!m)return false;m&=m-1n;return m!==0n}
 function sub(x,y){return x.map((v,i)=>v-y[i])}
 function col(u,v){return u[0]*v[1]===u[1]*v[0]&&u[0]*v[2]===u[2]*v[0]&&u[1]*v[2]===u[2]*v[1]}
 let triples=0,positive=0,neighborChecks=0
 for(let i=0;i<P.length;i++)for(let j=0;j<i;j++){
  let M=Adj[i]&Adj[j]
  if(!M||!pop3(M))continue
  for(let k=0;k<j;k++){
   triples++
   let N=M&Adj[k]
   if(!N||!pop3(N))continue
   let U=sub(P[i],P[j])
   if(!col(U,sub(P[k],P[j])))throw Error('noncollinear triple')
   positive++
   for(let z=0;z<P.length;z++)if((N>>BigInt(z))&1n){if(!col(U,sub(P[z],P[j])))throw Error('foreign group');neighborChecks++}
  }
 }
 let d={grid_radius:r,sites:P.length,triples_with_pair_common3:triples,complete_cross_triple_stars:positive,common_neighbor_collinearity:neighborChecks}
 let s=JSON.stringify(d);H.update(s);console.log(s)
}
// Rational sharpness K_{2,m}: use projective homogeneous [A,B,3C,den].
let a=[0n,0n,0n,1n],b=[1n,0n,3n,1n],Y=[]
for(let z=1n;z<=40n;z++){Y.push([3n,3n*z,3n*z*z,z*z+3n])}
function delta(p,q){return p.slice(0,3).map((v,i)=>v*q[3]-q[i]*p[3])}
for(let y of Y)for(let x of [a,b]){
 let [p,q,r]=delta(y,x)
 if(p===0n||p*r!==q*q)throw Error('sharp null');
}
let u=delta(Y[1],Y[0]),v=delta(Y[2],Y[0]);
if(u[0]*v[1]===u[1]*v[0]&&u[0]*v[2]===u[2]*v[0])throw Error('sharp collinear')
console.log(JSON.stringify({sharp_K2m:Y.length,sha256:H.digest('hex')}))
