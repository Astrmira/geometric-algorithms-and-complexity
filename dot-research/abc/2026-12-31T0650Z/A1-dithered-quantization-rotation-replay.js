/* Actual shared-site R3 K3 twenty-one-site eight-support lower, exact rational. */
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

function fact(n){let a=1n;for(let i=2;i<=n;i++)a*=BigInt(i);return a}
function pow(a,n){let x=q(1);for(let i=0;i<n;i++)x=x.mul(a);return x}
function ptrim(a){while(a.length>1&&!a.at(-1).a)a.pop();return a}
function pzero(a){return a.every(x=>!x.a)}
function padd(a,b,sg=1){let n=Math.max(a.length,b.length);return ptrim(Array.from({length:n},(_,i)=>(a[i]||q(0)).add((b[i]||q(0)).mul(sg))))}
function pmul(a,b){let r=Array(a.length+b.length-1).fill(q(0));for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]=r[i+j].add(a[i].mul(b[j]));return ptrim(r)}
function pscale(a,z){return ptrim(a.map(x=>x.mul(z)))}
function pval(a,x){let y=q(0);for(let i=a.length-1;i>=0;i--)y=y.mul(x).add(a[i]);return y}
function pder(a){return a.length===1?[q(0)]:a.slice(1).map((x,i)=>x.mul(i+1))}
function pint(a){return [q(0),...a.map((x,i)=>x.div(i+1))]}
function pshift(a,b){let r=[q(0)];for(let i=a.length-1;i>=0;i--)r=padd(pmul(r,[b,q(1)]),[a[i]]);return r}
function uniq(a){let b=[...a].sort((x,y)=>x.cmp(y));return b.filter((x,i)=>i===0||x.cmp(b[i-1])!==0)}
// Independent B-spline density convolution over exact rational breakpoints.
function conv(a){let edges=[q(0),a[0]],polys=[[q(1).div(a[0])]];for(let s=1;s<a.length;s++){let v=a[s],ints=[],base=q(0);for(let i=0;i<polys.length;i++){let P=pint(polys[i]);P[0]=base.sub(pval(P,edges[i]));ints.push(P);base=pval(P,edges[i+1])}assert(base.cmp(1)===0);
 let NE=uniq(edges.concat(edges.map(x=>x.add(v)))),NP=[];
 function cdfAt(x){if(x.cmp(edges[0])<=0)return[q(0)];if(x.cmp(edges.at(-1))>=0)return[q(1)];let i=edges.findIndex((z,i)=>i<edges.length-1&&x.cmp(z)>0&&x.cmp(edges[i+1])<0);assert(i>=0);return ints[i]}
 for(let i=0;i<NE.length-1;i++){let x=NE[i].add(NE[i+1]).div(2),F=cdfAt(x),G=pshift(cdfAt(x.sub(v)),v.neg());NP.push(pscale(padd(F,G,-1),q(1).div(v)))}edges=NE;polys=NP;
 }
 let half=sum(a).div(2),E=q(0),mass=q(0);for(let i=0;i<polys.length;i++){let e=edges[i],z=edges[i+1],P=pint(polys[i]);mass=mass.add(pval(P,z).sub(pval(P,e)));let pts=[e,z];if(e.cmp(half)<0&&z.cmp(half)>0)pts=[e,half,z];for(let j=0;j<pts.length-1;j++){let l=pts[j],h=pts[j+1],k=l.cmp(half)>=0?1:-1,F=pint(pmul(polys[i],[half.neg().mul(k),q(k)]));E=E.add(pval(F,h).sub(pval(F,l)))}}assert(mass.cmp(1)===0);return {E,intervals:polys.length}}
function formula(a){let n=a.length,half=sum(a).div(2),s=q(0);for(let S=0;S<1<<n;S++){let x=half,k=0;for(let i=0;i<n;i++)if(S>>i&1){x=x.sub(a[i]);k++}if(x.a>0n)s=s.add(pow(x,n+1).mul(k%2?-1:1))}return s.mul(2).div(a.reduce((a,b)=>a.mul(b),q(fact(n+1))))}
let seed=132941;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32}function ri(a,b){return a+Math.floor(rnd()*(b-a+1))}
let R={moments:[],rotations:[]};for(let d=1;d<=7;d++)for(let i=0;i<18;i++){let A=Array.from({length:d},()=>q(ri(0,5),ri(1,5))).filter(x=>x.a>0n);if(!A.length)A.push(q(1));let f=formula(A),c=conv(A);assert(f.cmp(c.E)===0);R.moments.push({d,r:A.length,A:A.map(String),E:String(f),intervals:c.intervals})}
function pdiv(a,b){let R=[...a],P=Array(Math.max(1,a.length-b.length+1)).fill(q(0));assert(!pzero(b));while(!pzero(R)&&R.length>=b.length){let k=R.length-b.length,z=R.at(-1).div(b.at(-1));P[k]=z;for(let j=0;j<b.length;j++)R[j+k]=R[j+k].sub(z.mul(b[j]));ptrim(R)}return[ptrim(P),R]}
function prim(p){if(pzero(p))return[q(0)];let d=p.reduce((a,x)=>a/G(a,x.b)*x.b,1n),v=p.map(x=>x.a*(d/x.b)),g=v.reduce((a,b)=>G(a,b),0n);return v.map(x=>q(x/g))}function psign(p,x){let a=x.a,b=x.b,z=p.at(-1).a,D=1n;for(let j=p.length-2;j>=0;j--){D*=b;z=z*a+p[j].a*D}return z>0n?1:z<0n?-1:0}function sturm(p){let S=[prim(p),prim(pder(p))];if(pzero(S[1]))return[S[0]];while(true){let r=pdiv(S.at(-2),S.at(-1))[1];if(pzero(r))break;S.push(prim(pscale(r,q(-1))))}return S}
function side(p,x,dir){let k=0,f=p,v=psign(f,x);while(!v&&!pzero(f)){f=pder(f);k++;v=psign(f,x)}return dir<0&&k%2?-v:v}
function V(S,x,dir){let p=0,a=0;for(let s of S){let z=side(s,x,dir);if(z){if(a&&a!==z)p++;a=z}}return p}
function rootCount(S,l,h){return V(S,l,1)-V(S,h,-1)}
function isolate(S,l,h,depth=0){let n=rootCount(S,l,h);if(!n)return [];if(n===1&&h.sub(l).cmp(q(1,1<<20))<0)return[[l,h]];assert(depth<80);let m=l.add(h).div(2),x=psign(S[0],m)===0?[[m,m]]:[];return isolate(S,l,m,depth+1).concat(x,isolate(S,m,h,depth+1))}
function bank(normals,W,kind){let m=normals.length,breaks=[q(-1),q(1)];for(let [a,b] of normals)for(let s of [-1,1]){let den=b.add(a.mul(s)),num=b.mul(s).sub(a);if(den.a){let t=num.div(den);if(t.cmp(-1)>0&&t.cmp(1)<0)breaks.push(t)}}breaks=uniq(breaks);let intervals=0,roots=0,controls=0,deg=0,rootData=[];
 for(let i=0;i<breaks.length-1;i++){let l=breaks[i],h=breaks[i+1],mid=l.add(h).div(2),LS=normals.map(([a,b])=>{let L=[a,b],M=[b,a.neg()];let x=pval(L,mid),y=pval(M,mid),r=x.abs().cmp(y.abs())>0?L:M;return r.map(z=>z.mul(pval(r,mid).a>0n?1:-1))});
 let N=[q(0)];for(let k=0;k<m;k++){let [p,t]=LS[k],A=pmul([t,p.neg()],padd(pscale(pmul(LS[k],LS[k]),q(2)),[q(-1),q(0),q(-1)]));for(let j=0;j<m;j++)if(j!==k)A=pmul(A,pmul(LS[j],LS[j]));N=padd(N,pscale(A,W[k]))}deg=Math.max(deg,N.length-1);intervals++;
 // Compare cleared polynomial with independent differentiated rational R formula at sample points.
 for(let frac of [q(1,5),q(2,5),q(3,5),q(4,5)]){let x=l.add(h.sub(l).mul(frac)),R=q(0),Rp=q(0),prod=q(1);for(let k=0;k<m;k++){let [p,t]=LS[k],v=p.add(t.mul(x));assert(v.a>0n);let x2=q(1).add(x.mul(x));R=R.add(W[k].mul(v.mul(2).add(x2.div(v))));Rp=Rp.add(W[k].mul(t.mul(2).add(x.mul(2).mul(v).sub(t.mul(x2)).div(v.mul(v)))));prod=prod.mul(v.mul(v))}assert(pval(N,x).cmp(Rp.mul(q(1).add(x.mul(x))).sub(x.mul(R)).mul(prod))===0);controls++}
 if(!pzero(N)){let S=sturm(N),count=rootCount(S,l,h),rr=isolate(S,l,h);assert(count===rr.length);for(let [a,b] of rr){assert(a.cmp(b)===0?pval(N,a).a===0n:rootCount(S,a,b)===1)}roots+=rr.length;if(kind==="twoNormalSym")rootData.push({l:String(l),h:String(h),roots:rr.map(r=>r.map(String))})}
 }
 return{kind,m,intervals,roots,controls,degree:deg,rootData};
}
function normT(t){return[q(1).sub(t.mul(t)).div(q(1).add(t.mul(t))),t.mul(2).div(q(1).add(t.mul(t)))]}
for(let m=1;m<=8;m++)for(let r=0;r<6;r++){let n=Array.from({length:m},()=>normT(q(ri(-9,9),ri(1,10)))),w=Array.from({length:m},()=>q(ri(1,20),ri(1,5)));R.rotations.push(bank(n,w,"random"))}
let n=normT(q(1,20));R.rotations.push(bank([n,[n[0],n[1].neg()]],[q(1),q(1)],"twoNormalSym"));
R.totals={moments:R.moments.length,densityIntervals:R.moments.reduce((a,b)=>a+b.intervals,0),rotationBanks:R.rotations.length,rotationIntervals:R.rotations.reduce((a,b)=>a+b.intervals,0),roots:R.rotations.reduce((a,b)=>a+b.roots,0),derivativeControls:R.rotations.reduce((a,b)=>a+b.controls,0)};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("ditherResult",R);text({totals:R.totals,last:R.rotations.at(-1)})}
