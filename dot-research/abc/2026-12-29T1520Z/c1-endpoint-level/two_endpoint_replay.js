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

const ck=assert,kap=q(1,4096),A=q(1,2),s=q(1,4),f=x=>x.pow(2).sub(x),g=y=>y.sub(s).mul(4).div(q(1).add(y.pow(2)));
let C={literal:0,trace:0,near:0,intervalDisjoint:0,axialDepth:0,angularDepth:0,jointDepth:0,strictRanks:0,physicalOutside:0};
function V(y){let D=q(1).add(y.pow(2));return [q(1).sub(y.pow(2)).div(D),y.mul(2).div(D)]}
function inverse(z,L){let a=s,b=q(3,5);ck(g(a).cmp(z)<0&&g(b).cmp(z)>0,'inverse bracket');for(let j=0;j<Math.max(92,7*L);j++){let t=a.add(b).div(2);if(g(t).cmp(z)<0)a=t;else b=t}return a.add(b).div(2)}
function pref(M,L){let a=[],p=0;for(let k=L-1;k>=0;k--)if(M>>k&1){let size=1<<k;a.push({start:p,size,depth:L-k});p+=size}ck(p===M,'prefix decomposition');return a}
function first(i,l,u,L){for(let d=0;d<=L;d++){let sz=1<<(L-d),lo=Math.floor(i/sz)*sz;if(lo>=l&&lo+sz<=u)return d}throw Error('no complete slab')}
function run(L,B){let N=1<<L,M=0,S=0;for(let k=L-2;k>=0;k-=2)M+=1<<k;for(let k=L-1;k>=0;k-=2)S+=1<<k;let Ystart=N-S;
 let xb=pref(M,L).filter(v=>v.size>=B),yb=pref(S,L).map(v=>({...v,start:N-v.start-v.size})).reverse();yb=yb.slice(0,-1).filter(v=>v.size>=B);let D=Math.min(xb.length,yb.length);ck(D>=2,'both depth chains');
 let H=[],hitMap=new Map(),rankLab=Array(N).fill(-1),chosenY=new Map(),mu=q(1,BigInt(M+1)**5n);
 for(let j=0;j<D;j++){let x=xb[j],y=yb[j];for(let k=0;k<B;k++){let i=x.start+Math.floor((k+.5)*x.size/B),r=y.start+Math.floor((k+.5)*y.size/B),xx=q(i+1,2*(M+1)),yy=inverse(f(xx).neg().sub(mu),L);ck(!hitMap.has(i)&&rankLab[r]===-1,'hit positions distinct');hitMap.set(i,{r,xx,yy,px:x.depth,py:y.depth});rankLab[r]=i;chosenY.set(r,yy);H.push(i)}}
 let prefixDummy=Array.from({length:M},(_,i)=>i).filter(i=>!hitMap.has(i)),firstHigh=N-prefixDummy.length;ck(Math.max(...chosenY.keys())<firstHigh&&firstHigh>=Ystart,'high dummy slots available');
 for(let [k,i] of prefixDummy.entries()){ck(rankLab[firstHigh+k]===-1,'high slot');rankLab[firstHigh+k]=i}
 let out=M;for(let j=0;j<N;j++)if(rankLab[j]===-1){rankLab[j]=out++;}ck(out===N,'rank permutation');
 let anchors=[{r:q(-1),y:q(0)},{r:q(2*Ystart-1,2),y:s},...[...chosenY].map(([r,y])=>({r:q(r),y})),{r:q(firstHigh),y:q(3,4)},{r:q(N),y:q(9,10)}].sort((a,b)=>a.r.cmp(b.r));for(let j=1;j<anchors.length;j++)ck(anchors[j-1].r.cmp(anchors[j].r)<0&&anchors[j-1].y.cmp(anchors[j].y)<0,'strict anchor order');
 let yy=[],j=0;for(let r=0;r<N;r++){while(anchors[j+1].r.cmp(q(r))<0)j++;let l=anchors[j],h=anchors[j+1],z=q(r).sub(l.r).div(h.r.sub(l.r));yy[r]=l.y.add(h.y.sub(l.y).mul(z));if(r)ck(yy[r-1].cmp(yy[r])<0,'strict Y order');ck((yy[r].cmp(s)>0)===(r>=Ystart),'exact suffix rank');C.strictRanks++}
 let R2=q(1).add(A.pow(2)).add(q(1,4).pow(2)).add(q(1)).add(q(1,2)),xc=q(1,4),zc=q(-1);
 let hitScores=[],joint=new Map(),pairs=new Map();
 for(let r=0;r<N;r++){let i=rankLab[r],x=i<M?q(i+1,2*(M+1)):q(10).add(q(i-M,N)),y=yy[r],vv=V(y),fv=f(x),gv=g(y),actual=x.sub(A).pow(2).add(vv[0].sub(xc).pow(2)).add(vv[1].sub(zc).pow(2)).sub(R2);ck(actual.eq(fv.add(gv)),'literal actual ball');C.literal++;let h=hitMap.get(i);ck(actual.sign()!==0&&(actual.sign()<0)===Boolean(h),'exact wanted trace');C.trace++;
  if(i>=M){ck(actual.sign()>0,'outside misses');C.physicalOutside++}
  if(h){ck(x.cmp(A)<0&&y.cmp(s)>0&&y.eq(h.yy),'one monotone product');let px=first(i,0,M,L),py=first(r,Ystart,N,L);ck(px===h.px,'X canonical depth');ck(py===h.py,'Y canonical depth');C.axialDepth++;C.angularDepth++;let d=Math.max(px,py);joint.set(d,(joint.get(d)||0)+1);let key=px+'/'+py;pairs.set(key,(pairs.get(key)||0)+1);C.jointDepth++;
   let md=fv.add(gv).neg(),ratio=fv.abs().div(y.sub(s).mul(4));ck(md.cmp(mu.div(2))>0&&md.cmp(mu.mul(2))<0&&ratio.cmp(q(1,2))>0&&ratio.cmp(2)<0,'near residual');C.near++;hitScores.push({i,a:gv.sub(kap.mul(md)),b:fv.neg().add(kap.mul(md))});
  }
 }
 hitScores.sort((a,b)=>a.i-b.i);for(let i=1;i<hitScores.length;i++){ck(hitScores[i-1].b.cmp(hitScores[i].a)<0,'expanded score intervals disjoint');C.intervalDisjoint++}
 ck([...pairs.values()].every(x=>x===B)&&Math.max(...joint.values())<=2*B,'joint depth mass spread');return {L,N,prefixX:M,suffixY:S,B,hit:H.length,depthPairs:[...pairs],jointLevels:[...joint].sort((a,b)=>a[0]-b[0]),maxPairShare:B/H.length,maxJointShare:Math.max(...joint.values())/H.length};
}
let result={checks:C,stocks:[run(8,2),run(10,4),run(12,8)]};
if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;