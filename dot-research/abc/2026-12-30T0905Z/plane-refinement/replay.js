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

const lineKey=(a,b)=>{let A=q(a[1]-b[1]),B=q(b[0]-a[0]),C=q(a[0]*b[1]-a[1]*b[0]),h=[A,B,C],j=h.findIndex(z=>z.sign());assert(j>=0);return h.map(z=>z.div(h[j]).str()).join(",")};
function incidenceBank(nx,ny,W0){
 let dirs=[];for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){let w=((i*3+j*5)%3===0)?W0:((i+j)%2?1:W0);dirs.push({a:[i,j],w})}
 let lineMap=new Map();for(let i=0;i<dirs.length;i++)for(let j=i+1;j<dirs.length;j++){
  let key=lineKey(dirs[i].a,dirs[j].a);if(!lineMap.has(key))lineMap.set(key,new Set());lineMap.get(key).add(i);lineMap.get(key).add(j);
 }
 let N=dirs.reduce((s,x)=>s+x.w,0),t=4*W0,rich=[...lineMap.values()].map(X=>[...X]).map(ids=>({ids,mass:ids.reduce((s,i)=>s+dirs[i].w,0)})).filter(x=>x.mass>=t);
 let fixed=dirs.map((r,i)=>r.w===W0?i:-1).filter(i=>i>=0),free=dirs.map((r,i)=>r.w<W0?i:-1).filter(i=>i>=0),
  denom=BigInt(W0)**BigInt(free.length),prob=0n,mean=0n,m2=0n,richVals=rich.map(()=>0n),sampleInc=0n;
 assert(free.length<=20);
 for(let mask=0;mask<(1<<free.length);mask++){
  let sel=new Set(fixed),weight=1n;for(let j=0;j<free.length;j++){let i=free[j],inc=Boolean(mask&(1<<j));if(inc)sel.add(i);weight*=BigInt(inc?dirs[i].w:W0-dirs[i].w)}
  prob+=weight;mean+=weight*BigInt(sel.size);m2+=weight*BigInt(sel.size*sel.size);
  let si=0;for(let j=0;j<rich.length;j++){let count=rich[j].ids.filter(i=>sel.has(i)).length;if(count*2*W0>=t){richVals[j]+=weight*BigInt(count);si+=count}}
  sampleInc+=weight*BigInt(si);
 }
 assert(prob===denom&&mean*BigInt(W0)===denom*BigInt(N));
 assert(q(m2,denom).cmp(q(N,W0).pow(2).add(q(N,W0)))<=0);
 let richMass=rich.reduce((s,r)=>s+r.mass,0);for(let j=0;j<rich.length;j++)assert(richVals[j]*BigInt(10*W0)>=denom*BigInt(rich[j].mass));
 assert(sampleInc===richVals.reduce((s,v)=>s+v,0n));
 assert(q(richMass).cmp(q(100).mul(q(N).add(q(W0*N*N,t*t))))<=0);
 return {nx,ny,directions:dirs.length,N,W:W0,t,lines:lineMap.size,richLines:rich.length,richMass,freeDirections:free.length,enumeratedMasks:1<<free.length,expectedSampleInc:q(sampleInc,denom).str(),momentChecks:3,paleyChecks:rich.length};
}
function dTest(){
 const widths=[3,9,25,4,40,8,2,17,1,30],groups=[],M=12,T=q(18*M**3+2),Dm=q(1+2*M*M),gap=p2(28);assert(gap.cmp(T.mul(Dm.add(1)).mul(4))>0);
 let start=q(1);
 for(let j=0;j<widths.length;j++){
  let end=start.mul(p2(widths[j])),labels=[];
  let dd=[[q(1),q((j%5)-2),q(0)],[q(1),q((j%5)-2),q(0)],[q(1),q(5+j%5),q(0)],[q(1),q(-1),q(1)],[q(1),q(2),q(-1)],[q(1),q(j%6),q(2)]];
  for(let k=0;k<6;k++)labels.push({s:start.mul(q(1).add(q(k).mul(end.div(start).sub(1)).div(5))),d:dd[k]});
  groups.push({start,end,labels});start=end.mul(gap);
 }
 let P=groups.flatMap(g=>g.labels),stats={balls:0,nonempty:0,lowLabels:0,planes:0,planeRankTwo:0,planeHits:0,planeDiskChecks:0,lowMembershipChecks:0,windows:0,exceptions:0,physicalChecks:0,unionChecks:0,maxLow:0,maxException:0,maxWindows:0};
 const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
 function run(h,C){
  let rad2=norm2(h).div(4).sub(C);if(rad2.sign()<=0)return;stats.balls++;
  let H=P.map(z=>dot(h,z.d)),m=max(...H.map(x=>x.abs())),low=m.sign()?H.map(v=>v.abs().cmp(m.div(T))<0):H.map(()=>false),
      L=P.filter((_,i)=>low[i]),top=m.sign()?{lo:min(...H.filter((_,i)=>!low[i]).map(v=>v.abs())),hi:m}:null,
      g=P.map(z=>z.s.mul(norm2(z.d)).add(C.div(z.s))),actual=P.map((_,i)=>H[i].cmp(g[i])>0),cover=P.map(()=>false),c=scale(h,q(1,2));
  stats.lowLabels+=L.length;stats.maxLow=Math.max(stats.maxLow,L.length);
  for(let i=0;i<P.length;i++){assert(rad2.sub(norm2(sub(scale(P[i].d,P[i].s),c))).eq(P[i].s.mul(H[i].sub(g[i]))));stats.physicalChecks++}
  if(L.length){
   let n=null;for(let j=1;j<L.length;j++){let nn=cross(L[0].d,L[j].d);if(norm2(nn).sign()){n=nn;stats.planeRankTwo++;break}}
   if(!n){for(let j=0;j<3;j++){let nn=cross(L[0].d,Array.from({length:3},(_,i)=>q(i===j?1:0)));if(norm2(nn).sign()){n=nn;break}}}
   assert(n&&norm2(n).sign());
   for(let z of L){assert(dot(z.d,n).eq(0));stats.lowMembershipChecks++}
   stats.planes++;
   let project=dot(c,n).div(norm2(n)),cp=sub(c,scale(n,project)),r2=rad2.sub(project.pow(2).mul(norm2(n)));
   for(let i=0;i<P.length;i++)if(dot(P[i].d,n).eq(0)){
    let pw=r2.sub(norm2(sub(scale(P[i].d,P[i].s),cp)));assert(pw.eq(rad2.sub(norm2(sub(scale(P[i].d,P[i].s),c)))));
    if(pw.sign()>0){cover[i]=true;stats.planeHits++}stats.planeDiskChecks++;
   }
  }
  let groupDetails=[],off=0,exc=0,winCount=0,cur=null;
  for(let G of groups){
    let n=G.labels.length,ex=false,dom,sg;
    if(C.sign()>=0){ex=C.sign()>0&&G.start.pow(2).cmp(C)<=0&&G.end.pow(2).cmp(C)>=0;dom=G.end.pow(2).cmp(C)<0?0:1;sg=1}
    else{let Q=C.neg(),a=Q.div(Dm.mul(2)),b=Q.mul(2);ex=G.end.pow(2).cmp(a)>=0&&G.start.pow(2).cmp(b)<=0;dom=G.end.pow(2).cmp(a)<0?0:1;sg=dom===0?-1:1}
    let vals=g.slice(off,off+n),lo=min(...vals.map(v=>v.abs())),hi=max(...vals.map(v=>v.abs()));
    if(!ex&&top)ex=lo.cmp(top.hi)<=0&&hi.cmp(top.lo)>=0;
    if(ex){cur=null;exc++;for(let i=off;i<off+n;i++)if(actual[i])cover[i]=true;off+=n;continue}
    assert(vals.every(z=>z.sign()===sg));
    let above=!top||lo.cmp(top.hi)>0,which=above?(sg<0?'all':'empty'):'upper';
    if(!cur||cur.which!==which||cur.dom!==dom||cur.off+cur.n!==off){cur={off,n,which,dom};if(which!=='empty')winCount++}else cur.n+=n;
    for(let i=off;i<off+n;i++){
     let selected=which==='all'||(which==='upper'&&!low[i]&&H[i].sign()>0);
     if(selected){assert(actual[i]);cover[i]=true}
    }
    off+=n;
  }
  assert(exc<=3&&winCount<=4);stats.exceptions+=exc;stats.windows+=winCount;stats.maxException=Math.max(stats.maxException,exc);stats.maxWindows=Math.max(stats.maxWindows,winCount);
  for(let i=0;i<P.length;i++){assert(cover[i]===actual[i]);stats.unionChecks++}if(actual.some(Boolean))stats.nonempty++;
 }
 for(let j=0;j<groups.length;j++)for(let k=0;k<4;k++){
  let s=groups[j].labels[k].s;
  for(let sign of [-1,1])for(let cc of [-1,0,1])run(scale([q(0),q(0),q(sign)],s.mul(4)),s.pow(2).mul(q(cc,4)));
 }
 for(let j=0;j<groups.length;j++)for(let a=-2;a<=2;a++){let s=groups[j].labels[0].s;run(scale([q(a),q(1),q(2)],s),s.pow(2).div(-4));}
 return {labels:P.length,groups:groups.length,stats};
}
let banks=[incidenceBank(6,3,2),incidenceBank(6,4,3),incidenceBank(8,3,2)],geometry=dTest();
console.log(JSON.stringify({banks,geometry},null,2));