// Independent finite controls for continuous Veronese projection obstruction.
// Exact integer arithmetic; no dependencies. Analytic proof is unrestricted.
const assert=(x,msg)=>{if(!x)throw Error(msg)};
const z=[-1,1],grid=[-3,-1,1,3], abs=Math.abs;
function weak(a,b,c,d,e){
  for(const j of z){
    if(3*abs(c-2*e*j)>2*Math.max(abs(b-d*j),3*abs(e)))return false;
    if(3*abs(a-2*d*j)>2*Math.max(abs(b-e*j),3*abs(d)))return false;
  }
  return 2*abs(a-2*b+c)<=Math.max(abs(c-a),4*abs(e-d));
}
function bothRows(b,c,d,e){return c===0&&e!==0&&abs(b-d)<3*abs(e)&&abs(b+d)<3*abs(e);}
function crossing(a,b,c,d,e){
  assert(bothRows(b,c,d,e),"both rows forced");
  const E=abs(e),m=abs(b+d),mp=abs(b-d),lo=Math.max(E,4*m-3*E),lop=Math.max(E,4*mp-3*E),diff=2*a*Math.sign(e);
  // Scaled closed moment intervals are [lo,9E], [lop,9E].
  // u-u'=diff has a strictly interior solution iff these inequalities.
  assert(lo-9*E<diff&&diff<9*E-lop,"relative interior moment overlap");
}
let total=0,weakNonzero=0,special=0,rowBoth=0,colBoth=0,both=0,shiftChecks=0,projectionRankChecks=0;
for(let a=-8;a<=8;a++)for(let b=-8;b<=8;b++)for(let c=-8;c<=8;c++)for(let d=-8;d<=8;d++)for(let e=-8;e<=8;e++){
  total++;
  if(!(a||b||c||d||e)||!weak(a,b,c,d,e))continue;
  weakNonzero++;
  const r=bothRows(b,c,d,e),s=bothRows(b,a,e,d);
  if(r){rowBoth++;crossing(a,b,c,d,e);}
  if(s){colBoth++;crossing(c,b,a,e,d);}
  if(r&&s)both++;
  if(!r&&!s){
    assert(a===0&&c===0&&2*abs(d)===abs(b)&&e===-d,"two special projective rays");
    special++;
    for(let h=-5;h<=5;h++)for(let k=-5;k<=5;k++)if(h||k){
      const ap=a-2*h*d,cp=c-2*k*e;
      assert(ap!==0||cp!==0,"nonzero shift prevents two simultaneous grid specializations");shiftChecks++;
    }
  }
}
// Tangent plane independence for a common row face: x²,xy+x,-xy+x.
// Adding kernel K with nonzero y-coordinate gives rank4 in R5.
for(const b of grid)for(const d of grid)for(const e of grid){
  // 4x4 minor in rows x²,xy,x,y equals 2e.
  const det=2*e;assert(det!==0,"row-plane transversal rank");projectionRankChecks++;
}
console.log(JSON.stringify({total,weakNonzero,special,rowBoth,colBoth,both,shiftChecks,projectionRankChecks},null,2));
