import assert from "node:assert/strict";
let checks=0;
const gcd=(a,b)=>{if(a<0n)a=-a;while(b){[a,b]=[b,a%b]}return a};
class Q{constructor(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const g=gcd(a,b);this.a=a/g;this.b=b/g}
 static of(x){return x instanceof Q?x:new Q(x)}
 add(x){x=Q.of(x);return new Q(this.a*x.b+x.a*this.b,this.b*x.b)}
 sub(x){x=Q.of(x);return new Q(this.a*x.b-x.a*this.b,this.b*x.b)}
 mul(x){x=Q.of(x);return new Q(this.a*x.a,this.b*x.b)}
 div(x){x=Q.of(x);return new Q(this.a*x.b,this.b*x.a)}
 cmp(x){x=Q.of(x);const t=this.a*x.b-x.a*this.b;return t<0n?-1:t>0n?1:0}
 sq(){return this.mul(this)} str(){return this.a+"/"+this.b}
}
const z=new Q(0),o=new Q(1),sum=a=>a.reduce((s,x)=>s.add(x),z),eq=(a,b)=>{assert(a.cmp(b)===0);checks++},ge=(a,b)=>{assert(a.cmp(b)>=0);checks++};

let symbolicBanks=0,swaps=0,patternEdges=0;
const ok=x=>{assert(x);checks++};
const c=(a,b)=>new Q(a,b);
function build(q,x){
 const a=c(3,5),b=c(2,5),cc=c(1,5),ra=a.sub(x),rb=a.add(x),L=b.add(x),A=cc.sub(x.mul(2)),B=cc,LB=b.sub(x),C=cc.add(x.mul(2));
 const D=c(40).sub(x.mul(100)).sub(x.sq().mul(1000)),N=c(4).sub(x.mul(115)).add(x.sq().mul(25)),u=N.div(D);
 const pure=Array(q).fill(o);
 const cols=[
 [0,[...pure,ra],c(2,5).sub(u)],[0,[...pure,L,A],c(1,10)],[0,[...pure,L,A.sub(x),x],u],
 [1,[...pure,rb],c(1,5).add(u)],[1,[...pure,L,B],c(1,5).sub(u)],[1,[...pure,L,B.sub(x),x],c(1,10).sub(u)],[1,[...pure,LB,C],u]];
 const rows=[
 [[[0,o]],c(q,2)],[[[1,o]],c(q,2)],
 [[[0,ra],[1,L]],c(3,10).sub(u.mul(2))],[[[0,L],[0,ra]],c(1,10).add(u)],
 [[[1,B.sub(x)],[1,B],[1,rb]],c(1,10).sub(u)],[[[1,LB],[1,rb]],u],
 [[[0,A.sub(x)],[1,C],[1,rb]],u],[[[0,x],[0,A],[1,B],[1,rb]],u],[[[0,A],[1,x],[1,B],[1,rb]],c(1,10).sub(u)]];
 const diff=x.mul(c(8,5).add(x.mul(24)).sub(x.sq().mul(1480)).sub(x.sq().mul(x).mul(1300))).div(D),e=c(q).add(c(37,125)).add(diff);
 const G=c(1,50).sub(x.mul(c(3,10))).sub(x.sq().div(4)).sub(u.mul(c(2,5).add(x.mul(c(6,5))).sub(x.sq())));
 const mu=c(q).add(a),m=[c(q).add(ra),c(q).add(rb)],cross=sum(rows.map(([p,w])=>w.mul(sum(p.filter(([t])=>t===0).map(([,v])=>v))).mul(sum(p.filter(([t])=>t===1).map(([,v])=>v)))));
 ge(u,z);ge(c(1,10),u);assert(diff.cmp(z)>0&&G.cmp(z)>0);checks++;
 for(let typ=0;typ<2;typ++){
 const cc=cols.filter(([t])=>t===typ);eq(sum(cc.map(([,,w])=>w)),c(1,2));
 const raw=sum(cc.map(([,p,w])=>w.mul(sum(p.map(x=>x.sq())))));eq(raw.mul(2),e);
 for(const [,p,w] of cc){eq(sum(p),m[typ]);ge(w,z);for(const x of p){ge(x,z);ge(o,x)}}
 const lhs=new Map,rhs=new Map;for(const [,p,w] of cc)for(const v of p)lhs.set(v.str(),(lhs.get(v.str())||z).add(w));
 for(const [r,w] of rows)for(const [t,v] of r)if(t===typ)rhs.set(v.str(),(rhs.get(v.str())||z).add(w));
 for(const key of new Set([...lhs.keys(),...rhs.keys()]))eq(lhs.get(key)||z,rhs.get(key)||z);
 }
 eq(sum(rows.map(([,w])=>w)),mu);for(const [p,w] of rows){eq(sum(p.map(([,v])=>v)),o);ge(w,z);for(const [,v] of p)ge(v,z)}
 eq(cross.sub(mu.sub(e).div(4)),G);
 ge(cross,m[0].mul(m[1]).div(mu).sub(e).div(4));
 return{cols,rows,e,cross,m,mu,u,diff,G};
}
for(let q=1;q<=9;q++)for(let den=30;den<=100;den++)for(let num=1;num<=Math.ceil(den/30);num++){const x=c(num,den);if(x.cmp(c(1,38))<0||x.cmp(c(1,30))>0)continue;build(q,x);symbolicBanks++}
const base=build(1,c(1,38));eq(base.u,c(1431,52960));eq(base.diff,c(81139,95592800));eq(base.e,c(619847039,477964000));eq(base.G,c(110663,382371200));
function matchRows(rowSlots,colSlots){
 const R=rowSlots.length,C=colSlots.length,delta=Math.max(rowSlots.reduce((x,s)=>Math.max(x,s.length),0),colSlots.reduce((x,s)=>Math.max(x,s.length),0)),left=new Map,right=new Map;
 for(let r=0;r<R;r++)for(const h of rowSlots[r]){if(!left.has(h))left.set(h,[]);left.get(h).push(r)}
 for(let c=0;c<C;c++)for(const h of colSlots[c]){if(!right.has(h))right.set(h,[]);right.get(h).push(c)}
 const E=[],cat=new Map,ra=Array.from({length:R},()=>new Map),ca=Array.from({length:C},()=>new Map);
 function add(r,c){ra[r].set(c,(ra[r].get(c)||0)+1);ca[c].set(r,(ca[c].get(r)||0)+1)}
 function del(r,c){for(const [m,key] of [[ra[r],c],[ca[c],r]]){const n=m.get(key)-1;if(n)m.set(key,n);else m.delete(key)}}
 for(const [h,L] of left){const S=right.get(h);ok(S&&S.length===L.length);ok(L.length>2*delta*delta);cat.set(h,[]);
  for(let j=0;j<L.length;j++){cat.get(h).push(E.length);E.push({r:L[j],c:S[j],h});add(L[j],S[j])}
 }
 for(const h of right.keys())ok(left.has(h));
 for(let i=0;i<E.length;i++){const e=E[i];while(ra[e.r].get(e.c)>1){
  const j=cat.get(e.h).find(j=>!ra[e.r].has(E[j].c)&&!ca[e.c].has(E[j].r));ok(j!==undefined);
  const f=E[j],c=e.c,c2=f.c;del(e.r,c);del(f.r,c2);e.c=c2;f.c=c;add(e.r,c2);add(f.r,c);swaps++;
 }}
 for(let r=0;r<R;r++)for(const [,n] of ra[r])ok(n===1);
 for(let c=0;c<C;c++)for(const [,n] of ca[c])ok(n===1);
 const rs=Array.from({length:R},()=>[]),cs=Array.from({length:C},()=>[]);
 for(const e of E){rs[e.r].push(e.h);cs[e.c].push(e.h)}
 for(let r=0;r<R;r++)ok(rs[r].sort().join(",")===rowSlots[r].slice().sort().join(","));
 for(let c=0;c<C;c++)ok(cs[c].sort().join(",")===colSlots[c].slice().sort().join(","));
 patternEdges+=E.length;return E;
}

function lcm(a,b){return a/gcd(a,b)*b}
const actual=[];
for(let q of [1,2]){
 const {cols,rows,e,cross,m,mu}=build(q,c(1,38));
 let d=1n,T0=2n;for(const [,p,w] of cols){T0=lcm(T0,w.b);for(const x of p)d=lcm(d,x.b)}for(const [p,w] of rows){T0=lcm(T0,w.b);for(const [,x] of p)d=lcm(d,x.b)}
 const Delta=Math.max(...cols.map(x=>x[1].length),...rows.map(x=>x[0].length)),counts=new Map;
 const key=(a,x)=>a+":"+x.mul(d).a.toString();
 for(const [a,p,w] of cols)for(const x of p){const k=key(a,x);counts.set(k,(counts.get(k)||0n)+T0*w.a/w.b)}
 const mn=[...counts.values()].reduce((a,b)=>a<b?a:b),T=T0*(BigInt(2*Delta*Delta)/mn+1n);
 const rs=[],cs=[],typ=[];for(const [a,p,w] of cols){const slots=p.map(x=>key(a,x)),n=Number(T*w.a/w.b);for(let i=0;i<n;i++){cs.push(slots);typ.push(a)}}
 for(const [p,w] of rows){const slots=p.map(([a,x])=>key(a,x)),n=Number(T*w.a/w.b);for(let i=0;i<n;i++)rs.push(slots)}
 const start=swaps,E=matchRows(rs,cs),rm=Array.from({length:rs.length},()=>[0n,0n]),cm=Array(cs.length).fill(0n),diag=[0n,0n],pures=Array(cs.length).fill(0);
 for(const e of E){const [a,v]=e.h.split(":"),t=Number(a),x=BigInt(v);rm[e.r][t]+=x;cm[e.c]+=x;diag[t]+=x*x;if(x===d)pures[e.c]++}
 for(const r of rm)ok(r[0]+r[1]===d);
 for(let i=0;i<cm.length;i++){eq(c(cm[i],d),m[typ[i]]);ok(pures[i]===q)}
 for(let a=0;a<2;a++)eq(c(2n*diag[a],T*d*d),e);
 eq(c(rm.reduce((s,r)=>s+r[0]*r[1],0n),T*d*d),cross);
 actual.push({q,grid:Number(d),T:Number(T),M:rs.length,edges:E.length,swaps:swaps-start});
}
console.log(JSON.stringify({symbolicBanks,actual,swaps,patternEdges,checks},null,2));
