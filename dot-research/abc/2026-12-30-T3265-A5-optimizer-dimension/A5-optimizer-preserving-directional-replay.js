const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function q(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>{let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0},f=a=>Number(a[0])/Number(a[1]),st=a=>a.map(String);
const chk=(c,s)=>{if(!c)throw Error(s)};
function expBounds(x,N=100){if(cmp(x,q(0))<0){let [l,h]=expBounds(neg(x),N);return [div(q(1),h),div(q(1),l)]}chk(cmp(x,q(N+2))<0,'series convergence');let sum=q(1),term=q(1);for(let j=1;j<=N;j++){term=div(mul(term,x),q(j));sum=add(sum,term)}term=div(mul(term,x),q(N+1));let tail=div(term,sub(q(1),div(x,q(N+2))));return [sum,add(sum,tail)]}
function roundBounds(a,b,D=1000000000000n){chk(a[0]>=0n&&b[0]>=0n,'positive round');return [String(a[0]*D/a[1]),String((b[0]*D+b[1]-1n)/b[1]),String(D)]}

function hg(v,d){let g=d;for(let x of v)g=gcd(g,x);return {v:v.map(x=>x/g),d:d/g}}
function isqrt(n){if(n<2n)return n;let x=1n<<BigInt((n.toString(2).length+1)>>1);while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function dot(a,b){return q(a.v.reduce((s,x,j)=>s+x*b.v[j],0n),a.d*b.d)}
function pack(m,p){let L=1;while(L**p<m)L++;let factor=p<=2?1:p,scale=BigInt(10*factor*L),Q=BigInt(1000*factor*factor*L*L),k=isqrt(Q*Q/3n)-1n;
 let den=Q*Q+k*k,co=Q*Q-k*k,si=2n*Q*k;
 chk(k*2n>Q&&3n*k*k<Q*Q,'rotation angle range');
 let latitudes=[[3n,4n,5n],[3n*co+4n*si,4n*co-3n*si,5n*den]];
 let Z=[];for(let i=0;i<m;i++){let a=i,w=[];for(let j=0;j<p;j++){w.push(BigInt(a%L));a=Math.floor(a/L)}let r=w.reduce((u,v)=>u+v*v,0n),d=scale*scale+r;Z.push(hg(w.map(x=>2n*scale*x).concat(scale*scale-r),d))}
 let P=[];for(let [rn,cn,rd] of latitudes)for(let z of Z)P.push(hg(z.v.map(x=>x*rn).concat(cn*z.d),rd*z.d));
 return {P,L,Q}
}

let out={algebraicTableEnumeration:[],actualUnequalRadiusStocks:[],invertedDirectionalChecks:0,originalDistanceChecks:0,distinctSourceRadiusChecks:0};
function subsets(m,r){let out=[];for(let x=0;x<(1<<m);x++)if(x.toString(2).split('1').length-1===r)out.push(Array.from({length:m},(_,i)=>i).filter(i=>x>>i&1));return out}
function perms(A){if(A.length===0)return [[]];let r=[];for(let i=0;i<A.length;i++)for(let s of perms(A.filter((_,j)=>j!==i)))r.push([A[i],...s]);return r}
for(let m=2;m<=5;m++){let n=2*m,left=(1<<m)-1,right=left<<m,full=left|right;let count={m,all:0,radiusAcyclic:0,mixedTypesRejected:0,ownNonmatchingRejected:0,perOwnCount:Array.from({length:m+1},()=>[0,0])};
 for(let r=0;r<=m;r++)for(let A of subsets(m,r))for(let B of subsets(m,r))for(let p of perms(B))for(let q0 of perms(A)){
  let R=Array(n).fill(0);for(let i=0;i<m;i++){let a=A.indexOf(i),b=B.indexOf(i);R[i]=a<0?right|(1<<i):left|(1<<(m+p[a]));R[m+i]=b<0?left|(1<<(m+i)):right|(1<<q0[b]);}
  chk(new Set(R).size===n,'all row patterns distinct');chk(R.every((r,i)=>(r>>i&1)&&r.toString(2).split('1').length-1===m+1),'self and row counts');
  let cols=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(R[i]>>j&1)cols[j]|=1<<i;chk(cols.every(c=>c.toString(2).split('1').length-1===m+1),'column counts');
  // For every m≥3 verify the entire set of optimal pairs. At m=2 both same-group pairs also dominate.
  if(m>=3)for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)chk((cols[i]|cols[j])===full ? (i<m)!==(j<m):(i<m)===(j<m),'integer optimizer set');
  let adj=Array.from({length:n},()=>[]),deg=new Int32Array(n);for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&(R[j]>>i&1)&&!(R[i]>>j&1)){adj[i].push(j);deg[j]++}
  let Q=Array.from({length:n},(_,i)=>i).filter(i=>deg[i]===0),seen=0;for(let j=0;j<Q.length;j++){seen++;for(let v of adj[Q[j]])if(--deg[v]===0)Q.push(v)}
  let ok=seen===n;count.all++;count.perOwnCount[r][0]++;if(ok){count.radiusAcyclic++;count.perOwnCount[r][1]++;chk(adj.every(a=>a.length===0),'every surviving table symmetric');chk(r===0||r===m,'no mixed surviving types')}else if(r>0&&r<m)count.mixedTypesRejected++;else if(r===m)count.ownNonmatchingRejected++;
 }
 let expected=1;for(let i=1;i<=m;i++)expected*=i;chk(count.radiusAcyclic===expected+1,'one original plus all perfect matchings');out.algebraicTableEnumeration.push(count)
}
for(let m of [3,5,12,33])for(let d of [3,4,5]){
 let {P,Q}=pack(m,d-2),n=2*m,R=Array.from({length:n},(_,i)=> q(100n*BigInt(n)*Q+BigInt(i),100n*BigInt(n)*Q));let min=q(1);
 for(let i=0;i<n;i++){if(i>0){chk(cmp(R[i],R[i-1])>0,'strict distinct radii');out.distinctSourceRadiusChecks++}
  for(let j=0;j<n;j++)if(i!==j){let D=dot(P[i],P[j]),threshold=div(R[j],mul(q(2),R[i])),slack=sub(D,threshold),expected=(i<m)===(j<m)||i%m===j%m;
   chk((cmp(slack,q(0))>0)===expected,'inverted directional service');out.invertedDirectionalChecks++;if(slack[0]<0n)slack=neg(slack);chk(cmp(slack,q(1,2n*Q))>=0,'preserved true angular slack');if(cmp(slack,min)<0)min=slack;
   // Original actual positions are P[i]/r_i, source zero.
   let dif=sub(add(div(q(1),sq(R[i])),div(q(1),sq(R[j]))),div(mul(q(2),D),mul(R[i],R[j]))),rjInv=div(q(1),sq(R[j]));chk((cmp(dif,rjInv)<0)===expected,'actual original squared comparison');out.originalDistanceChecks++;
 }}
 out.actualUnequalRadiusStocks.push({m,d,Q:String(Q),minDirectionalMargin:st(min),guaranteed:['1',String(2n*Q)]})
}
console.log(JSON.stringify(out,null,2));