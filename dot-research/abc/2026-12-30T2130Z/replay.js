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


const ONE=q(1),ZERO=q(0);
function code(a,b){return a<b?a+","+b:b+","+a}
function pop(a){let n=0;while(a){a&=a-1;n++}return n}
function bits(a,n){let b=[];for(let i=0;i<n;i++)if((a>>>i)&1)b.push(i);return b}
const stock=[];
for(let h of [-2,0,2])for(let t=-3;t<=3;t++)if((h+t+13)%4!==0)stock.push({t,h});
stock.push({t:-1,h:0},{t:2,h:2},{t:-1,h:0});
assert(stock.length<=27);
const N=stock.length;
function exactAllowed(pair,S,P){
 const [a,b]=pair,A=P[a],B=P[b],levels=new Map();
 for(let i of S){let h=P[i].h;if(!levels.has(h))levels.set(h,[]);levels.get(h).push(i)}
 for(let v of levels.values())v.sort((i,j)=>P[i].t-P[j].t||i-j);
 const L=levels.get(A.h),H=levels.get(B.h);
 const ext=(i,v)=>i===v[0]||i===v[v.length-1];
 if(ext(a,L)||ext(b,H))return true;
 if(A.h===B.h)return Math.abs(L.indexOf(a)-L.indexOf(b))===1;
 function near(i,j,v){let k=P[i].t,r=v.filter(x=>P[x].t===k);if(r.length)return r.includes(j);let left=v.filter(x=>P[x].t<k),right=v.filter(x=>P[x].t>k);return j===left[left.length-1]||j===right[0];}
 return near(a,b,H)||near(b,a,L);
}
function restrictMask(P,ls){let m=0;for(let i=0;i<P.length;i++)if(ls.includes(P[i].h))m|=1<<i;return m;}
const polys=[];for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++)for(let d=-3;d<=3;d++)for(let e=-2;e<=2;e++)polys.push([a,b,c,d,e]);
function intmask(P,A){let [a,b,c,d,e]=A,m=0;for(let i=0;i<P.length;i++){let {t,h}=P[i];if(a+b*t+c*t*t+d*t*t*t+e*h>0)m|=1<<i;}return m>>>0;}
function testStock(P,masks,ls,samples){
 const M=restrictMask(P,ls),T=[...new Set(masks.map(x=>x&M))];
 let exactChecks=0,edgeTotal=0,maxEdges=0,restr=0;
 for(let raw of samples){let s=raw&M,ids=bits(s,P.length);if(ids.length<2)continue;restr++;
   let pairs=new Set();
   for(let t of T){let m=t&s;if(pop(m)!==2)continue;let ij=bits(m,P.length),k=code(...ij);
     if(!pairs.has(k)){assert(exactAllowed(ij,ids,P),"exact two-hit pair must be adjacent/near/extreme");pairs.add(k);exactChecks++}
   }
   assert(pairs.size<=12*ids.length,"linear exact pair count");
   edgeTotal+=pairs.size;maxEdges=Math.max(maxEdges,pairs.size);
 }
 return {levels:ls,traces:T.length,restrictions:restr,exactChecks,edgeTotal,maxEdges};
}
let masks=[...new Set(polys.map(p=>intmask(stock,p)))];
let seed=123456789;function rnd(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed}
const full=(1<<N)-1,samples=[full];for(let r=0;r<72;r++)samples.push(rnd()&full);
const combResults=[];for(let i=0;i<3;i++)for(let j=i;j<3;j++)combResults.push(testStock(stock,masks,[[-2,0,2][i],[-2,0,2][j]],samples));
function halfRecovery(){
 const P=[{t:-3,h:-1},{t:-1,h:-1},{t:0,h:-1},{t:2,h:-1},{t:-2,h:1},{t:-1,h:1},{t:1,h:1},{t:3,h:1},{t:3,h:1}];
 const mm=[...new Set(polys.map(p=>intmask(P,p)))],L=5,w=new Map(),N=P.length;
 for(let m of mm){let k=pop(m);if(k<2||k>L)continue;let I=bits(m,N);for(let i=0;i<I.length;i++)for(let j=i+1;j<I.length;j++)if(!w.has(code(I[i],I[j])))w.set(code(I[i],I[j]),m);}
 let eventChecks=0,probChecks=0;
 for(let [edge,m] of w){let ij=edge.split(",").map(Number),pair=(1<<ij[0])|(1<<ij[1]),count=0;for(let s=0;s<1<<N;s++)if((s&m)===pair){count++;assert(exactAllowed(ij,bits(s,N),P));eventChecks++}assert(count===1<<(N-pop(m)));assert(count>=1<<(N-L));probChecks++}
 return {labels:N,traces:mm.length,L,witnessPairs:w.size,eventChecks,probChecks};
}
function sphere(t,y,z){let L=t.pow(2).add(y.pow(2)).add(z.pow(2)),W=ONE.add(L),x=[t.mul(2).div(W),y.mul(2).div(W),z.mul(2).div(W),ONE.sub(L).div(W)];assert(norm2(x).eq(1));return {t,y,z,L,W,x}}
function physicalBank(exp,E){
 const sig=p2(-exp),base=sig.pow(3),gamma=base.div(100),P=[];
 for(let h of [-E,-1,0,1,E])for(let t=-3;t<=3;t++)if((t+h+2*E+13)%4!==0){
   let jitter=base.mul(q((t*h)%3,1024)),z=base.mul(h).add(jitter),s=sphere(sig.mul(t),sig.pow(3).mul(q(t).pow(3)),z);
   Object.assign(s,{T:t,h});P.push(s);
 }
 assert(P.length<=30);
 const mm=[],ff=(1<<P.length)-1;let physChecks=0,accepted=0,nontrivial=0;
 for(let A=-1;A<=1;A++)for(let B=-1;B<=1;B++)for(let C=-1;C<=1;C++)for(let V=-1;V<=1;V++)for(let D=-2;D<=2;D++){
    const a=base.mul(q(2*A+1,2)),b=sig.pow(2).mul(B),c=sig.mul(C),v=q(V),d=q(D);
    const physical=[b.div(2),v.div(2),d.div(2),a.sub(c).div(2)],offset=a.add(c).div(2),nn=norm2(physical);
    assert(nn.sign()>0);accepted++;let mask=0;
    for(let i=0;i<P.length;i++){let s=P[i],old=a.add(b.mul(s.t)).add(c.mul(s.L)).add(v.mul(s.y)).add(d.mul(s.z)),actual=dot(physical,s.x).add(offset);
      assert(old.eq(actual.mul(s.W)),"actual affine score");
      const newN=a.add(b.mul(s.t)).add(c.mul(s.t.pow(2))).add(v.mul(s.y)).add(d.mul(base.mul(s.h)));
      assert(newN.sign()===actual.sign()&&actual.pow(2).cmp(gamma.pow(2).mul(nn))>=0,"true literal sign and margin");
      if(actual.sign()>0)mask|=1<<i;physChecks++;
    }
    mm.push(mask);if(mask!==0&&mask!==ff)nontrivial++;
 }
 const m0=[...new Set(mm)],Q=P.map(s=>({t:s.T,h:s.h})),ls=[-E,-1,0,1,E];let checks=0,pairs=0;
 let masksS=[ff];for(let i=0;i<8;i++)masksS.push(rnd()&ff);
 for(let i=0;i<ls.length;i++)for(let j=i;j<ls.length;j++){let r=testStock(Q,m0,[ls[i],ls[j]],masksS);checks+=r.exactChecks;pairs+=r.edgeTotal}
 return {exp,E,labels:P.length,candidateQueries:accepted,nontrivial,distinctTraces:m0.length,physChecks,exactPairChecks:checks,edgeTotal:pairs};
}
// A critical-level cubic f=t^3-3t has min at t=1 and max at -1.
// Strict thresholds -2,2 handle disappearance and separated/merged rays robustly.
const critically=[];
for(let z of [-3,-2,-1,1,2,3]){
 const keys=[-4,-3,-2,-1,0,1,2,3,4].filter(t=>t*t*t-3*t<z);critically.push({z,hitKeys:keys});
}
const result={comb:{labels:N,candidates:polys.length,distinctTraces:masks.length,combResults,criticalLevels:critically},sampling:halfRecovery(),physical:[physicalBank(16,4),physicalBank(22,16)]};
console.log(JSON.stringify(result,null,2));
