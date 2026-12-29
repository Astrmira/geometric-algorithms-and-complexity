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

const Qsum=a=>a.reduce((s,x)=>s.add(x),q(0)),dot=(a,b)=>Qsum(a.map((x,i)=>x.mul(b[i]))),sub=(a,b)=>a.map((x,i)=>x.sub(b[i])),l1=a=>Qsum(a.map(x=>x.abs())),norm2=a=>dot(a,a);
const scale=(a,c)=>a.map(x=>x.mul(c)),add=(a,b)=>a.map((x,i)=>x.add(b[i]));
function solve(A,b){
  const n=A.length,T=A.map((r,i)=>[...r,b[i]]);
  for(let k=0;k<n;k++){
    let i=k;while(i<n&&!T[i][k].sign())i++;
    assert(i<n,"singular rational solve");
    [T[k],T[i]]=[T[i],T[k]];let z=T[k][k];T[k]=T[k].map(v=>v.div(z));
    for(let j=0;j<n;j++)if(j!==k){let v=T[j][k];if(v.sign())T[j]=T[j].map((x,l)=>x.sub(v.mul(T[k][l])))}
  }
  return T.map(r=>r[n]);
}
function det(A){
  const n=A.length,T=A.map(r=>r.slice());let d=q(1);
  for(let k=0;k<n;k++){
    let i=k;while(i<n&&!T[i][k].sign())i++;
    if(i===n)return q(0);
    if(i!==k){[T[i],T[k]]=[T[k],T[i]];d=d.neg()}
    const p=T[k][k];d=d.mul(p);
    for(let j=k+1;j<n;j++)if(T[j][k].sign()){
      let v=T[j][k].div(p);
      for(let l=k+1;l<n;l++)T[j][l]=T[j][l].sub(v.mul(T[k][l]));
      T[j][k]=q(0);
    }
  }return d;
}
const gram=(A)=>A.map(x=>A.map(y=>dot(x,y)));
function ev(x){
  const [a,b,c,d]=x;
  return [q(1),a,b,c,d,a.mul(a),b.mul(b),c.mul(c),a.mul(b),a.mul(c),a.mul(d),b.mul(c),b.mul(d),c.mul(d)];
}
const unit=(i,s=1)=>Array.from({length:4},(_,j)=>q(i===j?s:0));
function rot(a,b,t){
  assert(dot(a,b).eq(0)&&norm2(a).eq(1)&&norm2(b).eq(1));
  let den=q(1).add(t.pow(2));
  return add(scale(a,q(1).sub(t.pow(2)).div(den)),scale(b,t.mul(2).div(den)));
}
function affDist2(x,A){
  if(A.length===1)return norm2(sub(x,A[0]));
  const W=A.slice(1).map(a=>sub(a,A[0])),v=sub(x,A[0]),c=solve(gram(W),W.map(a=>dot(a,v)));
  return norm2(sub(v,W.reduce((s,a,i)=>add(s,scale(a,c[i])),Array(4).fill(q(0)))));
}
function comb(n,r,cb){let ar=[];function f(j){if(ar.length===r){cb(ar.slice());return}for(let i=j;i<=n-(r-ar.length);i++){ar.push(i);f(i+1);ar.pop()}}f(0)}




function pop(x){let s=0;while(x){x&=x-1;s++}return s;}
function detB(A){let T=A.map(x=>x.slice()),d=1n,sgn=1n,n=T.length;for(let i=0;i<n-1;i++){let j=i;while(j<n&&T[j][i]===0n)j++;if(j===n)return 0n;if(j!==i){[T[i],T[j]]=[T[j],T[i]];sgn=-sgn}let p=T[i][i];for(let r=i+1;r<n;r++)for(let c=i+1;c<n;c++)T[r][c]=(T[r][c]*p-T[r][i]*T[i][c])/d;for(let r=i+1;r<n;r++)T[r][i]=0n;d=p}return sgn*T[n-1][n-1]}
function null4(A){return Array.from({length:5},(_,i)=>detB(A.map(r=>r.filter((_,j)=>j!==i)))*(i%2?-1n:1n))}
function combB(n,r,f){let a=[];function g(i){if(a.length===r){f(a.slice());return}for(let j=i;j<=n-(r-a.length);j++){a.push(j);g(j+1);a.pop()}}g(0)}
function dotB(a,b){return a.reduce((s,v,i)=>s+v*b[i],0n)}
function scores(P,w){let pos=0,zero=0;for(let i=0;i<P.length;i++){let z=dotB(P[i],w);if(z>0n)pos|=1<<i;if(z===0n)zero|=1<<i}return {pos,zero,w}}
function candidates(X){const P=X.map(p=>[...p.map(BigInt),1n,p.reduce((s,v)=>s+BigInt(v)**2n,0n)]),O=[];
 combB(P.length,4,I=>{let w=null4(I.map(i=>P[i]));assert(w[4]!==0n);if(w[4]>0n)w=w.map(x=>-x);let g=scores(P,w);assert(pop(g.zero)===4);O.push(g)});
 combB(P.length,3,I=>{let w=null4(I.map(i=>P[i]).concat([[0n,0n,0n,0n,1n]]));assert(w.some(x=>x!==0n)&&w[4]===0n);let g=scores(P,w);assert(pop(g.zero)===3);O.push(g,scores(P,w.map(x=>-x)))});
 return O;
}


const certs=[{"seed":9,"points":[[28,4,-26],[-26,-6,15],[18,14,-13],[31,11,4],[-31,29,-20],[-25,-6,28],[-15,-9,19],[-27,-28,-22],[-18,-14,29],[-3,11,-13],[24,16,-6],[25,2,-19],[-4,-17,-9],[26,7,-29],[-2,-25,-29],[25,0,-4],[29,22,4],[-26,26,-26],[14,2,-13],[23,-1,-28],[-10,30,31],[-11,-1,-22],[-22,14,27],[-25,1,-18]]},{"seed":12,"points":[[4,-21,17],[-30,-13,-21],[15,-27,-2],[-3,25,-14],[-25,-10,19],[4,7,12],[12,18,4],[-2,-31,23],[-30,18,-14],[-12,-7,-15],[-10,-13,-21],[26,5,-16],[-15,-2,31],[18,29,-3],[31,-17,-5],[-29,1,-26],[-28,17,21],[-23,6,16],[1,-2,28],[18,-4,-17],[-6,-30,-2],[0,16,30],[-20,7,15],[8,16,-11]]}];

const N=24,ALL=(1<<24)-1,B=25;
const params={9:{L:15174696,lo:[8,6],hi:[11,6],low:8421376,high:262144,allLow:[4100,8421376],allHigh:[262144]},12:{L:5090208,lo:[8,7],hi:[11,10],low:262656,high:32,allLow:[9,131076,262656,4194308],allHigh:[32]}};
function traces(X){const C=candidates(X),H=new Set();for(let c of C){if(c.w[4]===0n)continue;for(let z=c.zero;;z=(z-1)&c.zero){H.add((c.pos|z)>>>0);if(!z)break}}return [...H]}
function optimum(T,L,r,max=2){const H=ALL^L,val=t=>B*pop(t&H)+pop(t&L),heavy=T.filter(t=>val(t)>=r),out=[];let checks=0;
 for(let k=0;k<=max;k++){combB(N,k,I=>{let m=I.reduce((s,j)=>s|(1<<j),0),ok=true;for(let t of heavy){checks++;if((t&m)===0){ok=false;break}}if(ok)out.push(m)});if(out.length)return {best:k,masks:out.sort((a,b)=>a-b),heavy:heavy.length,checks};}
 throw Error("no optimum");
}
function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}
function centerIndex(mask){assert(pop(mask)===1);return 31-Math.clz32(mask)}
const exp=[25,101],eps=p2(-140),G=p2(42);
function rotateSigned(x,c){if(c===0)return x; if(c===1)return [x[2],x[0].neg(),x[1]];return [x[1].neg(),x[2],x[0]];}
function copyStock(X,L,high,t,c,offset){
 const q0=X[centerIndex(high)].map(x=>q(x)),labels=[],cent=[];
 for(let j=0;j<X.length;j++){let p=add(rotateSigned(sub(X[j].map(x=>q(x)),q0),c),offset),w=(L>>j)&1?1:t;cent.push({p,j,heavy:w===t});
   for(let u=0;u<w;u++){const z=add(p,[eps.mul(u),eps.mul(2*u),eps.mul(3*u)]);labels.push({p:z,j,marked:j===centerIndex(high),c});}
 }
 return {labels,cent,mark:offset};
}
function planeMiss(X,L,hi,t,Bn){
 const offsets=[[q(0),q(0),q(0)],[G,q(0),q(0)],[q(0),G,q(0)]].slice(0,Bn);
 const A=offsets.map((o,i)=>copyStock(X,L,hi,t,i,o)),pts=A.flatMap(x=>x.labels),source=A.flatMap(x=>x.cent.filter(p=>p.heavy));
 const axis=sub(offsets[1],offsets[0]);
 let nvec;
 if(Bn===2){
   nvec=[q(0),q(1),q(13)];
   assert(dot(nvec,axis).eq(0));
   // Select a generic exact plane among (0,1,j), avoiding all source centers not on the mark line.
   for(let k=1;k<1000;k++){let d=[q(0),q(1),q(k)],ok=source.every(x=>x.p[1].eq(0)&&x.p[2].eq(0)||dot(d,x.p).sign()!==0);if(ok){nvec=d;break}}
 }else nvec=[q(0),q(0),q(1)];
 let pos=source.filter(x=>dot(nvec,x.p).sign()>0).length,negc=source.filter(x=>dot(nvec,x.p).sign()<0).length;let n=nvec;if(negc>pos){n=scale(nvec,q(-1));[pos,negc]=[negc,pos]}
 assert(pos>= (Bn===2?12:17),"two or three copies heavy centers");
 let positive=pts.filter(x=>dot(n,x.p).sign()>0 && ((L>>x.j)&1)===0),mu=positive.map(x=>dot(n,x.p)).reduce((a,b)=>a.cmp(b)<0?a:b),b=mu.div(-4);
 let size=pts.map(x=>norm2(x.p)).reduce((a,b)=>a.cmp(b)>0?a:b),c=mu.div(size.add(1).mul(-4));
 let hit=0,markedMiss=0;
 for(let x of pts){let sc=dot(n,x.p).add(b).add(c.mul(norm2(x.p)));if(x.marked){assert(sc.sign()<0);markedMiss++}if(sc.sign()>0)hit++}
 assert(c.sign()<0&&hit>=12*t,"actual missed mixed finite ball");
 return {copies:Bn,labels:pts.length,positiveHeavyCenters:pos,negativeHeavyCenters:negc,markedMiss,hit,ball:[...n,b,c].map(x=>x.str())};
}
const out=[];
for(let z of certs){let Z=params[z.seed],T=traces(z.points),L=Z.L,lo=optimum(T,L,Z.lo[0]*B+Z.lo[1]),hi=optimum(T,L,Z.hi[0]*B+Z.hi[1]);assert(lo.best===2&&hi.best===1&&same(lo.masks,Z.allLow)&&same(hi.masks,Z.allHigh),"independent complete small-cardinality optimum search");
 assert(lo.masks.every(a=>hi.masks.every(b=>(a&b)!==b)),"no nested coarse optima");
 assert((Z.low&L)===Z.low&&(Z.high&L)===Z.high,"all representative marks singleton");
 const inst=exp.map(t=>{assert(t>=25&&eps.mul(3*t).cmp(p2(-96))<0);
   return {t,labels:11+13*t,low:Z.lo[0]*t+Z.lo[1],high:Z.hi[0]*t+Z.hi[1],cloneMaxShift:eps.mul(3*t).str(),mixed:[planeMiss(z.points,L,Z.high,t,2),planeMiss(z.points,L,Z.high,t,3)]};
 });
 out.push({seed:z.seed,L,lowFormula:Z.lo,highFormula:Z.hi,lowOpt:lo,highOpt:hi,lowSingleton:Z.low,highSingleton:Z.high,minimax:"3/2",inst});
}
console.log(JSON.stringify(out));
