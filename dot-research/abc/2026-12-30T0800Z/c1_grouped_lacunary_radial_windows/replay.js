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

const groups=[],M=3,T=q(3*6*M*M*M+2),Dmax=q(1+2*M*M);
const GAP=p2(18),widths=[0,1,8,27,4,50,0,9,3,64,2,16];
assert(GAP.cmp(Dmax.add(1).mul(T).mul(4))>0);
let start=q(1);
for(let j=0;j<widths.length;j++){
 let w=widths[j],end=start.mul(p2(w)),svals=[start,start.mul(p2(Math.floor(w/3))),start.mul(p2(Math.floor(2*w/3))),end];
 let labels=svals.map((s,k)=>({s,d:k===0?[q(1),q(0),q(0)]:k===1?[q(1),q(1),q(0)]:k===2?[q(1),q(0),q(1)]:[q(1),q(((j*5+k*3)%7)-3),q(((j*2+k*5+1)%7)-3)]}));
 groups.push({start,end,labels});start=end.mul(GAP);
}
const flat=groups.flatMap(g=>g.labels);const actualD=max(...flat.map(z=>norm2(z.d)));assert(actualD.cmp(Dmax)<=0);
function signTrace(h,C){
 let rad2=norm2(h).div(4).sub(C);if(rad2.sign()<=0)return null;
 const HH=flat.map(z=>dot(h,z.d)),all=HH.filter(x=>x.sign()).map(x=>x.abs()).sort((a,b)=>b.cmp(a));
 let spans=[];
 while(all.length){let M=all[0],cut=M.div(T),j=0;while(j<all.length&&all[j].cmp(cut)>=0)j++;
  spans.push({min:all[j-1],max:M});all.splice(0,j);
 }
 assert(spans.length<=3,"linear rank magnitude groups");spans.sort((a,b)=>a.min.cmp(b.min));
 const qs=flat.map(z=>z.s.mul(norm2(z.d)).add(C.div(z.s))),actual=qs.map((v,i)=>HH[i].cmp(v)>0);
 // Verify physical signed squared distance identity, not only transformed inequality.
 let c=scale(h,q(1,2)),physical=flat.map(z=>rad2.sub(norm2(sub(scale(z.d,z.s),c))));
 for(let i=0;i<flat.length;i++){assert(physical[i].eq(flat[i].s.mul(HH[i].sub(qs[i]))));assert((physical[i].sign()>0)===actual[i]);}
 let rec=[],exception=0,spanExceptions=0,middle=0,bandChecks=0;let offset=0;
 for(let j=0;j<groups.length;j++){
  let G=groups[j],sg,dom;
  if(C.sign()>=0){
   if(C.sign()&&G.start.pow(2).cmp(C)<=0&&G.end.pow(2).cmp(C)>=0){rec.push({type:"ex",offset,count:G.labels.length});exception++;middle++;offset+=G.labels.length;continue}
   dom=G.end.pow(2).cmp(C)<0?0:1;sg=1;
  }else{
    let Q=C.neg(),a=Q.div(Dmax.mul(2)),b=Q.mul(2);
    if(G.end.pow(2).cmp(a)>=0&&G.start.pow(2).cmp(b)<=0){rec.push({type:"ex",offset,count:G.labels.length});exception++;middle++;offset+=G.labels.length;continue}
    dom=G.end.pow(2).cmp(a)<0?0:1;sg=dom===0?-1:1;
  }
  let val=qs.slice(offset,offset+G.labels.length);
  assert(val.every(x=>x.sign()===sg),"monotone domain sign");
  const lo=min(...val.map(x=>x.abs())),hi=max(...val.map(x=>x.abs()));
  const sp=spans.some(s=>lo.cmp(s.max)<=0&&hi.cmp(s.min)>=0);
  if(sp){rec.push({type:"ex",offset,count:G.labels.length,band:{dom,lo,hi},span:true});exception++;spanExceptions++}
  else{
   let component=spans.filter(s=>s.max.cmp(lo)<0).length;
   rec.push({type:"win",offset,count:G.labels.length,dom,sg,component,threshold:val[0],band:{dom,lo,hi}});
  }
  offset+=G.labels.length;
 }
 assert(middle<=1&&exception<=7&&spanExceptions<=6);
 let previous=[null,null];for(let a of rec)if(a.band){
  let b=a.band,p=previous[b.dom];if(p){if(b.dom===0)assert(p.lo.cmp(b.hi.mul(T))>0);else assert(b.lo.cmp(p.hi.mul(T))>0);bandChecks++}previous[b.dom]=b;
 }
 let windows=[],cur=null,reconstructed=Array(flat.length).fill(false);
 for(let z of rec){
  if(z.type==="ex"){cur=null;for(let j=z.offset;j<z.offset+z.count;j++)reconstructed[j]=actual[j];continue}
  if(cur&&cur.dom===z.dom&&cur.sg===z.sg&&cur.component===z.component&&cur.offset+cur.count===z.offset)cur.count+=z.count;
  else{cur={...z};windows.push(cur);}
 }
 assert(windows.length<=8);
 for(let w of windows)for(let j=w.offset;j<w.offset+w.count;j++)reconstructed[j]=HH[j].cmp(w.threshold)>0;
 assert(reconstructed.every((x,i)=>x===actual[i]));
 return {windows:windows.length,exception,spanExceptions,middle,bandChecks,signChecks:flat.length,hits:actual.filter(Boolean).length,spans:spans.length};
}
let tally={physicalBalls:0,windows:0,exceptionGroups:0,spanExceptions:0,middleGroups:0,bandChecks:0,signChecks:0,hits:0,maxWindows:0,maxExceptions:0,maxSpans:0,nonempty:0},hist={};
function test(h,C){let z=signTrace(h,C);if(!z)return;tally.physicalBalls++;tally.windows+=z.windows;tally.exceptionGroups+=z.exception;tally.spanExceptions+=z.spanExceptions;tally.middleGroups+=z.middle;tally.bandChecks+=z.bandChecks;tally.signChecks+=z.signChecks;tally.hits+=z.hits;tally.maxWindows=Math.max(tally.maxWindows,z.windows);tally.maxExceptions=Math.max(tally.maxExceptions,z.exception);tally.maxSpans=Math.max(tally.maxSpans,z.spans);if(z.hits)tally.nonempty++;let k=z.windows+","+z.exception;hist[k]=(hist[k]||0)+1}
for(let j=0;j<groups.length;j++)for(let Q of [-1,0,1])for(let ix=0;ix<8;ix++){
 let v=[q((ix%3)-1),q(((ix*2+1)%5)-2),q(((ix*3+2)%7)-3)],m=groups[j].labels[ix%4].s;
 if(!norm2(v).sign())v[0]=q(1);
 let h=scale(v,m.mul(ix%2?4:2)),C=m.pow(2).mul(q(Q,4));test(h,C);
 // Extra-scale cancellation normal: near-dependences of H at exact rational scales can yield multiple spans.
 let h2=[m.mul(3),m.mul(q(1,2)),p2(-ix*5).mul(m)];test(h2,C);
}
for(let j=1;j<=8;j++)for(let k=j+1;k<=10;k++){let h=[groups[0].labels[0].s.mul(2),groups[j].labels[1].s.mul(2),groups[k].labels[2].s.mul(2)];test(h,q(0));test(h,groups[j].start.pow(2).div(4));test(h,groups[j].start.pow(2).neg().div(4));}
const results={labels:flat.length,groups:groups.length,groupInternalScaleWidths:widths,log2AdjacentGap:18,T:T.str(),Dmax:Dmax.str(),tally,hist};
console.log(JSON.stringify(results,null,2));