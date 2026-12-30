"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const A=assert,range=n=>Array.from({length:n},(_,i)=>i),floorQ=z=>{let n=z.a/z.b;return z.a<0n&&z.a%z.b!==0n?n-1n:n},p2=j=>j>=0?q(1n<<B(j)):dyad(-j),sgn=j=>j%2===0?1:-1,idx=(p,j,s)=>p.map((z,k)=>floorQ(z.div(p2(j)).sub(q(sgn(j)*s[k],3)))),id=(a)=>a.join(","),parent=(k,j,s)=>k.map((z,i)=>floorQ(q(z+B(sgn(j)*s[i]),2)));
let R={banks:[],actualLabels:0,cubeRows:0,dispersionPairs:0,adjacentContainment:0,nesting:0,heavySteps:0,retainedMarks:0,lightCertificates:0,markerCandidateChecks:0,distinctLightEdgeChecks:0,maxObservedCandidates:0,maxLocalBitRange:0,dichotomySteps:0,radialWitnesses:0};
let dirs=[v(1,0),v(q(3,5),q(4,5)),v(0,1),v(q(-3,5),q(4,5)),v(-1,0),v(q(-3,5),q(-4,5)),v(0,-1),v(q(3,5),q(-4,5))];
const F=32,AA=2,L=Math.ceil(Math.log2(6*F**AA))+1;
function findCell(P,marks,D){
 let j=D.a.toString(2).length-D.b.toString(2).length;while(p2(j).cmp(D.mul(3))<=0)j++;while(p2(j-1).cmp(D.mul(3))>0)j--;
 A(p2(j).cmp(D.mul(6))<=0,'adjacent grid scale');
 let min=marks.map(i=>P[i]).reduce((a,b)=>a.map((z,k)=>z.cmp(b[k])<=0?z:b[k])),maxi=add(min,[D,D,D]),s=[];
 A(marks.every(i=>P[i].every((z,k)=>z.cmp(min[k])>=0&&z.cmp(maxi[k])<=0)),'closed mark cube');
 for(let a=0;a<3;a++){let good=null;for(let k=0;k<3;k++){let sh=q(sgn(j)*k,3),v0=min[a].div(p2(j)).sub(sh),v1=maxi[a].div(p2(j)).sub(sh);if(floorQ(v0)===floorQ(v1)&&!v0.eq(q(floorQ(v0)))&&!v1.eq(q(floorQ(v1)))){good=k;break;}}A(good!==null,'adjacent shifted grid exists');s.push(good);}
 let k=idx(min,j,s);A(id(idx(maxi,j,s))===id(k),'exact closed containment');R.adjacentContainment++;
 return {j,s,k,code:s.join("")+":"+j+":"+id(k)};
}
function control(data){
 let {P,rows}=data,map=new Map,unique=new Map,lo=Infinity,hi=-Infinity;
 for(let row of rows){let {marks,D}=row;for(let i=0;i<marks.length;i++)for(let j=0;j<i;j++){let z=sub(P[marks[i]],P[marks[j]]);A(z.some(a=>a.abs().cmp(D.div(F**AA))>0),'no small cube contains two marked labels');R.dispersionPairs++;}
 let c=findCell(P,marks,D);lo=Math.min(lo,c.j);hi=Math.max(hi,c.j);A(marks.every(i=>id(idx(P[i],c.j,c.s))===id(c.k)),'actual marks share normalization cell');
 if(!unique.has(c.code)){
  let active=range(P.length).filter(i=>id(idx(P[i],c.j,c.s))===id(c.k)),heavy=[],lightFor=new Map;
  A(active.length>0,'nonempty global cell');
  let parentKey=c.k;
  for(let l=1;l<=L;l++){
   let j=c.j-l,children=new Map;
   for(let i of active){let k=idx(P[i],j,c.s),kk=id(k);A(id(parent(k,j,c.s))===id(parentKey)&&id(idx(P[i],j+1,c.s))===id(parentKey),'explicit nested parent formula');R.nesting++;
    if(!children.has(kk))children.set(kk,{k,labels:[]});children.get(kk).labels.push(i);}
   let list=[...children.values()].sort((a,b)=>b.labels.length-a.labels.length||id(a.k).localeCompare(id(b.k))),winner=list[0];A(winner.labels.length>=1,'deterministic global heavy child');
   for(let h of list.slice(1)){A(2*h.labels.length<=active.length,'global light child size');for(let index of h.labels){A(!lightFor.has(index),'first light edge unique');lightFor.set(index,{grid:c.s.join(""),j,key:id(h.k),parentSize:active.length,childSize:h.labels.length});}}
   heavy.push({j,key:id(winner.k),n:winner.labels.length});active=winner.labels;parentKey=winner.k;R.heavySteps++;
  }
  unique.set(c.code,{...c,active,lightFor,heavy});
 }
 let node=unique.get(c.code),drop=marks.filter(i=>node.active.includes(i)),remain=marks.filter(i=>!node.active.includes(i));
 A(drop.length<=1&&remain.length>=marks.length-1,'actual dispersed marks outside heavy fine cell');R.retainedMarks+=remain.length;for(let i of remain){let ll=node.lightFor.get(i);A(ll&&ll.childSize*2<=ll.parentSize&&c.j-ll.j>=1&&c.j-ll.j<=L,'explicit marker light ownership');R.lightCertificates++}
 R.cubeRows++;
 }
 let candidate=range(P.length).map(()=>[]),edges=range(P.length).map(()=>new Map);
 for(let c of unique.values())for(let [i,e] of c.lightFor){candidate[i].push(c.code);let code=e.grid+":"+e.j+":"+e.key;edges[i].set(code,e);}
 for(let i=0;i<P.length;i++){
  let byGrid=new Map;for(let e of edges[i].values()){if(!byGrid.has(e.grid))byGrid.set(e.grid,[]);byGrid.get(e.grid).push(e);}
  for(let list of byGrid.values()){
   list.sort((a,b)=>b.j-a.j);A(list.length<=Math.floor(Math.log2(P.length)),'distinct actual light edges <=log N');R.distinctLightEdgeChecks++;
   for(let g=1;g<list.length;g++)A(list[g].parentSize<=list[g-1].childSize,'global path populations monotone between witnessed edges');
  }
  A(candidate[i].length<=27*L*Math.floor(Math.log2(P.length)),'actual candidate cell count at marker');R.markerCandidateChecks++;R.maxObservedCandidates=Math.max(R.maxObservedCandidates,candidate[i].length);
 }
 R.actualLabels+=P.length;R.maxLocalBitRange=Math.max(R.maxLocalBitRange,hi-lo);R.banks.push({labels:P.length,rows:rows.length,normalizationCells:unique.size,exponentRange:hi-lo});
}
for(let gap of [10,80,240]){
 let P=[v(0,0,0)],rows=[];
 for(let i=0;i<8;i++){let s=p2(-(i+1)*gap),mark=[0],D=s.mul(4),z=s.pow(2);
  for(let d of dirs){mark.push(P.length);P.push(v(d[0].mul(s),d[1].mul(s),z));}
  rows.push({marks:mark,D});
 }
 control({P,rows});
}
for(let v0 of [4,35,150]){
 let P=[],rows=[];
 for(let i=0;i<9;i++){
  let center=v(p2((i%2?1:-1)*(i+1)*v0).mul(i%3?1:-1),q(i-4,3),p2((i-4)*v0)),s=p2((i-3)*v0),mark=[P.length];P.push(center);
  for(let d of dirs){mark.push(P.length);P.push(add(center,v(d[0].mul(s),d[1].mul(s),s.div(13))));}
  rows.push({marks:mark,D:s.mul(4)});
 }
 control({P,rows});
}
// Exact diameter-shrink chain: all discarded witnesses at least half the true
// current diameter from the final actual anchor, no directional regularity.
for(let gap of [4,9,22,80]){
 let h=[v(0,0,0)];for(let i=0;i<25;i++){let d=dirs[i%8],s=p2(-(i+1)*gap);h.push(v(d[0].mul(s),d[1].mul(s),s.div(i%3+2)));}
 let keep=range(h.length),F0=2**Math.min(gap-2,10),radii=[];
 const diam=(ids)=>{let d=q(0);for(let i=0;i<ids.length;i++)for(let j=0;j<i;j++)d=max(d,norm(sub(h[ids[i]],h[ids[j]])));return d};
 while(keep.length>=5){
  let D2=diam(keep),next=keep.filter(i=>i!==keep[1]),Dnew=diam(next),qold=keep[1];
  A(Dnew.mul(F0*F0).cmp(D2)<=0&&norm(h[qold]).mul(4).cmp(D2)>=0,'actual diameter shrink and old far witness');
  radii.push(norm(h[qold]));keep=next;R.dichotomySteps++;
 }
 for(let i=1;i<radii.length;i++){A(radii[i].mul(q(F0*F0,4)).cmp(radii[i-1])<=0,'true consecutive lacunary radial distances');R.radialWitnesses++;}
}
if(typeof console!=="undefined")console.log(JSON.stringify(R,null,2));else text(JSON.stringify(R,null,2));
