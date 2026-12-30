"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));

function floor(x){let n=x.a/x.b;if(x.a<0n&&x.a%x.b!==0n)n--;return n}
function lift(x){let d=q(1).add(norm(x));let y=v(...scale(x,q(2).div(d)),q(1).sub(q(2).div(d)));A(norm(y).eq(1),'exact spherical lift');return y}
function horizontal(y){return v(y[0],y[1],y[3])}
let seed=95173;const rng=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>6)%n}
let banks=[],siteChecks=0,queryChecks=0,signChecks=0,shearBoundChecks=0,dominantPositive=0,dominantNegative=0,physicalPowerChecks=0,signedMarginChecks=0;
for(let L of [12,25,60,120,200])for(let E of [1,4,16,64]){
 let gamma=dyad(L),rho=gamma.mul(E),stock=[];
 for(let i=0;i<37;i++){let p=v(q(rng(61)-30,64),q(rng(61)-30,64),rho.mul(q(rng(65)-32,64))),y=lift(p);A(y[2].abs().cmp(rho)<=0,'actual spherical site lies in desired residual height slab');siteChecks++;stock.push({p,y,z:y[2],x:horizontal(y)})}
 let QN=0,PN=0;
 for(let j=0;j<24;j++){
  let aa=[q(rng(15)-7,32),q(rng(15)-7,32),q(rng(15)-7,32)],b=q(rng(21)-10,32);
  let jj=0;for(let i=1;i<3;i++)if(aa[i].abs().cmp(aa[jj].abs())>0)jj=i;if(aa[jj].eq(0))aa[jj]=q(1,16);
  let a=aa,an=norm(a);if(!b.pow(2).cmp(an.mul(16))||b.pow(2).cmp(an.mul(16))<0){}else b=a[jj].mul(2);
  A(b.pow(2).cmp(an.mul(16))<=0&&an.add(b.pow(2)).cmp(1)<=0,'normalized transverse score ratio lambda=4');
  let t=b.div(a[jj]),grid=q(1,4*E),tt=grid.mul(q(floor(t.div(grid).add(q(1,2)))));
  A(tt.sub(t).abs().cmp(grid.div(2))<=0&&tt.abs().cmp(q(8))<=0,'actual finite shear grid rounding (sqrt3*4+small)');shearBoundChecks++;
  if(a[jj].cmp(0)>0)dominantPositive++;else dominantNegative++;
  let n=v(a[0],a[1],b,a[2]),V=stock.map((s,i)=>({i,val:dot(n,s.y)})).sort((a,b)=>a.val.cmp(b.val));
  for(let k0 of [2,5,11,23]){
   let lo=V[V.length-k0-1].val,hi=V[V.length-k0].val;if(hi.sub(lo).cmp(gamma.mul(2))<0)continue;let k=lo.add(hi).div(2),H=0;
   let physical=k.sub(n[3]).cmp(0)>0,c=null,r2=null;if(physical){let A0=k.sub(n[3]);c=scale(n.slice(0,3),q(1).div(A0));r2=norm(c).sub(k.add(n[3]).div(A0));A(r2.cmp(0)>0,'nonempty actual cap represents positive-radius true ball');}
   for(let s of stock){let score=dot(n,s.y).sub(k),xp=s.x.map((x,i)=>i===jj?x.add(tt.mul(s.z)):x),projected=dot(a,xp).sub(k),err=projected.sub(score);
    A(score.abs().cmp(gamma)>=0,'genuine strict score margin');signedMarginChecks++;
    A(err.eq(a[jj].mul(tt.sub(t)).mul(s.z))&&err.abs().cmp(gamma.div(8))<=0,'exact shear discrepancy bound gamma/8');A(score.cmp(0)===projected.cmp(0),'all true hit/miss decisions preserved by selected 3D shear');signChecks++;
    if(score.cmp(0)>0)H++;
    if(physical){let pw=d2(s.p,c).sub(r2);A(pw.cmp(0)===-score.cmp(0)&&pw.mul(k.sub(n[3])).eq(score.mul(q(1).add(norm(s.p))).neg()),'actual ordinary R3 ball power identity');physicalPowerChecks++;}
   }
   A(H===k0,'exact chosen top-k trace');queryChecks++;QN++;if(physical)PN++;
  }
 }
 banks.push({L,E,N:stock.length,queries:QN,physicalQueries:PN});
}
let nearNormalBanks=[],nearNormalMarginChecks=0,boundedShearFailureChecks=0,neededSlopeChecks=0;
for(let L of [16,40,100,200,400]){
 let gamma=dyad(L),t=gamma.mul(2),D=q(1).add(t.pow(2)),x=q(1).sub(t.pow(2)).div(D),z=t.mul(2).div(D),p=v(x,0,z,0),m=v(x,0,z.neg(),0),a=v(0,gamma,0),b=q(1,2),k=gamma.div(2),n=v(0,gamma,b,0);
 A(norm(p).eq(1)&&norm(m).eq(1)&&norm(n).cmp(1)<0,'actual strict nearly-normal cap on two real S3 sites');
 let plus=dot(n,p).sub(k),minus=dot(n,m).sub(k);A(plus.cmp(gamma)>0&&minus.cmp(gamma.neg())<0,'actual original absolute margin on both signs');nearNormalMarginChecks+=2;
 A(b.div(gamma).cmp(q(8))>0,'true required shear grows without bound as nearly normal');neededSlopeChecks++;
 for(let T of [q(-8),q(-1),q(0),q(1),q(8)]){let projected=gamma.mul(T).mul(z).sub(k);A(projected.cmp(0)<0&&plus.cmp(0)>0,'every tested bounded shear loses the real hit; cannot extend proof uniformly to near-normal directions');boundedShearFailureChecks++;}
 // The whole interval |t|<=8 fails by monotonicity of the projected score in t.
 nearNormalBanks.push({L,minRequiredSlope:b.div(gamma).str(),actualStrictHits:1});
}
let twoNormalsChecks=0;for(let j=0;j<31;j++){let u=q(j-15,16),v0=q(rng(31)-15,16),p=lift(v(u,v0,q(1,4))),a1=norm(p).sub(p[0].pow(2)),a2=norm(p).sub(p[1].pow(2));A(max(a1,a2).cmp(q(1,2))>=0,'two orthogonal affine normal lines force one transverse direction');twoNormalsChecks++}
const result={banks,siteChecks,queryChecks,signChecks,shearBoundChecks,dominantPositive,dominantNegative,physicalPowerChecks,signedMarginChecks,nearNormalBanks,nearNormalMarginChecks,boundedShearFailureChecks,neededSlopeChecks,twoNormalsChecks};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
