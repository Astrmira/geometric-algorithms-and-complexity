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

const circ=t=>{let L=t.pow(2);return [q(1).sub(L).div(q(1).add(L)),t.mul(2).div(q(1).add(L)),q(0)]};
const pars=[q(-2),q(-1),q(-1,3),q(1,2),q(3,2),q(3)],ref=pars.map(circ).concat([[q(0),q(0),q(1)]]);
const tf=p=>{let [x,y]=p;return [q(1),x,y,x.pow(2).sub(y.pow(2)),x.mul(y).mul(2)]},lf=p=>[q(1),p[0],p[1]],T=ref.slice(0,6).map(tf),L=ref.slice(0,6).map(lf),wn=Array.from({length:6},(_,j)=>det(T.filter((_,k)=>k!==j)).mul(j%2?-1:1));
assert(wn.every(x=>x.sign())&&Array.from({length:5},(_,j)=>Qsum(T.map((r,i)=>r[j].mul(wn[i])))).every(x=>x.eq(0)));
const cc=(a,b=0)=>[as(a),as(b)],ca=(a,b)=>[a[0].add(b[0]),a[1].add(b[1])],cs=(a,b)=>[a[0].sub(b[0]),a[1].sub(b[1])],cm=(a,b)=>[a[0].mul(b[0]).sub(a[1].mul(b[1])),a[0].mul(b[1]).add(a[1].mul(b[0]))],cd=(a,b)=>{let n=b[0].pow(2).add(b[1].pow(2));return [a[0].mul(b[0]).add(a[1].mul(b[1])).div(n),a[1].mul(b[0]).sub(a[0].mul(b[1])).div(n)]},c0=a=>a[0].eq(0)&&a[1].eq(0);
const polyMul=(a,b)=>{let c=Array.from({length:a.length+b.length-1},()=>cc(0));for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=ca(c[i+j],cm(a[i],b[j]));return c};
const ceval=(p,z)=>p.reduceRight((a,v)=>ca(cm(a,z),v),cc(0));
function trigL(a){return [cc(a[1].div(2),a[2].div(2)),cc(a[0]),cc(a[1].div(2),a[2].div(-2))]}
function trigQ(a){return [cc(a[3].div(2),a[4].div(2)),cc(a[1].div(2),a[2].div(2)),cc(a[0]),cc(a[1].div(2),a[2].div(-2)),cc(a[3].div(2),a[4].div(-2))]}
function nullBasis(w){let i=w.findIndex(v=>v.sign());if(i<0)return Array.from({length:3},(_,j)=>Array.from({length:3},(_,k)=>q(j===k?1:0)));return [0,1,2].filter(j=>j!==i).map(j=>Array.from({length:3},(_,k)=>k===j?q(1):k===i?w[j].div(w[i]).neg():q(0)))}
function caseData(kind){
 let Z;if(kind==='isolating')Z=[0,1,-1,2,0,3].map(z=>q(z));
 else if(kind==='pole')Z=pars.map(t=>q(1).div(t));
 else {Z=ref.slice(0,6).map(p=>q(1,3).add(p[0].div(2)).sub(p[1].div(4)));if(kind==='exception')Z[2]=Z[2].add(1)}
 let w=[0,1,2].map(k=>Qsum(wn.map((v,i)=>v.mul(Z[i]).mul(L[i][k])))),A=nullBasis(w),Q=A.map(a=>solve(T.slice(0,5),T.slice(0,5).map((_,j)=>Z[j].mul(dot(a,L[j])))));
 for(let i=0;i<A.length;i++)for(let j=0;j<6;j++)assert(dot(Q[i],T[j]).eq(Z[j].mul(dot(A[i],L[j]))));let D=null,coeffChecks=0,classification='';
 if(A.length===3){assert(kind==='affine');classification='affine'}
 else{
  let pa=polyMul(trigQ(Q[0]),trigL(A[1])),pb=polyMul(trigQ(Q[1]),trigL(A[0]));D=pa.map((v,j)=>cs(v,pb[j]));
  if(kind==='isolating'){assert(!c0(D[6]));let p=[D[6]];for(let z of ref.slice(0,6))p=polyMul(p,[cc(z[0].neg(),z[1].neg()),cc(1)]);for(let j=0;j<7;j++){assert(c0(cs(p[j],D[j])));coeffChecks+=2}classification='six_simple_roots';
   for(let j=0;j<6;j++)assert(A.some(a=>dot(a,L[j]).sign()));
  }else{assert(D.every(c0));classification=kind==='pole'?'genuine_common_pole':'affine_off_one_node';
   const v0=kind==='pole'?[q(1),q(0)]:ref[2].slice(0,2);
   for(let a of A)assert(c0(ceval(trigL(a),v0)));
   let qq=Q.map(a=>ceval(trigQ(a),v0));
   if(kind==='pole')assert(qq.some(v=>!c0(v)));else assert(qq.every(c0));
  }
 }
 return {kind,Z,A,Q,classification,coeffChecks,D};
}
function rankCheck(data){
 // Full normalized reference system for isolated case: pure wx,wy,w(w−1), two mixed L_i and row ζw.
 let roots=0,minimum=null;
 for(let j=0;j<ref.length;j++){let p=ref[j],zeta=j<6?data.Z[j]:q(0),basis=j<6?[[p[1].neg(),p[0],q(0)],[q(0),q(0),q(1)]]:[[q(1),q(0),q(0)],[q(0),q(1),q(0)]],J=[[p[2],q(0),p[0]],[q(0),p[2],p[1]],[q(0),q(0),p[2].mul(2).sub(1)]].map(g=>[dot(g,basis[0]),dot(g,basis[1]),q(0)]);
  for(let k=0;k<data.A.length;k++){let a=data.A[k],b=data.Q[k],l=dot(a,lf(p)),gx=b[1].add(b[3].mul(p[0]).mul(2)).add(b[4].mul(p[1]).mul(2)),gy=b[2].sub(b[3].mul(p[1]).mul(2)).add(b[4].mul(p[0]).mul(2)),g=[zeta.mul(a[1]).sub(gx),zeta.mul(a[2]).sub(gy),b[0]];J.push([dot(g,basis[0]),dot(g,basis[1]),l])}
  J.push([zeta.mul(basis[0][2]),zeta.mul(basis[1][2]),p[2]]);
  let best=q(0);comb(J.length,3,ix=>{let v=det(ix.map(j=>J[j])).abs();best=max(best,v)});assert(best.sign());minimum=minimum===null?best:min(minimum,best);roots++;
 }return {roots,minimumFloor1e6:minimum.mul(1000000).floor().toString()}
}
function point(p,zz,s){let a=s.mul(zz).div(2),den=q(1).add(a.pow(2)),r=q(1).sub(a.pow(2)).div(den),z=a.mul(2).div(den);return {p,r,z,x:[...scale(p,r),z]}}
function rowvals(data,y,zeta){let arr=[y[0].mul(y[2]),y[1].mul(y[2]),y[2].mul(y[2].sub(1))];for(let k=0;k<data.A.length;k++){let a=data.A[k],b=data.Q[k];arr.push(zeta.mul(dot(a,lf(y))).sub(dot(b,tf(y)).sub(b[0].mul(y[2]))))}arr.push(zeta.mul(y[2]));return arr}
function run(H,data){
 let h=p2(-H),gamma=h.pow(2),delta=h.pow(3),s=p2(-3*H/2),P=ref.map((p,j)=>point(p,j<6?data.Z[j]:q(0),s)),orig=P.slice();
 // Add two literal small physical perturbations by rotating equatorial directions in their tangent circle.
 for(let j of [0,3]){let p=circ(pars[j].add(delta.div(17)));P.push(point(p,data.Z[j].add(delta.div(s.mul(19))),s))}
 assert(P.every(p=>norm2(p.x).eq(1)));let EV=orig.map(z=>ev(z.x)),V=P.map(z=>ev(z.x)),G=gram(EV),pr=V.map(v=>solve(G,EV.map(a=>dot(a,v)))),res=V.map((v,i)=>sub(v,EV.reduce((a,b,j)=>add(a,scale(b,pr[i][j])),Array(14).fill(q(0))))),er=res.map(t=>q(1).add(l1(t).div(delta))),W=pr.map((a,i)=>a.map(v=>v.div(er[i])));
 let basis=[],best=null,volumeChecks=0;comb(P.length,7,ix=>{let v=det(ix.map(i=>W[i])).abs();volumeChecks++;if(best===null||v.cmp(best)>0){best=v;basis=ix}});assert(basis.join(',')==='0,1,2,3,4,5,6');assert(Qsum(er).div(P.length).cmp(10)<=0);
 let A=basis.map(i=>V[i]),M=Array.from({length:7},(_,j)=>basis.map(i=>W[i][j])),anc=basis.map(i=>P[i].x),maxS=null,Sidx=[];comb(7,5,ix=>{let A=Array.from({length:5},(_,j)=>ix.map(i=>j===0?q(1):anc[i][j-1])),v=det(A).abs();if(maxS===null||v.cmp(maxS)>0){maxS=v;Sidx=ix}});let alt=min(...Sidx.map(j=>affDist2(anc[j],Sidx.filter(i=>i!==j).map(i=>anc[i]))));assert(alt.cmp(s.pow(2).div(10000))>=0&&alt.cmp(s.pow(2).mul(10000))<=0);
 let checks={cramer:0,recon:0,actualRows:0,compactRows:0,near:0,margin:0};
 for(let i=0;i<P.length;i++){let a=solve(M,W[i]);for(let v of a){assert(v.abs().cmp(1)<=0);checks.cramer++}let w=a.map((v,j)=>v.mul(er[i]).div(er[basis[j]])),d=sub(V[i],A.reduce((s,v,j)=>add(s,scale(v,w[j])),Array(14).fill(q(0))));assert(l1(d).cmp(er[i].mul(delta).mul(8))<=0);checks.recon++;
  let p=P[i],zeta=p.z.div(s),F=rowvals(data,p.x.slice(0,3),zeta),G=rowvals(data,p.p,zeta),omega=q(1).div(q(1).add(zeta.abs()));for(let j=0;j<F.length;j++){assert(F[j].abs().cmp(er[i].mul(s.pow(2).add(delta.div(s))).mul(1000))<=0);checks.actualRows++;assert(G[j].abs().mul(j<3?q(1):omega).cmp(er[i].mul(h).mul(1000))<=0);checks.compactRows++}let near=min(...ref.map(v=>norm2(sub(p.x,[...v,q(0)]))));assert(near.cmp(er[i].mul(h).mul(1000).pow(2))<=0);checks.near++}
 let tests=0;for(let dir of [[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[1,2,3,1]]){let u=dir.map(v=>q(v,8)),score=P.map(p=>dot(p.x,u)),ss=score.slice().sort((a,b)=>a.cmp(b));for(let k=1;k<P.length;k++)if(ss[k].sub(ss[k-1]).cmp(gamma.mul(2))>=0){let b=ss[k].add(ss[k-1]).div(-2);tests++;for(let x of score){assert(x.add(b).abs().cmp(gamma)>=0);checks.margin++}}}
 return {H,points:P.length,basis,volumeChecks,altRatioFloor1e6:alt.div(s.pow(2)).mul(1000000).floor().toString(),meanFloor1e6:Qsum(er).div(P.length).mul(1000000).floor().toString(),tests,checks}
}
let cases=['isolating','pole','exception','affine'].map(caseData),control=rankCheck(cases[0]),banks=[run(20,cases[0]),run(40,cases[0])];
console.log(JSON.stringify({cases:cases.map(c=>({kind:c.kind,classification:c.classification,dimL:c.A.length,coeffChecks:c.coeffChecks,L:c.A.map(a=>a.map(v=>v.str())),Q:c.Q.map(a=>a.map(v=>v.str()))})),control,banks,totals:{points:banks.reduce((s,b)=>s+b.points,0),volumeChecks:banks.reduce((s,b)=>s+b.volumeChecks,0),tests:banks.reduce((s,b)=>s+b.tests,0),...Object.fromEntries(Object.keys(banks[0].checks).map(k=>[k,banks.reduce((s,b)=>s+b.checks[k],0)]))}},null,2));