// Exact rational algebra/replay; no floating-point Gaussian probabilities estimated.
"use strict";
let gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
class Q{constructor(n=0n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d};let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(y){y=q(y);return new Q(this.n*y.d+y.n*this.d,this.d*y.d)} sub(y){y=q(y);return new Q(this.n*y.d-y.n*this.d,this.d*y.d)} mul(y){y=q(y);return new Q(this.n*y.n,this.d*y.d)} div(y){y=q(y);return new Q(this.n*y.d,this.d*y.n)} neg(){return new Q(-this.n,this.d)} abs(){return this.n<0n?this.neg():this} pow(k){return new Q(this.n**BigInt(k),this.d**BigInt(k))} cmp(y){y=q(y);let z=this.n*y.d-y.n*this.d;return z<0n?-1:z>0n?1:0} eq(y){return this.cmp(y)==0} str(){return this.d==1n?String(this.n):this.n+"/"+this.d}}
const q=x=>x instanceof Q?x:new Q(x), z=q(0), one=q(1), sum=xs=>xs.reduce((a,b)=>a.add(b),z), prod=xs=>xs.reduce((a,b)=>a.mul(b),one), assert=(b,m)=>{if(!b)throw Error(m)}

function add(a,b){return a.map((v,i)=>v.add(b[i]))}function sub(a,b){return a.map((v,i)=>v.sub(b[i]))}function sc(a,s){return a.map(v=>v.mul(s))}function neg(a){return sc(a,-1)}function dot(a,b){return sum(a.map((v,i)=>v.mul(b[i])))}function cross(a,b){return a[0].mul(b[1]).sub(a[1].mul(b[0]))}function key(a){return a.map(x=>x.str()).join(",")}function abs(v){return v.abs()}
const origin=[z,z], vec=(a,b)=>[q(a),q(b)];
function area(P){let A=z;for(let i=0;i<P.length;i++)A=A.add(cross(P[i],P[(i+1)%P.length]));return A.div(2)}
function linInt(P,n){let v=z;for(let i=0;i<P.length;i++){let a=P[i],b=P[(i+1)%P.length];v=v.add(cross(a,b).mul(dot(n,add(a,b))).div(6))}return v}
function clip(P,n){let ret=[];for(let i=0;i<P.length;i++){let a=P[i],b=P[(i+1)%P.length],l=dot(n,a),r=dot(n,b);if(l.cmp(0)>=0)ret.push(a);if(l.cmp(0)*r.cmp(0)<0)ret.push(add(a,sc(sub(b,a),l.div(l.sub(r)))))}return ret.filter((a,i,x)=>i===0||key(x[i-1])!==key(a))}
function fn(A,p){return sum(A.map(a=>abs(dot(a,p))))}
function intF(A,P){return sum(A.map(a=>linInt(clip(P,a),a).add(linInt(clip(P,neg(a)),neg(a)))))}

const canonLine=l=>{let d=l.reduce((g,v)=>gcd(g,v.n),0n);let a=l.map(v=>new Q(v.n/d));if(a.find(v=>!v.eq(0)).cmp(0)<0)a=a.map(v=>v.neg());return a};
const evalL=(l,x)=>l[0].mul(x[0]).add(l[1].mul(x[1])).add(l[2]);
const normal=l=>l.slice(0,2);
const shiftLine=(l,v,t)=>[...normal(l),l[2].add(dot(normal(l),v).mul(t))];
const lineKey=l=>l.map(v=>v.str()).join(",");
function clipL(P,l){let ret=[];for(let i=0;i<P.length;i++){let a=P[i],b=P[(i+1)%P.length],f=evalL(l,a),g=evalL(l,b);if(f.cmp(0)>=0)ret.push(a);if(f.cmp(0)*g.cmp(0)<0)ret.push(add(a,sc(sub(b,a),f.div(f.sub(g)))))}return ret.filter((v,i,rs)=>i===0||key(v)!==key(rs[i-1]))}
function cells(lines,L){let S=[[vec(-L,-L),vec(L,-L),vec(L,L),vec(-L,L)]];for(let l of lines){let T=[];for(let P of S){let signs=P.map(p=>evalL(l,p).cmp(0));if(signs.every(s=>s>=0)||signs.every(s=>s<=0)){T.push(P);continue}
 for(let m of [l,neg(l)]){let C=clipL(P,m);if(C.length>=3&&area(C).cmp(0)>0)T.push(C)}}S=T}return S}
function midpoint(P){return sc(P.reduce((a,b)=>add(a,b),[z,z]),one.div(P.length))}
function d2(a,b){return dot(sub(a,b),sub(a,b))}
function path(P,adj,s,x){let ret=[s],seen=new Set;while(true){assert(!seen.has(s),"strict cycle");seen.add(s);let j=s;for(let v of adj[s]){if(d2(P[v],x).cmp(d2(P[j],x))<0)j=v}if(j===s)return ret;s=j;ret.push(s)}}
function event(s,p,r){let i=0;while(i<p.length&&i<r.length&&p[i]===r[i])i++;if(i===p.length&&i===r.length)return null;let reun=r.slice(i).find(t=>p.slice(i).includes(t));return [s,p[i-1],reun===undefined?"N":reun,p.at(-1),r.at(-1)].join(":")}
function addMap(M,k,v){if(k!==null&&!v.eq(0))M.set(k,(M.get(k)||z).add(v))}
function linesFor(P,adj){let M=new Map;for(let s=0;s<P.length;s++){let cs=[s,...adj[s]];for(let i=0;i<cs.length;i++)for(let j=0;j<i;j++){let p=P[cs[i]],r=P[cs[j]],l=canonLine([...sc(sub(r,p),2),dot(p,p).sub(dot(r,r))]);if(M.has(lineKey(l)))out.explicitDuplicateLines++;M.set(lineKey(l),l)}}return [...M.values()]}
function crossing(m,l,p,d){let den=dot(normal(m),d);return den.eq(0)?null:evalL(m,p).neg().div(den)}
const uniq=xs=>xs.sort((a,b)=>a.cmp(b)).filter((v,i,a)=>i===0||!v.eq(a[i-1]));
function min(a,b){return a===null||b.cmp(a)<0?b:a}function max(a,b){return a===null||b.cmp(a)>0?b:a}
let out={banks:0,lines:0,facets:0,facetOrientations:0,activePathFacets:0,activeTerminalFacets:0,activeSameTerminalFacets:0,globalLabelEvents:0,nonzeroAreaEventKeys:0,areaSlopeMatches:0,areaZeroSlopeKeys:0,exactJointCells:0,positiveRoots:0,explicitDuplicateLines:0,strictFunnelRows:0,funnelMergeControls:0,examples:[]};
function boundaries(L){return [[q(1),z,q(L)],[q(-1),z,q(L)],[z,q(1),q(L)],[z,q(-1),q(L)]]}
function facetSlope(P,adj,lines,L,v){let M=new Map,bs=boundaries(L),fN=0;
 for(let l of lines){let n=normal(l),d=[n[1].neg(),n[0]],p=n[0].eq(0)?[z,l[2].neg().div(n[1])]:[l[2].neg().div(n[0]),z],lo=null,hi=null;
 for(let i=0;i<2;i++){if(d[i].eq(0)){if(p[i].abs().cmp(L)>=0){lo=q(1);hi=z;break}}else{let a=q(-L).sub(p[i]).div(d[i]),b=q(L).sub(p[i]).div(d[i]);if(a.cmp(b)>0)[a,b]=[b,a];lo=max(lo,a);hi=min(hi,b)}}
 if(lo===null||hi===null||lo.cmp(hi)>=0)continue;
 let ts=[lo,hi];for(let m of lines){let t=crossing(m,l,p,d);if(t!==null&&t.cmp(lo)>0&&t.cmp(hi)<0)ts.push(t)}ts=uniq(ts);
 for(let i=1;i<ts.length;i++){let a=ts[i-1],b=ts[i],x=add(p,sc(d,a.add(b).div(2))),eps=one;
 for(let m of [...lines,...bs]){let val=evalL(m,x).abs(),dn=dot(normal(m),n).abs();if(val.eq(0)){assert(lineKey(m)===lineKey(l),"facet midpoint on another line");continue;}if(!dn.eq(0))eps=min(eps,val.div(dn.mul(2)))}
 let plus=add(x,sc(n,eps)),minus=sub(x,sc(n,eps));assert(evalL(l,plus).cmp(0)>0&&evalL(l,minus).cmp(0)<0,"orientation");
 for(let m of lines)if(lineKey(m)!==lineKey(l))assert(evalL(m,plus).cmp(0)===evalL(m,minus).cmp(0),"other sign");
 let dv=dot(n,v),coeff=dv.abs().mul(b.sub(a)),pathActive=false,termActive=false,sameTerm=false;
 for(let s=0;s<P.length;s++){let ppath=path(P,adj,s,plus),mpath=path(P,adj,s,minus),ev=event(s,dv.cmp(0)>0?mpath:ppath,dv.cmp(0)>0?ppath:mpath);
 if(ev!==null){pathActive=true;if(ppath.at(-1)!==mpath.at(-1))termActive=true;else sameTerm=true;addMap(M,ev,coeff)}out.facetOrientations++}
 out.facets++;fN++;if(pathActive)out.activePathFacets++;if(termActive)out.activeTerminalFacets++;if(sameTerm)out.activeSameTerminalFacets++;
 }
 }return {M,facets:fN}}
// Find a positive step below all geometry incidence/order changes of the joint arrangement.
function safeStep(lines,v,L){let D=[...lines.map(l=>[...l,z]),...lines.map(l=>[...l,dot(normal(l),v)]),...boundaries(L).map(l=>[...l,z])],S=new Map;for(let d of D)S.set(lineKey(d),d);D=[...S.values()];let t=new Q(1,8);
 function root(a,b){if(b.eq(0))return;let r=a.neg().div(b);if(r.cmp(0)>0){out.positiveRoots++;t=min(t,r.div(2))}}
 for(let i=0;i<D.length;i++)for(let j=0;j<i;j++){let a=D[i],b=D[j],det=cross(normal(a),normal(b));if(det.eq(0)){let k=a[0].eq(0)?1:0;root(a[2].mul(b[k]).sub(b[2].mul(a[k])),a[3].mul(b[k]).sub(b[3].mul(a[k])));continue}
 let x0=[a[1].mul(b[2]).sub(b[1].mul(a[2])).div(det),b[0].mul(a[2]).sub(a[0].mul(b[2])).div(det)];
 let x1=[a[1].mul(b[3]).sub(b[1].mul(a[3])).div(det),b[0].mul(a[3]).sub(a[0].mul(b[3])).div(det)];
 for(let m of D)root(evalL(m,x0),dot(normal(m),x1).add(m[3]));}
 return t}
function areaEvents(P,adj,lines,L,v,t){let all=[...lines,...lines.map(l=>shiftLine(l,v,t))],C=cells(all,L),M=new Map,A=z;
 for(let poly of C){let a=area(poly);A=A.add(a);let x=midpoint(poly),y=add(x,sc(v,t));for(let s=0;s<P.length;s++)addMap(M,event(s,path(P,adj,s,x),path(P,adj,s,y)),a)}
 assert(A.eq(q(4*L*L)),"joint area covers square");out.exactJointCells+=C.length;return M}
let seed=987654;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let cases=[{P:[[-3,0],[-1,1],[-1,-1],[2,0]],adj:[[1,2],[0,2,3],[0,1,3],[1,2]],v:[1,2],strict:true},
 {P:[[-3,0],[-1,1],[-1,-1],[2,0],[3,0]],adj:[[1,2],[3],[3],[4],[]],v:[-1,3]},
 {P:[[0,0],[1,0],[-1,0],[0,1],[0,-1]],adj:[[1,2,3,4],[0,2],[0,1],[0,4],[0,3]],v:[2,-1]}];
for(let rep=0;rep<14;rep++){let n=5+rep%2,P=[];while(P.length<n){let p=[rnd(11)-5,rnd(11)-5];if(!P.some(r=>r.join()==p.join()))P.push(p)}
 let adj=P.map((p,i)=>{let a=[];while(a.length<2){let j=rnd(n);if(j!==i&&!a.includes(j))a.push(j)}return a});let v=[rnd(7)-3,rnd(7)-3];if(v.every(x=>x===0))v[0]=1;cases.push({P,adj,v})}
for(let {P,adj,v,strict} of cases){P=P.map(p=>p.map(q));v=v.map(q);if(strict){for(let s=0;s<P.length;s++)for(let t=0;t<P.length;t++)if(s!==t){assert(adj[s].some(j=>d2(P[j],P[t]).cmp(d2(P[s],P[t]))<0),"funnel strict nav");out.strictFunnelRows++}for(let i=2;i<=15;i++){let x=new Q(i,3),y=new Q(1,100);assert(path(P,adj,0,[x,y]).join(",")==="0,1,3"&&path(P,adj,0,[x,y.neg()]).join(",")==="0,2,3","funnel merge");out.funnelMergeControls++}}let L=11,lines=linesFor(P,adj);out.lines+=lines.length;
 let {M,facets}=facetSlope(P,adj,lines,L,v),t=safeStep(lines,v,L),r0=areaEvents(P,adj,lines,L,v,t),r1=areaEvents(P,adj,lines,L,v,t.div(2)),r2=areaEvents(P,adj,lines,L,v,t.div(4)),keys=new Set([...M.keys(),...r0.keys(),...r1.keys(),...r2.keys()]);out.globalLabelEvents+=M.size;
 let nonzero=0,zero=0;
 for(let k of keys){let a=(r0.get(k)||z).div(t),b=(r1.get(k)||z).div(t.div(2)),c=(r2.get(k)||z).div(t.div(4)),s0=b.mul(2).sub(a),s1=c.mul(2).sub(b),expect=M.get(k)||z;assert(s0.eq(expect)&&s1.eq(expect),"oriented actual event area slope");out.areaSlopeMatches++;if(expect.eq(0)){zero++;out.areaZeroSlopeKeys++}else{nonzero++;out.nonzeroAreaEventKeys++}}
 out.banks++;out.examples.push({n:P.length,lines:lines.length,facets,step:t.str(),nonzeroEventSlopes:nonzero,multiCrossOnlyEvents:zero})
}
console.log(JSON.stringify(out,null,2));
