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

const P=[[q(0),q(3)],[q(-1),q(1)],[q(1),q(1)],[q(-1,2),q(0)],[q(1,2),q(0)]],adj=[[1,2],[0,2,3,4],[0,1,3,4],[1,2,4],[1,2,3]],prio=[4,0,1,3,2];
const ds=(p,t)=>norm(p.map((x,i)=>x.sub(t[i])));
let strict=0;for(let i=0;i<P.length;i++)for(let j=0;j<P.length;j++)if(i!==j){assert(adj[i].some(k=>ds(P[k],P[j]).cmp(ds(P[i],P[j]))<0));strict++}
function path(t){let i=0,L=[0];for(let k=0;k<P.length;k++){let best=i,B=ds(P[i],t);for(let j of adj[i]){let d=ds(P[j],t);if(d.cmp(B)<0||(d.cmp(B)===0&&best!==i&&prio[j]<prio[best])){best=j;B=d}}if(best===i)return L;assert(ds(P[best],t).cmp(ds(P[i],t))<0);i=best;L.push(i)}throw Error("cycle")}
function feat(t){return path(t).join(",")==="0,1,4"}
let queries=0,positive=0;for(let i=-16;i<=16;i++)for(let j=-48;j<=48;j++){let p=[q(i,8),q(j,16)],a=feat(p),b=i===0&&p[1].cmp(q(7,8))<0;assert(a===b);queries++;if(a)positive++}
const max=(a,b)=>a.cmp(b)>0?a:b,min=(a,b)=>a.cmp(b)<0?a:b;
let grids=[],gridChecks=0;
for(let k of [1,2,3,5,8,10,20,50])for(let phase of [q(0),q(1,2)]){let sig=q(1,k),area=q(0),Ly=q(0),nx=0;
 for(let j=-3*k-3;j<=3*k+3;j++){let cy=sig.mul(j),ylo=max(q(-2),cy.sub(sig.div(2))),yhi=min(q(2),cy.add(sig.div(2)));if(yhi.cmp(ylo)>0&&cy.cmp(q(7,8))<0)Ly=Ly.add(yhi.sub(ylo))}
 for(let i=-3*k-3;i<=3*k+3;i++){let cx=sig.mul(q(i).sub(phase)),lo=max(q(-2),cx.sub(sig.div(2))),hi=min(q(2),cx.add(sig.div(2)));if(hi.cmp(lo)<=0)continue;
  for(let j=-3*k-3;j<=3*k+3;j++){let cy=sig.mul(j),ylo=max(q(-2),cy.sub(sig.div(2))),yhi=min(q(2),cy.add(sig.div(2)));if(yhi.cmp(ylo)<=0)continue;let f=feat([cx,cy]),g=cx.a===0n&&cy.cmp(q(7,8))<0;assert(f===g);gridChecks++;nx++;if(f)area=area.add(hi.sub(lo).mul(yhi.sub(ylo)))}
 }let expected=phase.a?q(0):sig.mul(Ly);assert(area.cmp(expected)===0);grids.push({k,phase:String(phase),area:String(area),verticalLength:String(Ly),centers:nx})}
const R={strict,queries,positive,gridChecks,grids};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("unditheredTieSpikeResult",R);text({strict,queries,positive,gridChecks,grids:grids.length})}
