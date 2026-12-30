"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));


const result={colors:256,smallColumns:14,actualBallLayers:0,actualBallPowerChecks:0,separatorPowerChecks:0,pairwiseColorOverlapChecks:0,centerpointTriangleChecks:0,stripForms:0,stripDistanceChecks:0,stableSignChecks:0,rankCuts:0,middleAndEndpointChainChecks:0,crossRepeatedColors:0,referenceExceptionChecks:0,posteriorPairErrorChecks:0,implicitLargeColumns:4096,implicitRankDepth:0,implicitConditionalEntropy:0,implicitPredictionError:0,smallConditionalEntropy:0,heightGapInputExponent:2240};
const K=256,M=14,eta=q(1,128),rho=q(1,1000*K*K*K),eps=rho.div(100),zero=q(0),one=q(1),e0=v(1,0),e1=v(0,1);
const Qg=range(K).map(g=>{let x=q(2*g-(K-1),K-1);return v(x,x.pow(2))});
const det2=(a,b)=>a[0].mul(b[1]).sub(a[1].mul(b[0])),area=(a,b,c)=>det2(sub(b,a),sub(c,a));
let minArea=q(2).mul(q(2,K-1).pow(3));for(let g=0;g<K-2;g++)A(area(Qg[g],Qg[g+1],Qg[g+2]).abs().eq(minArea),"consecutive exact parabola area");
A(rho.mul(12).cmp(minArea)<0,"universal triple parabola area vs strip");
let o=v(0,q(1,3));
for(let j=0;j<6;j++){let a=Qg[j],b=Qg[(K>>1)+j],c=Qg[K-1-j],D=area(a,b,c),u=area(o,b,c).div(D),v0=area(a,o,c).div(D),w=area(a,b,o).div(D);
 A([u,v0,w].every(x=>x.cmp(0)>0)&&u.add(v0).add(w).eq(1)&&vecEq(add(add(scale(a,u),scale(b,v0)),scale(c,w)),o),"six disjoint exact centerpoint triangles");result.centerpointTriangleChecks++}
for(let i=0;i<4;i++)for(let j of [i+1,i+25,K-1]){
 let a=Qg[i],u=sub(Qg[j],a),n=v(u[1],u[0].neg());for(let e of [-160,0,160]){
  let fac=e<0?dyad(-e):q(1n<<BigInt(e)),n0=scale(n,fac),b=dot(n0,a).neg(),n2=norm(n0),near=0,forms=[scale(e0,eps),scale(e0,eps.neg()),scale(e1,eps),scale(e1,eps.neg())];
  for(let q0 of Qg){let f=dot(n0,q0).add(b),far=f.pow(2).cmp(rho.pow(2).mul(n2))>0;result.stripDistanceChecks++;
   if(!far){near++;continue}
   for(let off of forms){A(f.add(dot(n0,off)).cmp(0)===f.cmp(0),"exact sign stable at tiny color-box offsets");result.stableSignChecks++}
  }A(near<=2,"actual strip at most 2 color centers");result.stripForms++;
 }
}
let Z=range(M).map(i=>dyad(160*(M-i))),marks=[],label=new Map();
function ins(id,g,z){if(label.has(id)){let old=label.get(id);A(old.g===g&&old.z.eq(z),"literal shared color point")}else label.set(id,{g,z});return id}
for(let i=0;i<M;i++){let row=[];for(let g=0;g<K;g++){
 if(g===0)row.push(ins("common",0,zero));
 else if(i>0&&g===i)row.push(ins("adj"+(i-1),g,Z[i-1].add(Z[i]).div(2)));
 else if(i+1<M&&g===i+1)row.push(ins("adj"+i,g,Z[i].add(Z[i+1]).div(2)));
 else row.push(ins(i+":"+g,g,Z[i]));
 }marks.push(row)}
let sets=marks.map(I=>new Set(I)),seps=new Map();
for(let i=0;i<M;i++)for(let j=i+1;j<M;j++){
 let shared=marks[i].filter(id=>sets[j].has(id));A(shared.length<=2,"literal eta color overlap");result.pairwiseColorOverlapChecks+=2;
 let mid=Z[i].add(Z[j]).div(2);seps.set(i+","+j,mid);
 for(let id of marks[i])if(!sets[j].has(id)){A(label.get(id).z.cmp(mid)<0,"actual literal lower exclusive strict separation");result.separatorPowerChecks++}
 for(let id of marks[j])if(!sets[i].has(id)){A(label.get(id).z.cmp(mid)>0,"actual literal upper exclusive strict separation");result.separatorPowerChecks++}
}
const sep=(i,j)=>seps.get(i+","+j);
function err(lo,hi,mid){let G=new Map();for(let i=lo;i<hi;i++)for(let g=0;g<K;g++){let k=g+":"+marks[i][g];if(!G.has(k))G.set(k,[0,0]);G.get(k)[i<mid?0:1]++}
 let loss=zero;for(let [a,b] of G.values())if(a&&b)loss=loss.add(q(2*a*b,a+b));return loss.div(q(K*(hi-lo)))}
for(let lo of [0,1,2])for(let hi of [M-1,M])if(hi-lo>=8){
 let mid=(lo+hi)>>1,B=mid-2,C=mid-1,D=mid,E=mid+1;if(B<=lo||E>=hi-1)continue;result.rankCuts++;
 A(err(lo,hi,mid).cmp(eta.mul(20).add(q(8,hi-lo)))<=0,"actual exact posterior redraw rank-side bound");result.posteriorPairErrorChecks++;
 for(let L=lo;L<B;L++)for(let R=E+1;R<hi;R++){
  let triples=[[L,B,C],[B,C,D],[C,D,E],[D,E,R]];
  for(let [i,j,k] of triples)A(sep(j,k).cmp(sep(i,j))>0,"literal affine separator difference positive");
  for(let g=0;g<K;g++){
   if(marks[L][g]===marks[R][g]){result.crossRepeatedColors++;A(sets[B].has(marks[L][g])||sets[E].has(marks[L][g]),"actual shared color repeat is reference exception");result.referenceExceptionChecks++}
   for(let [i,j,k] of triples)if(!sets[i].has(marks[j][g])&&!sets[k].has(marks[j][g]))result.middleAndEndpointChainChecks++;
  }
 }
}
let H=0;for(let g=0;g<K;g++){let C=new Map();for(let i=0;i<M;i++){let p=marks[i][g];C.set(p,(C.get(p)||0)+1)}for(let n of C.values())H+=n*Math.log2(n)/(M*K)}result.smallConditionalEntropy=H;
// Actual disjoint-layer ball traces with height coordinates of hundreds of exact bits.
let ML=8,YS=range(ML).map(i=>q(1n<<BigInt(100*(i+1))));
for(let i=0;i<ML;i++){
 let zz=YS[i],gap0=i===0?YS[1].sub(YS[0]):YS[i].sub(YS[i-1]),R2=gap0.div(4).pow(2);
 for(let j=0;j<ML;j++){let dz2=YS[j].sub(zz).pow(2);for(let x of Qg){let F=R2.sub(dz2).sub(norm(x));A(F.cmp(0)===(i===j?1:-1),"literal huge-coordinate layer ball trace");result.actualBallPowerChecks++}}
 result.actualBallLayers++;
}
let m=4096,cut=Math.ceil(8/(1/128)),depth=0,mm=m,he=0;
while(mm>cut){let a=Math.floor(mm/2),b=mm-a,err0=q(2*a*b,K*mm*mm);A(err0.cmp(q(20,128))<0,"implicit exact posterior prediction error");result.implicitPredictionError=Number(err0.a)/Number(err0.b);he+=Math.log2(mm)-(a/mm)*Math.log2(a)-(b/mm)*Math.log2(b);mm=a;depth++}
let total=Math.log2(m)/K;A(Math.abs(total-(he+Math.log2(mm))/K)<1e-12,"implicit rank entropy chain identity");result.implicitRankDepth=depth;result.implicitConditionalEntropy=total;
text(JSON.stringify(result,null,2));
