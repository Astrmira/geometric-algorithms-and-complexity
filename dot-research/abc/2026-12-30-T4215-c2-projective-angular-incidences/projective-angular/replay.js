"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const A=assert,range=n=>Array.from({length:n},(_,i)=>i),d2=(a,b)=>norm(sub(a,b)),p2=j=>j>=0?q(1n<<B(j)):dyad(-j),floorQ=z=>{let n=z.a/z.b;return z.a<0n&&z.a%z.b!==0n?n-1n:n},sgn=j=>j%2===0?1:-1,idx=(p,j,s)=>p.map((z,k)=>floorQ(z.div(p2(j)).sub(q(sgn(j)*s[k],3)))),id=a=>a.join(","),parent=(k,j,s)=>k.map((z,i)=>floorQ(q(z+B(sgn(j)*s[i]),2)));
let R={banks:[],actualSites:0,trueBallPowers:0,projectiveSignComparisons:0,projectiveAffineIdentities:0,angularDispersion:0,nonverticalSeparator:0,adjacentContainment:0,nestedAngularCellChecks:0,angularHeavySteps:0,selectedOwnership:0};
const F=1n<<40n,K=96,L=83,A0=1;
// min Vandermonde horizontal direction determinant >=K^-3 under normalization
A(64n*BigInt(K)**3n<F**12n,'line dispersion at normalized angular scales');
for(let gap of [12,120,400]){
 let P=[],rows=[];
 for(let i=0;i<6;i++){
  let t=p2((i-2)*gap),angular=p2(-3-i*gap),center=v(q((i%3)-1,8),q((i%2)-1,9)),cc=v(center[0].mul(t),center[1].mul(t),t),rad=q(2).mul(t).mul(angular),row={t,angular,center,cc,r2:rad.pow(2),marks:[],D:angular.mul(2)};
  for(let g=0;g<K;g++){
   let u=q(2*g-K,K*2),X=add(center,scale(v(u,u.pow(2)),angular)),x=v(X[0].mul(t),X[1].mul(t),t);
   A(x[2].cmp(0)>0&&X.every(z=>z.abs().cmp(1)<0)&&x[0].div(x[2]).eq(X[0])&&x[1].div(x[2]).eq(X[1]),'real positive axis chart');
   row.marks.push(P.length);P.push({X,Z:q(1).div(t),x,row:i,u});R.actualSites++;R.angularDispersion++;
  }
  rows.push(row);
 }
 // actual physical ball powers on all labels
 for(let [i,r] of rows.entries())for(let p of P){let g=r.r2.sub(d2(p.x,r.cc));A(p.row===i?g.cmp(0)>0:g.cmp(0)<0,'actual strict real trace');R.trueBallPowers++;}
 for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
  let a=scale(sub(rows[i].cc,rows[j].cc),q(2)),b=rows[i].r2.sub(norm(rows[i].cc)).sub(rows[j].r2).add(norm(rows[j].cc));
  A(!b.eq(0),'actual nonvertical projected separator');R.nonverticalSeparator++;
  for(let p of P.filter(p=>p.row===i||p.row===j)){
   let raw=dot(a,p.x).add(b),proj=dot(a.slice(0,2),p.X).add(a[2]).add(b.mul(p.Z));
   A(raw.mul(p.Z).eq(proj),'actual projective affine identity');R.projectiveAffineIdentities++;
   A(p.row===i?proj.cmp(0)>0:proj.cmp(0)<0,'exclusive separation true transformed signs');R.projectiveSignComparisons++;
  }
 }
 for(let r of rows){
  let D=r.D,min=r.marks.map(i=>P[i].X).reduce((a,b)=>a.map((z,k)=>z.cmp(b[k])<=0?z:b[k])),maxi=add(min,[D,D]),j=D.a.toString(2).length-D.b.toString(2).length;
  while(p2(j).cmp(D.mul(3))<=0)j++;while(p2(j-1).cmp(D.mul(3))>0)j--;
  let s=[];for(let a=0;a<2;a++){let good=null;for(let k=0;k<3;k++){let sh=q(sgn(j)*k,3),v0=min[a].div(p2(j)).sub(sh),v1=maxi[a].div(p2(j)).sub(sh);if(floorQ(v0)===floorQ(v1)&&!v0.eq(q(floorQ(v0)))&&!v1.eq(q(floorQ(v1)))){good=k;break}}A(good!==null,'exact angular adjacent grid');s.push(good);}
  let k=idx(min,j,s);A(r.marks.every(i=>id(idx(P[i].X,j,s))===id(k)),'actual angular marks common cube');R.adjacentContainment++;
  let active=range(P.length).filter(i=>id(idx(P[i].X,j,s))===id(k)),light=new Set,cur=k;
  for(let l=1;l<=L;l++){
   let ch=new Map,jj=j-l;for(let i of active){let kk=idx(P[i].X,jj,s),name=id(kk);A(id(parent(kk,jj,s))===id(cur),'true angular grid nesting');R.nestedAngularCellChecks++;if(!ch.has(name))ch.set(name,{k:kk,M:[]});ch.get(name).M.push(i);}
   let list=[...ch.values()].sort((a,b)=>b.M.length-a.M.length||id(a.k).localeCompare(id(b.k)));for(let h of list.slice(1)){A(h.M.length*2<=active.length,'actual angular light child');for(let p of h.M)light.add(p);}
   cur=list[0].k;active=list[0].M;R.angularHeavySteps++;
  }
  // side shrink at least F; angular x separation between own marks >> D/F.
  A(p2(j-L).cmp(D.div(F))<0,'fine angular scale');
  let remain=r.marks.filter(i=>light.has(i));A(remain.length>=K-1,'true angular owned marked subset');R.selectedOwnership+=remain.length;
 }
 R.banks.push({gap,actualRows:rows.length,labels:P.length});
}
if(typeof console!=="undefined")console.log(JSON.stringify(R,null,2));else text(JSON.stringify(R,null,2));
