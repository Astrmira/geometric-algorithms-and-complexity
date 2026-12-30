/* Exact convex parabolic fan: site-navigation path versus full Delaunay length. */
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},R=(a,b=1n)=>{let g=gcd(a,b);return [a/g,b/g]},sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1],sq=a=>dot(a,a),d2=(a,b)=>sq(sub(a,b)),cr=(a,b)=>a[0]*b[1]-a[1]*b[0],orient=(a,b,c)=>cr(sub(b,a),sub(c,a));
function incircle(a,b,c,d){let u=sub(a,d),v=sub(b,d),w=sub(c,d);return cr(u,v)*sq(w)-cr(u,w)*sq(v)+cr(v,w)*sq(u)}
function run(n,h){let M=1n<<BigInt(h),L=(M+BigInt(n))**3n,X=[0n,...Array.from({length:n-1},(_,i)=>M+BigInt(i))],P=X.map(x=>[L*x,x*x]),pairs=new Set(),rows=0,orients=0,tests=0,empty=[],edges=new Set();
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let D=d2(P[i],P[j]);assert(!pairs.has(String(D)));pairs.add(String(D))}
for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){let u=s+(t>s?1:-1);assert(d2(P[u],P[t])<d2(P[s],P[t]));rows++}
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
let a=X[i],b=X[j],c=X[k],r=-(a+b+c);assert(orient(P[i],P[j],P[k])>0);orients++;let isEmpty=true;
for(let d=0;d<n;d++)if(d!==i&&d!==j&&d!==k){let x=X[d],D=incircle(P[i],P[j],P[k],P[d]),inside=(x-a)*(x-b)*(x-c)*(x-r)<0n;assert(D!==0n&&(D>0n)===inside);tests++;if(D>0n)isEmpty=false}
assert(isEmpty===(i===0&&k===j+1));if(isEmpty){empty.push([i,j,k]);for(let [a,b] of [[i,j],[i,k],[j,k]])edges.add(a+","+b)}}
assert(empty.length===n-2&&edges.size===2*n-3);for(let j=1;j<n;j++)assert(edges.has("0,"+j));for(let j=1;j<n-1;j++)assert(edges.has(j+","+(j+1)));
let x=X[n-1],lower=L*X.slice(1).reduce((s,x)=>s+x,0n),upper=L*x+x*x,bound=R(lower,upper),gap=R(BigInt(n-1)*upper-lower,upper);assert(gap[0]>0n);
return {n,h,distinctPairs:pairs.size,strictRows:rows,orientations:orients,incircleChecks:tests,empty,edges:[...edges],ratioLower:bound.map(String),gapUpper:gap.map(String)}}
let cases=[];for(let n of [3,4,5,8,13,20])for(let h of [8,16,64,256])cases.push(run(n,h));
let result={cases};if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("A3DelaunayLengthData",result);let sum=k=>cases.reduce((s,r)=>s+r[k],0);text({cases:cases.length,pairs:sum("distinctPairs"),rows:sum("strictRows"),orientations:sum("orientations"),incircleChecks:sum("incircleChecks"),maxN:20})}