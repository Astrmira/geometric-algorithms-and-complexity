/* Independent exact truncated-facet phase integration and bounded variation drift cutoff controls. */
const G=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let z=a%b;a=b;b=z}return a};
class Q{constructor(a,b=1n){if(a instanceof Q){this.a=a.a;this.b=a.b;return}a=BigInt(a);b=BigInt(b);if(b<0){a=-a;b=-b}if(!b)throw Error("zero");let g=G(a,b);this.a=a/g;this.b=b/g}
add(x){x=new Q(x);return new Q(this.a*x.b+x.a*this.b,this.b*x.b)}
sub(x){x=new Q(x);return new Q(this.a*x.b-x.a*this.b,this.b*x.b)}
mul(x){x=new Q(x);return new Q(this.a*x.a,this.b*x.b)}
div(x){x=new Q(x);return new Q(this.a*x.b,this.b*x.a)}
neg(){return new Q(-this.a,this.b)}
abs(){return this.a<0n?this.neg():this}
cmp(x){let a=this.sub(x).a;return a<0n?-1:a>0n?1:0}
toString(){return this.a+"/"+this.b}}
const q=(a,b=1)=>new Q(a,b),dot=(a,b)=>a.reduce((s,x,i)=>s.add(x.mul(b[i])),q(0)),norm=p=>dot(p,p),mul=(a,s)=>a.map(x=>x.mul(s)),sum=a=>a.reduce((s,x)=>s.add(x),q(0)),assert=x=>{if(!x)throw Error("assert")};


function floor(x){let z=x.a/x.b;return x.a<0n&&x.a%x.b?z-1n:z}
function b2(t){let r=t.sub(q(floor(t)));return r.mul(r).sub(r).add(q(1,6))}
function axis(t){let s=t.sub(q(floor(t)));return s.cmp(q(1,2))<=0?q(1,2).sub(s):s.sub(q(1,2))}
const min=(a,b)=>a.cmp(b)<=0?a:b,max=(a,b)=>a.cmp(b)>=0?a:b;
function simpson(f,l,r){return r.sub(l).mul(f(l).add(f(l.add(r).div(2)).mul(4)).add(f(r))).div(6)}
// Segments [l,r,height(l),height(r)] are independent at truncated endpoints.
const densities=[
 [[-2,0,1,3],[0,3,3,0]],
 [[-3,-1,0,2],[-1,1,2,2],[1,4,2,1]],
 [[0,2,3,1]], [[-3,-1,1,4]],
 [[-1,1,2,2]], [[-4,-2,0,1],[-2,0,1,4],[0,1,4,3],[1,3,3,0]],
 [[1,2,4,4],[2,5,4,1]], [[-5,-2,2,4],[-2,-1,4,4]]
].map(g=>g.map(z=>z.map(x=>q(x))));
let intervals=0;
function integral(g,alpha,rho,A){let total=q(0);for(let [l,r,u,v] of g){let gg=t=>u.add(v.sub(u).mul(t.sub(l).div(r.sub(l))));let breaks=[l,r];if(alpha.a){let a=rho.add(alpha.mul(l)),b=rho.add(alpha.mul(r)),lo=floor(min(a,b).mul(2)),hi=floor(max(a,b).mul(2));for(let j=lo;j<=hi;j++){let t=q(j,2).sub(rho).div(alpha);if(t.cmp(l)>0&&t.cmp(r)<0)breaks.push(t)}}breaks.sort((x,y)=>x.cmp(y));for(let j=1;j<breaks.length;j++){total=total.add(simpson(t=>gg(t).mul(A(rho.add(alpha.mul(t)))),breaks[j-1],breaks[j]));intervals++}}return total}
const norms=[[1,0],[1,1],[3,2],[4,3],[7,1],[11,9],[19,2],[101,97]];
let banks=0,lips=0,strict=0;let maxRat=q(0);
for(let [aa,bb] of norms){let a=q(aa),b=q(bb),mu=bb?a.div(4).add(b.mul(b).div(a.mul(12))):q(1,4),A=bb?t=>mu.add(b2(t).div(a)):axis,amp=bb?q(1,6).div(a):q(1,4),L=bb?q(1).div(a):q(1);
for(let g of densities){let height=g.reduce((s,x)=>max(max(s,x[2]),x[3]),q(0)),mass=q(0),tv=q(0),moment=q(0),prev=q(0);
for(let [l,r,u,v] of g){tv=tv.add(u.sub(prev).abs()).add(v.sub(u).abs());prev=v;mass=mass.add(r.sub(l).mul(u.add(v)).div(2));let gg=t=>u.add(v.sub(u).mul(t.sub(l).div(r.sub(l))));if(l.a<0n&&r.a>0n){moment=moment.add(simpson(t=>gg(t).mul(t.abs()),l,q(0))).add(simpson(t=>gg(t).mul(t.abs()),q(0),r))}else moment=moment.add(simpson(t=>gg(t).mul(t.abs()),l,r))}
tv=tv.add(prev.abs());assert(tv.cmp(height.mul(2))===0);
for(let al of [q(-19),q(-4),q(-3,7),q(1,17),q(1,2),q(7,5),q(5),q(31)])for(let ro of [q(0),q(1,13),q(1,4),q(1,2),q(10,13)]){let v=integral(g,al,ro,A),err=v.sub(mass.mul(mu)).abs(),bound=amp.mul(tv).div(al.abs());assert(err.cmp(bound)<=0);if(err.cmp(bound)<0)strict++;maxRat=max(maxRat,err.div(bound));banks++;
let dr=q(3,101),da=q(-2,113),v2=integral(g,al.add(da),ro.add(dr),A);assert(v2.sub(v).abs().cmp(L.mul(dr.abs().mul(mass).add(da.abs().mul(moment))))<=0);lips++;
}}}
const R={norms,densities:densities.map(g=>g.map(z=>z.map(String))),banks,strict,lips,intervals,maxFractionOfBound:maxRat.toString(),note:"Exact rational trapezoid/triangular/truncated unimodal facet density; Simpson integration exact degree ≤3. Uses unnormalized phase α=γ||m|| and Atilde=||m||A, not Gaussian simulation."};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("phaseDriftCutoffResult",R);text(R)}
