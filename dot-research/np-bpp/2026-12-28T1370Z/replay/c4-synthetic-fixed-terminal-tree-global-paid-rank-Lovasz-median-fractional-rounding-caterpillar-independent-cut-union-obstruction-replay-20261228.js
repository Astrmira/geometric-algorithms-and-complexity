// Fixed terminal-tree Lovasz rank / median rounding, exact small pure algebra controls.
'use strict';
const assert=require('node:assert/strict');
const rank=vs=>{const z=[];for(let x of vs)while(x){let j=31-Math.clz32(x);if(z[j])x^=z[j];else{z[j]=x;break}}return z.filter(Boolean).length};
function tree(d){const nodes=[];function build(a,b,par=-1){let v=nodes.length;nodes.push({v,par,S:0,kids:[],leaf:-1});if(a===b){nodes[v].leaf=a;nodes[v].S=1<<a;}else{let c=b-1;nodes[v].kids=[build(a,c,v),build(c+1,b,v)];nodes[v].S=nodes[v].kids.reduce((s,k)=>s|nodes[k].S,0);}return v}build(0,d-1);return nodes}
function below(T,v,w){while(v>=0&&v!==w)v=T[v].par;return v===w}
function cutRanks(d,E,placed,paid,T,v){let S=T[v].S,M=(1<<d)-1,L=[],R=[];E.forEach((e,i)=>{if(paid.has(i))return;if(below(T,placed[i],v))L.push(...e.map(x=>x&(M^S)));else R.push(...e.map(x=>x&S))});return [rank(L),rank(R)]}
function lovaszNumer(E,mask,w){let perm=Array.from({length:E.length},(_,i)=>i).sort((i,j)=>w[j]-w[i]||i-j),vs=[],r=0,s=0;for(let i of perm){vs.push(...E[i].map(x=>x&mask));let q=rank(vs);s+=(q-r)*w[i];r=q}return s}
const controls=[];
for(let d of [7,9,12]){
 let T=tree(d),M=(1<<d)-1,E=[[M],...Array.from({length:d-1},(_,i)=>[(1<<i)|(1<<(i+1))])],p=[3,...Array(d-1).fill(1)],oldPaid=new Set(),evals=0,prefix=0,singleton=0,placed=[0,...Array.from({length:d-1},(_,i)=>T.find(v=>v.kids.length&&((v.S>>i)&3)===3).v)];
 // Use the deepest internal common ancestor, hence an internal point of the path.
 for(let i=1;i<d;i++){let a=T.find(v=>v.leaf===i-1).v,b=T.find(v=>v.leaf===i).v,v=a;while(!below(T,b,v))v=T[v].par;placed[i]=v;}
 for(let v of T)if(v.par>=0){let S=v.S,ids=E.map((g,i)=>g.some(x=>(x&S)&&(x&(M^S)))?i:-1).filter(i=>i>=0),best=Infinity,P=null,sets=new Set();
  for(let k=0;k<3**ids.length;k++){let j=k,L=[],R=[],paid=[],cost=0;for(let i of ids){let t=j%3;j=(j-t)/3;if(t===0)L.push(...E[i].map(x=>x&(M^S)));else if(t===2)R.push(...E[i].map(x=>x&S));else{paid.push(i);cost+=p[i]}}
    let score=2*(rank(L)+rank(R))+cost;evals++;if(score<best){best=score;sets.clear()}if(score===best)sets.add(paid.join(','));
  }
  assert.equal(sets.size,1);P=[...sets][0];if(P)P.split(',').map(Number).forEach(i=>oldPaid.add(i));
  let k=0;for(let x=S;x;x&=x-1)k++;
  if(k>=2&&k<=d-2){prefix++;assert.equal(best,3);assert.equal(P,''+k)}
  else {singleton++;assert.equal(best,2);assert.equal(P,'')}
  const [l,r]=cutRanks(d,E,placed,new Set([0]),T,v.v);assert(l+r<=1)
 }
 assert.equal(prefix,d-3);assert.equal(oldPaid.size,d-3);
 const lpLower=3;assert(d-3>3); // 3 z_g+(d-3)(1-z_g) lower bound, minimized only at z_g=1.
 controls.push({d,evals,prefix,singleton,independentPaidCount:oldPaid.size,independentPaidPrice:[...oldPaid].reduce((s,i)=>s+p[i],0),globalLP:lpLower,medianPaidPrice:3,globalWidth:1});
}
const frac=[];
for(const F of [{d:4,E:[[1,2],[1,4],[2,8],[4,8],[3,12],[5]],p:[5,2,1,5,1,3],z:[4,11,10,2,0,8]},
                 {d:5,E:[[1,3],[2,4],[8,16],[5,10],[11,17],[4],[6,24]],p:[2,0,4,1,3,5,2],z:[7,10,2,8,9,0,12]}]){
 const {d,E,p,z}=F,T=tree(d),D=20,M=(1<<d)-1,m=E.length,u=[],paid=new Set(),placed=[];
 for(let i=0;i<m;i++){let arr=Array(T.length).fill(0);for(let j=0;j<D-z[i];j++)arr[(i*7+j*j+3*j+2) % T.length]++;u.push(arr);
  if(2*z[i]>=D){paid.add(i);placed.push(-1);continue}let v=0;while(true){let child=T[v].kids.filter(k=>2*arr.reduce((s,a,j)=>s+(below(T,j,k)?a:0),0)>D-z[i]);assert(child.length<=1);if(!child.length)break;v=child[0]}placed.push(v)}
 let maxL=0,maxW=0,checks=0,budgetNumer=z.reduce((s,x,i)=>s+p[i]*x,0),actualPaid=[...paid].reduce((s,i)=>s+p[i],0);assert(actualPaid*D<=2*budgetNumer);
 for(let v of T)if(v.par>=0){let S=v.S,x=u.map(row=>row.reduce((s,a,j)=>s+(below(T,j,v.v)?a:0),0)),y=x.map((a,i)=>D-z[i]-a);
  for(let i=0;i<m;i++)if(!paid.has(i)){const L=below(T,placed[i],v.v);assert((L?x[i]:y[i])*4>=D);assert.equal(L,2*x[i]>D-z[i]);checks++}
  let a=lovaszNumer(E,M^S,x),b=lovaszNumer(E,S,y),[l,r]=cutRanks(d,E,placed,paid,T,v.v);assert(l*D<=4*a&&r*D<=4*b);maxL=Math.max(maxL,a+b);maxW=Math.max(maxW,l+r);checks+=2;
 }
 frac.push({d,D,paid:[...paid],actualPaid,budgetNumer,maxFractionalWidthNumer:maxL,maxRoundedWidth:maxW,checks});
}
// Exact rounding-ceiling counter of previous single-cut F.
const ceil={a:10,p:[1,8,8],exact:[9,9,1,17],ceil:[1,1,1,2]};assert(ceil.ceil[0]+ceil.ceil[1]<ceil.ceil[2]+ceil.ceil[3]);
console.log(JSON.stringify({controls,frac,ceil}));
