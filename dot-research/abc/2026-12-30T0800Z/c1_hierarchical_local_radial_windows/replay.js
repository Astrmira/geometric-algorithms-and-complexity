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

const lcm=(a,b)=>a/gcd(a,b)*b,absI=x=>x<0n?-x:x;
function directionT(groups){
 let A=1n,Dmax=q(1);
 for(let G of groups)for(let z of G){
  let den=z.d.reduce((a,x)=>lcm(a,x.d),1n);
  A=A>den?A:den;
  for(let x of z.d){let n=absI(x.n*(den/x.d));if(n>A)A=n;}
  Dmax=max(Dmax,norm2(z.d));
 }
 return {T:q(18n*A**4n+2n),Dmax};
}
function mkGroup(X){return {labels:X,min:min(...X.map(x=>x.s)),max:max(...X.map(x=>x.s))}}
const toRows=P=>P.map((x,i)=>{assert(x[0].sign()>0);return {s:x[0],d:x.map(v=>v.div(x[0])),p:x,i}});
let locD=[[[q(1),q(0),q(0)],[q(1),q(1),q(0)],[q(1),q(0),q(1)]],
[[q(1),q(-1),q(0)],[q(1),q(2),q(1)],[q(1),q(0),q(-1)]],
[[q(1),q(1),q(2)],[q(1),q(0),q(0)],[q(1),q(-2),q(1)]]];
const lg=p2(16),locals=[];
for(let j=0;j<3;j++){
 let start=lg.pow(j).mul(p2(2*j)),s=[start,start.mul(2),start.mul(4)];
 locals.push(s.map((x,k)=>scale(locD[j][k],x)));
}
const norm=Qsum(locals.flat().map(l1)).mul(4),locStock=locals.flat().map(x=>scale(x,q(1).div(norm))),locRows=toRows(locStock),
 Lgroups=[0,1,2].map(j=>locRows.slice(3*j,3*j+3)),lc=directionT(Lgroups);
const permBank=[[0,1,2],[1,2,0],[2,0,1],[0,2,1]],eps=q(1,32);
const R=(x,perm)=>perm.map(j=>x[j]),invR=(x,perm)=>Array.from({length:3},(_,j)=>x[perm.indexOf(j)]);
let rel=permBank.map(perm=>locStock.map(x=>add([q(1),q(0),q(0)],scale(R(x,perm),eps))));
let rt=directionT(rel.map(toRows)),rootGap=rt.T.mul(rt.Dmax.add(1)).mul(32),scales=permBank.map((_,j)=>rootGap.pow(j));
const rootStock=rel.flatMap((xs,j)=>xs.map(x=>scale(x,scales[j]))), rootRows=toRows(rootStock);
function node(groups,ids,ts){
 let g=groups.map(mkGroup);
 for(let j=1;j<g.length;j++)assert(g[j].min.div(g[j-1].max).cmp(ts.T.mul(ts.Dmax.add(1)).mul(4))>0,'actual node radial gap');
 return {groups:g,ids,T:ts.T,Dmax:ts.Dmax,flat:g.flatMap(x=>x.labels)};
}
let rootNode=node([0,1,2,3].map(j=>rootRows.slice(9*j,9*j+9)),rootRows.map(x=>x.i),rt);
let localNodes=permBank.map((perm,j)=>node(Lgroups,Array.from({length:9},(_,i)=>9*j+i),lc));
const stats={queries:0,nonempty:0,rootWindows:0,rootExceptions:0,childVisits:0,childWindows:0,childExceptions:0,maxDepthReached:0,physicalChecks:0,windowSignChecks:0,leafChecks:0,allReconstructed:0};
function decompose(nd,c,r2){
 let h=scale(c,q(2)),C=norm2(c).sub(r2),G=nd.groups,T=nd.T,Dm=nd.Dmax,flat=nd.flat,
 H=flat.map(z=>dot(h,z.d)),gg=flat.map(z=>z.s.mul(norm2(z.d)).add(C.div(z.s))),actual=gg.map((x,i)=>H[i].cmp(x)>0);
 for(let i=0;i<flat.length;i++){let f=r2.sub(norm2(sub(flat[i].p,c)));assert(f.eq(flat[i].s.mul(H[i].sub(gg[i])))&&((f.sign()>0)===actual[i]));stats.physicalChecks++}
 let values=H.filter(x=>x.sign()).map(x=>x.abs()).sort((a,b)=>b.cmp(a)),spans=[];
 while(values.length){let M=values[0],j=0;while(j<values.length&&values[j].cmp(M.div(T))>=0)j++;spans.push([values[j-1],M]);values.splice(0,j)}
 assert(spans.length<=3);
 let exceptions=[],windows=[],cur=null,off=0;
 for(let j=0;j<G.length;j++){
   const g=G[j],n=g.labels.length;let dom,sg,ex=false;
   if(C.sign()>=0){ex=C.sign()>0&&g.min.pow(2).cmp(C)<=0&&g.max.pow(2).cmp(C)>=0;dom=g.max.pow(2).cmp(C)<0?0:1;sg=1}
   else{let Q=C.neg(),a=Q.div(Dm.mul(2)),b=Q.mul(2);ex=g.max.pow(2).cmp(a)>=0&&g.min.pow(2).cmp(b)<=0;dom=g.max.pow(2).cmp(a)<0?0:1;sg=dom===0?-1:1}
   let v=gg.slice(off,off+n),lo=min(...v.map(x=>x.abs())),hi=max(...v.map(x=>x.abs()));
   if(!ex)ex=spans.some(([a,b])=>lo.cmp(b)<=0&&hi.cmp(a)>=0);
   if(ex){exceptions.push({j,off,n});cur=null;off+=n;continue}
   assert(v.every(x=>x.sign()===sg));
   let comp=spans.filter(([a,b])=>b.cmp(lo)<0).length;
   if(cur&&cur.dom===dom&&cur.comp===comp&&cur.sg===sg&&cur.off+cur.n===off)cur.n+=n;
   else{cur={off,n,dom,comp,sg,t:v[0]};windows.push(cur);}
   off+=n;
 }
 assert(exceptions.length<=7&&windows.length<=8);
 let winHits=[];for(let w of windows)for(let i=w.off;i<w.off+w.n;i++){let z=H[i].cmp(w.t)>0;assert(z===actual[i]);if(z)winHits.push(nd.ids[i]);stats.windowSignChecks++}
 return {windows,exceptions,winHits,actual};
}
function test(c,r2){
 if(r2.sign()<=0)return;
 stats.queries++;let d=decompose(rootNode,c,r2),hit=d.winHits.slice();stats.rootWindows+=d.windows.length;stats.rootExceptions+=d.exceptions.length;
 for(let ex of d.exceptions){
  let j=ex.j,lc0=invR(sub(c,scale([q(1),q(0),q(0)],scales[j])),permBank[j]).map(x=>x.div(scales[j].mul(eps))),lr2=r2.div(scales[j].mul(eps).pow(2)),d2=decompose(localNodes[j],lc0,lr2);
  stats.childVisits++;stats.maxDepthReached=Math.max(stats.maxDepthReached,2);stats.childWindows+=d2.windows.length;stats.childExceptions+=d2.exceptions.length;
  hit.push(...d2.winHits);
  for(let e of d2.exceptions)for(let i=e.off;i<e.off+e.n;i++){
   let yes=lr2.cmp(norm2(sub(locStock[i],lc0)))>0;
   assert(yes===d2.actual[i]);if(yes)hit.push(localNodes[j].ids[i]);stats.leafChecks++;
  }
 }
 let truth=rootStock.map(x=>r2.cmp(norm2(sub(x,c)))>0);
 assert(hit.length===new Set(hit).size,"disjoint trace pieces");
 assert(truth.every((v,i)=>v===hit.includes(i)),"true recursive union on original coordinates");
 if(hit.length)stats.nonempty++;stats.allReconstructed+=hit.length;
}
for(let j=0;j<4;j++)for(let a of [-1,0,1])for(let b of [-2,0,2]){
 let c=scale([q(1),q(a),q(b)],scales[j]);
 for(let k of [q(1,16),q(1),q(4)])test(c,norm2(c).mul(k));
}
for(let j=0;j<4;j++)for(let k=0;k<9;k++){
 let x=locStock[k],s=locRows[k].s;
 for(let shift of [-1,0,1]){
  let c=add(x,[s.mul(shift).div(4),s.div(4),s.div(8)]),g=add(scale([q(1),q(0),q(0)],scales[j]),scale(R(c,permBank[j]),scales[j].mul(eps)));
  for(let rad of [s.pow(2).div(16),s.pow(2).div(2),s.pow(2).mul(2)])test(g,rad.mul(scales[j].mul(eps).pow(2)));
 }
}
console.log(JSON.stringify({labels:rootRows.length,rootGroups:4,childGroups:12,leafSizes:3,localT:lc.T.str(),rootTBitDigits:rt.T.n.toString(2).length,rootGapBits:rootGap.n.toString(2).length,stats},null,2));