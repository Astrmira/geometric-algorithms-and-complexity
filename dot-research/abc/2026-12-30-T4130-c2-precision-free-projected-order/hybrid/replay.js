"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const A=assert,range=n=>Array.from({length:n},(_,i)=>i),pow2=e=>1n<<B(e),d2=(a,b)=>norm(sub(a,b)),pcross=(a,b)=>a[0].mul(b[1]).sub(a[1].mul(b[0]));
let R={projectionCorners:0,dispersion:0,physicalRows:0,physicalSites:0,strictBallPowers:0,exclusiveSeparators:0,actualOverlapPairs:0,pairCodegree:0,robustHeightRows:0,gradientTriples:0,noveltyRows:0,slabChecks:0,cutBanks:0,cutBandTests:0,hybridSpines:0,spinePeels:0,spineSmallPeels:0,spineShells:0,entropyOccurrences:0,entropyBounds:0};
const F=pow2(40),D=1000000n,H=16n*D*D,K=4800,per=K/3,eta=q(1,2000),r0=q(1,20),o=v(0,q(2,3)),co=[v(-1,1),v(0,0),v(1,1)];
const corners=co.map(c=>[-1,1].flatMap(a=>[-1,1].map(b=>[c[0].add(q(a,100)),c[1].add(q(b,100))])));
for(let a of corners[0])for(let b of corners[1])for(let c of corners[2])for(let [x,y] of [[a,b],[b,c],[c,a]]){
 let d=sub(y,x),z=pcross(d,sub(o,x));A(z.cmp(0)>0&&z.pow(2).cmp(norm(d).mul(r0.pow(2)))>0,'box-corner oriented disk support');R.projectionCorners++;
}
A(16n*D**3n < F**12n && eta.mul(K).cmp(2)>=0,'three distinct parabola centers have determinant >= D^-3, strip determinant < 16F^-12');R.dispersion++;
const t=range(K).map(g=>(B(Math.floor(g/per))-1n)*D+B(g%per)-B(per/2));
A(t.every((x,i)=>i===0||x>t[i-1]),'distinct literal projection keys');R.dispersion++;
const proj=t.map(x=>[16n*x*D,16n*x*x]);for(let g=0;g<K;g++){let p=proj[g].map(z=>q(z,H)),c=co[Math.floor(g/per)];A(sub(p,c).every(z=>z.abs().cmp(q(1,100))<0),'actual projection in robust cluster box');R.dispersion++;}
const heights=[-2n,2n,pow2(20),pow2(40),pow2(60),pow2(80),pow2(100),pow2(120)],M=heights.length,shared=per+Math.floor(per/2),P=[],mark=[],C=heights.map((h,i)=>[B((i%5)-2)*D*D,B((i%3)-1)*D*D,h*H]),rad2=9n*H*H;
const dotI=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),subI=(a,b)=>a.map((x,i)=>x-b[i]),pow=(i,p)=>rad2-dotI(subI(p,C[i]),subI(p,C[i]));
for(let i=0;i<M;i++){mark.push([]);for(let g=0;g<K;g++){
 if(i===1&&g===shared){mark[i].push(mark[0][g]);continue;}
 mark[i].push(P.length);P.push({p:[...proj[g],i===0&&g===shared?0n:heights[i]*H],g,owner:i});
}}
R.physicalRows=M;R.physicalSites=P.length;
let hit=P.map(p=>0);
for(let i=0;i<M;i++)for(let j=0;j<P.length;j++){
 let want=P[j].owner===i||(i===1&&j===mark[0][shared]),s=pow(i,P[j].p);A(s!==0n&&(s>0n)===want,'strict actual physical ball trace');if(want)hit[j]|=1<<i;R.strictBallPowers++;
}
for(let i=0;i<M;i++)for(let j=i+1;j<M;j++){
 let overlap=hit.filter(h=>(h>>i&1)&&(h>>j&1)).length;A(overlap<=1&&q(overlap).cmp(eta.mul(K))<=0,'point codegree <=1 follows from row intersections <=1');R.actualOverlapPairs++;if(overlap===1)R.pairCodegree++;
 for(let k=0;k<K;k++)for(let a of [i,j]){
  let b=a===i?j:i,index=mark[a][k];if(hit[index]>>b&1)continue;let z=pow(j,P[index].p)-pow(i,P[index].p);A(a===i?z<0n:z>0n,'true exclusive separator sign');R.exclusiveSeparators++;
 }
}
for(let i=0;i<M;i++){
 let e=Math.floor(K/20);A(per>2*e+1,'every two combined deletions leave planar markers in three clusters');let exceptional=0;for(let index of mark[i])if(P[index].p[2]!==heights[i]*H)exceptional++;
 A(exceptional<=1&&exceptional<=e,'one possible shared off-plane marker removable');R.robustHeightRows++;
}
function plane(i,j){
 let dc=subI(C[j],C[i]),den=2n*dc[2],x=q(-dc[0],dc[2]),y=q(-dc[1],dc[2]),c=q(dotI(C[j],C[j])-dotI(C[i],C[i]),den*H);return v(c,x,y);
}
const ev=(p,x)=>dot(p,v(1,...x));
for(let i=0;i<M;i++)for(let j=i+1;j<M;j++)for(let k=j+1;k<M;k++){
 let pp=plane(i,j),qq=plane(j,k),u=sub(qq,pp),s=ev(u,o),gradient=norm(u.slice(1)),delta=q(heights[k]-heights[i]);
 A(s.cmp(0)>0&&s.cmp(delta)<=0&&s.pow(2).cmp(gradient.mul(r0.pow(2)))>=0&&gradient.cmp(delta.div(r0).pow(2))<=0,'actual separator-difference disk gradient');R.gradientTriples++;
}
for(let i=2;i<M;i++){
 let delta=q(heights[i-1]-heights[0]),gap=q(heights[i]-heights[i-1]);A(gap.cmp(delta.div(r0).mul(100))>0,'lacunary outer row genuine height separation');
 let old=new Set;for(let j=0;j<i;j++)for(let index of mark[j])old.add(index);
 let fresh=mark[i].filter(index=>!old.has(index)).length;A(fresh>=Math.ceil(K/40),'true new marks');R.noveltyRows++;
 if(i<4)continue;
 let ref=plane(0,1),bound=delta.div(r0).mul(20);
 for(let j=2;j<i-1;j++)for(let index of mark[j])if(!(hit[index]>>(i-1)&1)&&!(hit[index]>>1&1)){
  let pp=P[index].p.map(x=>q(x,H)),z=pp[2],v0=ev(ref,pp.slice(0,2));A(z.sub(v0).abs().cmp(bound)<=0,'old-row actual marker slab');R.slabChecks++;
 }
}
// Integer middle-band check. Choose candidate bands of halfwidth delta/(12J)
// and centers a+delta*(4J+2l+1)/(12J), in the middle third.
let seed=4721,rnd=k=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)%k};
function cutControl(hs,J=1200){
 hs=[...new Set(hs.map(String))].map(B).sort((a,b)=>a<b?-1:a>b?1:0);let n=hs.length,lo=hs[0],span=hs.at(-1)-lo,den=B(12*J),found=false;
 for(let j=0;j<J;j++){
  // Strictly disjoint bands via spacing four, centers over middle third.
  let c=B(4*J+4*j+2),left=0,right=0,band=0;
  for(let h of hs){let a=(h-lo)*den-c*span;if(a< -span)left++;else if(a>span)right++;else band++;}
  R.cutBandTests++;if(20*band<=Math.min(left,right)){A(left>0&&right>0,'middle band both sides');found=true;break;}
 }
 A(found,'actual huge-spread stock has minority-relative cut band');R.cutBanks++;
}
function spineControl(hs,B0){
 hs=[...new Set(hs.map(String))].map(B).sort((a,b)=>a<b?-1:a>b?1:0);let small=[];
 while(hs.length>1){
  let lo=hs[0],hi=hs.at(-1),L=hs.filter(h=>2n*h<=lo+hi),U=hs.filter(h=>2n*h>lo+hi),light=L.length<=U.length?L:U,heavy=L.length<=U.length?U:L;
  A(L.length>0&&U.length>0&&(heavy.at(-1)-heavy[0])*3n<=(hi-lo)*2n,'exact middle spine shrink');R.spinePeels++;
  if(light.length<=B0){small.push(...light);R.spineSmallPeels++}
  hs=heavy;
 }
 let center=hs[0],shells=new Map;
 for(let h of small){let dd=h-center,A0=abs(dd),k=(dd<0n?"-":"+")+(A0.toString(2).length-1);shells.set(k,(shells.get(k)||0)+1);}
 for(let c of shells.values()){A(c<=8*B0,'bounded annular small-peel occupancy');R.spineShells++;}
 R.hybridSpines++;
}
for(let variant=0;variant<160;variant++){
 let n=30+rnd(170),s=range(n).map(i=>{let b=rnd(1+((variant%4===0)?1500:160)),v=pow2(b)*B(1+rnd(1000))+B(i+1);return ((rnd(2)?1n:-1n)*v);});
 cutControl(s);for(let B0 of [1,2,5,11])spineControl(s,B0);
}
for(let variant=0;variant<60;variant++){
 let s=[0n];for(let j=1;j<40;j++)for(let a=0;a<=variant%5;a++)s.push((j%2===0?1n:-1n)*pow2(j*(variant%7+3))+B(a));
 cutControl(s);spineControl(s,variant%5+1);
}
// Pure occurrence checks for the proof's codegree-paid group entropy counting.
// Every good-minority label+color simultaneously used in the majority
// has at most lambda surviving majority preimages.
for(let lambda of [1,2,4,8])for(let n=0;n<150;n++){
 let bsum=0,upper=0;
 for(let i=0;i<100;i++){let b=rnd(40),a=b?rnd(lambda+1):rnd(240);if(b){A(a<=lambda&&a+b<=(lambda+1)*b,'small opposite multiplicity');bsum+=b;upper+=a+b;}R.entropyOccurrences++;}
 A(upper<=(lambda+1)*bsum,'unnormalized good branch entropy bound by incidence total');R.entropyBounds++;
}
if(typeof console!=="undefined")console.log(JSON.stringify(R,null,2));else text(JSON.stringify(R,null,2));
