function truncatedKsetAudit(Praw,control){
 const P=Praw.map(p=>p.slice(0,3).map(BigInt)),n=P.length,N=n,V=Array.from({length:n+1},(_,i)=>i),ch=(V,k)=>{let r=[];function f(i,S){if(S.length===k){r.push(S.slice());return}for(let j=i;j<=V.length-(k-S.length);j++){S.push(V[j]);f(j+1,S);S.pop()}}f(0,[]);return r},bit=q=>q.reduce((s,i)=>s|1<<i,0),pc=m=>{let c=0;for(;m;m&=m-1)c++;return c},upper=m=>!!(m&1<<N),X=P.map(p=>{let q=p.reduce((s,x)=>s+x*x,0n);return [2n*p[0],2n*p[1],2n*p[2],q-1n,q+1n]}).concat([[0n,0n,0n,1n,1n]]);
 function det(A){A=A.map(r=>r.slice());let s=1n,b=1n;for(let k=0;k<A.length-1;k++){let j=k;while(j<A.length&&!A[j][k])j++;if(j===A.length)return 0n;if(j!==k){[A[j],A[k]]=[A[k],A[j]];s=-s}let p=A[k][k];for(let i=k+1;i<A.length;i++)for(let j=k+1;j<A.length;j++){let q=p*A[i][j]-A[i][k]*A[k][j];if(q%b)throw Error("nonexact");A[i][j]=q/b}for(let i=k+1;i<A.length;i++)A[i][k]=0n;b=p}return s*A[A.length-1][A.length-1]}
 let A5=new Map(),stats={det:0,contactPlanes:0,oldFacets:0,lowerFacets:0,mixedFacets:0,upperFacets:0,oldEdgeVisits:0,oldTriangleRidgeVisits:0,clipRidgeVisits:0,cutRidgeVisits:0,vertexChecks:0};
 for(let a of ch(V,5)){let d=det(a.map(i=>X[i]));stats.det++;if(!d)throw Error("aug gp");A5.set(bit(a),d)}
 let H=Array.from({length:Math.floor(n/2)+1},()=>[]);
 for(let a of ch(V,4)){let p=0,m=0,q=bit(a);stats.contactPlanes++;for(let j of V)if(!(q&1<<j)){let d=(a.filter(i=>i>j).length%2?-1n:1n)*A5.get(q|1<<j);if(d>0n)p|=1<<j;else m|=1<<j}for(let s of [p,m])for(let j=1;j<=3;j++){let k=pc(s)+j;if(k<4||k>=H.length)continue;let W=[];for(let b=q;b;b=(b-1)&q)if(pc(b)===j)W.push(s|b);W.sort((x,y)=>x-y);H[k].push({W,j})}}
 let out=[];
 for(let k=4;k<H.length;k++){
  let F=H[k],oldFaces=new Set(),lowerV=new Set(),cutV=new Set(),E=new Set(),R=new Map(),B=new Set(),T=0,O=0,J=[0,0,0,0],facetCount=1,quad=0,hex=0;
  const low=x=>"v"+x,cut=(a,b)=>"x"+Math.min(a,b)+":"+Math.max(a,b),key=a=>a.slice().sort().join("|"),adde=(a,b)=>E.add(key([a,b])),addR=a=>{let w=key(a);R.set(w,(R.get(w)||0)+1)};
  for(let z of F){let {W,j}=z,mask=W.join(":");stats.oldFacets++;if(oldFaces.has(mask))throw Error("old facet duplicate");oldFaces.add(mask);if(W.every(upper)){stats.upperFacets++;continue}facetCount++;
   let mix=W.some(upper);if(mix){J[j]++;stats.mixedFacets++}else{if(j===2)O++;else T++;stats.lowerFacets++}
   let cutHere=new Set();for(let w of W)if(!upper(w))lowerV.add(low(w));
   for(let [a,b]of ch(W,2))if(pc(a^b)===2){stats.oldEdgeVisits++;if(!upper(a)&&!upper(b))adde(low(a),low(b));else if(upper(a)!==upper(b)){let x=cut(a,b),w=upper(a)?b:a;cutHere.add(x);cutV.add(x);adde(low(w),x)}}
   for(let w of ch(W,3))if(pc(w[0]^w[1])===2&&pc(w[0]^w[2])===2&&pc(w[1]^w[2])===2){stats.oldTriangleRidgeVisits++;if(w.every(upper))continue;let S=w.filter(v=>!upper(v)).map(low),cross=[];for(let [a,b] of ch(w,2))if(upper(a)!==upper(b))cross.push(cut(a,b));if(cross.length){if(cross.length!==2)throw Error("triangle crossing");adde(...cross)}S.push(...cross);if(S.length!==3&&S.length!==4)throw Error("truncated ridge");addR(S);stats.clipRidgeVisits++}
   if(mix){let Z=[...cutHere],b=key(Z);if(Z.length!==(j===2?6:3)||B.has(b))throw Error("base ridge count");B.add(b);addR(Z);stats.cutRidgeVisits++}
  }
  for(let b of B)R.set(b,R.get(b)+1);
  for(let [s,d]of R){if(d!==2)throw Error("ridge incidence");let count=s.split("|").length;if(count===4)quad++;else if(count===6)hex++;else if(count!==3)throw Error("ridge type")}
  let b=lowerV.size,v=cutV.size,f0=b+v,f1=E.size,f2=R.size,f3=facetCount,def=quad+3*hex;
  stats.vertexChecks+=f0;
  let J1=J[1],J2=J[2],J3=J[3];
  if(b!==control.ballCounts[k]||T!==control.F[k-1]+control.F[k-3]||O!==control.F[k-2]||J1!==control.G[k-1]||J2!==control.G[k-2]||J3!==control.G[k-3]||2*v!==J1+4*J2+J3+4||quad*2!==3*(J1+J2)||hex!==J2||f3!==T+O+J1+J2+J3+1||2*f2!==4*T+8*O+6*J1+9*J2+5*J3||f0-f1+f2-f3!==0||f1+def<4*f0-10||3*b>T+3*O+2*J1+2*J2+3)throw Error("truncation count");
  out.push({k,b,v,T,O,J:[J1,J2,J3],quad,hex,def,f:[f0,f1,f2,f3],relativeBound3:T+3*O+2*J1+2*J2+3})
 }
 return {n,stats,out};
}
// node truncation.js input.json sphere-results.json > truncation-results.json
const fs=require("fs"),Q=JSON.parse(fs.readFileSync(process.argv[2],"utf8")),R=JSON.parse(fs.readFileSync(process.argv[3],"utf8"));console.log(JSON.stringify(Q.map((x,i)=>({label:x.label,...truncatedKsetAudit(x.P,R[i])})),null,2));
