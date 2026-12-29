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

const groups=[],W=[0,4,27,0,11,9,41,1,15,58,0,12],NN=4*W.length,M=NN*NN,T=q(18n*BigInt(M)**3n+2n),Dmax=q(1+NN*NN+NN**4),gap=p2(80);
assert(gap.cmp(T.mul(Dmax.add(1)).mul(4))>0);
let start=q(1),ix=0;
for(let w of W){let end=start.mul(p2(w)),s=[start,start.mul(p2(Math.floor(w/3))),start.mul(p2(Math.floor(2*w/3))),end];
 let labels=s.map(v=>{let t=++ix;return {s:v,d:[q(1),q(t),q(t*t)]}});
 groups.push({start,end,labels});start=end.mul(gap);
}
const flat=groups.flatMap(g=>g.labels);let gpChecks=0;
comb(flat.length,3,idx=>{assert(det(idx.map(i=>flat[i].d)).sign(),"no collinear direction labels");gpChecks++});
function run(h,C){
 let rad2=norm2(h).div(4).sub(C);if(rad2.sign()<=0)return null;
 let H=flat.map(z=>dot(h,z.d)),m=max(...H.map(x=>x.abs())),low=m.sign()?H.map(v=>v.abs().cmp(m.div(T))<0):H.map(()=>false);
 let nLow=low.filter(Boolean).length;assert(nLow<=2);
 let top=m.sign()?{lo:min(...H.filter((_,i)=>!low[i]).map(v=>v.abs())),hi:m}:null;
 let g=flat.map(z=>z.s.mul(norm2(z.d)).add(C.div(z.s))),actual=flat.map((_,i)=>H[i].cmp(g[i])>0),c=scale(h,q(1,2));
 for(let i=0;i<flat.length;i++)assert(rad2.sub(norm2(sub(scale(flat[i].d,flat[i].s),c))).eq(flat[i].s.mul(H[i].sub(g[i]))));
 let rec=[],off=0,exc=0,excSpan=0,mid=0,win=[];
 for(let G of groups){
  let n=G.labels.length,ex=false,domain,sg;
  if(C.sign()>=0){ex=C.sign()>0&&G.start.pow(2).cmp(C)<=0&&G.end.pow(2).cmp(C)>=0;domain=G.end.pow(2).cmp(C)<0?0:1;sg=1}
  else{let Q=C.neg(),a=Q.div(Dmax.mul(2)),b=Q.mul(2);ex=G.end.pow(2).cmp(a)>=0&&G.start.pow(2).cmp(b)<=0;domain=G.end.pow(2).cmp(a)<0?0:1;sg=domain===0?-1:1}
  if(ex){rec.push({kind:'ex',off,n});exc++;mid++;off+=n;continue}
  let vals=g.slice(off,off+n),lo=min(...vals.map(v=>v.abs())),hi=max(...vals.map(v=>v.abs()));assert(vals.every(v=>v.sign()===sg));
  if(top&&lo.cmp(top.hi)<=0&&hi.cmp(top.lo)>=0){rec.push({kind:'ex',off,n});exc++;excSpan++}
  else rec.push({kind:'win',off,n,domain,sg,component:top&&lo.cmp(top.hi)>0?1:0,th:vals[0]});
  off+=n;
 }
 assert(mid<=1&&excSpan<=2&&exc<=3);
 let cur=null,hit=Array(flat.length).fill(false),lowWindows=0,windowFragments=0,removed=0;
 for(let z of rec){
  if(z.kind==='ex'){cur=null;for(let i=z.off;i<z.off+z.n;i++)hit[i]=actual[i];continue}
  if(cur&&cur.domain===z.domain&&cur.sg===z.sg&&cur.component===z.component&&cur.off+cur.n===z.off)cur.n+=z.n;
  else{cur={...z};win.push(cur)}
 }
 assert(win.length<=4);
 for(let w of win){
  let live=false;
  for(let i=w.off;i<w.off+w.n;i++){
    if(low[i]){if(actual[i]){hit[i]=true;lowWindows++}live=false;removed++;continue}
    if(!live){windowFragments++;live=true}
    let z=H[i].cmp(w.th)>0;assert(z===actual[i]);hit[i]=z;
  }
 }
 assert(windowFragments+lowWindows<=8);assert(hit.every((x,i)=>x===actual[i]));
 return {nLow,exc,excSpan,mid,rawWindows:win.length,windowFragments,lowWindows,removed,physicalChecks:flat.length,hitCount:actual.filter(Boolean).length};
}
let tally={balls:0,lowLabels:0,exceptions:0,spanExceptions:0,middle:0,rawWindows:0,windowFragments:0,singletonWindows:0,removed:0,physicalChecks:0,hits:0,maxExceptions:0,maxPieces:0,maxLow:0,bothLow:0,nonempty:0},hist={};
function test(h,C){let r=run(h,C);if(!r)return;tally.balls++;tally.lowLabels+=r.nLow;tally.exceptions+=r.exc;tally.spanExceptions+=r.excSpan;tally.middle+=r.mid;tally.rawWindows+=r.rawWindows;tally.windowFragments+=r.windowFragments;tally.singletonWindows+=r.lowWindows;tally.removed+=r.removed;tally.physicalChecks+=r.physicalChecks;tally.hits+=r.hitCount;tally.maxExceptions=Math.max(tally.maxExceptions,r.exc);tally.maxPieces=Math.max(tally.maxPieces,r.windowFragments+r.lowWindows);tally.maxLow=Math.max(tally.maxLow,r.nLow);if(r.nLow===2)tally.bothLow++;if(r.hitCount)tally.nonempty++;let key=r.exc+","+r.nLow;hist[key]=(hist[key]||0)+1}
for(let j=0;j<groups.length;j++)for(let u=1;u<=12;u++){
 let k=u+12,base=groups[j].labels[u%4].s,coeff=[q(u*k).add(u%2?q(1).div(T.pow(2)):q(0)),q(-u-k),q(1)],H=scale(coeff,base);
 for(let cs of [-1,0,1])test(H,base.pow(2).mul(q(cs,2)));
}
// Design a constant angular coefficient bank at separated left/right g scales.
for(let j=1;j<groups.length-1;j++){let l=groups[j-1].end,r=groups[j+1].start,C=l.mul(r),h=[r.mul(2),q(0),q(0)];test(h,C);test(h,C.neg());}
for(let j=1;j<groups.length-1;j++){let A=groups[j-1].labels[3],B=groups[j+1].labels[0],C=B.s.mul(norm2(B.d)).sub(A.s.mul(norm2(A.d))).div(q(1).div(A.s).sub(q(1).div(B.s)));let v=A.s.mul(norm2(A.d)).add(C.div(A.s));assert(v.eq(B.s.mul(norm2(B.d)).add(C.div(B.s))));test([v,q(0),q(0)],C);}
console.log(JSON.stringify({N:flat.length,groups:groups.length,T:T.str(),Dmax:Dmax.str(),gapBits:80,gpChecks,tally,hist},null,2));