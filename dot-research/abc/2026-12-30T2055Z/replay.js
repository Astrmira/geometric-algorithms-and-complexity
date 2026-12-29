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


const ONE=q(1),ZERO=q(0);
function sphere(t,y=ZERO,z=ZERO){let L=t.pow(2).add(y.pow(2)).add(z.pow(2)),den=ONE.add(L),x=[t.mul(2).div(den),y.mul(2).div(den),z.mul(2).div(den),ONE.sub(L).div(den)];assert(norm2(x).eq(1));return x}
function sumEv(xs,w){return xs.map(ev).reduce((s,v,i)=>add(s,scale(v,w[i])),Array(14).fill(ZERO))}
function diameter2(X){let r=ZERO;for(let i=0;i<X.length;i++)for(let j=i+1;j<X.length;j++)r=max(r,norm2(sub(X[i],X[j])));return r}
const pairs=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]];
function fat(m){
 const d=p2(-m),h=p2(-m-8),delta=h.pow(2),w=delta.div(d.mul(16)),anch=[],P=[];
 for(let a of [-1,1])for(let b of [-1,1])anch.push(sphere(d.mul(a),d.mul(b)));
 for(let a of [-1,1])for(let b of [-1,1])for(let j=-2;j<=2;j++)P.push(sphere(d.mul(a).add(w.mul(j)),d.mul(b).add(w.mul((j*j)%3-1))));
 P.push(...anch);
 let D2=diameter2(P),c=anch[3][0],witness=anch.map(x=>ev(x)),basisGram=gram(witness);
 assert(det(basisGram).sign()>0,"4 actual independent eval rays");
 let alts=0;
 comb(4,3,I=>{for(let j=0;j<3;j++){let target=anch[I[j]],others=I.filter(x=>x!==I[j]).map(i=>anch[i]);assert(affDist2(target,others).cmp(D2.div(16))>=0,"fat triangle");alts++}});
 let coeffChecks=0,resChecks=0,prodChecks=0,ballChecks=0,diagChecks=0;
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
    let s=anch[i][0].sign(),t=anch[i][1].sign(),f=anch[j][0].add(c.mul(s)).mul(anch[j][1].add(c.mul(t)));
    if(i===j)assert(f.abs().cmp(D2.div(4))>=0,"diagonal product");else assert(f.eq(0),"off diagonal product");
    diagChecks++;
 }
 for(let x of P){
    let a=x[0].div(c),b=x[1].div(c),coeff=anch.map(z=>ONE.add(a.mul(z[0].sign())).mul(ONE.add(b.mul(z[1].sign()))).div(4));
    for(let t of coeff){assert(t.abs().cmp(2)<=0);coeffChecks++}
    const r=sub(ev(x),sumEv(anch,coeff));assert(norm2(r).cmp(delta.pow(2).mul(256))<=0,"actual rank4 geometric control");resChecks++;
    for(let M of pairs){const d1=affDist2(x,M[0].map(i=>anch[i])),d2=affDist2(x,M[1].map(i=>anch[i]));assert(d1.mul(d2).cmp(delta.pow(2).mul(2**20))<=0,"matching product");prodChecks++;}
    let nd=min(...anch.map(a=>norm2(sub(x,a))));assert(nd.cmp(delta.mul(256))<=0,"actual four ball cover");ballChecks++;
 }
 return {m,labels:P.length,actualDiameterSquared:D2.str(),altitudeChecks:alts,diagChecks,coeffChecks,resChecks,prodChecks,ballChecks};
}
function arc(m){
 const d=p2(-m),delta=d.pow(4),ts=[-3,-1,1,3].map(k=>d.mul(k)),A=ts.map(t=>sphere(t));
 assert(det(gram(A.map(ev))).sign()>0,"four actual arc eval rays");
 const tlist=Array.from({length:13},(_,i)=>d.mul(q(i-6,2))),X=tlist.map(t=>sphere(t));
 let rChecks=0,coeffChecks=0,spacingChecks=0,nearAnchorFailures=0;
 for(let j=0;j<X.length;j++){
    const t=tlist[j],x=X[j],den=ONE.add(t.pow(2)).pow(2);
    let w=ts.map((s,i)=>{let z=ONE;for(let l=0;l<4;l++)if(i!==l)z=z.mul(t.sub(ts[l]).div(s.sub(ts[l])));return z.mul(ONE.add(s.pow(2)).pow(2)).div(den)});
    for(let c of w){assert(c.abs().cmp(4)<=0);coeffChecks++}
    const residual=sub(ev(x),sumEv(A,w));assert(norm2(residual).cmp(delta.pow(2).mul(2**22))<=0,"rank4 residual on true great circle");rChecks++;
    if(min(...A.map(a=>norm2(sub(x,a)))).cmp(delta.mul(2**12))>0)nearAnchorFailures++;
 }
 for(let i=0;i<X.length;i++)for(let j=i+1;j<X.length;j++){assert(norm2(sub(X[i],X[j])).cmp(d.pow(2).div(4))>=0,"arc label separation");spacingChecks++}
 assert(min(...A.map(a=>norm2(sub(sphere(ZERO),a)))).cmp(d.pow(2))>=0,"central point distance");
 return {m,labels:X.length,actualResidualScale:delta.str(),rChecks,coeffChecks,spacingChecks,nearAnchorFailures,diameterVsSqrtResidualAtLeast:p2(m).str()};
}
const result={fat:[fat(8),fat(20),fat(40)],arc:[arc(8),arc(20),arc(40)]};
console.log(JSON.stringify(result,null,2));
