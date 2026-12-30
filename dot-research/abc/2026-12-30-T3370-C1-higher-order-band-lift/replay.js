"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;
const A=assert,range=n=>Array.from({length:n},(_,i)=>i),mx=a=>a.map(x=>x.abs()).reduce(max),pk=(a,b)=>a+","+b,mon=d=>{let r=[];for(let a=0;a<=d;a++)for(let b=0;b<=d-a;b++)r.push([a,b]);return r};
function pol(entries){let m=new Map();for(let [a,b,c] of entries){let k=pk(a,b);m.set(k,(m.get(k)??q(0)).add(c))}for(let [k,v]of m)if(v.eq(0))m.delete(k);return m}
function pmul(A0,B0){let rows=[];for(let [k,a]of A0)for(let [l,b]of B0){let i=k.split(",").map(Number),j=l.split(",").map(Number);rows.push([i[0]+j[0],i[1]+j[1],a.mul(b)])}return pol(rows)}
function pplus(A0,B0){let rows=[];for(let M of [A0,B0])for(let [k,c]of M){let [a,b]=k.split(",").map(Number);rows.push([a,b,c])}return pol(rows)}
function pval(P,x,y){let s=q(0);for(let [k,c]of P){let [a,b]=k.split(",").map(Number);s=s.add(c.mul(x.pow(a)).mul(y.pow(b)))}return s}
function pnorm(P){return mx([...P.values()])}
function solve(M,b){let n=b.length,W=M.map((r,i)=>[...r,b[i]]);for(let i=0;i<n;i++){let j=i;while(j<n&&W[j][i].eq(0))j++;A(j<n,"nonsingular fixed interpolation");[W[j],W[i]]=[W[i],W[j]];let z=W[i][i];for(let h=i;h<=n;h++)W[i][h]=W[i][h].div(z);for(let k=0;k<n;k++)if(k!==i){let t=W[k][i];for(let h=i;h<=n;h++)W[k][h]=W[k][h].sub(t.mul(W[i][h]))}}return W.map(r=>r[n])}

const PScale=(a,c)=>pol([...a].map(([k,v])=>[...k.split(",").map(Number),v.mul(c)])),one=pol([[0,0,q(1)]]),px=pol([[1,0,q(1)]]),py=pol([[0,1,q(1)]]);
const psub=(a,b)=>pplus(a,PScale(b,q(-1))),pconst=c=>pol([[0,0,q(c)]]),powP=(a,n)=>{let r=one;for(let i=0;i<n;i++)r=pmul(r,a);return r},pmat=(P,mo)=>mo.map(([a,b])=>P.get(pk(a,b))??q(0));
function prank(rows){let W=[],piv=[];for(let row of rows){let u=[...row];for(let i=0;i<W.length;i++)u=sub(u,scale(W[i],u[piv[i]]));let k=u.findIndex(x=>!x.eq(0));if(k>=0){W.push(scale(u,q(1).div(u[k])));piv.push(k)}}return W.length}
function polycmp(P,Q){return psub(P,Q).size===0}
function isqrt(n){A(n>=0n);if(n<2n)return n;let x=1n<<B(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function sqrtDown(r,K){let z=isqrt((r.a<<(2n*B(K)))/r.b),x=q(z,1n<<B(K));A(x.pow(2).cmp(r)<=0&&x.add(dyad(K)).pow(2).cmp(r)>0,"exact dyadic radical bracket");return x}
let radial=pplus(powP(px,2),powP(py,2));
function binom(n,m){let x=1n;for(let i=0;i<m;i++)x=x*B(n-i)/B(i+1);return x}
function harmonics(k){let re=[],im=[];for(let j=0;j<=k;j++){let x=q(binom(k,j));if(j%2===0)re.push([k-j,j,Math.floor(j/2)%2?x.neg():x]);else im.push([k-j,j,Math.floor(j/2)%2?x.neg():x])}return [pol(re),pol(im)]}
function rationalSphereWeights(n){if(n===1)return [q(1)];let a=range(n-1).map(i=>q(i+1,2*n)),S=norm(a),den=q(1).add(S);return [...a.map(x=>x.mul(2).div(den)),q(1).sub(S).div(den)]}
function lowBasis(s){
 let freqs=[];for(let k=s;k>=0;k-=2)freqs.push(k);
 let weights=rationalSphereWeights(freqs.length),res=[];
 A(norm(weights).eq(1)&&weights.every(x=>!x.eq(0)),"exact nonzero rational sphere weights");
 for(let i=0;i<freqs.length;i++){let k=freqs[i],R=powP(radial,(s-k)/2);if(k===0)res.push(PScale(R,weights[i]));else for(let P of harmonics(k))res.push(PScale(pmul(R,P),weights[i]))}
 A(res.length===s+1);
 A(polycmp(res.reduce((p,v)=>pplus(p,pmul(v,v)),pol([])),powP(radial,s)),"rational independent harmonic SOS radial identity");return res;
}
const result={jetBanks:[],jetRankChecks:0,physicalBanks:[],rationalSOSChecks:0,dimChecks:0,rotationalNormChecks:0,actualPowerChecks:0,variableMarginSigns:0,fixedRadiusSigns:0,alternatingGuardChecks:0,sqrtBrackets:0,unitScaleSigns:0,unitScaleBrackets:0};
for(let r of [2,4,6]){
 for(let a of [r,r+2]){
  const L=psub(psub(py,PScale(px,dyad(100))),pconst(dyad(140))),m=pplus(one,radial),d=a+2,V=[];
  for(let k=0;k<=r;k++){let prod=q(1);for(let j=0;j<k;j++)prod=prod.mul(-(a-j));for(let i=0;i<=k;i++)V.push(PScale(pmul(pmul(powP(px,i),powP(L,a-k)),m),prod))}
  const rank=prank(V.map(P=>pmat(P,mon(d))));
  A(rank===(r+1)*(r+2)/2,"all mixed moving multiple-line jets independent");result.jetRankChecks+=rank;
  result.jetBanks.push({guardOrder:r,multiplicity:a,jets:V.length,rank});
 }
 let s=r/2,low=lowBasis(s),other=[],top=[];
 result.rationalSOSChecks+=low.length;
 for(let k=1;k<r;k++)if(k!==s)for(let j=0;j<=k;j++)other.push(pol([[k-j,j,q(1)]]));
 for(let k=2;k<=r;k+=2)for(let P of harmonics(k))top.push(pmul(P,powP(radial,(r-k)/2)));
 let basis=[powP(radial,s),...low,...other,...top,one],mo=mon(r);A(basis.length===mo.length&&prank(basis.map(P=>pmat(P,mo)))===mo.length,"full independent polynomial basis radial+constant omitted from physical features");result.dimChecks++;
 let Lmat=mo.map((_,j)=>basis.map(P=>pmat(P,mo)[j])),D=mo.length-2; let InvCols=range(mo.length).map(j=>solve(Lmat,range(mo.length).map(i=>q(i===j?1:0)))),Inv=range(mo.length).map(i=>InvCols.map(col=>col[i]));
 for(let bits of [8,16,30]){
  let h=dyad(bits),eta=dyad((r+1)*bits+20),E2=eta.pow(2),E3=eta.pow(3),E4=eta.pow(4);
  let X=[v(-2,-2),v(-1,-1),v(0,0),v(1,1),v(2,2),v(-2,0),v(1,-1),v(2,1)],stock=X.flatMap(p=>range(r+1).map(j=>({base:p,offset:j-s,u:v(p[0],p[1].add(h.mul(j-s)))})));
  let query=[[0,1,0],[1,1,0],[1,-1,0],[2,1,-1],[3,-2,1]].map(a=>a.map(x=>q(x))),R0=null,local=0;
  for(let [a,b,c]of query){
   let ell=pplus(pplus(PScale(px,a),PScale(py,b)),pconst(c)),target=one;
   for(let j=0;j<r;j++)target=pmul(target,psub(ell,pconst(h.mul(b).mul(q(2*j-2*s+1,2)))));
   let tgt=pmat(target,mo),coef=Inv.map(row=>dot(row,tgt)),kap=coef[0];A(kap.cmp(0)>0,"positive radial top coefficient");
   let direct=basis.reduce((sum,p,i)=>pplus(sum,PScale(p,coef[i])),pol([]));A(polycmp(direct,target),"exact polynomial score basis expansion");
   coef=coef.map(x=>x.div(kap));
   let a1=coef.slice(1,1+low.length),a2=coef.slice(1+low.length,1+low.length+other.length),a3=coef.slice(1+low.length+other.length,-1),c0=coef.at(-1);
   let C1=a1.map(x=>x.mul(E2).div(-2)),C2=a2.map(x=>x.mul(eta).div(-2)),C3=a3.map(x=>x.div(-2)),R2base=norm(C3);
   if(R0===null)R0=R2base;A(R0.eq(R2base)&&R0.cmp(0)>0,"same exact rotationally invariant top-center norm");result.rotationalNormChecks++;
   let Cv=[...C1,...C2,...C3],rv=norm(Cv).sub(E4.mul(c0));A(rv.cmp(0)>0);
   let h2=q(1).add(E4.mul(c0).sub(norm([...C1,...C2])).div(R0));A(h2.cmp(0)>0);
   let tau=sqrtDown(h2,(5*r+4)*bits+200);result.sqrtBrackets++;
   let Cf=[...C1,...C2,...C3.map(x=>x.mul(tau))],unit=sqrtDown(q(1).div(R0),(5*r+4)*bits+200);result.unitScaleBrackets++;
   for(let {u,base:p,offset}of stock){
    const l=low.map(P=>pval(P,...u)),f=other.map(P=>pval(P,...u)),g=top.map(P=>pval(P,...u)),
          mapped=[...scale(l,E2),...scale(f,E3),...scale(g,E4)];
    A(mapped.length===D,"actual physical dimension");
    let val=pval(target,...u),power=norm(sub(mapped,Cv)).sub(rv),pred=E4.mul(val).div(kap).add(eta.pow(6).mul(norm(f))).add(eta.pow(8).mul(norm(g)));
    A(power.eq(pred),"actual physical high-order band ball identity");result.actualPowerChecks++;
    A(power.cmp(0)===val.cmp(0)&&val.cmp(0)!==0,"strict variable-radius high-order sign");result.variableMarginSigns++;
    let fixed=norm(sub(mapped,Cf)).sub(R0);A(fixed.cmp(0)===val.cmp(0),"rational common-radius actual score");result.fixedRadiusSigns++;A(unit.pow(2).mul(fixed.add(R0)).sub(1).cmp(0)===val.cmp(0),"actual scaled rational unit-radius sign via exact Euclidean identity");result.unitScaleSigns++;
    if(a.mul(p[0]).add(b.mul(p[1])).add(c).eq(0)){let want=(offset+s)%2===1;A((fixed.cmp(0)<0)===want,"strict alternating guard signs");result.alternatingGuardChecks++}
    local++;
   }
  }
  result.physicalBanks.push({guardOrder:r,dimension:D,guardBits:bits,baseLabels:X.length,actualLabels:stock.length,queries:query.length,strictTests:local,squaredCommonRadius:R0.str()});
 }
}
console.log(JSON.stringify(result,null,2))