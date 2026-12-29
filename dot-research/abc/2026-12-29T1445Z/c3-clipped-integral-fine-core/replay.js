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
function flog(x){assert(x.sign()>0,'log');let e=x.n.toString(2).length-x.d.toString(2).length;if(x.cmp(p2(e))<0)e--;assert(x.cmp(p2(e))>=0&&x.cmp(p2(e+1))<0,'log cert');return e}
function gridIdx(y,k,g){let n=k>=0?y.n<<BigInt(k):y.n,d=k>=0?y.d:y.d<<BigInt(-k);if(g){n=3n*n-BigInt(k%2===0?1:-1)*d;d*=3n}let t=n/d;return n<0n&&n%d?t-1n:t}
function sameCell(y,s,k,g){return gridIdx(y,k,g)===gridIdx(s,k,g)}

const ck=assert,B=4;
let C={queries:0,rectTrim:0,angularBadIfNoTrim:0,axialBadIfCoarse:0,core:0,coreWitness:0,aboveWitness:0,sameWitness:0,specialWitness:0,lowerCellCross:0,coarseHorizontalCross:0,endpointWindows:0,rankWitness:0};
let fixtures=[
 {name:'affine right cap angular cut active',k:1,U:q(1,16),V:q(1,2),c0:q(1,8),d0:q(3,8),o:q(1,4),xi:0},
 {name:'quadratic axial lower clip active',k:2,U:q(1,8),V:q(3,8),c0:q(1,16),d0:q(1,2),o:q(1,4),xi:-1},
 {name:'quadratic angle trim upper active',k:2,U:q(1,16),V:q(1,2),c0:q(1,8),d0:q(3,8),o:q(1,4),xi:-1},
 {name:'affine both arbitrary trim',k:1,U:q(1,8),V:q(3,8),c0:q(1,16),d0:q(1,2),o:q(1,4),xi:0},
 {name:'shifted fine cell crossing actual lower angular clip',k:1,U:q(1,8),V:q(3,8),c0:q(1,4),d0:q(1,2),o:q(1,4),xi:0}
],outs=[];
function gridIdx(y,k,g){let n=k>=0?y.n<<BigInt(k):y.n,d=k>=0?y.d:y.d<<BigInt(-k);if(g){n=3n*n-BigInt(k%2===0?1:-1)*d;d*=3n}let t=n/d;return n<0n&&n%d?t-1n:t}
function cellAt(y,k,g){let ind=gridIdx(y,k,g),shift=g?q(k%2===0?1:-1,3):q(0),z=q(ind).add(shift).mul(p2(-k));return [z,z.add(p2(-k))]}
for(let F of fixtures){let k=F.k,abs=x=>x.pow(k),u=max(F.U,F.c0),v=min(F.V,F.d0),c=abs(F.c0),d=abs(F.d0),o=F.o,s=abs(o),D=abs(v),R=v.sub(o),A=-flog(R),xi=F.xi;ck(R.eq(p2(-A))&&o.cmp(u)>=0,'dyadic branch');ck(D.cmp(d)<=0&&s.cmp(c)>=0,'trim endpoints');C.queries++;
 if(F.V.cmp(v)>0){let x=v.add(F.V).div(2),yy=c.add(d).div(2);ck(yy.cmp(abs(x))<0,'full rectangle removed');C.rectTrim++}
 let oRec={name:F.name,above:0,same:0,cross:0,core:0};
 for(let i=3;i<=7;i++){for(let frac of [0,1,2]){let H=A+(1<<i)+frac*Math.floor((1<<i)/4),Rho=H-A;ck(Rho>=1<<i&&Rho<1<<(i+1),'time');let Lh=1<<(i-3),boundLo=q(A).add(q(7,8).mul(1<<i)),boundHi=q(A).add(q(17,8).mul(1<<i));
  for(let hg of [0,1]){let sh=hg?q(i%2===0?1:-1,3):q(0),j=q(H,Lh).sub(sh).floor(),Hlo=q(j).add(sh).mul(Lh),Hhi=Hlo.add(Lh),Jlo=Number(Hlo.floor())+1,Jhi=Number(Hhi.floor());ck(Hlo.cmp(boundLo)>=0&&Hhi.cmp(boundHi)<=0&&Hlo.cmp(A)>0,'fine core inside global axial cutoff');C.core++;oRec.core++;let coarse=1<<(i+5),cl=q(Math.floor(H/coarse)*coarse);if(cl.cmp(A)<0)C.coarseHorizontalCross++;
   let e=p2(xi-B-10-(Jhi+1)),ek=-flog(e),x=o.add(p2(-H)),bound=p2(xi-B-H),offset=p2(xi-B-8-H);ck(x.cmp(o)>=0&&x.cmp(v)<0,'mark domain');let phi=abs(x).sub(s);ck(phi.cmp(bound)>=0,'lower monomial bound');
   for(let vg of [0,1]){let [sr,ss]=cellAt(s,ek,vg),ys=s.add(ss.sub(s).div(3)),ya=s.add(offset);
    for(let [typ,y] of [['same',ys],['above',ya]]){let [lo,hi]=cellAt(y,ek,vg);if(typ==='same'){ck(lo.cmp(s)<=0&&hi.cmp(s)>0,'same root cell');if(lo.cmp(c)<0){C.lowerCellCross++;oRec.cross++}}else ck(lo.cmp(s)>0,'above root cell');ck(y.cmp(s)>0&&y.sub(s).cmp(p2(xi-B-6-H))<0,'deep mark');ck(y.cmp(abs(x))<0&&x.cmp(F.U)>=0&&x.cmp(F.V)<=0&&y.cmp(c)>=0&&y.cmp(d)<=0,'original deep clip');
      for(let HH=Jlo;HH<=Jhi;HH++){if(q(HH).cmp(Hhi)>=0)continue;let xx=o.add(p2(-HH));ck(xx.cmp(v)<0&&xx.cmp(u)>=0,'witness axial clip');C.coreWitness++;
       for(let z of [lo.add(e.div(7)),y,hi.sub(e.div(11))]){if(z.cmp(lo)<0||z.cmp(hi)>=0)continue;if(typ==='above'&&HH>H)continue;if(typ==='same'&&z.cmp(y)<0)continue;
        ck(e.mul(p2(HH)).cmp(p2(xi-B-8))<0,'fine-cell slack');
        ck(z.cmp(s)>0&&z.cmp(abs(xx))<0,'rank witness true graph');
        ck(z.cmp(c)>=0&&z.cmp(d)<=0&&xx.cmp(F.U)>=0&&xx.cmp(F.V)<=0,'rank witness inside real clip');if(z.cmp(D)>0)throw Error('upper trimmed domain');
        C.rankWitness++;if(typ==='above'){C.aboveWitness++;oRec.above++}else{C.sameWitness++;oRec.same++}
       }
      }
     // special point: minimizer may use another H in fine cell, same vertical cell above s
      if(typ==='above'){let sMid=sr.add(e.div(2)),cands=[];for(let HH=Jlo;HH<=Jhi;HH++){if(q(HH).cmp(Hhi)>=0)continue;for(let z of [lo.add(e.div(7)),hi.sub(e.div(11))])cands.push({HH,z,val:z.sub(sMid).mul(p2(HH))})}cands.push({HH:H,z:y,val:y.sub(sMid).mul(p2(H))});let p=cands.reduce((a,b)=>a.val.cmp(b.val)<=0?a:b),xx=o.add(p2(-p.HH));ck(p.z.cmp(s)>0&&p.z.cmp(abs(xx))<0&&p.z.cmp(d)<=0&&p.z.cmp(c)>=0&&xx.cmp(u)>=0&&xx.cmp(v)<=0,'special witness true clip');C.specialWitness++}
     }
   }
  }
 }}
 // explicit endpoint-window count on many possible cut locations
 for(let delta of [q(1,7),q(7,8),q(1),q(17,8),q(31,4),q(65),q(1000),q(12345)]){let n=0;for(let i=-8;i<=20;i++)if(delta.cmp(q(7,8).mul(p2(i)))>=0&&delta.cmp(q(17,8).mul(p2(i)))<=0){n++;C.endpointWindows++}ck(n<=3,'each clip or branch endpoint crosses O(1) times')}
 outs.push(oRec)
}
// Countercontrols: a vertical fine cell straddling a user cutoff in a COMPLETE section;
// polynomial slack alone does not ensure original membership before clipping trim.
{let d=p2(-20),e=p2(-30),ek=30,g=1,[l,h]=cellAt(d,ek,g),y=d.sub(e.div(8)),z=d.add(e.div(8)),x=q(1,16);ck(y.cmp(l)>=0&&y.cmp(h)<0&&z.cmp(l)>=0&&z.cmp(h)<0,'straddle d in fine cell');ck(y.cmp(x)<0&&z.cmp(x)<0&&y.cmp(d)<0&&z.cmp(d)>0,'power accepts false clipped witness');C.angularBadIfNoTrim++}
// Axial witness from coarse cell past v is likewise not safe; fine core is the necessary restriction.
{let o=q(1,4),v=q(11,32),x=o.add(p2(-4)),xx=o.add(p2(-3)),y=q(1,4);ck(x.cmp(v)<0&&xx.cmp(v)>0&&y.cmp(xx)<0,'coarse actual clip violation');C.axialBadIfCoarse++}
let result={checks:C,fixtures:outs};ck(C.aboveWitness&&C.sameWitness&&C.specialWitness&&C.lowerCellCross&&C.coarseHorizontalCross&&C.angularBadIfNoTrim,'nonvacuous');if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;