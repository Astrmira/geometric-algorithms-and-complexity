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

const canonLine=l=>{let x=l.find(v=>!v.eq(0));return l.map(v=>v.div(x))};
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

const lin=(a,b)=>[...sc(sub(b,a),2),dot(a,a).sub(dot(b,b))];
function pairList(P,adj){let M=new Map;for(let s=0;s<P.length;s++){let cs=[s,...adj[s]];for(let i=0;i<cs.length;i++)for(let j=0;j<i;j++){let a=Math.min(cs[i],cs[j]),b=Math.max(cs[i],cs[j]);M.set(a+":"+b,[a,b])}}return [...M.values()]}
function coeff(P,V,Z,i,j,y){return dot(sub(P[i],y),V[i]).sub(dot(sub(P[j],y),V[j])).sub(dot(sub(P[i],P[j]),Z)).mul(2)}
function symbol(P,V,Z,adj,s,y,d,pert){let ret=[s],seen=new Set;while(true){assert(!seen.has(s),"symbolic cycle");seen.add(s);let j=s;
 for(let v of adj[s]){let a=d2(P[v],y).sub(d2(P[j],y)),b=dot(sub(P[j],P[v]),d).mul(2);if(pert)b=b.add(coeff(P,V,Z,v,j,y));if(a.cmp(0)<0||a.eq(0)&&b.cmp(0)<0)j=v}
 if(j===s)return ret;s=j;ret.push(s)}}
let out={banks:0,hyperplanes:0,coincidentPairs:0,facets:0,localThresholdIntervals:0,localSlabs:0,symbolicPathRuns:0,nonzeroSlopeEvents:0,zeroSlopeDirectEvents:0,jointCells:0,exactSlopeComparisons:0,examples:[],counter:{strictRows:0,perturbedStrictRows:0,originalTerminalControls:0,errorStripControls:0}};
function boundaries(L){return [[q(1),z,q(L)],[q(-1),z,q(L)],[z,q(1),q(L)],[z,q(-1),q(L)]]}
function oldGroups(P,adj){let M=new Map;for(let [i,j] of pairList(P,adj)){let h=lin(P[i],P[j]),l=canonLine(h),k=lineKey(l),a=l.findIndex(v=>!v.eq(0)),scale=h[a].div(l[a]);if(!M.has(k))M.set(k,{l,pairs:[]});else out.coincidentPairs++;M.get(k).pairs.push({i,j,scale})}return [...M.values()]}
function facetSlope(P,V,Z,adj,groups,L){let M=new Map,bs=boundaries(L),nf=0;
for(let {l,pairs} of groups){let n=normal(l),d=[n[1].neg(),n[0]],normalD=sc(n,one.div(dot(n,n))),p=n[0].eq(0)?[z,l[2].neg().div(n[1])]:[l[2].neg().div(n[0]),z],lo=null,hi=null;
for(let i=0;i<2;i++){if(d[i].eq(0)){if(p[i].abs().cmp(L)>=0){lo=one;hi=z;break}}else{let a=q(-L).sub(p[i]).div(d[i]),b=q(L).sub(p[i]).div(d[i]);if(a.cmp(b)>0)[a,b]=[b,a];lo=max(lo,a);hi=min(hi,b)}}
if(lo===null||hi===null||lo.cmp(hi)>=0)continue;
let ts=[lo,hi];for(let g of groups){let a=crossing(g.l,l,p,d);if(a!==null&&a.cmp(lo)>0&&a.cmp(hi)<0)ts.push(a)}ts=uniq(ts);
let thresholds=[[z,z],...pairs.map(({i,j,scale})=>{let f=coeff(P,V,Z,i,j,p).neg().div(scale),g=coeff(P,V,Z,i,j,add(p,d)).neg().div(scale);return [f,g.sub(f)]})];
let val=(a,t)=>a[0].add(a[1].mul(t));
for(let f=1;f<ts.length;f++){out.facets++;nf++;let a=ts[f-1],b=ts[f],T=[a,b];
for(let i=0;i<thresholds.length;i++)for(let j=0;j<i;j++){let n=thresholds[i][0].sub(thresholds[j][0]),m=thresholds[i][1].sub(thresholds[j][1]);if(m.eq(0))continue;let root=n.neg().div(m);if(root.cmp(a)>0&&root.cmp(b)<0)T.push(root)}
T=uniq(T);
for(let k=1;k<T.length;k++){let ta=T[k-1],tb=T[k],tm=ta.add(tb).div(2),y=add(p,sc(d,tm));out.localThresholdIntervals++;
let W=thresholds.slice().sort((u,v)=>val(u,tm).cmp(val(v,tm))).filter((u,i,ws)=>i===0||!val(u,tm).eq(val(ws[i-1],tm)));
for(let s=1;s<W.length;s++){let low=W[s-1],high=W[s],wm=val(low,tm).add(val(high,tm)).div(2),dir=sc(normalD,wm),wa=val(high,ta).sub(val(low,ta)),wb=val(high,tb).sub(val(low,tb)),vol=wa.add(wb).mul(tb.sub(ta)).div(2);
assert(!wm.eq(0)&&vol.cmp(0)>0,"nonzero slab");out.localSlabs++;
for(let start=0;start<P.length;start++){let exact=symbol(P,V,Z,adj,start,y,dir,false),pert=symbol(P,V,Z,adj,start,y,dir,true),ev=event(start,exact,pert);addMap(M,ev,vol);out.symbolicPathRuns+=2}
}
}
}
}return {M,nf}}
function areaEvents(P,V,Z,adj,L,t){let P2=P.map((p,i)=>add(p,sc(V[i],t))),Z2=sc(Z,t),lines=new Map;
for(let [i,j] of pairList(P,adj)){let l=canonLine(lin(P[i],P[j]));lines.set(lineKey(l),l);let m=canonLine(shiftLine(lin(P2[i],P2[j]),Z,t));lines.set(lineKey(m),m)}
let C=cells([...lines.values()],L),M=new Map,A=z;
for(let poly of C){let vol=area(poly),x=midpoint(poly);A=A.add(vol);for(let s=0;s<P.length;s++)addMap(M,event(s,path(P,adj,s,x),path(P2,adj,s,add(x,Z2))),vol.div(t))}
assert(A.eq(q(4*L*L)),"joint exact square");out.jointCells+=C.length;return M}
let seed=43378;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let cases=[{P:[[-3,0],[-1,1],[-1,-1],[2,0]],adj:[[1,2],[0,2,3],[0,1,3],[1,2]],V:[[0,0],[1,0],[0,-1],[0,1]],Z:[1,2]},
 {P:[[0,0],[1,0],[-1,0],[0,1],[0,-1]],adj:[[1,2,3,4],[0,2],[0,1],[0,4],[0,3]],V:[[0,0],[1,0],[0,1],[-1,0],[0,-1]],Z:[0,0]}];
for(let rep=0;rep<8;rep++){let n=4+rep%2,P=[];while(P.length<n){let p=[rnd(9)-4,rnd(9)-4];if(!P.some(r=>r.join()==p.join()))P.push(p)}let adj=P.map((p,i)=>{let a=[];while(a.length<2){let j=rnd(n);if(j!==i&&!a.includes(j))a.push(j)}return a});cases.push({P,adj,V:P.map(p=>[rnd(5)-2,rnd(5)-2]),Z:[rnd(5)-2,rnd(5)-2]})}
for(let {P,adj,V,Z} of cases){P=P.map(p=>p.map(q));V=V.map(p=>p.map(q));Z=Z.map(q);let L=9,groups=oldGroups(P,adj);out.hyperplanes+=groups.length;
let {M,nf}=facetSlope(P,V,Z,adj,groups,L),total=sum([...M.values()]),t=new Q(1,4096),R0,R1,err0,err1,keys;assert(total.cmp(0)>0,"nonzero test");
for(let retry=0;retry<6;retry++){R0=areaEvents(P,V,Z,adj,L,t);R1=areaEvents(P,V,Z,adj,L,t.div(2));keys=new Set([...M.keys(),...R0.keys(),...R1.keys()]);err0=sum([...keys].map(k=>(R0.get(k)||z).sub(M.get(k)||z).abs()));err1=sum([...keys].map(k=>(R1.get(k)||z).sub(M.get(k)||z).abs()));
if(err1.cmp(total.div(1000))<=0&&(err0.eq(0)||err1.cmp(err0.mul(new Q(3,4)))<=0))break;t=t.div(4)}
assert(err1.cmp(total.div(1000))<=0&&(err0.eq(0)||err1.cmp(err0.mul(new Q(3,4)))<=0),"direct slope convergence");
out.banks++;out.nonzeroSlopeEvents+=M.size;out.exactSlopeComparisons+=keys.size;out.zeroSlopeDirectEvents+=keys.size-M.size;out.examples.push({n:P.length,groups:groups.length,facets:nf,step:t.str(),slopeKeys:M.size,otherKeys:keys.size-M.size,errorRatio0:err0.div(total).str(),errorRatio1:err1.div(total).str()})
}
// Strict 9-site actual stock, latent query rank one, stage score words.
const norm2=a=>sum(a.map(x=>x.pow(2))),dd=(a,b)=>norm2(sub(a,b));let N=8,H=2,active=[0,1,-1,1,-1,-1,1,0],extra=[4,3,3,1,1,1,1,0],P=[];
for(let i=0;i<N;i++){let center=Array(N).fill(-H);center[i]=(N-1)*H;P.push([active[i],extra[i],...center,0].map(q))}
P.push([0,0,...Array(N).fill(0),N*H].map(q));let adj=[[1,2],[3,4],[5,6],[7],[],[7],[],[]].map(a=>[...a,8]);adj.push(Array.from({length:N},(_,i)=>i));
function checkNav(S,pert){for(let i=0;i<S.length;i++)for(let j=0;j<S.length;j++)if(i!==j){assert(adj[i].some(k=>dd(S[k],S[j]).cmp(dd(S[i],S[j]))<0),"all ordered strict");if(pert)out.counter.perturbedStrictRows++;else out.counter.strictRows++}}
function term(S,x){let Q=[x,z,...Array(N).fill(z),z],i=0;for(let k=0;k<12;k++){let j=i;for(let h of adj[i])if(dd(S[h],Q).cmp(dd(S[j],Q))<0)j=h;if(j===i)return i;i=j}throw Error("cycle")}
checkNav(P,false);
for(let i=-25;i<=25;i++)if(i!==0){assert(term(P,new Q(i,100))===7,"old local both sides T");out.counter.originalTerminalControls++}
for(let e=5;e<=14;e++){let t=new Q(1,2**e),root=t.mul(6).add(t.pow(2)).div(4),P2=P.map(x=>x.slice());P2[1][1]=P2[1][1].add(t);checkNav(P2,true);
for(let m=1;m<=16;m++){let x=root.mul(new Q(m,17));assert(term(P,x)===7&&term(P2,x)===6,"new bad terminal inside split");out.counter.errorStripControls++}
assert(term(P2,root.mul(2))===7&&term(P2,root.neg())===7,"outside split");out.counter.errorStripControls+=2}
console.log(JSON.stringify(out,null,2));
