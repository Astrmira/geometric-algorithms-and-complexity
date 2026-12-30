"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const A=assert,range=n=>Array.from({length:n},(_,i)=>i),d2=(a,b)=>norm(sub(a,b)),circle=u=>v(q(1).sub(u.pow(2)).div(q(1).add(u.pow(2))),u.mul(2).div(q(1).add(u.pow(2))),0),rot=(p,c)=>v(p[0].mul(c[0]).sub(p[1].mul(c[1])),p[0].mul(c[1]).add(p[1].mul(c[0])),p[2]);
const R={banks:[],actualStock:0,trueBallSigns:0,hitExtrema:0,residuals:0,filterInclusions:0,deepInclusions:0,contiguousFilters:0,pairBudget:0,alternatingHorizonLabels:0,alternatingCentral:0};
let dirs=[v(1,0,0),v(-1,0,0),v(0,1,0),v(0,-1,0),v(0,0,1),v(0,0,-1),v(q(3,5),q(4,5),0),v(q(-3,5),q(4,5),0),v(q(3,5),q(-4,5),0),v(q(-3,5),q(-4,5),0),v(q(3,5),0,q(4,5)),v(q(-3,5),0,q(4,5))];
for(let F0 of [8,32,256])for(let gap of [2,F0]){
 let F=q(F0),P=[];for(let i=0;i<12;i++){let rho=q(B(gap)**B(i));for(let u of dirs){A(norm(u).eq(1),'unit true direction');P.push({rho,u,p:scale(u,rho)});}}
 R.actualStock+=P.length;let pairCount=new Map,stats=new Map;
 for(let a of [q(0),q(1,7),q(3,4),q(2),q(-1)])for(let rVariant of [1,2,3]){
  let g=circle(a),g0=rot(g,circle(q(1,4*F0))),bn=q(B(gap)**B(10+rVariant)).mul(2),D=q(B(gap)**B(Math.max(0,rVariant-1))),c=scale(g,bn.div(-2)),r2=norm(c).sub(D);
  A(norm(g).eq(1)&&norm(g0).eq(1)&&d2(g,g0).cmp(q(1,F0*F0))<=0&&r2.cmp(0)>0,'actual ball direction and rounded filter');let hits=[];
  for(let i=0;i<P.length;i++){let p=P[i],v0=D.add(bn.mul(dot(g,p.u)).mul(p.rho)).add(p.rho.pow(2));
   A(v0.eq(d2(p.p,c).sub(r2)),'true ball Euclidean power');R.trueBallSigns++;if(v0.cmp(0)<0)hits.push(i);
  }
  if(!hits.length)continue;let lo=P[hits[0]].rho,hi=P[hits.at(-1)].rho;A(D.div(lo.mul(bn)).cmp(1)<0&&hi.div(bn).cmp(1)<0,'actual hit extrema residual normalized');R.hitExtrema++;
  for(let i=0;i<hits.length;i++)for(let j=0;j<i;j++){let k=hits[j]+":"+hits[i];pairCount.set(k,1+(pairCount.get(k)||0));}
  let filter=[],subHit=[],deep=0;
  for(let i=0;i<P.length;i++){
   let p=P[i],pass=dot(g0,p.u).cmp(q(-3,F0))<0;if(pass)filter.push(i);let middle=p.rho.cmp(lo.mul(F0))>=0&&p.rho.cmp(hi.div(F0))<=0;
   if(!middle)continue;
   A(D.div(p.rho.mul(bn)).cmp(q(1,F0))<0&&p.rho.div(bn).cmp(q(1,F0))<0,'actual central normalized residuals');R.residuals+=2;
   if(pass){A(hits.includes(i),'strict included filter hit');subHit.push(i);R.filterInclusions++;}
   if(dot(g,p.u).cmp(q(-4,F0))<0){A(pass&&hits.includes(i),'true deep angular hit selected');deep++;R.deepInclusions++;}
  }
  if(subHit.length){let st=filter.indexOf(subHit[0]);A(JSON.stringify(filter.slice(st,st+subHit.length))===JSON.stringify(subHit),'true fixed filter interval');R.contiguousFilters++;}
  if(deep>=2){let code=g0.map(z=>z.str()).join(","),stat=stats.get(code)||{filter,intervalPairs:0,rows:0};stat.rows++;stat.intervalPairs+=subHit.length-1;stats.set(code,stat)}
 }
 let lam=Math.max(1,...pairCount.values());for(let s of stats.values()){A(s.rows<=s.intervalPairs&&s.intervalPairs<=lam*Math.max(0,s.filter.length-1),'actual pair budget for fixed filter');R.pairBudget++;}
 R.banks.push({F:F0,radialRatio:gap,labels:P.length,actualCodegree:lam,filterDirections:stats.size});
}
for(let F0 of [8,64,1024]){
 let B0=BigInt(F0)**2n,H=64n*BigInt(F0)*B0**12n,last=q(0),rs=[],g=v(0,-1,0),c=v(0,q(H,2),0),r2=q(H,2).pow(2);
 for(let i=1;i<=12;i++){
  let rho=q(B0**BigInt(i)),a=rho.mul(i%2===1?2:q(1,2)).div(H),d=v(1,a,a.pow(2)),p=scale(d,rho),f=d2(p,c).sub(r2),rr=norm(p);A((f.cmp(0)<0)===(i%2===1),'actual alternating true ball signs');A(a.pow(2).mul(F0*F0).cmp(norm(d))<0,'all directions in true angular horizon band');R.alternatingHorizonLabels++;
  if(i>1)A(rr.cmp(last.mul(F0*F0))>0,'actual successive radial ratio exceeds F');last=rr;rs.push(rr);
 }
 for(let i of [2,4,6,8]){A(rs[i].cmp(rs[0].mul(F0*F0))>=0&&rs[i].mul(F0*F0).cmp(rs[10])<=0,'true alternating central radial hit');R.alternatingCentral++;}
}
if(typeof console!=="undefined")console.log(JSON.stringify(R,null,2));else text(JSON.stringify(R,null,2));
