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

const ck=assert,kap=q(1,4096);
let C={physical:0,hit:0,expanded:0,shiftFar:0,shiftElementary:0,intervalPair:0,overlap:0,inversion:0,contained:0,rankMoves:0,footrule:0,residual:0};
function v(t){let D=q(1).add(t.pow(2));return [q(1).sub(t.pow(2)).div(D),t.mul(2).div(D)]}
function linear(K,B){let P=[];for(let j=0;j<K;j++)for(let k=0;k<B;k++){let x=q(10*j+1).add(q(k,B+1)),y=q(10*j).sub(q(k+1,B+1));P.push({x,y,f:x.neg(),g:y,block:j})}return P}
const A=q(1,2),s=q(1,4),gfun=y=>y.sub(s).mul(2).div(q(1).add(y.pow(2))),ffun=x=>x.pow(2).sub(A.mul(x).mul(2));
function invG(z){let l=s,h=q(1,2);ck(gfun(l).cmp(z)<0&&gfun(h).cmp(z)>0,'bracket');for(let i=0;i<78;i++){let m=l.add(h).div(2);if(gfun(m).cmp(z)<0)l=m;else h=m}return l.add(h).div(2)}
function physical(K,B){let P=[];let cy=q(-1,2),cx=q(1,8),H=q(-1,4),r2=q(1).add(A.pow(2)).add(cx.pow(2)).add(cy.pow(2)).sub(H);
 for(let j=0;j<K;j++){let x0=q(1,10).add(q(j,100)),base=ffun(x0).neg();
 for(let k=0;k<B;k++){let x=x0.add(q(k,10000)),target=base.sub(q(k+1,100000)),y=invG(target),f=ffun(x),g=gfun(y),vv=v(y),actual=x.sub(A).pow(2).add(vv[0].sub(cx).pow(2)).add(vv[1].sub(cy).pow(2)).sub(r2);ck(actual.eq(f.add(g)),'real cylinder power');C.physical++;P.push({x,y,f,g,block:j})}
 }return P}
function analyze(name,P,K,B){let n=P.length;for(let [i,p] of P.entries()){p.id=i;p.a=p.g;p.b=p.f.neg();p.m=p.b.sub(p.a);ck(p.m.sign()>0,'hit');p.A=p.a.sub(kap.mul(p.m));p.B=p.b.add(kap.mul(p.m));C.hit++}
 let points=new Map();for(let p of P)for(let h of [p.A,p.a,p.b,p.B,p.a.add(p.b).div(2)])points.set(h.str(),h);
 let sorted=[...points.values()].sort((a,b)=>a.cmp(b)),test=[...sorted];for(let i=1;i<sorted.length;i++)test.push(sorted[i].add(sorted[i-1]).div(2));let depth=0,expandedDepth=0;
 for(let h of test){let d=0,e=0;for(let p of P){if(p.a.cmp(h)<0&&p.b.cmp(h)>0)d++;if(p.A.cmp(h)<=0&&p.B.cmp(h)>=0){e++;C.expanded++;let fp=p.f.add(h),gp=p.g.sub(h);ck(fp.add(gp).sign()<0,'shift preserves score');if(fp.sign()<=0&&gp.sign()<=0)C.shiftElementary++;else{let ratio=max(fp.abs().div(gp.abs()),gp.abs().div(fp.abs()));ck(ratio.cmp(q(4096))>=0,'expanded shift dominant');C.shiftFar++}}}depth=Math.max(depth,d);expandedDepth=Math.max(expandedDepth,e)}
 let E=0,I=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let a=P[i],b=P[j],ov=max(a.a,b.a).cmp(min(a.b,b.b))<0,inv=a.x.cmp(b.x)*a.y.cmp(b.y)<0;C.intervalPair++;if(ov){E++;C.overlap++}if(inv){I++;C.inversion++;ck(ov,'inversion overlaps');ck(a.a.cmp(b.a)>=0&&a.b.cmp(b.b)<=0||b.a.cmp(a.a)>=0&&b.b.cmp(a.b)<=0,'nested');C.contained++}}
 ck(depth===B&&expandedDepth===B,'depth exact');ck(E===K*B*(B-1)/2&&I===E,'pair count exact');ck(E<=(depth-1)*n,'interval degeneracy');
 let xorder=[...P].sort((a,b)=>a.x.cmp(b.x)||a.y.cmp(b.y)||a.id-b.id),yorder=[...P].sort((a,b)=>a.y.cmp(b.y)||a.x.cmp(b.x)||a.id-b.id),yp=new Map(yorder.map((p,i)=>[p.id,i]));let foot=0;for(let [i,p] of xorder.entries())foot+=Math.abs(i-yp.get(p.id));ck(foot<=2*I,'Spearman footrule');C.footrule+=foot;C.rankMoves+=n;
 let sets=[];for(let qn of [K,Math.min(2*K,n),Math.min(3*K,n)]){let off=xorder.filter((p,i)=>Math.floor(i*qn/n)!==Math.floor(yp.get(p.id)*qn/n)).length;sets.push({rankBuckets:qn,off})}
 let W=max(...P.map(p=>p.b)).sub(min(...P.map(p=>p.a))),M=P.reduce((a,p)=>a.add(p.m),q(0));ck(M.cmp(W.mul(depth))<=0,'total residual interval integral');C.residual++;
 return {name,n,blocks:K,blockSize:B,overlapDepth:depth,expandedDepth,edges:E,inversions:I,footrule:foot,buckets:sets};
}
let result={checks:C,stocks:[analyze('linear isolated intervals',linear(20,1),20,1),analyze('linear nested blocks',linear(18,4),18,4),analyze('linear nested larger blocks',linear(10,7),10,7),analyze('true circle-cylinder ball nested blocks',physical(10,4),10,4)]};
if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;