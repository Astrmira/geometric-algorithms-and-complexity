'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
class Q{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d;}let g=gcd(n,d);this.n=n/g;this.d=d/g;}add(q){return new Q(this.n*q.d+q.n*this.d,this.d*q.d);}sub(q){return new Q(this.n*q.d-q.n*this.d,this.d*q.d);}mul(q){return new Q(this.n*q.n,this.d*q.d);}sq(){return this.mul(this);}sign(){return this.n<0n?-1:this.n>0n?1:0;}cmp(q){return this.sub(q).sign();}}
const q=(a,b=1)=>new Q(a,b),zero=q(0),one=q(1),two=q(2),sum=L=>L.reduce((x,y)=>x.add(y),zero),norm=P=>sum(P.map(x=>x.sq())),sub=(P,Q)=>P.map((x,i)=>x.sub(Q[i]));

Q.prototype.div=function(b){assert(b.n!==0n);return new Q(this.n*b.d,this.d*b.n)};
Q.prototype.neg=function(){return new Q(-this.n,this.d)};
const dot=(a,b)=>sum(a.map((x,i)=>x.mul(b[i]))),add=(a,b)=>a.map((x,i)=>x.add(b[i])),scale=(a,b)=>a.map(x=>x.mul(b)),p3=(x,y,z)=>[x,y,z].map(v=>v instanceof Q?v:q(v)),key=p=>p.map(x=>x.n+"/"+x.d).join(","),pow=(p,c,R2)=>norm(sub(p,c)).sub(R2),absq=z=>z.sign()<0?z.neg():z;
let out={banks:[],sphere_power_signs:0,chart_identities:0,quadratic_comparability:0,inner_scalar_list_checks:0,radial_buffer_checks:0,three_list_opposite:0,outer_same_sign:0,normalized_true_difference_checks:0,inner_grid_pairs:0,scalar_adaptive_code_checks:0,inversion_power_equivalence:0,inversion_band_checks:0,inversion_radial_gap_checks:0};
function cylinder(bits,gapBit){
  let L=q(1,2n**BigInt(bits)),a=q(1,7),b=q(-2,9),Y0=q(5),Z0=q(1,3),o=p3(0,Y0,Z0),G=q(2n**BigInt(gapBit)),h=one.div(G),r0=q(2n**BigInt(20+5*gapBit)),u0=r0.mul(G);
  const rel=x=>p3(x[0],a.mul(x[0]).add(L.mul(x[1])),b.mul(x[0]).add(L.mul(x[2])));
  const phys=x=>add(o,rel(x));
  const toChart=p=>{let v=sub(p,o);return p3(v[0],v[1].sub(a.mul(v[0])).div(L),v[2].sub(b.mul(v[0])).div(L))};
  const Qp=x=>norm(rel(x));
  let alpha=q(-1,4),beta=q(1,4),rho=q(1,2),P=[],lists=[];
  for(let sign of [-1,1]){
    let v=q(sign,8),T=[r0.div(G.mul(G).mul(G).mul(G)),r0.div(G.mul(G).mul(G)),r0.div(G.sq()),r0.div(G),r0,u0,u0.mul(G),u0.mul(G.sq())],U=[alpha,alpha,beta,beta,zero,zero,q(1,8),q(-1,8)],S=[];
    for(let i=0;i<8;i++){
      let x=p3(T[i],U[i],v),p=phys(x);
      assert(key(toChart(p))===key(x));out.chart_identities++;
      assert(Qp(x).cmp(T[i].sq())>=0&&Qp(x).cmp(T[i].sq().mul(q(4)))<=0);out.quadratic_comparability++;
      if(i<4){assert(T[i].cmp(h.mul(r0))<=0);out.radial_buffer_checks++;if(i<2)assert(absq(U[i].sub(alpha)).cmp(rho.div(q(1024)))<=0);else assert(U[i].sub(alpha).cmp(rho.div(q(4)))>=0);out.inner_scalar_list_checks++}
      else if(i>=6){assert(T[i].cmp(u0.div(h))>=0);out.radial_buffer_checks++}
      S.push(P.length);P.push({x,p});
    }
    lists.push(S);
  }
  let maxT=u0.mul(G.sq()),C=maxT.sq().mul(q(100)).div(L),c0=scale(p3(b.neg(),zero,one),C),balls=[{c:add(o,scale(c0,q(-1))),R2:norm(c0)},{c:add(o,c0),R2:norm(c0)}];
  let sign=balls.map(B=>P.map(p=>pow(p.p,B.c,B.R2).sign()<0));
  for(let j=0;j<2;j++)for(let i=0;i<P.length;i++){assert(sign[j][i]===lists[j].includes(i));out.sphere_power_signs++}
  let S=lists[1],lam=one.div(u0),A=q(-1,2);
  const term=p=>lam.mul(Qp(p.x)).add(A.mul(p.x[0]));
  let ca=term(P[S[0]]).add(term(P[S[1]])).div(two).neg(),cb=term(P[S[2]]).add(term(P[S[3]])).div(two).neg(),B=cb.sub(ca).div(beta.sub(alpha)),C0=ca.sub(B.mul(alpha));
  const diff=p=>lam.mul(Qp(p.x)).add(A.mul(p.x[0])).add(B.mul(p.x[1])).add(C0);
  for(let i=0;i<3;i++){assert(diff(P[S[2*i]]).sign()*diff(P[S[2*i+1]]).sign()<0);out.three_list_opposite++}
  for(let i of S.slice(6)){assert(diff(P[i]).sign()>0);out.outer_same_sign++}
  const linearToPhys=ell=>p3(ell[0].sub(a.mul(ell[1]).div(L)).sub(b.mul(ell[2]).div(L)),ell[1].div(L),ell[2].div(L));
  const realBall=(coeff,ell,D)=>{let c=scale(linearToPhys(ell),q(-1,2).div(coeff)),R2=norm(c).sub(D.div(coeff));assert(R2.sign()>0);return {c:add(o,c),R2,coeff}};
  let D0=q(-1).sub(absq(C0)),B1=realBall(one.add(lam),p3(A,B,1),D0.add(C0)),B2=realBall(one,p3(0,0,1),D0);
  for(let p of P){let v=B1.coeff.mul(pow(p.p,B1.c,B1.R2)).sub(B2.coeff.mul(pow(p.p,B2.c,B2.R2)));assert(v.cmp(diff(p))===0);out.normalized_true_difference_checks++}
  // A true transverse grid within the same thin physical cylinder, with distinct lacunary t.
  let grid=[],S0=[];
  for(let i=0;i<9;i++)for(let j=0;j<9;j++){
    let u=q(i-4,10),v=q(j+1,20),t=q(2n**BigInt(gapBit*(i*9+j)+20)),x=p3(t,u,v),p=phys(x);
    assert(key(toChart(p))===key(x));out.chart_identities++;
    assert(Qp(x).cmp(t.sq())>=0&&Qp(x).cmp(t.sq().mul(q(4)))<=0);out.quadratic_comparability++;
    grid.push([u,v]);S0.push(u);
  }
  for(let i=0;i<grid.length;i++)for(let j=i+1;j<grid.length;j++){
    let d=sub(grid[i],grid[j]);assert(absq(d[0]).cmp(q(1,40))>0||absq(d[1]).cmp(q(1,40))>0);out.inner_grid_pairs++;
  }
  let theta=q(1,64),R=theta;
  const cap=(centre,r)=>S0.filter(u=>absq(u.sub(centre)).cmp(r)<=0);
  // Every radius-theta interval is contained in a width-4theta interval centered at some actual coordinate if nonempty.
  assert(S0.every(c=>cap(c,theta.mul(two)).length<3*S0.length/4));
  while(!S0.some(c=>cap(c,R).length>=S0.length/2))R=R.mul(two);
  let centre=S0.find(c=>cap(c,R).length>=S0.length/2);
  let near=cap(centre,R.div(q(1024))),farPlus=S0.filter(u=>u.sub(centre).cmp(R.div(q(2)))>=0),farMinus=S0.filter(u=>centre.sub(u).cmp(R.div(q(2)))>=0);
  assert(near.length>=2&&Math.max(farPlus.length,farMinus.length)>=2);out.scalar_adaptive_code_checks++;
  out.banks.push({kind:"transverse",bits,gapBit,labels:P.length,grid:grid.length,rho:R.n+"/"+R.d,near:near.length,far:Math.max(farPlus.length,farMinus.length)});
}
function inversion(bits,gapBit){
  let a=q(1,7),b=q(-2,9),s=q(1,2n**BigInt(bits)),P=[],G=q(2n**BigInt(gapBit)),old=null;
  for(let i=0;i<12;i++){let t=q(2n**BigInt(gapBit*i+5)),Y=s.mul(t.sq()).mul(q(10+i%3,10)),Z=Y.div(q(5)),p=p3(t,a.mul(t).add(Y),b.mul(t).add(Z)),Q2=norm(p);
    assert(t.sq().cmp(Q2)<=0&&Q2.cmp(t.sq().mul(q(3)))<=0);
    let inv=scale(p,one.div(Q2)),T=inv[0],Y1=inv[1].sub(a.mul(T)),Z1=inv[2].sub(b.mul(T));
    assert(Y1.cmp(s.div(q(3)))>=0&&Y1.cmp(s.mul(two))<=0&&Z1.cmp(Y1.div(q(5)))===0);out.inversion_band_checks++;
    if(old){assert(old.cmp(T.mul(G.div(q(3))))>=0);out.inversion_radial_gap_checks++}old=T;P.push({p,inv})
  }
  let tmax=P.at(-1).p[0],C=tmax.sq().mul(q(100)).div(s),c=scale(p3(b.neg(),zero,one),C);
  for(let D of [zero,one]){
    let R2=norm(c).sub(D);assert(R2.sign()>0);
    for(let {p,inv} of P){
      let old=pow(p,c,R2).mul(norm(inv)),newv=D.mul(norm(inv)).sub(two.mul(dot(c,inv))).add(one);
      assert(old.cmp(newv)===0&&old.sign()<0);out.inversion_power_equivalence++;
      if(D.sign()>0){let ci=scale(c,one.div(D)),R2i=R2.div(D.sq());assert(pow(inv,ci,R2i).mul(D).cmp(newv)===0)}
    }
  }
  out.banks.push({kind:"exact_parabolic_inversion",bits,gapBit,labels:P.length});
}
for(let [b,g] of [[12,24],[80,26],[200,30]])cylinder(b,g);
for(let [b,g] of [[500,16],[800,24]])inversion(b,g);
console.log(JSON.stringify(out,null,2));
