"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const A=assert,range=n=>Array.from({length:n},(_,i)=>i),d2=(a,b)=>norm(sub(a,b));let seed=81,rnd=k=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)%k};
let R={banks:[],actualPoints:0,actualRepresentativeTests:0,actualMissedQueries:0,interiorQueries:0,exteriorQueries:0,halfspaceQueries:0,relevantHitCells:0,assignedCubeChecks:0,columnDescriptions:0,thinCubeChecks:0,interiorLongitudinal:0,exteriorLongitudinal:0,halfspaceDirection:0,inversionSphereSigns:0,inversionExteriorSigns:0,inversionPlaneSigns:0,inversionPowerIdentities:0};
const H=16;
function cells(d,m){let a=[[]];for(let j=0;j<d;j++)a=a.flatMap(x=>range(m).map(i=>[...x,i]));return a;}
function sum2(a,b){return a.reduce((s,x,i)=>s+(x-b[i])**2,0)}
function bank(d,h,kind){
 let m=2**h,full=cells(d,m),C=[];
 for(let k of full){
  let use=kind==="full"||kind==="sparse"&&rnd(9)===0||kind==="shell"&&Math.abs(Math.sqrt(k.reduce((s,x)=>s+(x+.5-m/2)**2,0))-m*.36)<1.2;
  if(!use)continue;let rep=k.map(x=>H*x+8),marks=[rep,k.map(x=>H*x+(rnd(2)?1:15)),k.map(x=>H*x+(rnd(2)?1:15))];
  C.push({k,rep,marks});R.actualPoints+=marks.length;
 }
 let U=new Map;
 function take(test,type,level,center,b,r2){
  A(C.every(cell=>!test(cell.rep)),'all initial reps detect no actual hits');R.actualRepresentativeTests+=C.length;R.actualMissedQueries++;
  if(type==="in")R.interiorQueries++;else if(type==="out")R.exteriorQueries++;else R.halfspaceQueries++;
  let hitCount=0,cubes=new Set,L=2**level;
  for(let cell of C){let x=cell.marks.find(test);if(!x)continue;hitCount++;R.relevantHitCells++;
   let Q=cell.k.map(k=>Math.floor(k/L)),key=level+":"+Q.join(",");cubes.add(key);if(!U.has(key))U.set(key,{L,cells:new Map});let map=U.get(key).cells,cellKey=cell.k.join(",");
   if(map.has(cellKey))continue;
   if(level===0){map.set(cellKey,"0");continue}
   let axis=0,signed=1,M;
   if(type==="half"){for(let i=1;i<d;i++)if(Math.abs(b[i])>Math.abs(b[axis]))axis=i;signed=b[axis]>0?1:-1;A(b[axis]!==0,'actual halfspace coefficient');R.halfspaceDirection++}
   else {for(let i=1;i<d;i++)if(Math.abs(center[i]-x[i])>Math.abs(center[axis]-x[axis]))axis=i;M=Math.abs(center[axis]-x[axis]);
    if(type==="in"){signed=center[axis]>x[axis]?1:-1;A(M>=L*H,'actual interior maximum displacement');R.interiorLongitudinal++}
    else {signed=x[axis]>center[axis]?1:-1;A(M>2*L*H,'actual exterior maximum displacement');R.exteriorLongitudinal++}
   }
   let code=type+":"+axis+":"+signed+":"+cell.k.filter((_,i)=>i!==axis).join(",")+":"+(cell.k[axis]%(4*d+1));map.set(cellKey,code);
  }
  if(level<h){A(cubes.size<=(8*d+4)**d,'actual bounded radius-level hit cube count');R.assignedCubeChecks++;}
 }
 for(let qid=0;qid<75;qid++){
  let center=Array.from({length:d},()=>rnd((2*m+1)*H)-Math.floor(m*H/2));if(qid%7===0)center=Array(d).fill(m*H/2);
  let vals=C.map(cell=>sum2(cell.rep,center)),min=Math.min(...vals),max=Math.max(...vals);
  for(let [type,r2,closed] of [["in",min,false],["in",min-1,true],["out",max,false],["out",max+1,true]])if(r2>0){
   let level=0;while(level<h&&r2>16*d*(2**level*H)**2)level++;
   let test=p=>{let s=sum2(p,center);return type==="in"?(closed?s<=r2:s<r2):(closed?s>=r2:s>r2);};
   take(test,type,level,center,null,r2);
  }
  let b=Array.from({length:d},()=>rnd(15)-7);if(b.every(x=>x===0))b[0]=1;let valsH=C.map(cell=>cell.rep.reduce((s,x,i)=>s+x*b[i],0)),u=Math.max(...valsH);
  for(let closed of [false,true])take(p=>{let w=p.reduce((s,x,i)=>s+x*b[i],0);return closed?w>=u+1:w>u;}, "half",h,null,b,null);
 }
 for(let {L,cells:map} of U.values()){
  let codes=[...map.values()];if(L>1){A(new Set(codes).size===codes.length,'mixed signed column descriptions unique');R.columnDescriptions+=codes.length;}
  A(map.size*L<=3*2*d*(4*d+1)*L**d,'actual mixed thin-column bound');R.thinCubeChecks++;
 }
 R.banks.push({d,h,kind,occupied:C.length,levelCubes:U.size});
}
for(let [d,h,k] of [[2,3,"full"],[2,5,"sparse"],[2,5,"shell"],[3,3,"full"],[3,4,"sparse"],[3,4,"shell"]])bank(d,h,k);
for(let d of [2,3])for(let delta of [0,1,2]){
 let c=v(1,...Array(d-1).fill(0)),r2=q(1),a=v(delta===0?-2:delta===1?q(1,2):0,...Array(d-1).fill(0)),Pi=d2(c,a).sub(r2),cc=Pi.eq(0)?null:scale(sub(c,a),q(1).div(Pi)),rr=Pi.eq(0)?null:r2.div(Pi.pow(2));
 for(let i=0;i<70;i++){
  let p=v(...range(d).map(()=>q(rnd(23)-11,7)));if(d2(p,a).eq(0))continue;let z=sub(p,a),y=scale(z,q(1).div(norm(z))),orig=d2(p,c).sub(r2),eq=Pi.mul(norm(y)).sub(dot(sub(c,a),y).mul(2)).add(1);
  A(eq.eq(orig.mul(norm(y))),'actual rational inversion power identity');R.inversionPowerIdentities++;
  if(Pi.eq(0)){A(eq.cmp(0)===orig.cmp(0),'plane conversion signs');R.inversionPlaneSigns++;}
  else {let g=d2(y,cc).sub(rr);A(g.mul(Pi).eq(eq)&&g.cmp(0)*Pi.cmp(0)===orig.cmp(0),'actual interior/exterior conversion signs');if(Pi.cmp(0)>0)R.inversionSphereSigns++;else R.inversionExteriorSigns++;}
 }
}
if(typeof console!=="undefined")console.log(JSON.stringify(R,null,2));else text(JSON.stringify(R,null,2));
