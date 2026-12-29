"use strict";
const assert=(v,m)=>{if(!v)throw Error(m)};
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a};
class Q{
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}assert(d>0n,'den');let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(v){v=as(v);return new Q(this.n*v.d+v.n*this.d,this.d*v.d)}
 sub(v){v=as(v);return new Q(this.n*v.d-v.n*this.d,this.d*v.d)}
 mul(v){v=as(v);return new Q(this.n*v.n,this.d*v.d)}
 div(v){v=as(v);return new Q(this.n*v.d,this.d*v.n)}
 neg(){return new Q(-this.n,this.d)} abs(){return this.n<0n?this.neg():this}
 cmp(v){v=as(v);let a=this.n*v.d-v.n*this.d;return a<0n?-1:a>0n?1:0}
 sign(){return this.n<0n?-1:this.n>0n?1:0} eq(v){return this.cmp(v)===0}
 floor(){let q=this.n/this.d;return this.n<0n&&this.n%this.d?q-1n:q}
 pow(e){return new Q(this.n**BigInt(e),this.d**BigInt(e))}
 str(){return this.n+'/'+this.d}
}
const as=x=>x instanceof Q?x:new Q(x), q=(a,b=1)=>new Q(BigInt(a),BigInt(b)), p2=e=>e>=0?q(1n<<BigInt(e)):q(1n,1n<<BigInt(-e));
const max=(...a)=>a.reduce((x,y)=>x.cmp(y)>=0?x:y),min=(...a)=>a.reduce((x,y)=>x.cmp(y)<=0?x:y);
function flog(x){assert(x.sign()>0,'log');let e=x.n.toString(2).length-x.d.toString(2).length;if(x.cmp(p2(e))<0)e--;assert(x.cmp(p2(e))>=0&&x.cmp(p2(e+1))<0,'log cert');return e}
function gridIdx(y,k,g){let n=k>=0?y.n<<BigInt(k):y.n,d=k>=0?y.d:y.d<<BigInt(-k);if(g){n=3n*n-BigInt(k%2===0?1:-1)*d;d*=3n}let t=n/d;return n<0n&&n%d?t-1n:t}
function sameCell(y,s,k,g){return gridIdx(y,k,g)===gridIdx(s,k,g)}

const ck=assert,kap=q(1,4096);
let C={literal:0,trace:0,near:0,intervalDisjoint:0,levels:0};
function V(y){let D=q(1).add(y.pow(2));return [q(1).sub(y.pow(2)).div(D),y.mul(2).div(D)]}
const g=y=>y.mul(4).div(q(1).add(y.pow(2)));
function inverse(v,steps){let l=q(0),h=q(1,2);ck(g(l).cmp(v)<0&&g(h).cmp(v)>0,'strict bracket');for(let j=0;j<steps;j++){let z=l.add(h).div(2);if(g(z).cmp(v)<0)l=z;else h=z}return l.add(h).div(2)}
function run(L,B){let N=1<<L,M=0;for(let k=L-1;k>=0;k-=2)M+=(1<<k);
 let blocks=[],p=0;for(let k=L-1;k>=0;k--)if(M>>k&1){let size=1<<k,depth=L-k;blocks.push({start:p,size,depth});p+=size}ck(p===M,'prefix blocks');
 let chosen=new Map();for(let b of blocks)if(b.size>=B){for(let j=0;j<B;j++){let i=b.start+Math.floor((j+.5)*b.size/B);ck(!chosen.has(i),'distinct hits');chosen.set(i,b.depth)}}
 let A=q(2*M+1,2*(N+1)),R2=q(2).add(A.pow(2)),mu=q(1,BigInt(N+1)**5n),f=x=>x.pow(2).sub(A.mul(x).mul(2)),H=[],fn=0,depths=new Map();
 for(let i=0;i<N;i++){let x=q(i+1,N+1),fv=f(x),is=chosen.has(i),y=is?inverse(fv.neg().sub(mu),Math.max(92,7*L)):q(3,4),gv=g(y),vv=V(y),pow=x.sub(A).pow(2).add(vv[0].pow(2)).add(vv[1].add(1).pow(2)).sub(R2);ck(pow.eq(fv.add(gv)),'literal unit-cylinder ball');C.literal++;ck(pow.sign()!==0&&(pow.sign()<0)===is,'exact selected hits');C.trace++;
  if(is){ck(x.cmp(A)<0,'inside monotone prefix');let d=-1;for(let lev=0;lev<=L;lev++){let s=1<<(L-lev),lo=Math.floor(i/s)*s;if(lo+s<=M){d=lev;break}}ck(d===chosen.get(i),'first whole rank block exactly');C.levels++;depths.set(d,(depths.get(d)||0)+1);
   let a=gv,b=fv.neg(),m=b.sub(a),ratio=fv.abs().div(y.mul(4));ck(m.cmp(mu.div(2))>0&&m.cmp(mu.mul(2))<0,'tiny true residual');ck(ratio.cmp(q(1,2))>0&&ratio.cmp(2)<0,'genuinely near component');C.near++;
   H.push({i,a,b,m,start:a.sub(kap.mul(m)),end:b.add(kap.mul(m))});
  }
 }
 for(let i=1;i<H.length;i++){ck(H[i-1].end.cmp(H[i].start)<0,'expanded score intervals disjoint');C.intervalDisjoint++}
 let hist=[...depths].sort((a,b)=>a[0]-b[0]);ck(hist.every(([d,v])=>v===B),'equal depth bands');
 let remaining=H.length,Acounts=[];for(let [depth,count] of hist){remaining-=count;Acounts.push({depth,marks:count,remaining});}
 return {L,N,prefix:M,B,hit:H.length,levels:hist.length,maxLevelShare:B/H.length,levelProfile:Acounts,rootOverlapDepth:1};
}
let result={checks:C,stocks:[run(7,2),run(9,4),run(11,8),run(13,16)]};
if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;