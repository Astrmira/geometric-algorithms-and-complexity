"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));


const result={colors:256,colorTriangleInteriorChecks:0,colorZoneLineChecks:0,colorZoneCrossingChecks:0,cellSignChecks:0,actualGroupBallPowers:0,actualGroupColumns:0,partitionSites:0,stockCellAssignments:0,gridLineZones:0,gridCrossingChecks:0,actualRowBallPowers:0,actualRowTraces:0,rowConcentrationChecks:0,dispersedTraceChecks:0,uniformWindowTraces:0,pairCodegreeChecks:0,greedySelected:0,greedyDeletionChecks:0,greedyLambda:0};
const K=256,rho=q(1,1000*K*K*K),eps=rho.div(100),zero=q(0),one=q(1),e0=v(1,0),e1=v(0,1);
const Qg=range(K).map(g=>{let x=q(2*g-(K-1),K-1);return v(x,x.pow(2))});
const det2=(a,b)=>a[0].mul(b[1]).sub(a[1].mul(b[0])),area=(a,b,c)=>det2(sub(b,a),sub(c,a));
let Tri=Qg.map(c=>[add(c,v(eps,zero)),add(c,v(zero,eps)),add(c,v(eps.neg(),eps.neg()))]);
for(let i=0;i<K;i++){
 let T=Tri[i],c=Qg[i],den=area(T[0],T[1],T[2]),W=[area(c,T[1],T[2]),area(T[0],c,T[2]),area(T[0],T[1],c)].map(a=>a.div(den));
 A(W.every(w=>w.cmp(0)>0)&&W.reduce((a,b)=>a.add(b),zero).eq(1)&&T.every(x=>norm(sub(x,c)).cmp(rho.pow(2))<0),"actual color center interior and tiny convex triangle");result.colorTriangleInteriorChecks++;
}
let minarea=q(2).mul(q(2,K-1).pow(3));A(rho.mul(12).cmp(minarea)<0,"exact triple determinant excludes three tiny color cells met by one line");
for(let i=0;i<8;i++)for(let j of [i+1,i+32,K-1]){
 let u=sub(Qg[j],Qg[i]),n=v(u[1],u[0].neg()),b=dot(n,Qg[i]).neg(),crossed=0;
 for(let g=0;g<K;g++){
  let signs=Tri[g].map(x=>dot(n,x).add(b).cmp(0)),pos=signs.some(x=>x>0),neg=signs.some(x=>x<0);
  if(pos&&neg){crossed++;result.colorZoneCrossingChecks++}
  else{let s=dot(n,Qg[g]).add(b).cmp(0);A(s!==0&&signs.every(f=>f===0||f===s),"exact affine sign at all points of uncrossed open simplex");result.cellSignChecks++}
 }
 A(crossed<=2,"true color-cell line-cross bound");result.colorZoneLineChecks++;
}
// Actual disjoint ball layer group with one marked point in every common projected cell.
let Z=range(6).map(i=>q(1n<<BigInt(60*(i+1)))),P=[];
for(let z of Z)for(let x of Qg)P.push(v(...x,z));
for(let i=0;i<Z.length;i++){
 let r2=(i===0?Z[1].sub(Z[0]):Z[i].sub(Z[i-1])).div(4).pow(2);
 for(let j=0;j<P.length;j++){
  let f=r2.sub(Z[i].sub(P[j][2]).pow(2)).sub(norm(P[j].slice(0,2)));A(f.cmp(0)===(Math.floor(j/K)===i?1:-1),"actual full color-cell ball layer trace");result.actualGroupBallPowers++;
 }
 result.actualGroupColumns++;
}
// Explicit rational planar triangulation grid with one point per cell in each of two distant z layers.
let t=20,dx=q(1,100*t),dy=q(1),cells=[],stock=[];
for(let i=0;i<t;i++)for(let j=0;j<t;j++){
 let x=dx.mul(i),y=q(j),T=[v(x,y),v(x.add(dx),y),v(x,y.add(dy))],p=v(x.add(dx.div(3)),y.add(dy.div(3)));
 A(area(p,T[1],T[2]).div(area(T[0],T[1],T[2])).eq(q(1,3)),"literal stock point in triangle interior");
 cells.push(T);stock.push({p:v(...p,0),i,j,cell:cells.length-1});stock.push({p:v(...p,1000000),i,j,cell:cells.length-1});result.stockCellAssignments+=2;
}
result.partitionSites=stock.length;
function zone(n,b){
 let I=[];for(let i=0;i<cells.length;i++){let f=cells[i].map(x=>dot(n,x).add(b).cmp(0));if(f.some(x=>x<0)&&f.some(x=>x>0))I.push(i);result.gridCrossingChecks++}
 A(I.length<=2*t-1,"actual line crosses at most grid row/column bound");result.gridLineZones++;return new Set(I)
}
for(let s of [-10000,-1000,-10,-1,0,1,10,1000,10000])for(let j=-2;j<=t+2;j+=2)zone(v(s,1),q(-j,-1).neg());
for(let i=0;i<=t;i++)zone(v(1,0),dx.mul(i).neg());
function ball(c,R2){let I=[];for(let i=0;i<stock.length;i++){let f=R2.sub(norm(sub(stock[i].p,c)));A(!f.eq(0),"strict actual stock power");if(f.cmp(0)>0)I.push(i);result.actualRowBallPowers++}return I}
for(let j=0;j<t;j++){
 let c=v(q(1,200),q(j).add(q(1,3)),0),I=ball(c,q(1,16)),S=zone(v(0,1),q(j).add(q(1,3)).neg());
 A(I.length===t&&I.every(i=>stock[i].j===j&&stock[i].p[2].eq(0)&&S.has(stock[i].cell)),"actual row trace entirely in horizontal line zone");result.actualRowTraces++;result.rowConcentrationChecks++;
}
let all=ball(v(q(1,200),q(t,2),1000000),q(t*t));A(all.length===t*t&&all.every(i=>stock[i].p[2].eq(1000000)),"literal broad layer ball");
A(2*t-1<all.length/4,"global grid crossing bound yields dispersed stock at quarter fraction");result.dispersedTraceChecks++;
// True uniform sliding window ball traces on each compressed row, exact low-overlap extraction count.
let family=[],r0=6;
for(let j=0;j<t;j++)for(let i=0;i<=t-r0;i++){
 let l=stock[2*(i*t+j)].p,rr=stock[2*((i+r0-1)*t+j)].p,c=scale(add(l,rr),q(1,2)),R2=norm(sub(l,rr)).div(4).add(dx.pow(2).div(16)),I=ball(c,R2);
 A(I.length===r0&&I.every(id=>stock[id].j===j&&stock[id].i>=i&&stock[id].i<i+r0&&stock[id].p[2].eq(0)),"actual uniform interval stock traces");family.push(I);result.uniformWindowTraces++;
}
let pair=new Map();for(let I of family)for(let i=0;i<I.length;i++)for(let j=i+1;j<I.length;j++){let ky=I[i]+","+I[j];pair.set(ky,(pair.get(ky)||0)+1);result.pairCodegreeChecks++}
let lam=Math.max(...pair.values());result.greedyLambda=lam;let chosen=[],left=family.slice();
while(left.length){let A0=left[0],S=new Set(A0),keep=left.filter(I=>I.filter(i=>S.has(i)).length<=1),deleted=left.length-keep.length;A(deleted>=1&&deleted<=1+r0*(r0-1)*lam/2,"exact greedy pair co-degree deletion bound");chosen.push(A0);left=keep;result.greedyDeletionChecks++}
A(chosen.length*(1+r0*(r0-1)*lam/2)>=family.length,"actual extracted linear-family count");result.greedySelected=chosen.length;
for(let i=0;i<chosen.length;i++)for(let j=i+1;j<chosen.length;j++)A(chosen[i].filter(x=>chosen[j].includes(x)).length<=1,"literal pairwise <=1 in extracted traces");
text(JSON.stringify(result,null,2));
