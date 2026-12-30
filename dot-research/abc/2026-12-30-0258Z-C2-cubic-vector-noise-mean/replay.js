"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));

function floor(x){let z=x.a/x.b;if(x.a<0n&&x.a%x.b!==0n)z--;return z}
let sd=5312399;const rand=n=>{sd=(Math.imul(sd,1664525)+1013904223)>>>0;return (sd>>>5)%n};
function evalp(f,t){let z=q(0);for(let i=f.length-1;i>=0;i--)z=z.mul(t).add(f[i]);return z}
let banks=[],scoreSigns=0,marginChecks=0,traceQueries=0,cellGroupingChecks=0,interiorHitChecks=0,missWindowChecks=0,commonWindowChecks=0,interiorPairChecks=0,exceptionalPairChecks=0,plyChecks=0,uniquePairs=0,duplicateHits=0;
for(let LB of [4,16,64,200])for(let E of [1,3,8]){
 let gamma=dyad(LB),pitch=gamma.div(16),rho=gamma.mul(E),cells=new Map(),stock=[],keys=[-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6].map(x=>q(x,8));
 // Sparse vector cells, many ordered keys and deliberate duplicate keys within the same rounded cell.
 for(let g=0;g<5;g++){
  let bin=[g%3-1,(g*2)%3-1,Math.floor(g/3)-1].map(x=>x*E*4);
  for(let j=0;j<keys.length;j++){
   let nrep=(j+g)%5===0?2:1;
   for(let rep=0;rep<nrep;rep++){
    let err=bin.map(k=>pitch.mul(k).add(pitch.mul(q(rand(7)-3,16)))),round=err.map(e=>pitch.mul(q(floor(e.div(pitch).add(q(1,2))))));
    A(round.every((x,i)=>x.eq(pitch.mul(bin[i]))),'exact common error grid cell and preserved duplicate keys');cellGroupingChecks++;
    A(norm(sub(err,round)).cmp(gamma.pow(2).div(16))<0,'actual vector quantization error norm below margin/4');
    let row={i:stock.length,t:keys[j],e:err,eh:round,cell:g};stock.push(row);
   }
  }
 }
 let depth=4,groups=new Map();for(let a of stock){let k=a.cell+'/'+a.t.str();if(!groups.has(k))groups.set(k,[]);groups.get(k).push(a)}
 let wins=new Map(),excep=new Set();
 for(let g=0;g<5;g++){let list=[...groups.values()].filter(a=>a[0].cell===g).sort((a,b)=>a[0].t.cmp(b[0].t));for(let i=0;i<list.length;i++){
  let labels=list[i];if(labels.length>depth)continue;
  let edge=i<depth+1||i>=list.length-depth-1;
  for(let a of labels){if(edge)excep.add(a.i);else wins.set(a.i,{lo:list[i-depth-1][0].t,hi:list[i+depth+1][0].t,cell:g,list,pos:i})}
 }}
 // Exact ply over all fixed closed interval starts/ends.
 for(let {lo,hi} of wins.values())for(let s of [lo,hi]){let active=[...wins.values()].filter(a=>a.lo.cmp(s)<=0&&a.hi.cmp(s)>=0);A(active.length<=5*(2*depth+3)*depth,'actual rank-window ply with duplicate groups');plyChecks++}
 let seen=new Set(),queries=0;
 function run(f,ell,k){
  A(norm(ell).cmp(1)<=0,'vector noise coefficient norm <=1');let hit=[],scores=[];
  for(let row of stock){let value=evalp(f,row.t).add(dot(ell,row.e)).sub(k);if(value.abs().cmp(gamma)<0)return false;scores.push(value);}
  for(let row of stock){let value=scores[row.i],round=evalp(f,row.t).add(dot(ell,row.eh)).sub(k);A(value.abs().cmp(gamma)>=0&&round.cmp(0)===value.cmp(0),'actual separated cubic plus vector score signs preserved');scoreSigns++;marginChecks++;if(value.cmp(0)>0)hit.push(row);}
  queries++;traceQueries++;
  if(hit.length>depth||hit.length===0)return true;
  let low=null,high=null,H=new Set(hit.map(a=>a.i));
  for(let a of hit)if(!excep.has(a.i)){
   let w=wins.get(a.i);A(w!==undefined,'every shallow hit eligible in its duplicate key group');interiorHitChecks++;
   let left=w.list.slice(w.pos-depth-1,w.pos).find(g=>g.every(x=>!H.has(x.i))),right=w.list.slice(w.pos+1,w.pos+depth+2).find(g=>g.every(x=>!H.has(x.i)));
   A(left&&right&&left[0].t.cmp(a.t)<0&&right[0].t.cmp(a.t)>0,'actual shallow interior hit has strict miss key on both sides in same rounded cell');missWindowChecks++;
   low=low===null?w.lo:max(low,w.lo);high=high===null?w.hi:(high.cmp(w.hi)<=0?high:w.hi);
  }
  if(low!==null){A(low.cmp(high)<=0,'all interior actual hit windows contain one common cubic maximum location (interval intersection)');commonWindowChecks++;}
  for(let i=0;i<hit.length;i++)for(let j=i+1;j<hit.length;j++){
   let a=hit[i],b=hit[j],key=a.i+'/'+b.i;seen.add(key);
   if(a.t.eq(b.t)&&a.cell===b.cell)duplicateHits++;
   if(excep.has(a.i)||excep.has(b.i))exceptionalPairChecks++;else{let u=wins.get(a.i),v0=wins.get(b.i);A(u.lo.cmp(v0.hi)<=0&&v0.lo.cmp(u.hi)<=0,'actual pair of interior cubic hit groups has overlapping rank windows');interiorPairChecks++;}
  }
  return true;
 }
 // General random affine vector coefficients and cubic score; thresholds chosen from exact sorted values with full margins.
 for(let i=0;i<100;i++){
  let scale0=i%4===0?gamma:q(1),f=[0,1,2,3].map(()=>scale0.mul(q(rand(15)-7,4))),ell=v(q(rand(7)-3,8),q(rand(7)-3,8),q(rand(7)-3,8));
  let sorted=stock.map(a=>evalp(f,a.t).add(dot(ell,a.e))).sort((a,b)=>a.cmp(b));
  for(let k of [1,2,3,4,8,15]){let lo=sorted[stock.length-k-1],hi=sorted[stock.length-k];if(hi.sub(lo).cmp(gamma.mul(2))>=0)run(f,ell,lo.add(hi).div(2));}
 }
 // Explicit strict shallow interior maxima at chosen keys; all duplicate cells may yield hits, so noise direction singles out an extreme cell when possible.
 for(let j=2;j<11;j++){
  let t=keys[j],f=[t.pow(2).neg().mul(32),t.mul(64),q(-32),q(0)],ell=v(q(1,2),q(1,4),0),sorted=stock.map(a=>evalp(f,a.t).add(dot(ell,a.e))).sort((a,b)=>a.cmp(b));
  for(let k of [1,2,3,4,5,6]){let lo=sorted[stock.length-k-1],hi=sorted[stock.length-k];if(hi.sub(lo).cmp(gamma.mul(2))>=0)run(f,ell,lo.add(hi).div(2));}
 }
 A(seen.size<=stock.length*5*depth*(2*depth+3)*4,'actual observed shallow pair count bounded by M times occupied-cell ply');uniquePairs+=seen.size;banks.push({LB,E,N:stock.length,queries,uniquePairs:seen.size});
}
let quarticPairs=0,quarticPowerChecks=0;
for(let i=0;i<18;i++)for(let j=i+1;j<18;j++){for(let k=0;k<18;k++){let f=q(1,2).sub(q(k-i).pow(2).mul(q(k-j).pow(2)));A(f.abs().cmp(q(1,2))>=0&&(f.cmp(0)>0)===(k===i||k===j),'quartic degree4 exact separated shallow trace of arbitrary pair');quarticPowerChecks++;}quarticPairs++}
const X0=v(1,0,0,0,1),e1=v(0,1,0,0,0),e2=v(0,0,1,0,0),e3=v(0,0,0,1,0),N=v(0,0,0,0,1);
const outer=(a,b)=>a.flatMap(x=>b.map(y=>x.mul(y))),DV=w=>add(outer(X0,w),outer(w,X0)),V0=outer(X0,X0);
const A1=scale(e1,q(2)),A2=sub(scale(e2,q(2)),scale(N,q(2))),A3=sub(scale(e3,q(2)),scale(e1,q(2))),V1=DV(A1),V2=add(outer(A1,A1),DV(A2)),V3=add(add(outer(A1,A2),outer(A2,A1)),DV(A3));
function rank(M){M=M.map(r=>r.map(q));let row=0;for(let col=0;col<M[0].length&&row<M.length;col++){let k=row;while(k<M.length&&M[k][col].eq(0))k++;if(k===M.length)continue;[M[k],M[row]]=[M[row],M[k]];let p=M[row][col];for(let j=col;j<M[row].length;j++)M[row][j]=M[row][j].div(p);for(let i=row+1;i<M.length;i++){let a=M[i][col];if(a.eq(0))continue;for(let j=col;j<M[row].length;j++)M[i][j]=M[i][j].sub(a.mul(M[row][j]));}row++}return row}
function sr(M){return M[0].neg().add(M[6]).add(M[12]).add(M[18]).add(M[24])}
let jetRankChecks=0,jetFourthResidualChecks=0,jetCubicVectorChecks=0,jetScoreIdentityChecks=0,jetNoiseUpperChecks=0,jetBanks=[];
let W=[V0,V1,V2,V3];A(rank(W)===4&&W.every(a=>sr(a).eq(0)),'fixed actual four-dimensional cubic osculating evaluation space on sphere');jetRankChecks++;
A(rank([...W,DV(e2),DV(e3)])===6,'actual tangent kernel exactly one-dimensional');jetRankChecks++;
A(W.every(a=>a[2*5+2].eq(0)),'all cubic-jet span matrices have zero second-tangent squared diagonal');jetRankChecks++;
for(let L of [2,4,8,16,32,64,120,200,400]){
 let t=dyad(L),p=v(t,t.pow(2),t.pow(3)),D=q(1).add(norm(p)),x=v(...scale(p,q(2).div(D)),q(2).div(D).sub(1)),X=v(1,...x),cum=add(add(X0,scale(A1,t)),add(scale(A2,t.pow(2)),scale(A3,t.pow(3)))),err=sub(X,cum),V=outer(X,X),Vh=add(add(V0,scale(V1,t)),add(scale(V2,t.pow(2)),scale(V3,t.pow(3))));
 A(norm(x).eq(1)&&norm(err).cmp(t.pow(8).mul(1024))<=0,'actual sphere path within fourth-order vector error of fixed cubic Taylor polynomial');jetCubicVectorChecks++;
 A(norm(sub(V,Vh)).cmp(t.pow(8).mul(4096))<=0&&V[2*5+2].cmp(t.pow(4).mul(2))>=0,'true fixed W fourth residual upper and nonzero independent lower coordinate');jetFourthResidualChecks++;
 A(err[0].eq(0)&&err[4].abs().cmp(t.pow(4).mul(8))<=0,'homogeneous constant exact, physical vector fourth-order');jetNoiseUpperChecks++;
 for(let n of [v(1,0,0,0),v(q(1,2),q(1,3),q(1,4),q(1,5)),v(0,0,0,1)]){let v0=v(0,...n),raw=dot(v0,X),f=[dot(v0,X0),dot(v0,A1),dot(v0,A2),dot(v0,A3)];A(raw.eq(evalp(f,t).add(dot(v0,err))),'actual original affine spherical score equals cubic key score plus vector noise');jetScoreIdentityChecks++;}
 jetBanks.push({L,actualVectorFourthBound:true,fourthResidualCoordinate:V[2*5+2].str()});
}
const result={banks,scoreSigns,marginChecks,traceQueries,cellGroupingChecks,interiorHitChecks,missWindowChecks,commonWindowChecks,interiorPairChecks,exceptionalPairChecks,plyChecks,uniquePairs,duplicateHits,quarticPairs,quarticPowerChecks,jetRankChecks,jetFourthResidualChecks,jetCubicVectorChecks,jetScoreIdentityChecks,jetNoiseUpperChecks,jetBanks};if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
