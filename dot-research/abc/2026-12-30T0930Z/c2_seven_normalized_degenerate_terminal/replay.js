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

const det2=(a,b)=>a[0].mul(b[1]).sub(a[1].mul(b[0]));
const h=p2(-40),gamma=h.pow(2),eps=p2(-12),L0=p2(10),tinyD=p2(-20);
const val=(b,t)=>b.reduce((s,c,j)=>s.add(c.mul(t.pow(j))),q(0));
const D1=b=>b.slice(1).map((x,j)=>x.mul(j+1));
const NDS=[[1,3,2,0],[-1,1,3,1],[0,2,-3,0],[2,3,1,-1],[1,-2,3,1],[-2,1,-1,2],[0,4,1,0],[1,4,2,-2]];
function bank(kind,E0){
 let E=q(E0),a=q(1,8),B=[q(0),q(0),q(0),q(0)],p=[q(0),q(0)],slope=[q(0),q(0)],raw=[];
 if(kind==='crossing'){slope=[q(1),q(0)];
  for(let j=-12;j<=12;j++){let t=L0.mul(E).mul(h).mul(q(j,4)).add(h.div(4)),y1=E.mul(h.pow(3)).mul(q((j%3)-1,4)).div(t);raw.push({t,Y:[y1,h.pow(2).mul(q((j*17)%11-5,2))],cluster:0})}
 }else if(kind==='constant'){p=[q(1),q(0)];
  for(let j=0;j<24;j++){let t=h.mul(q(2*j)).add(h.div(3)),Y1=E.mul(h.pow(3)).mul(q(j%9-4,8));raw.push({t,Y:[Y1,h.pow(2).mul(q((j*17)%13-6,2))],cluster:0})}
 }else if(kind==='double'){B=[q(0),q(0),q(1),tinyD];p=[E.mul(h).mul(4),q(0)];let rootE=q(BigInt(Math.sqrt(E0)));
  for(let j=-8;j<=8;j++){let t=rootE.mul(h).mul(q(j,4096)),Y=[val(B,t).div(p[0]).neg(),h.pow(2).mul(q(j,2))];raw.push({t,Y,cluster:0})}
 }else if(kind==='simple'){B=[a.pow(2).neg(),tinyD.mul(a.pow(2)).neg(),q(1),tinyD];p=[E.mul(h).mul(4),q(0)];
  for(let cl of [0,1])for(let j=-6;j<=6;j++){let t=a.mul(cl?1:-1).add(E.mul(h.pow(2)).mul(q(j,65536))),Y=[val(B,t).div(p[0]).neg(),h.pow(2).mul(q(j,2))];raw.push({t,Y,cluster:cl})}
 }else if(kind==='zero_vector'){B=[q(0),q(0),q(0),q(1)];for(let j=-8;j<=8;j++){let t=h.mul(q(j,16));raw.push({t,Y:[h.pow(2).mul(q(j,2)),q(0)],cluster:0})}
 }else if(kind==='large_E'){p=[q(1),q(0)];E=p2(40);for(let j=-8;j<=8;j++){let t=q(j,16),Y=[q(0),h.pow(2).mul(q(j,2))];raw.push({t,Y,cluster:0})}}else assert(false);
 const P=t=>add(p,scale(slope,t));let rows=[],hi=[],low=[],derivativeChecks=0,tube=0,lowPairDiameter=0;
 const coeff=B.concat(p,slope);assert(max(...coeff.map(x=>x.abs())).cmp(q(1,64))>=0,'normalized');
 for(const r of raw){let {t,Y}=r,pp=P(t),bl=val(B,t),res=bl.add(dot(pp,Y)),L=t.pow(2).add(norm2(Y)),x=[t.mul(2),...scale(Y,q(2)),q(1).sub(L)].map(v=>v.div(q(1).add(L)));assert(norm2(Y).cmp(eps.mul(h).pow(2))<=0,'thin');assert(res.abs().cmp(E.mul(h.pow(3)))<=0,'residual');assert(norm2(x).eq(1),'sphere');tube++;
 let isHigh=norm2(pp).cmp(L0.mul(E).mul(h).pow(2))>=0;rows.push({...r,pp,L,x,high:isHigh,tile:t.div(h).floor()});if(isHigh)hi.push(rows.at(-1));else{low.push(rows.at(-1));if(kind==='double'||kind==='simple'){assert(bl.abs().cmp(E.mul(h.pow(2)))<=0);assert(max(val(D1(B),t).abs(),val(D1(D1(B)),t).abs()).cmp(q(1,8))>=0);derivativeChecks++}}
 }
 for(let i=0;i<low.length;i++)for(let j=i+1;j<low.length;j++)if(low[i].cluster===low[j].cluster){assert(low[j].t.sub(low[i].t).abs().cmp(L0.mul(E).mul(h).mul(2))<=0);assert(norm2(sub(low[i].x,low[j].x)).cmp(L0.mul(E).mul(h).mul(8).pow(2))<=0);lowPairDiameter++}
 let tests=[],signChecks=0,marginChecks=0,identityChecks=0;
 for(let nd of NDS){let u=nd.map(z=>q(z,16));assert(norm2(u).cmp(1)<=0);let vals=rows.map(r=>dot(u,r.x)),srt=vals.slice().sort((a,b)=>a.cmp(b));for(let k of [4,Math.floor(rows.length/2),rows.length-4]){let gap=srt[k].sub(srt[k-1]);if(gap.cmp(gamma.mul(2))<0)continue;let off=srt[k].add(srt[k-1]).div(-2),a0=off.add(u[3]),b0=u[0].mul(2),c0=off.sub(u[3]),v=scale(u.slice(1,3),q(2));let score=[],signs=[],dets=[];
 for(let i=0;i<rows.length;i++){let r=rows[i],phys=vals[i].add(off),num=phys.mul(q(1).add(r.L)),simpl=a0.add(b0.mul(r.t)).add(c0.mul(r.t.pow(2))).add(dot(v,r.Y));assert(num.eq(simpl.add(c0.mul(norm2(r.Y)))));identityChecks++;assert(phys.abs().cmp(gamma)>=0&&simpl.abs().cmp(gamma.div(2))>=0);marginChecks++;assert(phys.sign()===simpl.sign());signChecks++;score.push(simpl);signs.push(simpl.sign());dets.push(det2(v,r.pp).sign());}
 tests.push({poly:[a0,b0,c0],v,score,signs,dets})}}
 let pairs=0,highIdentity=0,normLower=0,privateCubicSigns=0,altScans=0,maxAlt=0;
 for(let i=0;i<tests.length;i++)for(let j=i+1;j<tests.length;j++){let A=tests[i],C=tests[j],detv=det2(A.v,C.v);if(!detv.sign())continue;pairs++;
 let info=[];for(let k=0;k<rows.length;k++){let r=rows[k];if(!r.high)continue;
 let ra=det2(r.pp,C.v).div(detv),rb=det2(A.v,r.pp).div(detv),M=ra.abs().add(rb.abs()),V=ra.mul(A.score[k]).add(rb.mul(C.score[k])).neg(),D=val(B,r.t).sub(ra.mul(val(A.poly,r.t))).sub(rb.mul(val(C.poly,r.t)));assert(D.sub(V).eq(val(B,r.t).add(dot(r.pp,r.Y))));highIdentity++;assert(M.cmp(L0.mul(E).mul(h))>=0);normLower++;
 let owner=-1;if(A.dets[k]===C.dets[k]&&A.dets[k]&&A.signs[k]!==C.signs[k]){assert(V.abs().cmp(gamma.mul(M).div(2))>=0);assert(V.sign()===D.sign(),'high sign');privateCubicSigns++;owner=A.signs[k]<0?0:1}
 info.push({tile:r.tile,sign:A.dets[k],owner})}
 if(!hi.length)continue;for(let sig of [-1,1])for(let parity of [0n,1n]){let map=new Map();for(let z of info)if(z.sign===sig&&z.owner>=0&&((z.tile%2n)+2n)%2n===parity){let ar=map.get(z.tile)||[false,false];ar[z.owner]=true;map.set(z.tile,ar)}let aa=0,bb=0;for(let [,own]of [...map].sort((a,b)=>a[0]<b[0]?-1:1)){let x=aa,y=bb;if(own[0])x=Math.max(x,bb+1);if(own[1])y=Math.max(y,aa+1);aa=x;bb=y}maxAlt=Math.max(maxAlt,aa,bb);assert(aa<=4&&bb<=4);altScans++}
 }
 return {kind,E:E.str(),points:rows.length,high:hi.length,low:low.length,tube,derivativeChecks,lowPairDiameter,tests:tests.length,signChecks,marginChecks,identityChecks,pairs,highIdentity,normLower,privateCubicSigns,altScans,maxAlt}
}
let banks=[bank('crossing',16),bank('constant',64),bank('double',256),bank('simple',16),bank('zero_vector',1),bank('large_E',1)];
console.log(JSON.stringify({banks,totals:Object.fromEntries(['points','high','low','tube','derivativeChecks','lowPairDiameter','tests','signChecks','marginChecks','identityChecks','pairs','highIdentity','normLower','privateCubicSigns','altScans'].map(k=>[k,banks.reduce((s,b)=>s+b[k],0)]))},null,2));