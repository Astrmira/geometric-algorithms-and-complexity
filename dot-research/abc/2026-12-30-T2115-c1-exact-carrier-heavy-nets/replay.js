"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));

const out=(a,b)=>a.flatMap(x=>b.map(y=>x.mul(y))),X0=v(1,0,0,0,1),x0=v(0,0,0,1),N=v(0,0,0,0,1);
const E=Array.from({length:5},(_,i)=>v(...Array.from({length:5},(_,j)=>i===j?1:0))),U=[E[1],E[2],E[3]],V0=out(X0,X0),DV=v0=>add(out(X0,v0),out(v0,X0)),Ds=U.map(DV),jet=[V0,...Ds];
function pv(X){return sub(X,scale(X0,dot(X,X0).div(2)))}
function comp(M){return E.flatMap(a=>E.map(b=>dot(M,out(pv(a),pv(b)))))}
function proj0(M){return jet.reduce((s,a)=>add(s,scale(a,dot(M,a).div(norm(a)))),Array(25).fill(q(0)))}
function lift(v0){let J=add(out(v0,v0),DV(scale(N,q(-1,2))));return sub(J,proj0(J))}
function sx(u){let d=q(1).add(norm(u).div(4)),h=q(1).div(d);return v(...scale(u,h),h.mul(2).sub(1))}
function sr(M){return M[0].neg().add(M[6]).add(M[12]).add(M[18]).add(M[24])}
function rank(M){M=M.map(r=>r.map(q));let row=0;for(let col=0;col<M[0].length&&row<M.length;col++){let k=row;while(k<M.length&&M[k][col].eq(0))k++;if(k===M.length)continue;[M[k],M[row]]=[M[row],M[k]];let p=M[row][col];for(let j=col;j<M[row].length;j++)M[row][j]=M[row][j].div(p);for(let i=row+1;i<M.length;i++){let a=M[i][col];if(a.eq(0))continue;for(let j=col;j<M[row].length;j++)M[i][j]=M[i][j].sub(a.mul(M[row][j]));}row++}return row}

const result={banks:[],physicalCircleChecks:0,physicalLineChecks:0,actualBallHitChecks:0,actualSurfaceContainmentChecks:0,peelingRichSurfaceChecks:0,peelingNewPointChecks:0,noncontainedLeakageChecks:0,retainedCarrierChecks:0,actualSelectedBallChecks:0,residualCarrierChecks:0,stabilityMinorChecks:0,stabilityNearDistanceChecks:0,stabilityNoncircularControls:0};
const key=x=>x.map(a=>a.str()).join("|"),T0=v(1,0,0),T1=v(0,1,0),T2=v(0,0,1),eps=q(1,1000);
function build(k,kind){
 let h=Math.ceil(k/2),g=h+1,points=[],ids=new Map(),carriers=[],surfaces=[],stats={k,kind,sites:0,carriers:0,peeled:0,selected:0,maxLoss:0};
 const insert=x=>{let s=key(x);if(!ids.has(s)){ids.set(s,points.length);points.push(x)}return ids.get(s)};
 function circle(center,R,U,V,extra=[]){
   let used=new Set(extra.map(insert));for(let j=1;used.size<k;j++){
      let t=q(j,4*k+1),d=q(1).add(t.pow(2)),co=q(1).sub(t.pow(2)).div(d),si=t.mul(2).div(d);
      used.add(insert(add(center,scale(add(scale(U,co),scale(V,si)),R))))
   }
   let C={center,R2:R.pow(2),U,V,ids:[...used],ballR2:R.pow(2).add(eps)};
   for(let i of C.ids){let e=sub(points[i],center);A(norm(e).eq(C.R2)&&dot(e,cross(U,V)).eq(0),'literal rational circle membership');result.physicalCircleChecks++;A(norm(e).cmp(C.ballR2)<0,'actual designated ball contains actual carrier point');result.actualBallHitChecks++}
   carriers.push(C)
 }
 function line(center,dir){
   let used=[];for(let j=0;j<k;j++)used.push(insert(add(center,scale(dir,q(j,k)))));
   let C={center,dir,ids:used,ballR2:norm(dir).add(eps)};
   for(let i of used){let e=sub(points[i],center);A(norm(cross(e,dir)).eq(0),'literal rational line membership');result.physicalLineChecks++;A(norm(e).cmp(C.ballR2)<0,'literal designated ball actual line point');result.actualBallHitChecks++}
   carriers.push(C)
 }
 function plane(z){return {name:"plane z="+z,member:p=>p[2].eq(z),contains:C=>C.dir?C.center[2].eq(z)&&C.dir[2].eq(0):C.center[2].eq(z)&&C.U[2].eq(0)&&C.V[2].eq(0)}}
 function sphere(O,R){return {name:"sphere",member:p=>norm(sub(p,O)).eq(R.pow(2)),contains:C=>{if(C.dir)return false;let d=sub(C.center,O);return dot(d,C.U).eq(0)&&dot(d,C.V).eq(0)&&norm(d).add(C.R2).eq(R.pow(2))}}}
 if(kind==="circles"){
  for(let z of [0,1]){let a0=40*z;surfaces.push(plane(q(z)));for(let j=1;j<=g;j++){
      let p=q(j,4*g),d=q(1).sub(p.pow(2)),cc=p.mul(2).div(d),rr=q(1).add(p.pow(2)).div(d);
      circle(v(a0,cc,z),rr,T0,T1,[v(a0-1,0,z),v(a0+1,0,z)])
  }}
  let O=v(1000,0,0);surfaces.push(sphere(O,q(1)));
  for(let j=1;j<=g;j++){let p=q(j,4*g),d=q(1).add(p.pow(2)),z=p.mul(2).div(d),R=q(1).sub(p.pow(2)).div(d);circle(add(O,v(0,0,z)),R,T0,T1)}
  for(let j=0;j<6;j++){
   let x=200+3*j,y=100+j,ex=[];for(let sx0 of [-1,1])for(let z of [0,1])ex.push(v(q(x).add(q(3*sx0,8)),y,z));
   circle(v(x,y,q(1,2)),q(5,8),T0,T2,ex)
  }
  circle(v(q(5006,5),0,0),q(1),T0,T2,[v(q(5003,5),0,q(-4,5)),v(q(5003,5),0,q(4,5))]);
 }else{
  surfaces.push(plane(q(0)),plane(q(1)));
  for(let z of [0,1])for(let j=1;j<=g;j++)line(v(40*z,0,z),v(1,q(j,g+1),0));
  for(let j=0;j<7;j++)line(v(200+3*j,100+j,0),v(0,0,2));
 }
 let cur=new Set(points.map((p,i)=>i)),done=new Set(),chosen=new Set(),witness=new Map(),loss=Array(carriers.length).fill(0);
 const total=points.length;for(let surface of surfaces){
   const currentR=carriers.map((C,j)=>({C,j,list:C.ids.filter(i=>cur.has(i))}));
   let rich=currentR.filter(z=>surface.contains(z.C)&&z.list.length>=h);
   A(rich.length>h,'actual surface chosen satisfies rich carrier count');result.peelingRichSurfaceChecks++;
   let U=new Set();for(let z of rich.slice(0,Math.floor(h/4))){let N0=U.size;for(let i of z.list)U.add(i);A(U.size-N0>=h/2,'actual rich carriers add at least half their labels after intersection losses');result.peelingNewPointChecks++}
   let removed=[...cur].filter(i=>surface.member(points[i]));A(removed.length>=Math.floor(h/4)*h/2,'actual removed surface population bound');
   for(let {C,j,list} of currentR){
      let ct=list.filter(i=>surface.member(points[i])),contained=surface.contains(C);
      A(contained?ct.length===list.length:ct.length<=(kind==="circles"?2:1),'actual carrier-surface incidence leakage');result.actualSurfaceContainmentChecks++;
      if(!contained&&!done.has(j)){loss[j]+=ct.length;stats.maxLoss=Math.max(stats.maxLoss,loss[j]);result.noncontainedLeakageChecks++}
      if(contained&&!done.has(j)){A(list.length>=h,'actual first captured carrier retained enough original hits');result.retainedCarrierChecks++;let i=list[0];chosen.add(i);witness.set(j,i);done.add(j)}
   }
   for(let i of removed)cur.delete(i);stats.peeled++;
 }
 for(let j=0;j<carriers.length;j++)if(!done.has(j)){let C=carriers[j],rr=C.ids.filter(i=>cur.has(i));A(rr.length>=h,'actual never captured carrier retains at least half despite peeling');result.residualCarrierChecks++;chosen.add(rr[0]);witness.set(j,rr[0])}
 for(let [j,i] of witness){A(chosen.has(i)&&norm(sub(points[i],carriers[j].center)).cmp(carriers[j].ballR2)<0,'actual selected label hits actual original designated ball');result.actualSelectedBallChecks++}
 A(witness.size===carriers.length&&chosen.size<=4*total/k,'actual designated witnesses hit with linear count');stats.sites=total;stats.carriers=carriers.length;stats.selected=chosen.size;result.banks.push(stats)
}
for(let k of [32,64,96])for(let type of ["circles","lines"])build(k,type);
function det(M){if(!M.length)return 1n;let z=0n;for(let j=0;j<M.length;j++)z+=(j%2?-1n:1n)*M[0][j]*det(M.slice(1).map(r=>[...r.slice(0,j),...r.slice(j+1)]));return z}
function* comb(n,k,s=0,a=[]){if(!k){yield a.slice();return}for(let i=s;i<=n-k;i++){a.push(i);yield* comb(n,k-1,i+1,a);a.pop()}}
const bit=a=>abs(a).toString(2).length;
function liftI(p){let D=p.reduce((a,x)=>a*x.b*x.b,1n),z=[q(1),...p,norm(p)];return z.map(x=>{A(D%x.b===0n,'exact rational lift row clearing');return x.a*(D/x.b)})}
for(let L of [3,12,32,80])for(let type of ["circle","line"]){
 let s=dyad(L),P0=[];for(let j=0;j<10;j++){
   let t=q(j+1,16),d=q(1).add(t.pow(2)),co=q(1).sub(t.pow(2)).div(d),si=t.mul(2).div(d);P0.push(type==="circle"?v(co.add(s),si,s):v(t.add(s),t.mul(2),s));
 }
 let bits=Math.max(...P0.flatMap(p=>p.map(x=>Math.max(bit(x.a),bit(x.b))))),eta=dyad(32*bits+24),P1=P0.map(p=>add(p,v(0,0,eta)));
 for(let i=0;i<P0.length;i++){A(d2(P0[i],P1[i]).eq(eta.pow(2)),'actual tiny carrier translation at stated arithmetic threshold');result.stabilityNearDistanceChecks++}
 let rows=P0.map(liftI);for(let ids of comb(P0.length,4))for(let cols of comb(5,4)){A(det(ids.map(i=>cols.map(j=>rows[i][j])))===0n,'exact rational lifted four-by-four minor under near-carrier condition');result.stabilityMinorChecks++}
 if(type==="circle"){let P2=P0.slice(0,4);P2[3]=add(P2[3],v(0,0,s));let U=P2.map(liftI);A([...comb(5,4)].some(cols=>det(U.map(r=>cols.map(j=>r[j])))!==0n),'actual non-circular rational near-control outside sufficient threshold');result.stabilityNoncircularControls++}
}
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
