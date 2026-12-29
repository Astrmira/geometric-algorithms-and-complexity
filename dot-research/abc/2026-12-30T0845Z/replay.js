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
const h=p2(-80),gamma=h.pow(2),eps=p2(-20),L0=p2(20);
function bank(E0,kind){
 let E=q(E0),ell=L0.mul(E).mul(h),rows=[];
 const slope=kind==='slow'?[q(1,1000000),q(-1,1000000)]:[q(1),q(1,2)],P=t=>add([q(1),q(1,3)],scale(slope,t));
 let coeffG=eps.mul(h.pow(2)).div(4),G=t=>t.mul(coeffG),tube=0,sphere=0;
 for(let j=0;j<12;j++)for(let k=0;k<3;k++){
  let t=ell.mul(q(j)).add(ell.mul(q(k+1,5))),Y2=eps.mul(h).mul(q((((j*7+k*5)%11)-5),32)),pp=P(t),res=E.mul(h.pow(3)).mul(q((((j*3+k*7)%13)-6),8)),
   Y1=res.sub(t.pow(3)).sub(pp[1].mul(Y2)).sub(G(t)).div(pp[0]),Y=[Y1,Y2],L=t.pow(2).add(norm2(Y)),x=[t.mul(2),...scale(Y,q(2)),q(1).sub(L)].map(v=>v.div(q(1).add(L)));
  assert(norm2(Y).cmp(eps.mul(h).pow(2))<=0);assert(t.pow(3).add(dot(pp,Y)).add(G(t)).eq(res));assert(res.abs().cmp(E.mul(h.pow(3)))<=0);tube++;
  assert(norm2(x).eq(1));sphere++;rows.push({t,Y,L,x,tile:j,res});
 }
 let normalDirs=[
 [1,3,2,0],[-1,1,3,1],[0,2,-3,0],[2,3,1,-1],[1,-2,3,1],[-2,1,-1,2],
 [0,4,1,0],[1,4,2,-2],[-1,-3,4,1],[0,1,-4,1],[3,2,3,-3],[-3,-4,2,2],
 [0,0,3,1],[0,3,0,1],[1,-4,-3,-1],[2,4,-1,1]];
 let tests=[],signChecks=0,marginChecks=0,identityChecks=0;
 for(let nd of normalDirs){let u=nd.map(z=>q(z,16));assert(norm2(u).cmp(1)<=0);
  let vals=rows.map(r=>dot(u,r.x)),srt=vals.slice().sort((a,b)=>a.cmp(b));
  for(let k of [4,9,14,19,24,29,34]){
   let gap=srt[k].sub(srt[k-1]);if(gap.cmp(gamma.mul(2))<0)continue;
   let B=srt[k].add(srt[k-1]).div(-2),a=B.add(u[3]),b=u[0].mul(2),c=B.sub(u[3]),v=scale(u.slice(1,3),q(2));
   let scores=[],signs=[],dets=[];
   for(let i=0;i<rows.length;i++){
     let r=rows[i],phys=vals[i].add(B),num=phys.mul(q(1).add(r.L)),simpl=a.add(b.mul(r.t)).add(c.mul(r.t.pow(2))).add(dot(v,r.Y));
     assert(num.eq(simpl.add(c.mul(norm2(r.Y)))));identityChecks++;
     assert(phys.abs().cmp(gamma)>=0&&simpl.abs().cmp(gamma.div(2))>=0);marginChecks++;
     assert(phys.sign()===simpl.sign());signChecks++;scores.push(simpl);signs.push(simpl.sign());dets.push(det2(v,P(r.t)).sign());
   }
   tests.push({a,b,c,v,scores,signs,dets});
  }
 }
 let pairs=0,smallU=0,largeU=0,alternationChecks=0,maxAlt=0,sharedSignTiles=0,privateRows=0;let theta=q(1,100);
 for(let i=0;i<tests.length;i++)for(let j=i+1;j<tests.length;j++){
  const A=tests[i],B=tests[j],d=det2(A.v,B.v);if(!d.sign())continue;pairs++;
  let rA=det2(slope,B.v).div(d),rB=det2(A.v,slope).div(d),U=rA.abs().add(rB.abs());
  if(U.cmp(theta)<0)smallU++;else largeU++;
  for(let sig of [1,-1])for(let parity of [0,1]){
   let maxA=0,maxB=0;
   for(let z=parity;z<12;z+=2){
    let hasA=false,hasB=false,has=false;
    for(let k=0;k<3;k++){let l=z*3+k;if(A.dets[l]!==sig||B.dets[l]!==sig)continue;has=true;
      if(A.signs[l]<0&&B.signs[l]>0){hasA=true;privateRows++}
      if(B.signs[l]<0&&A.signs[l]>0){hasB=true;privateRows++}
    }
    if(has)sharedSignTiles++;
    let aa=maxA,bb=maxB;if(hasA)aa=Math.max(aa,maxB+1);if(hasB)bb=Math.max(bb,maxA+1);maxA=aa;maxB=bb;
   }
   let amax=Math.max(maxA,maxB);assert(amax<=4,'no five private alternating distinct wide tiles');maxAlt=Math.max(maxAlt,amax);alternationChecks++;
  }
 }
 let minGap=ell.mul(q(3,5));for(let j=0;j<10;j++)assert(rows[(j+2)*3].t.sub(rows[j*3+2].t).cmp(ell)>=0);
 return {E:E0,kind,points:rows.length,tileWidthExponentRatio:ell.div(h).str(),tube,sphere,tests:tests.length,signChecks,marginChecks,identityChecks,pairs,smallU,largeU,alternationChecks,maxAlt,sharedSignTiles,privateRows};
}
let banks=[bank(1,'slow'),bank(64,'slow'),bank(4096,'fast')];
function narrowCounter(){let E=q(1024),sg=[];for(let j=0;j<5;j++){let t=h.mul(q(2*j)).add(h.div(2)),Y=[h.pow(2).mul(j%2?3:-3),q(0)],P=[h,q(0)],res=t.pow(3).add(dot(P,Y)),L=t.pow(2).add(norm2(Y)),x=[t.mul(2),...scale(Y,q(2)),q(1).sub(L)].map(v=>v.div(q(1).add(L)));assert(norm2(Y).cmp(eps.mul(h).pow(2))<=0&&res.abs().cmp(E.mul(h.pow(3)))<=0&&norm2(x).eq(1));let va=[q(0),q(1,2),q(1,2),q(0)],vb=[q(0),q(-1,2),q(1,2),q(0)],a=dot(va,x),b=dot(vb,x);assert(a.abs().cmp(gamma)>=0&&b.abs().cmp(gamma)>=0&&a.sign()===-b.sign());assert(det2([q(1),q(1)],P).sign()===det2([q(-1),q(1)],P).sign());sg.push(a.sign())}assert(sg.every((x,j)=>x===(j%2?1:-1)));return {E:1024,actualPoints:5,privateAlteration:sg,distinctOldEvenTiles:5,distinctWideTiles:1,physicalMargins:10};}
console.log(JSON.stringify({banks,narrowCounter:narrowCounter(),totals:Object.fromEntries(["points","tube","sphere","tests","signChecks","marginChecks","identityChecks","pairs","smallU","largeU","alternationChecks","sharedSignTiles","privateRows"].map(k=>[k,banks.reduce((s,b)=>s+b[k],0)]))},null,2));