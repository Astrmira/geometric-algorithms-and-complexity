/* Exact anomalous tie phase controls: literal active path and independent crossing-grid feature. */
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


const min=(a,b)=>a.cmp(b)<=0?a:b,max=(a,b)=>a.cmp(b)>=0?a:b;
const P=[[0,3],[-1,1],[1,1],[q(-1,2),0],[q(1,2),0]].map(p=>p.map(x=>new Q(x))), adj=[[1,2],[0,2,3,4],[0,1,3,4],[1,2,4],[1,2,3]];
const priority=[0,1,2,4,3],sqdist=(p,x)=>norm(p.map((z,i)=>z.sub(x[i])));
function path(x){let a=0,res=[0];for(;;){let c=adj[a].map(j=>[j,sqdist(P[j],x)]).filter(z=>z[1].cmp(sqdist(P[a],x))<0).sort((u,v)=>u[1].cmp(v[1])||priority.indexOf(u[0])-priority.indexOf(v[0]));if(!c.length)return res.join(",");a=c[0][0];res.push(a);assert(res.length<=5)}}
let nav=0;for(let i=0;i<5;i++)for(let j=0;j<5;j++)if(i!==j){assert(adj[i].some(k=>sqdist(P[k],P[j]).cmp(sqdist(P[i],P[j]))<0));nav++}
function literal(x,y){return x.a<0n?"0,1,3":x.a>0n?"0,2,4":"0,1,4"}
let pathChecks=0;for(let i=-20;i<=20;i++)for(let j=-60;j<=20;j++){let x=q(i,40),y=q(j,40);assert(path([x,y])===literal(x,y));pathChecks++}
function mass(x0,x1,y0,y1){return x1.sub(x0).mul(y1.sub(y0)).mul(q(3).add(x0.add(x1).div(2)).add(y0.add(y1).div(2)))}
function split(l,r){return l.a<0n&&r.a>0n?[[l,q(0)],[q(0),r]]:[[l,r]]}
let cells=0,subcells=0;function calc(N,tx,ty,box,centerLabel,queryLabel){let s=q(1,N),h=s.div(2),loss=q(0);for(let i=-2*N;i<=2*N;i++){let x=s.mul(q(i).sub(tx)),l=max(x.sub(h),box[0]),r=min(x.add(h),box[1]);if(l.cmp(r)>=0)continue;for(let j=-2*N;j<=2*N;j++){let y=s.mul(q(j).sub(ty)),b=max(y.sub(h),box[2]),t=min(y.add(h),box[3]);if(b.cmp(t)>=0)continue;let label=centerLabel(x,y);cells++;for(let [u,v] of split(l,r))for(let [w,z] of split(b,t)){let actual=queryLabel(u.add(v).div(2),w.add(z).div(2));if(label!==actual)loss=loss.add(mass(u,v,w,z));subcells++}}}return loss}
const box=[q(-1,4),q(1,4),q(-1),q(0)],trueL=(x,y)=>literal(x,y),ordL=(x,y)=>x.a===0n?"0,1,3":literal(x,y),rightL=(x,y)=>x.a===0n?"0,2,4":literal(x,y);
let literalBanks=[];
for(let N of [4,8,16,32,64]){let s=q(1,N),actual=calc(N,q(0),q(0),box,trueL,trueL),ord=calc(N,q(0),q(0),box,ordL,trueL),right=calc(N,q(0),q(0),box,rightL,trueL),free=calc(N,q(1,2),q(0),box,trueL,trueL),small=calc(N,q(-1,1000),q(0),box,trueL,trueL);
assert(actual.cmp(s.mul(q(5,2)))===0&&ord.cmp(s.mul(q(5,4)).add(s.mul(s).div(8)))===0&&right.cmp(s.mul(q(5,4)).sub(s.mul(s).div(8)))===0&&ord.sub(right).cmp(s.mul(s).div(4))===0&&!free.a);
assert(small.cmp(right)<0&&right.sub(small).cmp(s.div(300))<0);
literalBanks.push({N,actual:String(actual),ord:String(ord),rightLimit:String(right),free:String(free),negativeSmallPhase:String(small)})}
// Independent crossing axes feature: four open labels. Anomalous tie labels distinct on all axes.
// Ordinary completion deliberately chooses x=0 positive side iff y>0, and y=0 positive iff x<0;
// thus no generic direction can realize these choices on both parts of either line simultaneously.
const crossBox=[q(-1),q(1),q(-1),q(1)],open=(x,y)=>(x.a>0n?"+":"-")+(y.a>0n?"+":"-"),anom=(x,y)=>x.a&&y.a?open(x,y):"TIE";
const ordinary=(x,y)=>!x.a&&!y.a?"++":!x.a?(y.a>0n?"++":"--"):!y.a?(x.a<0n?"-+":"+-"):open(x,y);
const lim=(u,v)=>(x,y)=>open(x.a?x:q(u),y.a?y:q(v));
let crossBanks=[];
for(let N of [4,8,16,32,64]){let s=q(1,N),actual=calc(N,q(0),q(0),crossBox,anom,open),ord=calc(N,q(0),q(0),crossBox,ordinary,open);assert(actual.cmp(ord)>0);let limits=[];for(let u of [-1,1])for(let v of [-1,1]){let z=calc(N,q(0),q(0),crossBox,lim(u,v),open);assert(z.sub(ord).abs().cmp(s.mul(s).mul(10))<=0);limits.push(String(z));}
crossBanks.push({N,actual:String(actual),ordinary:String(ord),tieFreeDirectionalLimits:limits})}
const R={nav,pathChecks,cells,subcells,literalBanks,crossBanks,note:"Exact affine positive-density box integrations. Literal path prior graph; crossing axes is independent finite feature control. Gaussian theorem proof uses gradient envelope, not these compact densities."};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("phaseTieOptResult",R);text(R)}
