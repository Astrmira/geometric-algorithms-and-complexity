function higherDimPlaneAudit(Praw){
 const P=Praw.map(p=>p.map(BigInt)),n=P.length,d=P[0].length,m=Math.floor(d/2),D=n-d-2,V=Array.from({length:n},(_,i)=>i),all=(1<<n)-1,X=P.map(p=>p.concat([1n])),C=(n,k)=>{if(k<0||n<k)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n+1-i)/i;return r},ch=(V,k)=>{let r=[];function f(i,S){if(S.length===k){r.push(S.slice());return}for(let j=i;j<=V.length-(k-S.length);j++){S.push(V[j]);f(j+1,S);S.pop()}}f(0,[]);return r},bit=a=>a.reduce((s,i)=>s|1<<i,0),pc=m=>{let c=0;for(;m;m&=m-1)c++;return c},ids=m=>V.filter(i=>m&1<<i),stats={affineDeterminants:0,contactPlaneSigns:0,circuitChecks:0,circuitResiduals:0,nonfaceSupport:0,nonminimalSupport:0,dualFaceVisits:0,hSymmetry:0,gBounds:0,coefficientChecks:0,physicalSampleFaceChecks:0};
 function det(A){A=A.map(r=>r.slice());let s=1n,b=1n;for(let k=0;k<A.length-1;k++){let j=k;while(j<A.length&&!A[j][k])j++;if(j===A.length)return 0n;if(j!==k){[A[j],A[k]]=[A[k],A[j]];s=-s}let p=A[k][k];for(let i=k+1;i<A.length;i++)for(let j=k+1;j<A.length;j++){let q=p*A[i][j]-A[i][k]*A[k][j];if(q%b)throw Error("nonexact");A[i][j]=q/b}for(let i=k+1;i<A.length;i++)A[i][k]=0n;b=p}return s*A[A.length-1][A.length-1]}
 let A=new Map();for(let Q of ch(V,d+1)){let x=det(Q.map(i=>X[i]));if(!x)throw Error("GP");A.set(bit(Q),x);stats.affineDeterminants++}
 let F=new Array(n-d+1).fill(0),faces=Array.from({length:m+1},()=>new Set()),hyp=[];
 faces[0].add(0);
 for(let Q of ch(V,d)){let q=bit(Q),p=0,s=0;for(let i of V)if(!(q&1<<i)){let z=A.get(q|1<<i)*(Q.filter(j=>j>i).length%2?-1n:1n);if(z>0n)p|=1<<i;else s|=1<<i;stats.contactPlaneSigns++}F[pc(p)]++;F[pc(s)]++;hyp.push({q,p,s});if(!p||!s)for(let k=1;k<=m;k++)for(let T of ch(Q,k))faces[k].add(bit(T))}
 if(faces[1].size!==n||F.reduce((s,x)=>s+x,0)!==2*C(n,d))throw Error("convex");
 let b=Array.from({length:m+1},(_,t)=>{let z=0;for(let i=t;i<=m;i++){let w=d%2||i<m?2:1;z+=w*((i-t)%2?-1:1)*C(d-t,i-t)}return z});
 if(F[0]!==b.reduce((s,x,i)=>s+x*faces[i].size,0))throw Error("DS full");
 let missing=new Map();for(let k=2;k<=m;k++)for(let T of ch(V,k).map(bit))if(!faces[k].has(T))missing.set(T,[]);
 for(let Q of ch(V,d+2)){let M=bit(Q),lam=Q.map((i,j)=>(j%2?-1n:1n)*A.get(M^(1<<i))),s=bit(Q.filter((_,i)=>lam[i]>0n));stats.circuitChecks++;for(let k=0;k<=d;k++){stats.circuitResiduals++;if(lam.reduce((a,x,i)=>a+x*X[Q[i]][k],0n))throw Error("circuit residual")}
  for(let t=2;t<=m;t++)for(let T of ch(Q,t).map(bit)){let B=M^T;if((B&s)!==B&&(B&s)!==0)continue;if(!missing.has(T))throw Error("support face contradiction");missing.get(T).push(B);stats.nonfaceSupport++;if(ch(ids(T),t-1).map(bit).some(w=>!faces[t-1].has(w)))stats.nonminimalSupport++}
 }
 let sumH=Array.from({length:m+1},()=>new Array(D+1).fill(0)),inventory=[],profiles={};
 for(let [T,B] of missing){let t=pc(T),q=d-t+1,U=B.reduce((s,x)=>s&x,all^T);if(!B.length)throw Error("missing support");let u=pc(U),O=ids(all^T^U),f=O.length,c=q+1-u,face=new Uint8Array(1<<f),fv=new Array(D+1).fill(0);
  if(c<1||f!==D+c)throw Error("dimension/codim");
  for(let b of B){let Z=O.reduce((s,i,j)=>s|(b&1<<i?0:1<<j),0);if(pc(Z)!==D)throw Error("dual rank");for(let z=Z;;z=(z-1)&Z){face[z]=1;if(!z)break}}
  for(let z=0;z<face.length;z++)if(face[z]){fv[pc(z)]++;stats.dualFaceVisits++}
  let h=Array.from({length:D+1},(_,j)=>fv.slice(0,j+1).reduce((a,v,i)=>a+v*((j-i)%2?-1:1)*C(D-i,j-i),0)),g=h.map((x,j)=>x-(h[j-1]||0));if(h[0]!==1||h[1]!==c||fv[D]!==B.length)throw Error("dual h");
  for(let k=0;k<=D;k++){sumH[t][k]+=h[k];stats.hSymmetry++;if(h[k]!==h[D-k])throw Error("symmetry");if(k<=Math.floor(D/2)){stats.gBounds++;let M=k===0?1:C(c+k-2,k);if(g[k]<0||g[k]>M)throw Error("g bound")}}
  // Independent physical restriction via d-contact empty-side planes.
  let outside=ids(all^T);for(let s of [0,...outside.map(i=>1<<i),...ch(outside,2).slice(0,12).map(bit)]){let K=all^s;let actual=hyp.some(a=>(a.q&K)===a.q&&(a.q&T)===T&&(!(a.p&K)||!(a.s&K)));if(pc(K)<=d)actual=true;let pred=B.every(b=>b&s);stats.physicalSampleFaceChecks++;if(actual!==pred)throw Error("physical deletion face")}
  let minimal=ch(ids(T),t-1).map(bit).every(w=>faces[t-1].has(w));inventory.push({T,t,minimal,u,dimension:D,c,supports:B.length,h,g});let key=t+":"+minimal;profiles[key]=(profiles[key]||0)+1
 }
 let est=F.map((_,i)=>b.reduce((s,z,t)=>s+z*C(n,t)*C(d-t+i-1,i)-z*((sumH[t][i]||0)-2*(sumH[t][i-1]||0)+(sumH[t][i-2]||0)),0));
 for(let i=0;i<F.length;i++){stats.coefficientChecks++;if(F[i]!==est[i])throw Error("F formula "+d+" "+i+" "+F[i]+" "+est[i])}
 return {n,d,D,b,faces:faces.map(s=>s.size),F,est,sumH,profiles,stats,inventory}
}
// node planes.js input.json > results.json
const I=JSON.parse(require("fs").readFileSync(process.argv[2],"utf8"));console.log(JSON.stringify(I.map(x=>({label:x.label,...higherDimPlaneAudit(x.P)})),null,2));
