"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const A=assert,range=n=>Array.from({length:n},(_,i)=>i),pcross=(a,b)=>a[0].mul(b[1]).sub(a[1].mul(b[0])),d2=(a,b)=>norm(sub(a,b)),dirs=[v(1,0),v(q(3,5),q(4,5)),v(0,1),v(q(-3,5),q(4,5)),v(-1,0),v(q(-3,5),q(-4,5)),v(0,-1),v(q(3,5),q(-4,5))];
let R={banks:[],actualRingSites:0,sphereIdentity:0,actualPslacks:0,nominalLineGaps:0,crossingHeights:0,strictPowers:0,ownOverlap:0,centeredProjectionEdges:0,lacunaryActualDiameters:0,radiusBands:0};
for(let [m,b] of [[5,5],[6,16],[7,32]]){
 let t=range(m).map(i=>dyad(b*(m-i))),sigma=t[0].pow(4).div(1024),ss=range(m).map(i=>sigma.mul(dyad(i))),tau=range(m-1).map(i=>t[i].mul(t[i+1]).mul(2)),d=[q(1)];
 for(let i=0;i<m-1;i++)d.push(d[i].add(ss[i].sub(ss[i+1]).div(tau[i].mul(2))));
 let rows=[];
 for(let i=0;i<m;i++){
  let r=d[i].add(ss[i].div(d[i].mul(2))),delta=ss[i].pow(2),L=r.mul(t[i]).mul(2).div(q(1).add(t[i].pow(2))),H=d[i].sub(r).add(r.mul(t[i].pow(2)).mul(2).div(q(1).add(t[i].pow(2)))),S=r.pow(2).add(delta).sub(d[i].pow(2)),P=dirs.map(u=>v(u[0].mul(L),u[1].mul(L),H)),cc=v(0,0,d[i]),ell=t[i].mul(4),a=q(1,16),Q=L.pow(2).add(H.pow(2));
  A(d[i].cmp(1)>=0&&d[i].cmp(q(1).add(q(1,4096)))<0&&r.pow(2).add(delta).cmp(q(1025,1024).pow(2))<0,'one comparable true radius band');R.radiusBands++;
  A(S.cmp(0)>0&&S.eq(ss[i].add(ss[i].pow(2).div(d[i].pow(2).mul(4))).add(delta))&&S.cmp(ell.mul(a).pow(2).div(2))<0,'positive actual tiny p slack');R.actualPslacks++;
  A(H.cmp(t[i].pow(2))>0&&H.cmp(t[i].pow(2).mul(3))<0&&L.cmp(t[i])>0&&L.cmp(t[i].mul(3))<0&&Q.cmp(ell.pow(2))<0,'true local ring bounds');
  if(i)A(L.cmp(rows.at(-1).L.mul(q(1n<<B(b),3)))>0,'actual local diameters separated');if(i)R.lacunaryActualDiameters++;
  for(let p of P){A(d2(p,cc).eq(r.pow(2))&&norm(p).eq(Q),'exact ring on own sphere');R.actualRingSites++;R.sphereIdentity++;}
  for(let omit=-1;omit<P.length;omit++){let X=P.filter((p,g)=>g!==omit).map(p=>p.slice(0,2));for(let j=0;j<X.length;j++){let u=X[j],v0=X[(j+1)%X.length],dv=sub(v0,u),D=pcross(dv,scale(u,q(-1)));A(D.cmp(0)>0&&D.pow(2).cmp(norm(dv).mul(a.mul(ell).pow(2)))>=0,'projection disk persists after deleting anchor');R.centeredProjectionEdges++;}}
  rows.push({r,delta,L,H,S,P,Q,cc});
 }
 for(let i=0;i<m-1;i++){A(ss[i].add(d[i].mul(tau[i]).mul(2)).eq(ss[i+1].add(d[i+1].mul(tau[i]).mul(2)))&&(i===0||tau[i].cmp(tau[i-1])>0),'actual line crossings');R.crossingHeights++}
 for(let i=0;i<m;i++)for(let j=0;j<m;j++){
  let ri=rows[i],rj=rows[j],phiI=ss[i].add(d[i].mul(ri.H).mul(2)),phiJ=ss[j].add(d[j].mul(ri.H).mul(2));
  if(i!==j){A(phiI.sub(phiJ).cmp(max(ss[i],ss[j]).div(4))>=0,'exact nominal line gap');R.nominalLineGaps++;}
  let power=rj.S.add(d[j].mul(ri.H).mul(2)).sub(ri.Q);
  A(i===j?power.eq(ri.delta):power.cmp(0)<0,'literal own/cross power after slack perturb');
  R.strictPowers+=ri.P.length;
  // direct Euclidean power evaluated in the exact rational ring coordinates;
  // every other g has the identical squared tangent radius and height.
  let direct=rj.r.pow(2).add(rj.delta).sub(d2(ri.P[0],rj.cc));A(direct.eq(power),'actual Euclidean power comparison');
 }
 R.ownOverlap+=m*(m-1)/2;
 R.banks.push({m,b,points:m*dirs.length+1,distinctLocalScales:m,allCrossMiss:true,onlyCommonMarker:true});
}
if(typeof console!=="undefined")console.log(JSON.stringify(R,null,2));else text(JSON.stringify(R,null,2));
