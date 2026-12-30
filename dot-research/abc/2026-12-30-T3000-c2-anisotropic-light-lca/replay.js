"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const A=assert,range=n=>Array.from({length:n},(_,i)=>i),floorQ=x=>{let z=x.a/x.b;return x.a<0n&&x.a%x.b!==0n?z-1n:z};
const pow2=j=>j>=0?q(1n<<B(j)):q(1n,1n<<B(-j));
function log2floor(x){A(x.cmp(0)>0,"positive scale");let j=x.a.toString(2).length-x.b.toString(2).length;if(x.cmp(pow2(j))<0)j--;A(x.cmp(pow2(j))>=0&&x.cmp(pow2(j+1))<0,"exact binary exponent");return j}
const result={banks:[],paddedPairChecks:0,distinctChildChecks:0,pointwiseBudgetChecks:0,coincidentPairSkips:0,powerChecks:0,physicalTriangleChecks:0,normalizedAreaChecks:0,actualChargeMarkChecks:0,actualOriginScaleChecks:0,canonicalNormalizedChecks:0};
function oriented(xs){
 let n=xs.length,cache=new Map(),out=Array.from({length:n},()=>new Map()),oSet=Array.from({length:n},()=>new Set());
 function cells(j,t){let ky=j+"/"+t;if(cache.has(ky))return cache.get(ky);let L=pow2(j),sh=q((j%2===0?1:-1)*t,3),ci=xs.map(x=>floorQ(x.div(L).sub(sh))),m=new Map();for(let c of ci)m.set(c,(m.get(c)||0)+1);let z={ci,m};cache.set(ky,z);return z}
 for(let i=0;i<n;i++)for(let k=i+1;k<n;k++){
   let d=xs[i].sub(xs[k]).abs();if(d.eq(0)){result.coincidentPairSkips++;continue}
   let J=log2floor(d)+3,L=pow2(J),ch=-1;
   A(L.cmp(d.mul(4))>0&&L.cmp(d.mul(8))<=0,"padded scale");
   for(let t=0;t<3;t++){let g=cells(J,t);if(g.ci[i]===g.ci[k]){
     let sh=q((J%2===0?1:-1)*t,3),left=q(g.ci[i]).add(sh).mul(L);
     if(!xs[i].eq(left)&&!xs[k].eq(left)){ch=t;break}
   }}
   A(ch>=0,"adjacent grid padded common interval");result.paddedPairChecks++;
   let j=J;while(cells(j-1,ch).ci[i]===cells(j-1,ch).ci[k])j--;
   A(pow2(j).cmp(d)>=0&&pow2(j).cmp(d.mul(8))<=0,"actual dyadic LCA length");
   let g=cells(j-1,ch),pa=cells(j,ch),a=g.ci[i],b=g.ci[k],na=g.m.get(a),nb=g.m.get(b),np=pa.m.get(pa.ci[i]);
   A(a!==b&&pa.ci[i]===pa.ci[k]&&na+nb===np,"actual two occupied LCA children");
   let p=na<nb||(na===nb&&a<b)?i:k,r=p===i?k:i;
   A(2*g.m.get(g.ci[p])<=np,"actual directed light child");result.distinctChildChecks++;
   out[p].set(r,{j,t:ch});oSet[p].add(ch+"/"+j+"/"+pa.ci[p]);
 }
 let maxCode=Math.max(...oSet.map(x=>x.size)),limit=3*Math.floor(Math.log2(n));for(let x of oSet){A(x.size<=limit,"pointwise light-edge count");result.pointwiseBudgetChecks++}
 return {out,oSet,maxCode,limit,cacheLevels:cache.size}
}
let extreme=[q(0),q(0),q(1),q(-1)];
for(let b of [3,30,100,250,400])for(let s of [-1,1])extreme.push(pow2(b).mul(s),pow2(-b).mul(s),pow2(-b).mul(q(4*s,3)));
let eo=oriented(extreme);result.extreme={n:extreme.length,codes:eo.maxCode,budget:eo.limit,levels:eo.cacheLevels};
function key(p){return p.map(z=>z.str()).join("|")}
function minmax(a){let lo=a[0],hi=a[0];for(let x of a){if(x.cmp(lo)<0)lo=x;if(x.cmp(hi)>0)hi=x}return [lo,hi]}
function orient2(a,b,c){return b[0].sub(a[0]).mul(c[1].sub(a[1])).sub(b[1].sub(a[1]).mul(c[0].sub(a[0])))}
let points=[],balls=[];
for(let [bank,m,b] of [[0,8,60],[1,8,180],[2,8,300],[3,12,90]]){
 let d=q(1,10*m),e=d.div(10).mul(dyad(b)),h=d.pow(2).div(4),D=dyad(4*bank),T=v(bank*10,0,0),ts=range(m).map(i=>q(1).add(d.mul(i))),base=points.length;
 let labels=Array.from({length:m},()=>Array(m));
 for(let i of range(m))for(let j of range(m)){labels[i][j]=points.length;points.push(add(T,scale(v(e.pow(2).mul(ts[i].pow(2).sub(ts[j].pow(2))),e.mul(ts[i]),e.mul(ts[j])),D)))}
 for(let a of [0,1])for(let i of range(m)){
   let c=a===0?v(q(-1,2),e.mul(ts[i]).mul(2),0):v(q(1,2),0,e.mul(ts[i]).mul(2));
   let r2=norm(c).sub(e.pow(2).mul(ts[i].pow(2)).mul(2)).add(e.pow(2).mul(h));
   let G=a===0?labels[i]:labels.map(x=>x[i]);
   balls.push({bank,m,b,c:add(T,scale(c,D)),r2:r2.mul(D.pow(2)),G,axes:a===0?[0,2]:[0,1]});
 }
 result.banks.push({m,b,range:base+".."+(points.length-1),queries:2*m,minimumNormalizedArea:null,maxPhysicalAreaToD2:q(0).str(),minCharged:m});
}
A(new Set(points.map(key)).size===points.length,"distinct physical saddle stock");
let os=Array.from({length:3},(_,j)=>oriented(points.map(p=>p[j])));
result.globalScaleCodes=os.map(a=>({max:a.maxCode,budget:a.limit,levels:a.cacheLevels}));
for(let ball of balls){
 let hit=[];for(let i of range(points.length)){let g=norm(sub(points[i],ball.c)).sub(ball.r2);A(!g.eq(0),"strict actual finite sign");if(g.cmp(0)<0)hit.push(i);result.powerChecks++}
 A(hit.join(",")===ball.G.join(","),"literal true row/column ball trace in full physical union");
 let X=ball.axes.map(j=>ball.G.map(i=>points[i][j])),mm=X.map(minmax),Ds=mm.map(a=>a[1].sub(a[0])),raw=ball.G.map(i=>ball.axes.map(j=>points[i][j])),nor=raw.map(p=>p.map((x,i)=>x.sub(mm[i][0]).div(Ds[i])));
 let d=q(1,10*ball.m),tmax=q(1).add(d.mul(ball.m-1));
 for(let i of range(ball.m)){let ti=q(1).add(d.mul(i)),v0=ti.pow(2).sub(1).div(tmax.pow(2).sub(1));if(ball.axes[1]===2)v0=q(1).sub(v0);
 A(nor[i][0].eq(v0)&&nor[i][1].eq(q(i,ball.m-1)),"actual normalized parabola equals canonical formula independent of both scales");result.canonicalNormalizedChecks++}
 let st=result.banks[ball.bank],minA=null,maxRaw=q(0),diam2=Ds[0].pow(2).add(Ds[1].pow(2)),w=q(1,1000*ball.m**3);
 for(let i=0;i<ball.m;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++){
   let a=orient2(nor[i],nor[j],nor[k]).abs().div(2),b=orient2(raw[i],raw[j],raw[k]).abs().div(2).div(diam2);
   A(a.cmp(0)>0,"exact distinct normalized triangle noncollinear");
   A(orient2(nor[i],nor[j],nor[k]).eq(orient2(raw[i],raw[j],raw[k]).div(Ds[0].mul(Ds[1]))),"exact anisotropic area transform");
   A(b.cmp(dyad(ball.b))<0,"raw area collapses with actual thin scale");
   if(minA===null||a.cmp(minA)<0)minA=a;if(b.cmp(maxRaw)>0)maxRaw=b;result.physicalTriangleChecks++;result.normalizedAreaChecks++;
 }
 if(st.minimumNormalizedArea===null||minA.cmp(q(...st.minimumNormalizedArea.split("/")))<0)st.minimumNormalizedArea=minA.str();
 if(maxRaw.cmp(q(...st.maxPhysicalAreaToD2.split("/")))>0)st.maxPhysicalAreaToD2=maxRaw.str();
 let charged=0;
 for(let p of ball.G){
   let yes=ball.axes.map((axis,j)=>{
     let d0=log2floor(Ds[j]),D0=pow2(d0),org=q(floorQ(mm[j][0].div(D0))).mul(D0);
     let other=ball.G.find(r=>os[axis].out[p].has(r)&&points[p][axis].sub(points[r][axis]).abs().cmp(w.mul(Ds[j]))>=0);
     if(other===undefined)return false;let code=os[axis].out[p].get(other),L=pow2(code.j);A(L.cmp(w.mul(Ds[j]))>=0&&L.cmp(Ds[j].mul(8))<=0,"actual outgoing far-pair LCA scale");
     A(points[p][axis].sub(org).div(D0).cmp(0)>=0&&points[p][axis].sub(org).div(D0).cmp(3)<0,"actual group origin");
     result.actualOriginScaleChecks++;return true;
   });
   if(yes.every(Boolean))charged++;result.actualChargeMarkChecks++;
 }
 A(charged>=ball.m-2,"at most one unchargeable mark per axis for this spaced bank");
 st.minCharged=Math.min(st.minCharged,charged);
}
console.log(JSON.stringify(result,null,2));
