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

const J1=lift(U[0]),J2=lift(U[1]),J3=lift(U[2]),Jx=add(out(U[0],U[1]),out(U[1],U[0])),ZZ=Array(25).fill(q(0));
const kinds=[{name:"regular",L:[J1,J2,J3],m:1},{name:"quadratic",L:[ZZ,J2,J3],m:2},{name:"cubic",L:[ZZ,J1,J3],m:3},{name:"quartic",L:[ZZ,J1,Jx],m:4},{name:"rankone-horn",L:[ZZ,ZZ,J1],m:3}];
function common(a){return a.reduce((D,z)=>D/fastgcd(D,z.b)*z.b,1n)}
function raw(a,D){return a.map(z=>{A(D%z.b===0n,'common denominator');return z.a*(D/z.b)})}
function det(M){let a=M.map(r=>r.slice()),n=a.length,s=1n,d=1n;if(!n)return 1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&a[i][k]===0n)i++;if(i===n)return 0n;if(i!==k){[a[k],a[i]]=[a[i],a[k]];s=-s}let p=a[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let z=a[i][j]*p-a[i][k]*a[k][j];A(z%d===0n,'exact Bareiss');a[i][j]=z/d}a[i][k]=0n}d=p}return s*a[n-1][n-1]}
const outI=(a,b)=>a.flatMap(x=>b.map(y=>x*y)),dotI=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),T=v3=>v(0,...v3,0);

const pairs=[[1,1],[1,2],[1,3],[2,2],[2,3],[3,3]],u4=i=>v(...range(4).map(j=>j===i?1:0)),z4=v(0,0,0,0),z24=Array(24).fill(q(0));
const idx=(i,j)=>pairs.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j)),at=(m,i,j)=>i===0?u4(j):j===0?u4(i):m.slice(4*idx(i,j),4*idx(i,j)+4),mul=(m,a,b)=>range(4).reduce((z,i)=>range(4).reduce((y,j)=>add(y,scale(at(m,i,j),a[i].mul(b[j]))),z),z4);
const put=(m,i,j,a)=>{let n=m.slice();n.splice(4*idx(i,j),4,...a);return n},sup=a=>a.reduce((m,x)=>max(m,x.abs()),q(0)),assoc=(m,i,j,k)=>sub(mul(m,at(m,i,j),u4(k)),mul(m,u4(i),at(m,j,k))),defect=m=>sup(range(4).flatMap(i=>range(4).flatMap(j=>range(4).flatMap(k=>assoc(m,i,j,k)))));
const checkAssoc=m=>A(defect(m).eq(0),'exact full associative table'),prod=(m,a,b,c)=>mul(m,mul(m,a,b),c);
function solve4(cols,b){let a=range(4).map(i=>[...cols.map(c=>c[i]),b[i]]);for(let c=0;c<4;c++){let k=c;while(k<4&&a[k][c].eq(0))k++;A(k<4,'invertible basis');[a[c],a[k]]=[a[k],a[c]];a[c]=scale(a[c],q(1).div(a[c][c]));for(let j=0;j<4;j++)if(j!==c)a[j]=sub(a[j],scale(a[c],a[j][c]));}return a.map(r=>r[4])}
function tableIn(m,cols){return pairs.flatMap(([i,j])=>solve4(cols,mul(m,cols[i],cols[j])))}
function hornTable(P,Q,R){
 let S=add(add(scale(u4(1),P[0]),scale(u4(3),P[1])),add(scale(P,P[2]),scale(R,P[3])));
 let Z2=add(add(scale(u4(1),R[0]),scale(u4(3),R[1])),add(scale(P,R[2]),scale(R,R[3])));
 // order 11,12,13,22,23,33
 return [u4(3),P,R,Q,S,Z2].flat();
}
function hornRepair(m){let P=at(m,1,2).slice(),Q=at(m,2,2).slice(),R=at(m,1,3).slice(),AA=Q[2].sub(P[1]).sub(P[3].mul(P[2])),BB=Q[3].sub(P[3].pow(2));
 P[0]=BB.mul(R[2]).sub(P[1].mul(P[2])).sub(P[3].mul(P[2].pow(2)));
 Q[1]=P[3].mul(P[1]).sub(AA.mul(P[3])).sub(BB.mul(R[3])).add(P[2].mul(Q[3]));
 Q[0]=P[3].mul(P[0]).sub(AA.mul(P[1])).sub(BB.mul(R[1])).add(P[2].mul(Q[1]));
 R[0]=P[2].pow(3).sub(R[3].mul(P[2].pow(2))).add(R[2].mul(P[1].add(P[2].mul(P[3]).mul(2)).sub(Q[2]))).sub(R[1].mul(P[2]));
 return hornTable(P,Q,R);
}
function monoRepair(m){let c=at(m,1,3),pow=[u4(0),u4(1),u4(2),u4(3),c];for(let j=5;j<=6;j++)pow.push(range(4).reduce((z,k)=>add(z,scale(pow[j-4+k],c[k])),z4));return pairs.flatMap(([i,j])=>pow[i+j])}
const R0={banks:[],hornRepairs:0,monogenicRepairs:0,assocIdentities:0,normalizedForms:0,repairBounds:0,squarezeroObstructions:0,actualSpaces:0,actualSphere:0,actualGram:0,graphResiduals:0,approxCharacterAssoc:0};
let seed=931;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)%15-7},noise=(s,n)=>range(n).map(()=>s.mul(q(rnd(),16)));
for(let h of [-2,0,1,3])for(let bits of [5,12,32,80]){
 let tau=dyad(bits),n=16,maxratio=q(0);
 for(let i=0;i<n;i++){
 let P=noise(tau,4),Q=add(v(0,0,0,h),noise(tau,4)),RR=noise(tau,4),m=hornTable(P,Q,RR);
 m=put(put(m,2,3,add(at(m,2,3),noise(tau,4))),3,3,add(at(m,3,3),noise(tau,4)));
 let d=defect(m),re=hornRepair(m);checkAssoc(re);R0.hornRepairs++;R0.assocIdentities+=64;A(sup(sub(re,m)).cmp(d.mul(1000))<=0,'linear horn repair');R0.repairBounds++;if(d.cmp(0)>0)maxratio=max(maxratio,sup(sub(re,m)).div(d));
 let pp=at(re,1,2),T1=sub(u4(1),scale(u4(0),pp[2])),U1=sub(sub(u4(2),scale(u4(1),pp[3])),scale(u4(0),pp[1].add(pp[2].mul(pp[3])))),Z1=mul(re,T1,T1),shifted=tableIn(re,[u4(0),T1,U1,Z1]);checkAssoc(shifted);R0.assocIdentities+=64;
 let p=at(shifted,1,2),q0=at(shifted,2,2),r=at(shifted,1,3);A(p.slice(1).every(x=>x.eq(0))&&p[0].eq(q0[3].mul(r[2]))&&q0[1].eq(q0[3].mul(r[3]).neg())&&q0[0].eq(q0[3].mul(r[1]).neg())&&r[0].eq(r[2].mul(q0[2]).neg()),'exact five-parameter canonical horn');R0.normalizedForms++;
 let t4=mul(shifted,u4(3),u4(3)),formula=v(q0[3].mul(r[2].pow(2)),r[2].mul(q0[2]).neg(),q(0),r[1]);formula=add(formula,scale(r,r[3]));A(vecEq(t4,formula),'exact quartic polynomial relation');R0.normalizedForms++;
 }
 R0.banks.push({type:"horn-repair",h,bits,n,maxRatio:maxratio.str()});
}
for(let bits of [5,20,60,120]){
 let tau=dyad(bits),maxratio=q(0);
 for(let i=0;i<20;i++){
 let m=[u4(2),u4(3),noise(tau,4),noise(tau,4),noise(tau,4),noise(tau,4)].flat(),d=defect(m),re=monoRepair(m);checkAssoc(re);R0.monogenicRepairs++;R0.assocIdentities+=64;A(sup(sub(re,m)).cmp(d.mul(1000))<=0,'linear monogenic repair');R0.repairBounds++;if(d.cmp(0)>0)maxratio=max(maxratio,sup(sub(re,m)).div(d));
 }
 R0.banks.push({type:"monogenic-repair",bits,n:20,maxRatio:maxratio.str()});
}
for(let bits of [6,20,60,120]){
 let tau=dyad(bits),m=put(put(z24,1,2,scale(u4(1),tau)),1,3,scale(u4(2),tau));A(assoc(m,1,2,3)[2].eq(tau.pow(2)),'literal middle-coordinate obstruction');
 for(let i=0;i<24;i++){
 let m2=m.map((x,j)=>x.add(j%4===0?q(rnd(),8):tau.mul(q(rnd(),1024))));A(assoc(m2,1,2,3)[2].cmp(tau.pow(2).div(2))>0,'arbitrary constants cannot remove middle coefficient under small B shift');R0.squarezeroObstructions++;
 }
 R0.banks.push({type:"nonrepair",bits,n:24});
}
function tangentLift(m,k){let M=Array(25).fill(q(0)),trace=q(0);for(let i=1;i<=3;i++)for(let j=i;j<=3;j++){let c=at(m,i,j)[k];M[i*5+j]=M[j*5+i]=c;if(i===j)trace=trace.add(c)}M[24]=trace.neg();return M}
for(let bits of [5,20,60]){
 let s=dyad(bits),m0=put(put(z24,1,2,u4(1)),1,3,u4(2)),mh=hornRepair(hornTable(noise(s,4),noise(s,4),noise(s,4)));
 for(let m of [m0,mh]){
 let W=[add(V0,scale(tangentLift(m,0),s.pow(2))),...Ds.map((D,i)=>add(D,scale(tangentLift(m,i+1),s)))];A(rank(W)===4&&W.every(M=>sr(M).eq(0))&&W.every((M,i)=>[0,1,2,3].every(j=>M[j].eq(i===j?1:0))),'actual W graph first-row exact');R0.actualSpaces++;
 let WI=W.map(x=>raw(x,common(x))),G=WI.map(x=>WI.map(y=>dotI(x,y))),detG=det(G);
 for(let z of [v(0,0,0),v(q(1,3),q(1,5),q(1,7)),v(q(-1,4),q(1,8),q(-1,16))]){
 let x=sx(scale(z,s)),y=scale(x.slice(0,3),q(1).div(s)),X=v(1,...x),chi=v(1,...y),E=common(X),ui=raw(X,E),VV=outI(ui,ui),vv=WI.map(M=>dotI(M,VV)),aug=G.map((row,i)=>[...row,vv[i]]);aug.push([...vv,dotI(VV,VV)]);let delta2=q(det(aug),detG*E**4n);
 A(norm(x).eq(1)&&delta2.cmp(0)>=0,'true physical residual');R0.actualSphere++;R0.actualGram++;
 for(let [i,j] of pairs){let f=s.pow(2).mul(y[i-1].mul(y[j-1]).sub(dot(chi,at(m,i,j))));A(f.pow(2).cmp(delta2.mul(64))<=0,'actual quadratic graph residual bounded by true Gram');R0.graphResiduals++}
 for(let i=1;i<=3;i++)for(let j=1;j<=3;j++)for(let k=1;k<=3;k++){let f=s.pow(2).mul(dot(chi,assoc(m,i,j,k)));A(f.pow(2).cmp(delta2.mul(4096))<=0,'actual approx-character associator bound');R0.approxCharacterAssoc++}
 }
 }
}
if(typeof console!=="undefined")console.log(JSON.stringify(R0,null,2));else text(JSON.stringify(R0,null,2));