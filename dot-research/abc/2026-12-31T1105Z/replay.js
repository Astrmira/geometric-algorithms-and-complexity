// Actual parallel-plane ball traces realizing the line-order block product.
// Exact BigInt common grid; actual inequalities checked for every requested 4-trace.
const assert=(x,m)=>{if(!x)throw Error(m)};
const pc=x=>x?1+pc(x&(x-1)):0;
function* comb(n,k,l=0,J=[]){if(!k){yield J;return;}for(let i=l;i<=n-k;i++)yield*comb(n,k-1,i+1,[...J,i])}
function stock(q){
 let H=1000n*BigInt(q+1),D=80000n*H,A=[],B=[],scores=[];
 for(let j=1;j<=q;j++)for(let k=0;k<3;k++){
  let T=10n*BigInt(j),s=BigInt(k-1),c=k===1?1n:0n,
  a=T*D-s*(D/200n), // t-epsilon*s/2
  // w=(400c-s²)/40000, side correction w/(2H)=(400c-s²)/(80000H).
  v=H*D+(400n*c-s*s);
  A.push([a,v,0n]);B.push([v,a,D]);
  // score minus x²: slope = -2T+epsilon*s ; intercept=T²-epsilon*s*T+epsilon*c
  scores.push({m:(-200n*T+s),b:100n*T*T-s*T+c}); // scale 100
 }
 return {H,D,A,B,scores}
}
function witnesses(q,D){
 let W=[[],[],[],[]],put=(r,x,labels)=>W[r].push({x,J:labels.slice().sort((a,b)=>a-b)});
 for(let j=0;j<q;j++){
  let t=10n*BigInt(j+1)*D,a=3*j,b=a+1,c=a+2;
  put(1,t-2n*D,[c]);put(1,t+2n*D,[a]);
  put(2,t-2n*D,[b,c]);put(2,t,[a,c]);put(2,t+2n*D,[a,b]);
  put(3,t,[a,b,c]);
  if(j<q-1){
   let x=t+5n*D;
   put(2,x,[a,c+3]);put(3,x-D/800n,[a,b,c+3]);put(3,x+D/800n,[a,b+3,c+3])
  }
 }
 return W
}
const cmp=(a,b)=>a<b?-1:a>b?1:0, min=a=>a.reduce((x,y)=>x<y?x:y),max=a=>a.reduce((x,y)=>x>y?x:y);
function between(G,J,x,y){let D=G.map(p=>(p[0]-x)**2n+(p[1]-y)**2n),m=max(J.map(i=>D[i])),outside=D.filter((_,i)=>!J.includes(i));let M=outside.length?min(outside):m+2n;
 assert(m<M,'requested ranking not strict');return {sum:m+M,margin:M-m,checks:G.length}}
function test(q){
 const {H,D,A,B,scores}=stock(q),W=witnesses(q,D),n=6*q,all=[...A,...B],Acount=A.length;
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
 assert(count===28*q*q-16*q+1,'closed-form count');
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
console.log(JSON.stringify([1,2,3,5,8,12,24].map(test),null,2));
