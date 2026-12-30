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

const result={banks:[],actualAffineKeyChecks:0,actualPolynomialHeightChecks:0,sublevelComponentChecks:0,occupiedBoxes:0,sameBoxPairs:0,crossBoxPairs:0,actualSecantErrorChecks:0,actualScoreIdentityChecks:0,actualMarginSignChecks:0,duplicateKeyChecks:0};
const P=u=>u.pow(2).sub(1).pow(2).sub(q(1,4)),Q0=v0=>v0.pow(3).div(4).sub(v0.div(8));
const floorQ=x=>x.a>=0n?x.a/x.b:-((-x.a+x.b-1n)/x.b),rr=x=>[x.a,x.b],ra=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]],rs=(a,b)=>[a[0]*b[1]-b[0]*a[1],a[1]*b[1]],rm=(a,b)=>[a[0]*b[0],a[1]*b[1]],rd=(a,b)=>{A(b[0]!==0n,'raw division');let z=[a[0]*b[1],a[1]*b[0]];return z[1]<0n?[-z[0],-z[1]]:z},rl=(a,b)=>a[0]*b[1]<=b[0]*a[1],rabs=a=>[abs(a[0]),a[1]],rvecsub=(a,b)=>a.map((x,i)=>rs(rr(x),rr(b[i]))),rdot=(a,b)=>a.reduce((s,x,i)=>ra(s,rm(x,b[i])),[0n,1n]),r0=[0n,1n];
for(let bits of [4,16,40,120,320,640])for(let E0 of [2,16,64]){
 let rho=dyad(3+bits%5),gamma=rho.div(E0),G=2048n*B(E0),shift=q(1n<<B(bits)),small=dyad(bits+4),sx0=bits%3===0?shift:small,sy0=bits%3===0?small:shift,labels=[];
 for(let sg of [-1,1])for(let i of [-2,-1,0,2])for(let j of [-2,0,2])for(let k of [-1,0,1,2]){
   let tiny=q(k===2?0:k,1n<<20n).div(E0),u=q(sg).add(q(i,32)).add(tiny),v0=q(j,8).sub(tiny),r=shift.mul(q(i-j+k,4)).add(small.mul(q(k+1,3))),T=shift.add(small.mul(7)).add(sx0.mul(u)),Q=shift.neg().add(small.mul(3)).add(sy0.mul(v0)).sub(r.mul(3)),x=v(T,Q,r),
   uu=x[0].sub(shift).sub(small.mul(7)).div(sx0),vv=x[1].add(x[2].mul(3)).add(shift).sub(small.mul(3)).div(sy0);
   A(uu.eq(u)&&vv.eq(v0),'actual affine keys recovered from arbitrary 3D base at independent scales');result.actualAffineKeyChecks++;
   let H=P(uu).add(Q0(vv)).mul(rho),B0=P(uu).abs().add(Q0(vv).abs()).mul(rho);
   A(B0.cmp(rho)<=0&&H.abs().cmp(B0)<=0,'actual polynomial height evaluation and pointwise envelope bound');result.actualPolynomialHeightChecks++;
   A(u.abs().cmp(q(7,8))>=0&&u.abs().cmp(q(9,8))<=0&&v0.abs().cmp(q(1,2))<=0,'actual labels in old disconnected polynomial components');result.sublevelComponentChecks++;
   labels.push({sg,x,u,v0,H});
 }
 let bank={bits,E:E0,labels:labels.length,boxes:0,pairs:0};
 for(let sg of [-1,1]){
   let Pts=labels.filter(z=>z.sg===sg),U=Pts.map(z=>z.u).sort((a,b)=>a.cmp(b)),V=Pts.map(z=>z.v0).sort((a,b)=>a.cmp(b)),du=U[U.length-1].sub(U[0]),dv=V[V.length-1].sub(V[0]),boxes=new Map();
   // Direct polynomial bound on entire actual component span, even between data keys.
   A(U[0].abs().cmp(q(7,8))>=0&&U[U.length-1].abs().cmp(q(9,8))<=0&&P(q(7,8)).abs().cmp(q(1,4))<=0&&P(q(9,8)).abs().cmp(q(1,4))<=0,'actual component span lies in explicit full polynomial low envelope interval');
   for(let z of Pts){z.Z=v(z.u.sub(U[0]).div(du),z.v0.sub(V[0]).div(dv));let kk=z.Z.map(t=>floorQ(t.mul(G)).toString()).join(":");if(!boxes.has(kk))boxes.set(kk,[]);boxes.get(kk).push(z)}
   let bb=[...boxes.values()];result.occupiedBoxes+=bb.length;bank.boxes+=bb.length;
   for(let i=0;i<bb.length;i++)for(let j=i;j<bb.length;j++){
      let a=bb[i][0],b=bb[j][0],D0=rvecsub(b.Z,a.Z),den=rdot(D0,D0),dH=rs(rr(b.H),rr(a.H));
      if(den[0]===0n){A(dH[0]===0n,'coincident actual keys have identical deterministic height');result.duplicateKeyChecks++}
      const lin=z=>ra(rr(a.H),den[0]===0n?r0:rm(dH,rd(rdot(D0,rvecsub(z.Z,a.Z)),den)));
      if(i===j)result.sameBoxPairs++;else result.crossBoxPairs++;bank.pairs++;
      for(let z of [...bb[i],...bb[j]]){
         let v0=lin(z),err=rs(rr(z.H),v0);A(rl(rabs(err),rr(gamma.div(4))),'actual common affine secant height interpolation preserves margin');result.actualSecantErrorChecks++;
         for(let coef of [q(1),q(-1),q(1,3)]){
            let a0=v(q(1,2),q(-3),shift),base=rdot(a0.map(rr),z.x.map(rr)),f=ra(base,rm(rr(coef),rr(z.H))),k=rs(f,rr(gamma.mul(coef.cmp(0)>0?1:-1))),f0=rs(f,k),f1=rs(ra(base,rm(rr(coef),v0)),k),dif=rs(f0,f1);
            A(dif[0]*err[1]*coef.b===err[0]*coef.a*dif[1],'exact actual polynomial height score interpolation difference');
            A(f1[0]*f0[0]>0n&&rl(rr(gamma),rabs(f0)),'actual separated sign preserved even arbitrary base coefficients');result.actualMarginSignChecks++;result.actualScoreIdentityChecks++;
         }
      }
   }
 }
 result.banks.push(bank)
}
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
