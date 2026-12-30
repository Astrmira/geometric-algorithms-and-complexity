// Actual parallel-plane ball traces realizing the line-order block product.
// Exact BigInt common grid; actual inequalities checked for every requested 4-trace.
const assert=(x,m)=>{if(!x)throw Error(m)};
const pc=x=>x?1+pc(x&(x-1)):0;
function* comb(n,k,l=0,J=[]){if(!k){yield J;return;}for(let i=l;i<=n-k;i++)yield*comb(n,k-1,i+1,[...J,i])}
function stock(m){
 let H=1000n*BigInt(m+1),D=4n*H,A=[],B=[],scores=[];
 for(let i=0;i<=2*m;i++){
  let a=BigInt(i)*D,v=H*D+BigInt(i%2)*4n;
  A.push([a,v,0n]);B.push([v,a,D]);
  scores.push({m:-2n*BigInt(i),b:BigInt(i*i+2*(i%2))})
 }
 return {H,D,A,B,scores}
}
function witnesses(m,D){
 let W=[[],[],[],[]],put=(r,x,labels)=>W[r].push({x,J:labels.slice().sort((a,b)=>a-b)});
 for(let j=0;j<=m;j++){let t=2n*BigInt(j)*D,i=2*j;put(1,t,[i]);if(j>0&&j<m)put(3,t,[i-1,i,i+1]);
  if(j<m){put(2,t+D/4n,[i,i+1]);put(2,t+D,[i,i+2]);put(2,t+7n*D/4n,[i+1,i+2]);put(3,t+D,[i,i+1,i+2]);}}
 return W
}
const cmp=(a,b)=>a<b?-1:a>b?1:0, min=a=>a.reduce((x,y)=>x<y?x:y),max=a=>a.reduce((x,y)=>x>y?x:y);
function between(G,J,x,y){let D=G.map(p=>(p[0]-x)**2n+(p[1]-y)**2n),m=max(J.map(i=>D[i])),outside=D.filter((_,i)=>!J.includes(i));let M=outside.length?min(outside):m+2n;
 assert(m<M,'requested ranking not strict');return {sum:m+M,margin:M-m,checks:G.length}}
function test(q){
 const {H,D,A,B,scores}=stock(q),W=witnesses(q,D),n=4*q+2,all=[...A,...B],Acount=A.length;
 let actual=[],count=0,sqChecks=0,idealChecks=0,minMargin=null,catalog=new Set;
 // Verify local affine score witnesses directly.
 for(let r=1;r<=3;r++)for(let {x,J} of W[r]){
   let d=scores.map(f=>f.m*x+f.b*D),inside=max(J.map(i=>d[i])),out=d.filter((_,i)=>!J.includes(i));if(out.length)assert(inside<min(out),'ideal line set incorrect');idealChecks+=scores.length;
 }
 for(let i=1;i<=3;i++){
  let j=4-i,products=0;
  for(let U of W[i])for(let V of W[j]){
   let x=U.x,y=V.x,a=between(A,U.J,x,y),b=between(B,V.J,x,y),S=U.J.concat(V.J.map(k=>k+Acount)),key=S.join(',');
   assert(!catalog.has(key),'trace repeated');catalog.add(key);
   minMargin=minMargin===null?min([a.margin,b.margin]):min([minMargin,a.margin,b.margin]);
   // tA=a.sum/(2D²), tB=b.sum/(2D²), z=Z/(4D²), R²=R/(16D⁴).
   let D2=D*D,Z=b.sum+2n*D2-a.sum,R=8n*D2*a.sum+Z*Z;
   assert(R>0n,'radius');
   for(let k=0;k<n;k++){
    let p=all[k],XY=(p[0]-x)**2n+(p[1]-y)**2n,ZP=4n*D*p[2],power=16n*D2*XY+(ZP-Z)**2n-R;
    assert(cmp(power,0n)===(S.includes(k)?-1:1),'literal sphere power');sqChecks++;
   }
   products++;count++;
   if(q<=2||products===1||products===W[i].length*W[j].length)actual.push({S,x:String(x),y:String(y),D:String(D),Z:String(Z),R:String(R)});
  }
  assert(products===W[i].length*W[j].length,'tensor product count')
 }
 assert(count===13*q*q+2*q-2,'closed-form count');
 // Independent complete actual parallel-plane 4-trace enumeration for small controls.
 let full=null,FMchecks=0;
 if(q<=3){
  function feasible(C){let lo=[],hi=[],L=null,U=null;const cmpR=(a,b)=>cmp(a[0]*b[1],a[1]*b[0]);function put(a,b){if(!a)return b>0n;let z=a>0n?[b,a]:[-b,-a];if(a>0n){if(!U||cmpR(z,U)<0)U=z}else if(!L||cmpR(z,L)>0)L=z;return !U||!L||cmpR(L,U)<0}
   for(let [a,b,c] of C)if(b<0n)lo.push([a,b,c]);else if(b>0n)hi.push([a,b,c]);else if(!put(a,c))return false;
   for(let a of lo)for(let b of hi)if(!put(b[1]*a[0]-a[1]*b[0],b[1]*a[2]-a[1]*b[2]))return false;return true
  }
  const cons=(G,J)=>J.flatMap(i=>G.map((p,k)=>J.includes(k)?null:[2n*(p[0]-G[i][0]),2n*(p[1]-G[i][1]),p[0]**2n+p[1]**2n-G[i][0]**2n-G[i][1]**2n]).filter(Boolean));
  let complete=new Set;for(let S of comb(n,4)){FMchecks++;let U=S.filter(i=>i<Acount),V=S.filter(i=>i>=Acount).map(i=>i-Acount);if(feasible([...cons(A,U),...cons(B,V)]))complete.add(S.join(','))}
  assert([...catalog].every(s=>complete.has(s)),'independent catalog mismatch');full=complete.size;
 }
 return {q,n,H:String(H),D:String(D),counts:W.map(w=>w.length),witnessed:count,full,FMchecks,idealChecks,physicalChecks:sqChecks,minMarginNumerator:String(minMargin),marginD2:String(D*D),P:all.map(p=>p.map(String)),actualSamples:actual}
}
console.log(JSON.stringify([1,2,3,4,8,16,32,64].map(test),null,2));
