// Exact controls for tangent cross-leading identities and exterior chart choices.
// Node.js, no dependencies; integer-scaled Lorentz frames and BigInt arithmetic.
const A=(condition,msg)=>{if(!condition)throw Error(msg)};
const v=(a,b,c)=>[BigInt(a),BigInt(b),BigInt(c)];
const add=(a,b)=>a.map((x,i)=>x+b[i]),mul=(a,t)=>a.map(x=>x*BigInt(t)),inn=(a,b)=>a[0]*b[0]+a[1]*b[1]-a[2]*b[2];
const sign=x=>x>0n?1:x<0n?-1:0;
const lin=(a,b,u,w)=>add(mul(a,u),mul(b,w));
let frameChecks=0,insideOrthogonality=0,insideCross=0,exteriorOrthogonality=0,exteriorCross=0,hyperbolaPositive=0,circlePositive=0,eligibleGapChecks=0,quadraticLeading=0,nonnullSigns=0;
const D=[];for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)if(a||b)D.push([a,b]);
for(let k=2;k<=6;k++){
  const norm=BigInt(4*k*k);
  const zi=v(k*k-1,0,k*k+1),Si=v(k*k+1,0,k*k-1),Ei=v(0,2*k,0);
  const zo=v(k*k+1,0,k*k-1),So=v(0,2*k,0),To=v(k*k-1,0,k*k+1);
  const P=add(So,To),M=add(So,mul(To,-1));
  A(inn(zi,zi)===-norm&&inn(Si,Si)===norm&&inn(Ei,Ei)===norm,"inside frame");
  A(inn(zi,Si)===0n&&inn(zi,Ei)===0n&&inn(Si,Ei)===0n,"inside orthogonal frame");
  A(inn(zo,zo)===norm&&inn(So,So)===norm&&inn(To,To)===-norm,"outside frame");
  A(inn(zo,So)===0n&&inn(zo,To)===0n&&inn(So,To)===0n&&inn(P,P)===0n&&inn(M,M)===0n&&inn(P,M)===2n*norm,"outside null frame");
  frameChecks+=4;
  // Encode factors by Lorentz-dual vectors. Adding multiple of z to
  // second factor leaves orthogonality and tangent product unchanged.
  for(const [a,b] of D)for(const tau of [-1,1])for(const h of [-1,0,1]){
    const e=lin(Si,Ei,a,b),R=lin(Si,Ei,-b,a),w=add(mul(e,tau),mul(zi,h));
    A(inn(R,w)===0n&&inn(R,zi)===0n&&inn(R,e)===0n,"inside line and factors");insideOrthogonality++;
    for(const [c,d] of D){
      const f=lin(Si,Ei,c,d),F=lin(Si,Ei,-d,c),W=add(mul(f,tau),mul(zi,-h));
      const x=inn(R,f)*inn(w,f),y=inn(F,e)*inn(W,e);
      A(x===-y&&!(x>0n&&y>0n),"inside same sign crossing leading coefficients");insideCross++;
    }
    if(a===0||b===0)continue;
    const eo=lin(P,M,a,b),R0=lin(P,M,a,-b),w0=add(mul(eo,tau),mul(zo,h));
    A(inn(R0,w0)===0n&&inn(R0,zo)===0n&&inn(R0,eo)===0n,"outside line and orthogonal factors");exteriorOrthogonality++;
    const A0=inn(R0,P)*inn(w0,P),C0=inn(R0,M)*inn(w0,M);
    A(A0*C0<0n,"outside null diagonal signs");nonnullSigns++;
    for(const [c,d] of D)if(c&&d){
      const f=lin(P,M,c,d),F=lin(P,M,c,-d),W=add(mul(f,tau),mul(zo,-h));
      const A1=inn(F,P)*inn(W,P);
      A(sign(A0)===sign(A1),"same null sign class");
      const x=inn(R0,f)*inn(w0,f),y=inn(F,eo)*inn(W,eo);
      A(!(x>0n&&y>0n),"outside same null sign crossing leading coefficients");exteriorCross++;
    }
  }
  // Integer-scaled same-branch hyperbola parametrization:
  // ((r²+1) zo+(r²−1) To)/(2r).
  const H=[];
  for(let r=1;r<=11;r++)H.push(add(mul(zo,r*r+1),mul(To,r*r-1)));
  for(const p of H)for(const q of H){A(inn(p,q)>0n&&p[2]>0n&&q[2]>0n,"same exterior hyperbola branch positive denominator");hyperbolaPositive++;}
  // Positive definite circle sector, tangent-half-angle |u/v|≤1/4;
  // every pair in this sector has positive cosine.
  const C=[];
  for(let d=4;d<=9;d++)for(let u=-Math.floor(d/4);u<=Math.floor(d/4);u++)C.push(add(mul(zo,d*d-u*u),mul(So,2*d*u)));
  for(const p of C)for(const q of C){A(inn(p,q)>0n&&p[2]>0n&&q[2]>0n,"short semicircle chart positive denominator");circlePositive++;}
}
for(let n=4;n<=40;n++)for(let left=0;left<=n;left++){
  let total=Math.max(0,left-1)+Math.max(0,n-left-1);
  A(total>=2,"at least two within-ray consecutive intervals");
  for(let forbidden=-1;forbidden<total;forbidden++){
    A(total-Number(forbidden>=0)>=1,"at least one pole-free ray interval");eligibleGapChecks++;
  }
}
for(let a=-7;a<=7;a++)for(let b=-7;b<=7;b++)for(let l=1;l<=9;l++)for(let r=1;r<=9;r++){
  let fl=a*l*l-b*l,fr=a*r*r+b*r;
  if(fl>0&&fr>0){A(a>0,"cross-leading positivity");quadraticLeading++;}
}
console.log(JSON.stringify({frameChecks,insideOrthogonality,insideCross,exteriorOrthogonality,exteriorCross,nonnullSigns,hyperbolaPositive,circlePositive,eligibleGapChecks,quadraticLeading},null,2));
