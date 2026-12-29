"use strict";
const assert=(v,m)=>{if(!v)throw Error(m)};
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a};
class Q{
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}assert(d>0n,'den');let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(v){v=as(v);return new Q(this.n*v.d+v.n*this.d,this.d*v.d)}
 sub(v){v=as(v);return new Q(this.n*v.d-v.n*this.d,this.d*v.d)}
 mul(v){v=as(v);return new Q(this.n*v.n,this.d*v.d)}
 div(v){v=as(v);return new Q(this.n*v.d,this.d*v.n)}
 neg(){return new Q(-this.n,this.d)} abs(){return this.n<0n?this.neg():this}
 cmp(v){v=as(v);let a=this.n*v.d-v.n*this.d;return a<0n?-1:a>0n?1:0}
 sign(){return this.n<0n?-1:this.n>0n?1:0} eq(v){return this.cmp(v)===0}
 floor(){let q=this.n/this.d;return this.n<0n&&this.n%this.d?q-1n:q}
 pow(e){return new Q(this.n**BigInt(e),this.d**BigInt(e))}
 str(){return this.n+'/'+this.d}
}
const as=x=>x instanceof Q?x:new Q(x), q=(a,b=1)=>new Q(BigInt(a),BigInt(b)), p2=e=>e>=0?q(1n<<BigInt(e)):q(1n,1n<<BigInt(-e));
const max=(...a)=>a.reduce((x,y)=>x.cmp(y)>=0?x:y),min=(...a)=>a.reduce((x,y)=>x.cmp(y)<=0?x:y);

const Qsum=a=>a.reduce((s,x)=>s.add(x),q(0)),dot=(a,b)=>Qsum(a.map((x,i)=>x.mul(b[i]))),sub=(a,b)=>a.map((x,i)=>x.sub(b[i])),l1=a=>Qsum(a.map(x=>x.abs())),norm2=a=>dot(a,a);
const scale=(a,c)=>a.map(x=>x.mul(c)),add=(a,b)=>a.map((x,i)=>x.add(b[i]));
function solve(A,b){
  const n=A.length,T=A.map((r,i)=>[...r,b[i]]);
  for(let k=0;k<n;k++){
    let i=k;while(i<n&&!T[i][k].sign())i++;
    assert(i<n,"singular rational solve");
    [T[k],T[i]]=[T[i],T[k]];let z=T[k][k];T[k]=T[k].map(v=>v.div(z));
    for(let j=0;j<n;j++)if(j!==k){let v=T[j][k];if(v.sign())T[j]=T[j].map((x,l)=>x.sub(v.mul(T[k][l])))}
  }
  return T.map(r=>r[n]);
}
function det(A){
  const n=A.length,T=A.map(r=>r.slice());let d=q(1);
  for(let k=0;k<n;k++){
    let i=k;while(i<n&&!T[i][k].sign())i++;
    if(i===n)return q(0);
    if(i!==k){[T[i],T[k]]=[T[k],T[i]];d=d.neg()}
    const p=T[k][k];d=d.mul(p);
    for(let j=k+1;j<n;j++)if(T[j][k].sign()){
      let v=T[j][k].div(p);
      for(let l=k+1;l<n;l++)T[j][l]=T[j][l].sub(v.mul(T[k][l]));
      T[j][k]=q(0);
    }
  }return d;
}
const gram=(A)=>A.map(x=>A.map(y=>dot(x,y)));
function ev(x){
  const [a,b,c,d]=x;
  return [q(1),a,b,c,d,a.mul(a),b.mul(b),c.mul(c),a.mul(b),a.mul(c),a.mul(d),b.mul(c),b.mul(d),c.mul(d)];
}
const unit=(i,s=1)=>Array.from({length:4},(_,j)=>q(i===j?s:0));
function rot(a,b,t){
  assert(dot(a,b).eq(0)&&norm2(a).eq(1)&&norm2(b).eq(1));
  let den=q(1).add(t.pow(2));
  return add(scale(a,q(1).sub(t.pow(2)).div(den)),scale(b,t.mul(2).div(den)));
}
function affDist2(x,A){
  if(A.length===1)return norm2(sub(x,A[0]));
  const W=A.slice(1).map(a=>sub(a,A[0])),v=sub(x,A[0]),c=solve(gram(W),W.map(a=>dot(a,v)));
  return norm2(sub(v,W.reduce((s,a,i)=>add(s,scale(a,c[i])),Array(4).fill(q(0)))));
}
function comb(n,r,cb){let ar=[];function f(j){if(ar.length===r){cb(ar.slice());return}for(let i=j;i<=n-(r-ar.length);i++){ar.push(i);f(i+1);ar.pop()}}f(0)}


const zero=q(0),one=q(1),M=8;
const P=[[q(-3,5),q(4,5),zero],[q(3,5),q(4,5),q(1,5)],[one,zero,zero],[q(3,5),q(-4,5),q(-1,5)],[q(-3,5),q(-4,5),zero],[q(-1),zero,zero],[zero,q(1,4),q(1,2)],[zero,q(-1,3),q(-1,2)]];
let witnesses=new Map(),marginMin=null;
for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)for(let k=-2;k<=2;k++){
 let c=[q(i,2),q(j,2),q(k,2)],D=P.map(p=>norm2(sub(p,c))),levels=D.slice().sort((a,b)=>a.cmp(b));
 for(let l=1;l<=M;l++){if(l<M&&levels[l].eq(levels[l-1]))continue;let r2=l<M?levels[l].add(levels[l-1]).div(2):levels[l-1].add(one);let mask=0;for(let a=0;a<M;a++){if(D[a].cmp(r2)<0)mask|=1<<a;let gap=D[a].sub(r2).abs();assert(gap.sign());if(marginMin===null||gap.cmp(marginMin)<0)marginMin=gap}
 if(!witnesses.has(mask))witnesses.set(mask,{c,r2});
 }
}
const pop=m=>{let n=0;while(m){n+=m&1;m>>=1}return n},sourceHeavies=k=>[...witnesses.keys()].filter(m=>pop(m)>=k);
function tau(k){let T=sourceHeavies(k);if(!T.length)return 0;let best=M;for(let m=1;m<1<<M;m++){if(pop(m)>=best)continue;if(T.every(t=>t&m))best=pop(m)}return best}
let sourceTau=Array.from({length:M+1},(_,i)=>i?tau(i):null),families=[{t:2,b:2},{t:3,b:3},{t:5,b:1}],blocks=[],global=[],queries=[],blockId=0,scaleFactor=q(1,100),eps=p2(-30);
for(let f of families)for(let i=0;i<f.b;i++){
 let shift=[q(blockId*10),zero,zero],labels=[];
 for(let j=0;j<M;j++){let group=[];for(let a=0;a<f.t;a++){let perturb=[zero,zero,eps.mul(a+1)],x=add(shift,scale(add(P[j],perturb),scaleFactor));group.push(global.length);global.push(x)}labels.push(group)}
 let block={id:blockId,t:f.t,labels};blocks.push(block);
 for(let [mask,w] of witnesses){let c=add(shift,scale(w.c,scaleFactor)),r2=w.r2.mul(scaleFactor.pow(2)),expected=[];for(let j=0;j<M;j++)if(mask&(1<<j))expected.push(...labels[j]);queries.push({block:blockId,c,r2,expected,mask})}
 blockId++;
}
global.push([q(10000),zero,zero],[q(10001),zero,zero]);assert(new Set(global.map(p=>p.map(v=>v.str()).join(','))).size===global.length);
let incidenceChecks=0,cloneChecks=0;
for(let w of queries){let actual=[];for(let i=0;i<global.length;i++){let d=norm2(sub(global[i],w.c));assert(!d.eq(w.r2));if(d.cmp(w.r2)<0)actual.push(i);incidenceChecks++}assert(actual.join(",")===w.expected.join(","));let b=blocks[w.block];for(let group of b.labels){assert(group.every(i=>actual.includes(i)===actual.includes(group[0])));cloneChecks++}}
let profiles=[],partitionChecks=0;
for(let r=1;r<=Math.max(...blocks.map(b=>b.t*M));r++){
 let sum=0,checked=0;for(let b of blocks){let T=queries.filter(w=>w.block===b.id&&w.expected.length>=r).map(w=>w.mask);let best=T.length?M:0;if(T.length)for(let m=1;m<1<<M;m++)if(pop(m)<best&&T.every(t=>t&m))best=pop(m);
 let target=tau(Math.ceil(r/b.t));assert(best===target);sum+=best;checked+=target;partitionChecks++}
 assert(sum===checked);profiles.push({r,certifiedWitnessTau:sum});
}
function arithmetic(qExp){
 let m=1n<<BigInt(6*qExp),N=m**4n,K=19n,L=1n<<BigInt(2*qExp),H=1n<<BigInt(4*qExp),targetL=1n<<BigInt(3*qExp),targetH=1n<<BigInt(21*qExp),maxT=N/(2n*K*m),ranges=[],used=0n;
 for(let i=0;i<=18;i++){let t=1n<<BigInt(qExp*i);if(t>maxT)t=maxT;assert(t>=1n);let b=N/(K*m*t),mass=b*m*t;assert(b>=2n&&2n*K*mass>=N&&K*mass<=N);ranges.push([t*L,t*H]);used+=mass}
 assert(used<=N&&ranges[0][0]<=targetL);let reach=ranges[0][1];for(let i=1;i<ranges.length;i++){assert(ranges[i][0]<=reach+1n);if(ranges[i][1]>reach)reach=ranges[i][1]}assert(reach>=targetH);
 return {qExp,N:N.toString(),K:Number(K),usedFractionFloor1e6:(used*1000000n/N).toString(),targetL:targetL.toString(),targetH:targetH.toString(),coveredEnd:reach.toString()};
}
console.log(JSON.stringify({sourcePoints:M,sourceWitnesses:witnesses.size,minSquaredGap:marginMin.str(),sourceTau,globalPoints:global.length,blocks:blocks.length,queries:queries.length,incidenceChecks,cloneChecks,partitionChecks,profiles,arithmetic:[arithmetic(10),arithmetic(100)]},null,2));