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

const out0={banks:[],traceRayChecks:0,traceSigns:0,exactTraceMasks:0,cutPartitionChecks:0,badEdgeMembershipChecks:0,physicalWidthChecks:0,goodMassChecks:0,actualLocalNetChecks:0,actualCoverChecks:0,badHeavyChecks:0,goodHeavyChecks:0,exactHarmonicDecompositionChecks:0,smallExceptionChecks:0};
function balanced(n){if(n===1)return 1;return [balanced(n/2),balanced(n/2)]}
let specs=[{spec:[1,balanced(16)],curve:true,p:4},{spec:[[[2,1],3],[1,[2,2]],4],curve:true,p:4},{spec:combTree(13),curve:false,p:1}];
for(let tb of specs){
 let all=[],root=mkTree(tb.spec,0,null,all),N=root.S,stock=[],p=tb.p;
 if(tb.curve){let a=q(1);for(let i=0;i<N;i++){a=a.add(dyad((i%5)*4));stock.push(v(a,a.pow(2),a.pow(3)));}}
 else{for(let attempt=0;attempt<40;attempt++){stock=Array.from({length:N},()=>v(rng(10001)-5000,rng(10001)-5000,rng(10001)-5000));if(generic(stock))break;stock=[]}}
 A(stock.length===N&&generic(stock),'actual generic geometric stock');
 let {U}=rows(stock);U.push([0n,0n,0n,0n,1n]);let traces=new Set();
 for(let ix of comb(N+1,4)){let W=ix.map(i=>U[i]),ray=[];for(let k=0;k<5;k++)ray.push((k%2?-1n:1n)*det(W.map(a=>a.filter((_,j)=>j!==k))));A(ray.some(x=>x!==0n),'arrangement ray');out0.traceRayChecks++;let pos=0;for(let j=0;j<N+1;j++){let f=U[j].reduce((s,a,k)=>s+a*ray[k],0n);A((f===0n)===ix.includes(j),'exact arrangement signs');if(f>0n)pos|=1<<j;out0.traceSigns++}
  let free=ix.reduce((m,j)=>m|1<<j,0),known=((1<<(N+1))-1)^free;for(let sg=0;sg<2;sg++){let start=sg?known^pos:pos;for(let m=0;m<16;m++){let f=start;for(let j=0;j<4;j++)if((m>>j)&1)f|=1<<ix[j];if((f&(1<<N))===0)traces.add(f)}}
 }
 const choose=(n,k)=>{let x=1;for(let i=1;i<=k;i++)x=x*(n+1-i)/i;return x};A(traces.size===Array.from({length:5},(_,k)=>choose(N,k)).reduce((s,x)=>s+x,0),'complete actual ball trace inventory');out0.exactTraceMasks+=traces.size;
 let TR=[...traces].map(m=>({m,h:bitCount(m)})),cache=new Map();
 function localNet(mask,k){if(bitCount(mask)<k)return 0;let info=cache.get(mask);if(!info){let ix=range(N).filter(i=>mask&(1<<i)),len=ix.length,F=new Uint8Array(1<<len);for(let {m} of TR){let a=0;for(let i=0;i<len;i++)if(m&(1<<ix[i]))a|=1<<i;F[a]=Math.max(F[a],bitCount(a));}for(let i=0;i<len;i++)for(let a=0;a<F.length;a++)if(a&(1<<i))F[a]=Math.max(F[a],F[a^(1<<i)]);info={F,ix};cache.set(mask,info)}
   let {F,ix}=info,best=0;for(let a=0;a<F.length;a++)if(F[a]<k&&bitCount(a)>bitCount(best))best=a;let net=0;for(let i=0;i<ix.length;i++)if((best&(1<<i))===0)net|=1<<ix[i];A(TR.every(({m})=>bitCount(m&mask)<k||(m&net)!==0),'actual optimal net on arbitrary subset of leaf stock');out0.actualLocalNetChecks++;return net
 }
 let bProfiles=[];
 for(let B0 of [q(2),q(5,2),q(3),q(4),q(8),q(32)]){
  let profile=[],E1=q(0),E2=q(0);
  for(let r=1;r<=N;r++){if(r<=2*p){profile.push({r,good:0,bad:0,net:N});continue;}
   let t=q(r,2*p),Bt=t.mul(B0),good=[],bad=[];function cut(n){A(n.S*p*2>=r,'each reached node at least t');if(q(n.S).cmp(Bt)<=0){good.push(n);return}for(let c of n.children){if(q(c.S).cmp(t)<0)bad.push(c);else cut(c)}}cut(root);
   let allC=[...good,...bad],M=0;for(let n of allC){A((M&n.M)===0,'true trimmed cut disjoint');M|=n.M}A(M===root.M,'trimmed cut complete');out0.cutPartitionChecks++;
   let badIds=new Set(bad.map(n=>n.id)),E=bad.reduce((s,n)=>s+n.S,0),badMask=bad.reduce((s,n)=>s|n.M,0),goodMask=root.M^badMask;
   for(let n of all){let cond=!!n.parent&&q(n.S).cmp(t)<0&&q(n.parent.S).cmp(Bt)>0;A(badIds.has(n.id)===cond,'exact bad edge membership from independent formula');out0.badEdgeMembershipChecks++}
   A(bitCount(badMask)===E,'actual bad stock size');E1=E1.add(q(E,N*r));
   let goodRep=0,G=0;for(let n of good){A(q(n.S).cmp(t)>=0&&q(n.S).cmp(Bt)<=0,'all good cut masses within exact adaptive window');out0.goodMassChecks++;goodRep|=1<<n.lo;G|=localNet(n.M,Math.ceil(r/(2*p)))}
   G|=goodRep;let Qbad=localNet(badMask,Math.ceil(r/2)),net=G|Qbad;
   for(let {m,h} of TR){let partial=allC.filter(n=>(m&n.M)!==0&&(m&n.M)!==n.M).length;A(partial<=p,'exact arbitrary trimmed antichain width');out0.physicalWidthChecks++;if(h>=r){A((m&net)!==0,'actual trimmed global net hits every qualifying true ball');out0.actualCoverChecks++;
    if(bitCount(m&badMask)>=Math.ceil(r/2)){A((m&Qbad)!==0,'actual bad-stock heavy net hits');out0.badHeavyChecks++}
    else{A(bitCount(m&goodMask)>=Math.ceil(r/2)&&(m&G)!==0,'actual good-stock heavy net hits');out0.goodHeavyChecks++;if((m&goodRep)===0)A(good.some(n=>bitCount(m&n.M)>=Math.ceil(r/(2*p))),'actual good heavy trace concentrated in one partial cut node');}
   }}
   if(N===17&&B0.eq(2)){A(E===1,'root singleton exception is the sole set-aside label');out0.smallExceptionChecks++}
   profile.push({r,good:good.length,bad:bad.length,E,net:bitCount(net)});
  }
  for(let n of all)if(n.parent)for(let r=2*p+1;r<=N;r++){if(n.S*2*p<r&&q(n.parent.S*2*p).cmp(q(r).mul(B0))>0)E2=E2.add(q(n.S,N*r))}
  A(E1.eq(E2),'independently summed exact harmonic bad mass per threshold equals all edge intervals');out0.exactHarmonicDecompositionChecks++;
  bProfiles.push({B:B0.str(),badHarmonic:E1.str(),profile});
 }
 out0.banks.push({N,p,nodes:all.length,traces:TR.length,profiles:bProfiles});
}
if(typeof console!=="undefined")console.log(JSON.stringify(out0,null,2));else text(JSON.stringify(out0,null,2));
