const Z=BigInt,abs=x=>x<0n?-x:x,sub=(a,b)=>a.map((x,i)=>x-b[i]),neg=a=>a.map(x=>-x),det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
function sumV(a,b){return a.map((x,i)=>x+b[i])}function sc(a,s){return a.map(x=>x*s)}
const L=[[1,5,9,13],[4,5,6,7],[0,5,10,15]],origin=5,S=100000000n;let seed=51791;function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
let checks=0,bank=0,pairWitnesses=0,degenerate=0,results=[];
function ck(x,m){checks++;if(!x)throw Error(m)}
function witness(A,B){let v=[...A,...B.map(neg)],out=null;
 for(let a=0;a<3;a++)for(let b=a+1;b<4;b++)for(let c=b+1;c<5;c++)for(let d=c+1;d<6;d++){
  let ix=[a,b,c,d],V=ix.map(i=>v[i]),w=ix.map((_,j)=>(j%2?-1n:1n)*det(...V.filter((_,i)=>i!==j)));
  if(w.every(x=>x>0n)||w.every(x=>x<0n)){
   if(w[0]<0n)w=w.map(x=>-x);
   let D=V.reduce((s,v,j)=>sumV(s,sc(v,w[j])),[0n,0n,0n]);ck(D.every(x=>!x),"exact positive vector dependence");
   let ray=[0n,0n,0n];for(let j=0;j<4;j++)if(ix[j]<3)ray=sumV(ray,sc(v[ix[j]],w[j]));ck(ray.some(x=>x!==0n),"nonzero common ray");
   return {ix,w:w.map(String),ray:ray.map(String)}
  }
 }
 return out
}
for(let trial=0;trial<200;trial++){
 let F=Array.from({length:16},()=>Array.from({length:3},()=>Z(rng()%41)-20n)),P=F.map((q,i)=>[Z(Math.floor(i/4))*S+q[0],Z(i%4)*S+q[1],q[2]]);
 // t0=1: chord endpoints 0 and 2 or 0 and 3; scaled normal chord residual.
 let C=L.map(e=>[F[e[0]][2]+F[e[2]][2]-2n*F[e[1]][2],2n*F[e[0]][2]+F[e[3]][2]-3n*F[e[1]][2]]);
 if(C.some(v=>v.every(x=>!x))){degenerate++;continue}
 let V=L.map(e=>[e[0],e[2],e[3]].map(i=>sub(P[i],P[origin])));if(V.some(v=>!det(...v))){degenerate++;continue}
 let bad=[];for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let w=witness(V[i],V[j]);if(w){pairWitnesses++;bad.push({i,j,...w})}}
 ck(bad.length>0,"actual overlapping tetra must occur");
 bank++;if(results.length<3)results.push({F:F.map(v=>v.map(String)),C:C.map(v=>v.map(String)),bad});
}
console.log(JSON.stringify({bank,degenerate,pairWitnesses,checks,results}))
