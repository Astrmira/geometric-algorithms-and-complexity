const fs=require("fs"),path=require("path"),base=process.argv[2]||__dirname,read=f=>JSON.parse(fs.readFileSync(path.join(base,f),"utf8"));
function check(B){
let K=B.K.map(k=>k.map(v=>v.map(BigInt))),m=K.length,abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a),norm=v=>{let g=v.reduce(gcd,0n)||1n;return v.map(x=>x/g)},scale=(a,t)=>a.map(x=>x*t),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),det=(a,b,c)=>dot(cross(a,b),c);
let checks=0;const ck=(x,msg)=>{checks++;if(!x)throw Error(msg+" "+checks)};
ck(m<=16&&m>=3,"m range");let P=K.flat();ck(P.length===3*m&&new Set(P.map(v=>v.join(","))).size===3*m&&P.every(v=>v.some(x=>x!==0n)),"distinct labels");
for(let v of K)ck(v.length===3&&det(...v)!==0n,"full tetra volume");
let {I,A}=B.interior,W=A.map(BigInt),V=I.map(i=>P[i]);ck(W.length===4&&W.every(x=>x>0n)&&new Set(I).size===4,"positive interior weights");ck(det(sub(V[1],V[0]),sub(V[2],V[0]),sub(V[3],V[0]))!==0n,"full interior simplex");ck(V.reduce((v,x,i)=>add(v,scale(x,W[i])),[0n,0n,0n]).every(x=>x===0n),"interior apex");
let dep=Array.from({length:m},()=>[0n,0n,0n]);for(let [[i,j,k],w] of B.C){let c=BigInt(w);ck(c>0n&&i!==j&&i>=0&&i<m&&j>=0&&j<m&&k>=0&&k<3,"Farkas row and coefficient");let v=scale(norm(K[i][k]),c);dep[i]=add(dep[i],v);dep[j]=sub(dep[j],v)}
ck(dep.every(v=>v.every(x=>x===0n))&&B.C.length>0,"zero player gradients dependence");
let names=new Map(),N=[],F=[],normalIncidences=0,properPairs=0;for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){let G=[...K[i],...K[j].map(v=>scale(v,-1n))],ns=new Map();
for(let p=0;p<G.length;p++)for(let q=p+1;q<G.length;q++){let v=norm(cross(G[p],G[q]));if(v.every(x=>x===0n))continue;for(let e of [1n,-1n]){let z=scale(v,e);if(G.every(g=>dot(z,g)>=0n))ns.set(z.join(","),z)}}
let Z=[...ns.values()],sum=Z.reduce(add,[0n,0n,0n]);ck(G.every(g=>dot(sum,g)>0n),"strict proper separation");properPairs++;normalIncidences+=Z.length;
F.push({i,j,n:Z.map(v=>{let e=v.find(x=>x!==0n)>0n?1:-1,z=scale(v,BigInt(e)),key=z.join(",");if(!names.has(key)){names.set(key,N.length);N.push(z)}return [names.get(key),e]})})}
let seen=new Set(),tests=0,maxE=0,edgeChecks=0;
for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){let w=norm(cross(N[i],N[j]));if(w.every(x=>x===0n))continue;if(w.find(x=>x!==0n)<0n)w=scale(w,-1n);let key=w.join(",");if(seen.has(key))continue;seen.add(key);
let S=N.map(n=>{let x=dot(n,w);return x>0n?1:x<0n?-1:0}),A=new Uint16Array(m),ed=0;
for(let {i,j,n} of F){let a=n.every(([k,e])=>e*S[k]>=0),b=n.every(([k,e])=>e*S[k]<=0);ck(!(a&&b),"pointed difference cones");edgeChecks++;if(a){A[i]|=1<<j;ed++}if(b){A[j]|=1<<i;ed++}}
maxE=Math.max(maxE,ed);let R=A.slice();for(let k=0;k<m;k++)for(let l=0;l<m;l++)if(R[l]>>k&1)R[l]|=R[k];ck(!R.some((x,k)=>x>>k&1),"no directed cycle at exact projective ray "+key);tests++;
}
return {points:3*m+1,cells:m,properPairs,normalIncidences,projectiveNormals:N.length,projectiveDirections:tests,maxDirectedEdges:maxE,edgeChecks,positiveFarkasTerms:B.C.length,maxCoeffDigits:Math.max(...B.C.map(x=>x[1].length)),interiorApex:true,checks};
}
let r5=check(read("bank5.json")),r16=check(read("bank16.json"));const expected=read("control.json"),actual={r5,r16};if(JSON.stringify(actual)!==JSON.stringify(expected))throw Error("exact replay mismatch");console.log(JSON.stringify(actual,null,2));