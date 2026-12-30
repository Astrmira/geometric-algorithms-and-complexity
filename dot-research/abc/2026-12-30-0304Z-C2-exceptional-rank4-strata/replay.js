"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));

const out=(a,b)=>a.flatMap(x=>b.map(y=>x.mul(y)));
function sr(M){return M[0].neg().add(M[6]).add(M[12]).add(M[18]).add(M[24])}
function rank(M){M=M.map(r=>r.map(q));let row=0;for(let col=0;col<M[0].length&&row<M.length;col++){let k=row;while(k<M.length&&M[k][col].eq(0))k++;if(k===M.length)continue;[M[k],M[row]]=[M[row],M[k]];let p=M[row][col];for(let j=col;j<M[row].length;j++)M[row][j]=M[row][j].div(p);for(let i=row+1;i<M.length;i++){let a=M[i][col];if(a.eq(0))continue;for(let j=col;j<M[row].length;j++)M[i][j]=M[i][j].sub(a.mul(M[row][j]));}row++}return row}
const E=Array.from({length:5},(_,i)=>v(...Array.from({length:5},(_,j)=>i===j?1:0))),basis=[];
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)basis.push(add(out(E[i],E[j]),out(E[j],E[i])));
for(let j=1;j<5;j++)basis.push(add(out(E[0],E[0]),out(E[j],E[j])));
A(rank(basis)===14&&basis.every(a=>sr(a).eq(0)),'exact basis of sphere symmetric restriction hyperplane');
function comp(M,X){let p=E.map(e=>sub(e,scale(X,dot(e,X).div(norm(X)))));return p.flatMap(u=>p.map(v0=>dot(M,out(u,v0))))}
function liftFrame(p){let D=q(1).add(norm(p)),x=v(...scale(p,q(2).div(D)),q(2).div(D).sub(1)),vs=[];
 for(let j=0;j<3;j++){let u=v(...Array.from({length:3},(_,i)=>i===j?1:0));vs.push(v(...sub(u,scale(p,p[j].mul(2).div(D))),p[j].mul(-2).div(D)))}
 return {x,vs};
}
let baseBanks=[],compressionRankChecks=0,jetKernelChecks=0,incidenceKernelChecks=0,rankOneProjectionChecks=0,secondJetCompatibilityChecks=0,uniquenessChecks=0,limitChecks=0,physicalPathChecks=0,physicalJetErrorChecks=0;
for(let p of [v(0,0,0),v(q(1,3),q(-2,5),q(3,7)),v(q(7,4),q(3,5),q(-2,11)),v(dyad(40),q(1,9),dyad(80))]){
 let {x,vs}=liftFrame(p),X=v(1,...x),V0=out(X,X),DV=v0=>add(out(X,v(0,...v0)),out(v(0,...v0),X));
 A(norm(x).eq(1)&&vs.every(u=>norm(u).eq(1)&&dot(x,u).eq(0))&&dot(vs[0],vs[1]).eq(0)&&dot(vs[1],vs[2]).eq(0)&&dot(vs[0],vs[2]).eq(0),'exact rational orthonormal sphere tangent frame');
 A(rank(basis.map(M=>comp(M,X)))===10,'compression onto symmetric four-space rank10 exact');compressionRankChecks++;
 let D=vs.map(DV),K0=[V0,...D];A(rank(K0)===4&&K0.every(M=>norm(comp(M,X)).eq(0)&&sr(M).eq(0)),'exact full first-jet compression kernel dimension4');jetKernelChecks++;
 let nat=u=>add(out(v(0,...u),v(0,...u)),DV(scale(x,q(-1,2))));
 let W0=[V0,nat(vs[0]),nat(vs[1]),nat(vs[2])],W1=[V0,D[0],nat(vs[0]),nat(vs[1])],W3=K0;
 for(let [k,W] of [[0,W0],[1,W1],[3,W3]]){A(rank(W)===4&&W.every(M=>sr(M).eq(0))&&rank([...W,...D])===7-k,'exact prescribed firstjet kernel dimension in sample Grassmann incidence');incidenceKernelChecks++;}
 for(let turn of [q(0),q(1,3),q(2),dyad(40)]){
   let den=q(1).add(turn.pow(2)),co=q(1).sub(turn.pow(2)).div(den),si=turn.mul(2).div(den),v0=add(scale(vs[0],co),scale(vs[1],si)),w0=add(scale(vs[0],si.neg()),scale(vs[1],co)),n0=vs[2],dv=DV(v0),dw=DV(w0),dn=DV(n0),nat2=nat(v0),pure=out(v(0,...v0),v(0,...v0));
   A(vecEq(comp(nat2,X),pure),'natural sphere quadratic jet compresses exactly tangent rank-one');rankOneProjectionChecks++;
   for(let c of [q(-3),q(0),q(2,7),q(1n<<100n),q(-(1n<<200n))]){
    let J2=add(nat2,scale(dn,c)),W=[V0,dv,dw,J2];
    A(rank(W)===4&&rank([...W,dn])===5&&W.every(M=>sr(M).eq(0)),'actual rank4 exceptional plane with exact tangent kernel2');incidenceKernelChecks++;
    A(vecEq(comp(J2,X),pure)&&W.slice(0,3).every(M=>norm(comp(M,X)).eq(0)),'exceptional actual compressed image line rank1');rankOneProjectionChecks++;
    let A0=add(scale(x,q(-1,2)),scale(n0,c)),V2=add(pure,DV(A0));A(vecEq(V2,J2)&&rank([...W,V2])===4,'correct exact sphere parabolic second jet belongs to W');secondJetCompatibilityChecks++;
    for(let c2 of [c.add(1),c.sub(9)]){A(rank([...W,add(nat2,scale(dn,c2))])===5,'any other normal acceleration does not belong to exceptional W');uniquenessChecks++}
    if(c.abs().cmp(q(1n<<64n))>0){let lift=scale(J2,q(1).div(c));A(vecEq(sub(lift,dn),scale(nat2,q(1).div(c))),'exact normalized extra lift tends to missing firstjet as c diverges');limitChecks++}
    if(turn.eq(0)){
      let t=dyad(Math.max(8,c.abs().a.toString(2).length+16)),p0=add(scale(v0,t.div(2)),scale(n0,c.mul(t.pow(2)).div(2))),D0=q(1).add(norm(p0)),xp=add(scale(x,q(1).sub(norm(p0)).div(D0)),scale(p0,q(2).div(D0))),Xp=v(1,...xp),V=out(Xp,Xp),approx=add(add(V0,scale(dv,t)),scale(J2,t.pow(2)));
      A(norm(xp).eq(1),'actual rational local sphere path for selected lift coefficient');physicalPathChecks++;
      A(norm(sub(xp,add(add(x,scale(v0,t)),scale(A0,t.pow(2))))).cmp(t.pow(6).mul(q(1).add(c.abs()).pow(4)).mul(64))<=0,'physical parabolic sphere path has expected second jet');
      A(norm(sub(V,approx)).cmp(t.pow(6).mul(q(1).add(c.abs()).pow(6)).mul(1024))<=0,'actual evaluation third-order Taylor error at extreme lift coefficient');physicalJetErrorChecks++;
    }
   }
 }
 baseBanks.push({sphereBase:x.map(a=>a.str()),testedDirections:4,testedLiftCoefficients:5});
}
const result={baseBanks,compressionRankChecks,jetKernelChecks,incidenceKernelChecks,rankOneProjectionChecks,secondJetCompatibilityChecks,uniquenessChecks,limitChecks,physicalPathChecks,physicalJetErrorChecks};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
