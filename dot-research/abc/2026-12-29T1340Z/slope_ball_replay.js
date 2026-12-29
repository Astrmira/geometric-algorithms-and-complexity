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

const ck=assert,kap=q(1,16);
function V(t){let D=q(1).add(t.pow(2));return [q(1).sub(t.pow(2)).div(D),t.mul(2).div(D)]}
let P=[];for(let i=0;i<7;i++){let u=p2(-24*i);for(let y of [q(1,3).add(p2(-1200-i)),q(1,3).sub(p2(-1450-i)),q(1,3).add(u.div(7))])P.push({u,y})}
let cmin=p2(-181),umin=p2(-144),eta=p2(flog(cmin.mul(umin).div(100)));
for(let p of P){p.yr=q(p.y.div(eta).add(q(1,2)).floor()).mul(eta);p.x=p.u.pow(2);p.v=V(p.yr.div(4));ck(p.yr.sub(p.y).abs().cmp(eta)<=0,'round')}
let C={literal:0,subset:0,deep:0,near:0,cutoff:0,largeRoot:0,negativeRoot:0,smallSlope:0,largeSlope:0,query:0};
for(let a of [q(1),p2(-48),p2(-96).mul(q(3,2)),p2(-120)])for(let sl of [cmin,p2(-80),q(1),p2(60),p2(180)]){
 let active=P.filter(p=>p.u.cmp(a)<0);if(!active.length)continue;let F=active[0],width=sl.mul(F.u),centers=[q(1,3),q(1,3).add(width.div(16)),q(1,3).sub(width.div(2)),q(1,3).add(width.mul(3))];
 for(let s of centers){C.query++;let ts=s.div(4),A=a.pow(2).div(2),rho=a.pow(2).mul(q(1).add(ts.pow(2))).div(kap.pow(2).mul(sl.pow(2)).mul(4)),R2=A.pow(2).add(q(1).sub(rho).pow(2)),sv=V(ts);
  for(let p of P){let d=p.y.sub(s).abs(),w=sl.mul(p.u),orig=p.u.cmp(a)<0&&d.cmp(w)<0,deep=orig&&p.u.mul(2).cmp(a)<=0&&d.cmp(w.div(8))<=0;
    let direct=p.x.sub(A).pow(2).add(p.v[0].sub(rho.mul(sv[0])).pow(2)).add(p.v[1].sub(rho.mul(sv[1])).pow(2)).sub(R2),f=p.x.pow(2).sub(p.x.mul(a.pow(2))).add(q(1).sub(p.v[0].mul(sv[0]).add(p.v[1].mul(sv[1]))).mul(rho).mul(2));ck(direct.eq(f),'literal power');C.literal++;
    let bh=direct.sign()<0,threshold=p.x.mul(q(1).sub(p.x.div(a.pow(2)))).mul(kap.pow(2)).mul(sl.pow(2)).mul(q(1).add(p.yr.div(4).pow(2))),simp=p.yr.sub(s).div(4).pow(2).cmp(threshold)<0;ck(bh===simp,'s cancels exactly');
    if(bh){ck(orig,'subset');C.subset++}if(deep){ck(bh,'deep');C.deep++}if(orig&&!deep){if(p.u.mul(2).cmp(a)>0)C.cutoff++;else C.near++}
    if(s.abs().cmp(1)>0)C.largeRoot++;if(s.sign()<0)C.negativeRoot++;if(sl.cmp(q(1,2))<0)C.smallSlope++;if(sl.cmp(2)>0)C.largeSlope++;
  }
 }
}
ck(C.deep&&C.subset&&C.near&&C.cutoff&&C.largeRoot&&C.negativeRoot,'nonvacuous');
let result={labels:P.length,checks:C};if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;