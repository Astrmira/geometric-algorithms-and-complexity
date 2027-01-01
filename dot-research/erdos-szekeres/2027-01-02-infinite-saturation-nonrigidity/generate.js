const fs=require("fs"),assert=require("assert"),crypto=require("crypto");
const I=JSON.parse(fs.readFileSync(process.argv[2],"utf8")),P=I.center.map(p=>p.map(BigInt)),Q=I.Q.map(p=>p.map(BigInt)),E=I.E,F=I.F;
function sign(x){return x<0n?-1:x>0n?1:0}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t;}return a}
function det(a,b){return a[0]*b[1]-a[1]*b[0]}
function data(P){let n=P.length,S=new Int8Array(n*n*n),bits="";for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let a=P[i],b=P[j],c=P[k],s=sign(det([b[0]-a[0],b[1]-a[1]],[c[0]-a[0],c[1]-a[1]]));assert(s);S[(i*n+j)*n+k]=S[(j*n+k)*n+i]=S[(k*n+i)*n+j]=s;S[(i*n+k)*n+j]=S[(k*n+j)*n+i]=S[(j*n+i)*n+k]=-s;bits+=s>0?'1':'0';}return{at:(i,j,k)=>S[(i*n+j)*n+k],bits};}
function rank(O,at,s){let n=O.length,U=new Int8Array(n*n),best=0;for(let j=1;j<n;j++)for(let i=0;i<j;i++){let u=1;for(let k=0;k<i;k++)if(at(O[k],O[i],O[j])===s)u=Math.max(u,U[k*n+i]+1);U[i*n+j]=u;best=Math.max(best,u);}return best;}
function common(O,at){let n=O.length,H=Array.from({length:n},()=>Array(n).fill(0)),u=Array(n).fill(0);for(let s=0;s<n;s++){let U=new Int8Array(n*n),C=new Int8Array(n*n);for(let j=s+1;j<n;j++){U[s*n+j]=C[s*n+j]=1;let uu=1,cc=1;for(let i=s+1;i<j;i++)for(let k=s;k<i;k++){let z=at(O[k],O[i],O[j]);if(z>0&&U[k*n+i])uu=Math.max(uu,U[i*n+j]=Math.max(U[i*n+j],U[k*n+i]+1));if(z<0&&C[k*n+i])cc=Math.max(cc,C[i*n+j]=Math.max(C[i*n+j],C[k*n+i]+1));}H[s][j]=uu+cc;u[j]=Math.max(u[j],uu);}}return{H,u,chi:Math.max(...H.flat())};}
function binom(n,k){if(k<0||k>n)return 0n;let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z;}
function sec(P){let n=P.length,D=data(P),X=P.map((_,i)=>i).sort((i,j)=>sign(P[i][0]-P[j][0])),Y=P.map((_,i)=>i).sort((i,j)=>sign(P[i][1]-P[j][1]));assert(new Set(P.map(p=>String(p[0]))).size===n&&new Set(P.map(p=>String(p[1]))).size===n);let neg=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(P[X[i]][1]>P[X[j]][1])for(let k=j+1;k<n;k++)if(P[X[j]][1]>P[X[k]][1]){neg++;assert(D.at(X[i],X[j],X[k])<0);}return{...D,X,Y,neg,a:rank(X,D.at,1),b:rank(Y,D.at,-1),...common(X,D.at)};}
let C=sec(P),n=P.length;assert(n===20&&C.a===3&&C.b===3&&C.chi===6&&C.X.every((x,i)=>x===i));
let BC=new Int8Array(n*n),CU=new Int8Array(n*n),v=Array(n).fill(0),d=Array(n).fill(0);for(let i=n-2;i>=0;i--)for(let j=i+1;j<n;j++)if(P[i][1]<P[j][1]){let c=1;for(let k=j+1;k<n;k++)if(BC[j*n+k]&&C.at(i,j,k)<0)c=Math.max(c,BC[j*n+k]+1);BC[i*n+j]=c;v[i]=Math.max(v[i],c);}else{let c=1;for(let k=j+1;k<n;k++)if(CU[j*n+k]&&C.at(i,j,k)>0)c=Math.max(c,CU[j*n+k]+1);CU[i*n+j]=c;d[i]=Math.max(d[i],c);}
v=v.map((x,i)=>x+d[i]);assert(Math.max(...d)===1);
for(let i=0;i<n;i++){assert(E[i]>=C.u[i]&&F[i]>=v[i]&&E[i]<=3&&F[i]<=3);for(let j=i+1;j<n;j++)assert(F[i]+E[j]>=C.H[i][j]);}
assert(Math.max(...E.map((e,i)=>e+F[i]))===5);
let poly=Array.from({length:6},(_,k)=>E.reduce((s,e,i)=>s+binom(5-e-F[i],k-e),0n));assert(poly.every((x,k)=>x===binom(5,k)));assert(C.H[0][13]===E[13]+F[0]&&E[0]===0&&F[19]===0);
let ties={},normals=new Set();for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let a=[P[j][1]-P[i][1],P[i][0]-P[j][0]],g=gcd(...a),v=a.map(x=>x/g);assert(!normals.has(v.join(','))&&!normals.has(v.map(x=>-x).join(',')));normals.add(v.join(','));normals.add(v.map(x=>-x).join(','));let Z=P.map(p=>det([p[0],-p[1]],[v[1],v[0]])),best=0; // dot product via determinant
 for(let k of[i,j]){let O=P.map((_,i)=>i).filter(i=>i!==k).sort((i,j)=>sign(Z[i]-Z[j]));assert(new Set(O.map(i=>String(Z[i]))).size===19);best=Math.max(best,rank(O,C.at,1),rank(O,C.at,-1));}assert(best>=4);ties[best]=(ties[best]||0)+1;}
assert(normals.size===380);
let actual=[];for(let i=0;i<n;i++){let a=4-E[i],b=4-F[i],s=BigInt(1000+20*i),L=1000000n;assert(a===1||b===1);for(let j=0;j<=Math.max(a,b);j++){let t=BigInt(j);actual.push([L*P[i][0]+t,L*P[i][1]+s*t+(b===1?1n:-1n)*t*t]);}}assert.deepStrictEqual(actual,Q);
let A=sec(Q);assert(Q.length===70&&A.a===4&&A.b===4&&A.chi===8&&A.neg===13775);
let D=new Map();for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++){let a=Q[j][1]-Q[i][1],b=Q[i][0]-Q[j][0],g=gcd(a,b);a/=g;b/=g;for(let s of[1n,-1n])D.set(s*a+','+s*b,[s*a,s*b]);}
function half(v){return v[1]>0n||v[1]===0n&&v[0]>0n?0:1}
let V=[...D.values()].sort((a,b)=>half(a)-half(b)||-sign(det(a,b))),orders=[];for(let i=0;i<V.length;i++){let a=V[i],b=V[(i+1)%V.length];assert(det(a,b)>0n);let v=[a[0]+b[0],a[1]+b[1]],Z=Q.map(p=>v[0]*p[0]+v[1]*p[1]);assert(new Set(Z.map(String)).size===Q.length);orders.push(Q.map((_,i)=>i).sort((i,j)=>sign(Z[i]-Z[j])).join(" "));}
assert(V.length===4806);let raw=Q.length+" "+orders.length+"\n"+A.bits+"\n"+orders.join("\n")+"\n";fs.writeFileSync(process.argv[3],raw);console.log(JSON.stringify({center:{u:C.u,v,E,F,poly:poly.map(String),tieControls:ties},physical:{n:Q.length,gp:A.bits.length,a:A.a,b:A.b,chi:A.chi,negativeTriples:A.neg,rays:V.length},orderSHA:crypto.createHash("sha256").update(raw).digest("hex")}));
