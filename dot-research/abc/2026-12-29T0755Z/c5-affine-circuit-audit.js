
function audit(expected){
const req=(x,s)=>{if(!x)throw Error(s)};
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[0],-a[1]],mul=(a,b)=>[a[0]*b[0]+3n*a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
function sign([a,b]){if(!a&&!b)return 0;if(a>=0n&&b>=0n)return 1;if(a<=0n&&b<=0n)return -1;let c=a*a-3n*b*b;req(c!==0n,"unexpected irrational equality");return c>0n?(a>0n?1:-1):(b>0n?1:-1)}
const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),[0n,0n]),mulInt=(a,k)=>[a[0]*k,a[1]*k];
function det(A){
 if(A.length===1)return A[0][0];
 let result=[0n,0n];for(let j=0;j<A.length;j++){let v=mul(A[0][j],det(A.slice(1).map(r=>r.filter((_,i)=>i!==j))));result=add(result,j%2?neg(v):v)}return result;
}
const r=expected.r.map(BigInt),z=expected.z.map(BigInt);
// For this fixed twelve-site template, generate directions in Q(sqrt(3))
// by repeated clockwise/counterclockwise 30-degree rotations of (2,0).
let dir=[[[2n,0n],[0n,0n]]];
for(let i=1;i<12;i++){let [x,y]=dir[i-1],a=add(mul(x,[0n,1n]),neg(y)),b=add(x,mul(y,[0n,1n]));req([...a,...b].every(v=>v%2n===0n),"nonintegral rotation");dir.push([a.map(v=>v/2n),b.map(v=>v/2n)])}
const R=[[1,3,5,7,9,11],[4,10],[6,0],[8,2]],P=R.flatMap((row,i)=>row.map(j=>[mulInt(dir[j][0],r[i]),mulInt(dir[j][1],r[i]),[2n*z[i],0n]])),n=P.length;
const H=P.map(p=>dot(p,p)),V=P.map(p=>[[1n,0n],...p]);
const comb=(k)=>{let O=[];function f(s,a,m){if(a.length===k){O.push([a,m]);return}for(let i=s;i<n;i++)f(i+1,[...a,i],m|1<<i)}f(0,[],0);return O};
const D=new Map();for(const [I,m] of comb(4))D.set(m,det(I.map(i=>V[i])));
const T=comb(3).map(x=>x[1]),bad=new Set();
let ranked=0,skipped=0,zeros=0,nonzeros=0,coordinates=0;
function mark(W,I,R){
 let p=0,q=0;
 for(let i=0;i<I.length;i++){let s=sign(W[i]);if(s>0)p|=1<<I[i];if(s<0)q|=1<<I[i]}
 req(p&&q,"circuit is one-sided");
 if(sign(R)>=0)for(let t of T)if((t&p)===p&&!(t&q))bad.add(t);
 if(sign(R)<=0)for(let t of T)if((t&q)===q&&!(t&p))bad.add(t);
}
for(let [I,m] of comb(5)){
 let W=I.map((i,j)=>{let d=D.get(m^(1<<i));return j%2?neg(d):d});
 if(W.every(w=>sign(w)===0)){skipped++;continue}
 ranked++;
 for(let k=0;k<4;k++){req(sign(dot(W,I.map(i=>V[i][k])))===0,"affine relation invalid");coordinates++}
 let R=dot(W,I.map(i=>H[i]));if(sign(R)===0)zeros++;else nonzeros++;mark(W,I,R);
}
const traces=T.filter(m=>!bad.has(m)),traceSet=new Set(traces),safe5=comb(5).map(x=>x[1]).filter(m=>!traces.some(t=>(t&m)===t)),safe6=comb(6).map(x=>x[1]).filter(m=>!traces.some(t=>(t&m)===t));
req(JSON.stringify(traces)===JSON.stringify(expected.traces)&&JSON.stringify(safe5)===JSON.stringify(expected.safe5)&&JSON.stringify(safe6)===JSON.stringify(expected.safe6),"trace/omission masks differ");
req(ranked===expected.circuits&&skipped===expected.rankSkips&&zeros===expected.zeroR&&nonzeros===expected.nonzeroR&&bad.size===expected.forbiddenCount,"circuit counts differ");
return {traceCount:traces.length,safe5,safe6,ranked,skipped,zeros,nonzeros,coordinates,badTriples:bad.size,nonzeroFour:[...D.values()].filter(x=>sign(x)!==0).length};
}
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(audit(JSON.parse(require("fs").readFileSync(process.argv[2]||"certificate.json","utf8"))),null,2));