"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));

const bitlen=x=>abs(x).toString(2).length,mn=(x,y)=>x.cmp(y)<=0?x:y;
let rnd=78412432;const rng=n=>{rnd=(Math.imul(rnd,1664525)+1013904223)>>>0;return (rnd>>>5)%n};
function* comb(n,k,s=0,a=[]){if(k===0){yield a.slice();return}for(let i=s;i<=n-k;i++){a.push(i);yield* comb(n,k-1,i+1,a);a.pop()}}
let exactDetChecks=0,nestedInclusionChecks=0,nestedCoverageChecks=0;
function det(M){let a=M.map(r=>r.slice()),n=a.length,s=1n,d=1n;if(n===0)return 1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&a[i][k]===0n)i++;if(i===n)return 0n;if(i!==k){[a[i],a[k]]=[a[k],a[i]];s=-s}let p=a[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let z=a[i][j]*p-a[i][k]*a[k][j];A(z%d===0n,'exact Bareiss divisor');a[i][j]=z/d}a[i][k]=0n;}d=p;}return s*a[n-1][n-1]}
function rows(cent){let D=1n;for(let a of cent)for(let x of a)if(x.b>D)D=x.b;let U=[];for(let a of cent){let z=a.map(x=>{A(D%x.b===0n,'common dyadic denominator');return x.a*(D/x.b)});U.push([D*D,z[0]*D,z[1]*D,z[2]*D,z.reduce((s,x)=>s+x*x,0n)])}return {U,D};}
function generic(cent){let {U}=rows(cent);for(let ix of comb(U.length,4)){exactDetChecks++;if(det(ix.map(i=>U[i].slice(0,4)))===0n)return false}for(let ix of comb(U.length,5)){exactDetChecks++;if(det(ix.map(i=>U[i]))===0n)return false}return true}
function bitCount(x){let c=0;while(x){x&=x-1;c++}return c}

function mkTree(spec,lo=0,parent=null,all=[]){let S=typeof spec==='number'?spec:spec.reduce((s,x)=>s+size(x),0),node={id:all.length,lo,S,M:((1<<S)-1)<<lo,parent,children:[]};all.push(node);
 if(typeof spec==='number'&&S>1)spec=Array.from({length:S},()=>1);
 if(Array.isArray(spec)){let l=lo;for(let x of spec){let child=mkTree(x,l,node,all);node.children.push(child);l+=child.S}}
 return node;
}
function size(x){return typeof x==='number'?x:x.reduce((s,a)=>s+size(a),0)}
function* cuts(node){yield [node];if(!node.children.length)return;let A=node.children.map(c=>[...cuts(c)]);function* rec(i,st){if(i===A.length){yield st;return}for(let a of A[i])yield* rec(i+1,st.concat(a))}yield* rec(0,[])}
function combTree(n){return n===1?1:[1,combTree(n-1)]}
function log2ceilRatio(a,b){A(a>=b&&b>0,'nonnegative cut logarithm argument');let k=0;while(b<a){b*=2;k++;}return k}
const res={banks:[],genericChecks:0,traceRayChecks:0,traceSignChecks:0,exactTraceMasks:0,cutPartitionChecks:0,allAntichainWidthChecks:0,recordMembershipChecks:0,pointwiseCutSizeChecks:0,recordDyadicHarmonicChecks:0,localNetOptimalChecks:0,actualCoverChecks:0,partialPigeonholeChecks:0,combWidthObstructionChecks:0};
let banks=[
 {spec:[[2,1,[1,2]],3,[2,[1,2],1]],curve:0},
 {spec:[[[1,2],[1,1],1],[2,3],[[1,2],2]],curve:1},
 {spec:[[1,[1,2],3],[2,1],[[1,1],[1,2],2]],curve:2},
 {spec:combTree(13),curve:-1},
];
for(let tb of banks){
 let all=[],root=mkTree(tb.spec,0,null,all),N=root.S,stock=[],p=tb.curve<0?1:4;
 if(tb.curve>=0){let t=q(1);for(let i=0;i<N;i++){t=t.add(tb.curve===0?q(1):tb.curve===1?dyad((i%7)*8):dyad((N-i)*5));stock.push(v(t,t.pow(2),t.pow(3)));}}
 else{for(let attempt=0;attempt<40;attempt++){stock=Array.from({length:N},()=>v(rng(10001)-5000,rng(10001)-5000,rng(10001)-5000));if(generic(stock))break;stock=[]}A(stock.length===N,'arbitrary full-dimensional comb generic bank');}
 A(generic(stock),'all needed physical lifted and spatial determinants nonzero');res.genericChecks++;
 let {U}=rows(stock);U.push([0n,0n,0n,0n,1n]);let traces=new Set();
 for(let ix of comb(N+1,4)){let W=ix.map(i=>U[i]),ray=[];for(let k=0;k<5;k++)ray.push((k%2?-1n:1n)*det(W.map(r=>r.filter((_,j)=>j!==k))));A(ray.some(x=>x!==0n),'arrangement ray');res.traceRayChecks++;let pos=0;for(let j=0;j<N+1;j++){let f=U[j].reduce((s,a,k)=>s+a*ray[k],0n);A((f===0n)===ix.includes(j),'exact generic ray signs');if(f>0n)pos|=1<<j;res.traceSignChecks++}
 let free=ix.reduce((m,j)=>m|1<<j,0),known=((1<<(N+1))-1)^free;
 for(let sg=0;sg<2;sg++){let start=sg?known^pos:pos;for(let m=0;m<16;m++){let f=start;for(let j=0;j<4;j++)if((m>>j)&1)f|=1<<ix[j];if((f&(1<<N))===0)traces.add(f)}}
 }
 const choose=(n,k)=>{let x=1;for(let i=1;i<=k;i++)x=x*(n+1-i)/i;return x};A(traces.size===Array.from({length:5},(_,k)=>choose(N,k)).reduce((s,x)=>s+x,0),'complete actual ball trace bank');res.exactTraceMasks+=traces.size;
 let TR=[...traces].map(m=>({m,h:bitCount(m)})),CS=[...cuts(root)],maxWidth=0;
 for(let C of CS){let M=0;for(let v of C){A((M&v.M)===0,'incomparable cut disjoint');M|=v.M}A(M===root.M,'cut partitions literal leaf stock');res.cutPartitionChecks++;
 for(let {m} of TR){let h=C.filter(v=>(m&v.M)!==0&&(m&v.M)!==v.M).length;A(h<=p,'every exact physical trace obeys arbitrary cut width');maxWidth=Math.max(maxWidth,h);res.allAntichainWidthChecks++;}
 }
 let B0=q(1);for(let n of all){n.m=n.children.length?Math.min(...n.children.map(c=>c.S)):0;n.L=n.parent?Math.min(n.parent.L,n.parent.m):N;n.l=Math.min(n.L,n.m);A(n.L<=n.S,'record min is no larger than node mass');if(n.children.length)B0=max(B0,q(n.S,n.m));}
 function stop(node,r){if(node.children.length&&node.m*p>=r)return node.children.flatMap(c=>stop(c,r));return [node]}
 function localNet(node,k){if(!node.cache){let F=new Uint8Array(1<<node.S);for(let {m} of TR){let a=(m>>node.lo)&((1<<node.S)-1);F[a]=Math.max(F[a],bitCount(a))}for(let i=0;i<node.S;i++)for(let a=0;a<(1<<node.S);a++)if(a&(1<<i))F[a]=Math.max(F[a],F[a^(1<<i)]);node.cache=F;}
 let F=node.cache,best=0;for(let a=0;a<F.length;a++)if(F[a]<k&&bitCount(a)>bitCount(best))best=a;
 let net=node.M^((best)<<node.lo);A(TR.every(({m})=>bitCount(m&node.M)<k||(m&net)!==0),'actual optimal local leaf net hits every qualifying local physical trace');res.localNetOptimalChecks++;return net
 }
 let profile=[],D1=q(0),D2=q(0),unlevel=0;
 for(let r=1;r<=N;r++){
  if(r<=p){profile.push({r,cut:null,cover:N});continue;}
  let C=stop(root,r),sel=new Set(C.map(v=>v.id)),net=0;for(let n of all){A(sel.has(n.id)===(p*n.l<r&&r<=p*n.L),'exact interval of record cut membership');res.recordMembershipChecks++}
  let topRep=0;for(let n of C){A(n.S*p>=r&&q(n.S).cmp(B0.mul(q(r,p)))<0,'cut mass lies on both sides of prescribed scale ratio');res.pointwiseCutSizeChecks++;topRep|=1<<n.lo;net|=localNet(n,Math.ceil(r/p));D1=D1.add(q(n.S*log2ceilRatio(p*n.S,r),N*r))}
  net|=topRep;A(C.length*r<=p*N,'cut representative cardinality charge');if(C.length>1&&new Set(C.map(n=>{let d=0;for(let v=n;v.parent;v=v.parent)d++;return d})).size>1)unlevel++;
  for(let {m,h} of TR)if(h>=r){A((m&net)!==0,'adaptive actual leaf cover hits all heavy physical balls');res.actualCoverChecks++;if((m&topRep)===0){A(C.filter(n=>(m&n.M)!==0).length<=p&&C.some(n=>bitCount(m&n.M)>=Math.ceil(r/p)),'true missed-rep ball concentrates threshold into one partial node');res.partialPigeonholeChecks++;}}
  if(tb.curve<0){A(C.length===1&&C[0]===root,'binary comb stops at root whenever t>1');res.combWidthObstructionChecks++}
  profile.push({r,cut:C.map(v=>({lo:v.lo,size:v.S})),cover:bitCount(net)});
 }
 for(let n of all)for(let r=Math.max(p,p*n.l)+1;r<=Math.min(N,p*n.L);r++)D2=D2.add(q(n.S*log2ceilRatio(p*n.S,r),N*r));
 A(D1.eq(D2),'exact rational sum of dyadic logarithm over adaptive cuts equals independent record interval sum');res.recordDyadicHarmonicChecks++;
 res.banks.push({N,curve:tb.curve,nodes:all.length,allCuts:CS.length,traceCount:TR.length,p,maxWidth,B:B0.str(),nonlevelThresholds:unlevel,exactDyadicHarmonicBudget:D1.str(),profile});
}
if(typeof console!=="undefined")console.log(JSON.stringify(res,null,2));else text(JSON.stringify(res,null,2));
