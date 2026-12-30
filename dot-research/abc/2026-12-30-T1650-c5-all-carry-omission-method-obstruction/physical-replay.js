
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error('den');if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},Z=R(0),O=R(1),A=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),N=a=>[-a[0],a[1]],S=(a,b)=>A(a,N(b)),M=(a,b)=>R(a[0]*b[0],a[1]*b[1]),D=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sg=a=>a[0]>0n?1:a[0]<0n?-1:0,cmp=(a,b)=>sg(S(a,b)),fmt=a=>a[0]+'/'+a[1];
const assert=(x,m)=>{if(!x)throw Error(m)},dot=(a,b)=>a.reduce((s,x,i)=>A(s,M(x,b[i])),Z);
function det(M){let T=M.map(r=>r.slice()),n=T.length,d=1n,sgn=1n;for(let k=0;k<n-1;k++){let p=k;while(p<n&&!T[p][k])p++;if(p===n)return 0n;if(p!==k){[T[p],T[k]]=[T[k],T[p]];sgn=-sgn}for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)T[i][j]=(T[k][k]*T[i][j]-T[i][k]*T[k][j])/d;d=T[k][k];}return sgn*T[n-1][n-1];}
function* comb(L,k,l=0,J=[]){if(!k){yield J;return}for(let i=l;i<=L.length-k;i++)yield*comb(L,k-1,i+1,[...J,L[i]])}
function construct(rad){let N=rad[0],T=new Uint8Array(N);T[0]=1;for(let m of rad.slice(1)){let U=new Uint8Array(N*m);for(let i=0;i<N;i++){if(!T[i])U[i]=1;for(let b=2;b<m;b++)if(T[i])U[b*N+i]=1}N*=m;T=U}return T}
function solve(M,b){let n=M.length,T=M.map((a,i)=>a.slice().concat([b[i]]));for(let j=0;j<n;j++){let k=j;while(k<n&&!sg(T[k][j]))k++;if(k===n)throw Error('singular');if(k!==j)[T[k],T[j]]=[T[j],T[k]];let v=T[j][j];for(let i=j;i<=n;i++)T[j][i]=D(T[j][i],v);
 for(let l=0;l<n;l++)if(l!==j&&sg(T[l][j])){let q=T[l][j];for(let i=j;i<=n;i++)T[l][i]=S(T[l][i],M0(q,T[j][i]));}}
 return T.map(x=>x[n])
}
const M0=M;
function physical(rad){
 let T=construct(rad),n=T.length,B=BigInt(64*Math.max(...rad)),place=[1];for(let m of rad)place.push(place.at(-1)*m);
 let vden=B**BigInt(2*place.at(-2)-1),P=[],I=[],J=[];
 for(let i=0;i<n;i++){let w=B**BigInt(4*(i+1)),xn=2n*w,xd=1n+w*w,tn=0n;for(let p=0;p<rad.length;p++)tn+=BigInt(Math.floor(i/place[p])%rad[p])*B**BigInt(2*(place.at(-2)-place[p]));
  let cd=vden*vden+tn*tn,cn=vden*vden-tn*tn,sn=2n*tn*vden;
  P.push([R(xn,xd),R(cn,cd),R(sn,cd)]);
  I.push([xd*cd,xn*cd,xd*cn,xd*sn]);J.push([xd*xd*cd,xn*xd*cd,xd*xd*cn,xd*xd*sn,(xd*xd+xn*xn)*cd]);
 }
 let ids=Array.from({length:n},(_,i)=>i),sel=ids.filter(i=>T[i]),r=rad.length+1,checks=0,found=null;
 for(let F of comb(ids,4)){
  let orient=det(F.map(i=>I[i]));if(!orient)continue;let inside=[],boundary=false,okay=true;
  for(let i of ids)if(!F.includes(i)){let d=det([...F,i].map(j=>J[j]));checks++;if(!d){boundary=true;break;}if(d*orient<0n){inside.push(i);if(!T[i]||inside.length>r){okay=false;break;}}}
  if(boundary||!okay)continue;let avail=F.filter(i=>T[i]);if(inside.length+avail.length<r)continue;found={F,inside,trace:[...inside,...avail.slice(0,r-inside.length)]};break;
 }
 if(!found)return {rad,n,sel,checks,found:null};
 let a=P[found.F[0]],M3=found.F.slice(1).map(i=>P[i].map((u,j)=>M(R(2),S(u,a[j])))),rhs=found.F.slice(1).map(i=>S(dot(P[i],P[i]),dot(a,a))),center=solve(M3,rhs),const0=S(M(R(2),dot(center,a)),dot(a,a)),lin=solve(found.F.map(i=>[O,...P[i]]),found.F.map(i=>R(found.trace.includes(i)?-1:1)));
 let eps=O;
 for(let i of ids)if(!found.F.includes(i)){let x=P[i],power=A(S(dot(x,x),M(R(2),dot(center,x))),const0),change=dot(lin,[O,...x]);assert(sg(power)!==0,'extra boundary');let margin=sg(power)<0?N(power):power,den=A(O,sg(change)<0?N(change):change),e=D(margin,M(R(2),den));if(cmp(e,eps)<0)eps=e;}
 let c,ct,r2;for(let tries=0;tries<100;tries++){c=center.map((v,j)=>S(v,D(M(eps,lin[j+1]),R(2))));ct=A(const0,M(eps,lin[0]));r2=S(dot(c,c),ct);if(sg(r2)>0)break;eps=D(eps,R(2));}
 assert(sg(r2)>0,'radius');let signs=ids.map(i=>sg(S(dot(P[i].map((v,j)=>S(v,c[j])),P[i].map((v,j)=>S(v,c[j]))),r2)));assert(signs.every((z,i)=>z===(found.trace.includes(i)?-1:1)),'literal extraneous sphere strict');
 return {rad,n,sel,checks,found,center:c.map(fmt),r2:fmt(r2),P:P.map(p=>p.map(fmt)),signs}
}
let out=[[3,4],[4,4],[3,3,3],[4,3,2],[3,4,3]].map(physical);

console.log(JSON.stringify(out,null,2));
