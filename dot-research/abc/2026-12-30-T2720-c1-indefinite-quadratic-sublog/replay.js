"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;
let result={stockBanks:0,queryChecks:0,plateauTailChecks:0,lobePairChecks:0,tailPairChecks:0,maxLobeWord:0,maxTailWord:0,strictCubicSigns:0,lowerPatchBanks:[],fiveAlternation:[]};
const word=(P,A,B,CA=A,CB=B,rev=false)=>{let ids=P.map((_,i)=>i).sort((i,j)=>P[i][0].cmp(P[j][0])||i-j);if(rev)ids.reverse();let s=[];for(let i of ids){let a=A[i]&&!CB[i],b=B[i]&&!CA[i];assert(!a||!b);if(a&&s.at(-1)!=="A")s.push("A");if(b&&s.at(-1)!=="B")s.push("B")}return s.join("")};
function test(p,E){let X=p[0].sub(E.h),Y=p[1].sub(E.t),xx=E.a.mul(X.pow(2)),yy=E.b.mul(Y.pow(2)),hit=xx.sub(yy).cmp(E.c)<0;return {X,Y,xx,yy,hit}}
for(let seed=0;seed<6;seed++){
 let P=Array.from({length:151},(_,i)=>[q(i*31-2200,37),q((i*i*(17+seed)+i*37+seed*113)%4001-2000,57)]),
 E=Array.from({length:48},(_,j)=>({a:q(1+(j*13+seed)%23,1+(j*3)%7),b:q(1+(j*7+seed*3)%19,2+(j*5)%11),c:q((j%2===0?1:-1)*(1+(j*37+seed)%700),3+(j*11)%17),h:q((j*71+seed)%401-200,29),t:q((j*j*23+seed*13)%401-200,31)}));
 let L=[],T=[];
 for(let e of E){let lobes=[[],[]],quadrants=Array.from({length:4},()=>[]),tails=Array.from({length:4},()=>[]),marks=[];for(let p of P){let z=test(p,e),a=z.X.cmp(0)>=0?0:1,b=z.Y.cmp(0)>=0?0:1,g=2*a+b;if(e.c.cmp(0)>0){for(let j=0;j<4;j++){quadrants[j].push(z.hit&&g===j);tails[j].push(z.hit&&g===j&&z.xx.cmp(e.c)>=0)}let plateau=z.hit&&z.xx.cmp(e.c)<0;assert(z.hit=== (plateau||tails.some(t=>t.at(-1))));if(plateau){assert(z.xx.cmp(e.c)<0&&z.hit)}result.plateauTailChecks++}else{lobes[0].push(z.hit&&z.Y.cmp(0)>0);lobes[1].push(z.hit&&z.Y.cmp(0)<0);marks.push(a);assert(z.hit===(lobes[0].at(-1)||lobes[1].at(-1)))}result.queryChecks++}
  if(e.c.cmp(0)>0)T.push(tails);else L.push({lobes,marks})
 }
 for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)for(let g=0;g<2;g++)for(let side=0;side<2;side++){
 let a=L[i].lobes[g],b=L[j].lobes[g],A=a.map((x,k)=>x&&L[i].marks[k]===side),B=b.map((x,k)=>x&&L[j].marks[k]===side),w=word(P,A,B,a,b,side===1);assert(w.length<=4,"lobe exclusive alternation");result.maxLobeWord=Math.max(result.maxLobeWord,w.length);result.lobePairChecks++
 }
 for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++)for(let g=0;g<4;g++){let w=word(P,T[i][g],T[j][g],T[i][g],T[j][g],g>=2);assert(w.length<=5,"tail exclusive alternation");result.maxTailWord=Math.max(result.maxTailWord,w.length);result.tailPairChecks++}
 result.stockBanks++;
}
// The five-term lower control for curved suffixes is exact.
let EA={a:q(1),b:q(1),c:q(10000),h:q(-100),t:q(0)},EB={a:q(4),b:q(1),c:q(4),h:q(0),t:q(283,20)},
 P=[[q(1,2),q(50)],[q(1000001,1000000),q(354,25)],[q(101,100),q(143,10)],[q(2),q(18)],[q(1000),q(1500)]];
let tailMask=E=>P.map(p=>{let z=test(p,E);return z.hit&&z.X.cmp(0)>0&&z.Y.cmp(0)>0&&z.xx.cmp(E.c)>=0});let A=tailMask(EA),B0=tailMask(EB);assert(word(P,A,B0)==="ABABA","actual five-term tail");result.fiveAlternation=P.map((p,i)=>({point:p.map(x=>x.str()),A:A[i],B:B0[i]}));result.maxTailWord=Math.max(result.maxTailWord,5);
// Reversed cubic patch of a fixed genuine upper hyperbola lobe.
const x0=q(3,4),y0=q(5,4),f1=q(3,5),f2=q(32,125),f3=q(-384,3125);
for(let seed=0;seed<5;seed++){let T=Array.from({length:18},(_,i)=>q(i+1,19)),Y=T.map((x,i)=>q((i*i*41+i*7+seed*13)%107-53,67)),C=Array.from({length:24},(_,j)=>Array.from({length:4},(_,k)=>q((j*j*(k+1)*13+j*17+k*23+seed*31)%47-23,29)));
 let eps=dyad(48+8*seed),u=dyad(24+4*seed);
 for(let c0 of C){let c=c0.map(x=>x.neg()),K=c[3].div(f3),lx=eps.pow(2).mul(c[1]).sub(K.mul(f1)),qx=eps.mul(c[2]).sub(K.mul(f2)),cc=eps.pow(3).mul(c[0]).sub(K.mul(y0));
  // F= x^2+1-y^2 +2u y0 (K*y+lx*(x-x0)+qx*(x-x0)^2+cc).
  let factor=u.mul(y0).mul(2),a=q(1).add(factor.mul(qx)),bx=factor.mul(lx.sub(qx.mul(x0).mul(2))),by=factor.mul(K),const0=q(1).add(factor.mul(cc.sub(lx.mul(x0)).add(qx.mul(x0.pow(2))))),cx=bx.neg().div(a.mul(2)),cy=by.div(2),beta=const0.sub(bx.pow(2).div(a.mul(4))).add(by.pow(2).div(4));
  assert(a.cmp(0)>0&&beta.cmp(0)>0,"genuine convex lobe");
  for(let i=0;i<T.length;i++){let z=eps.mul(T[i]),x=x0.add(z),yy=y0.add(f1.mul(z)).add(f2.mul(z.pow(2))).add(f3.mul(z.pow(3))).sub(u.mul(eps.pow(3)).mul(Y[i]));let F=a.mul(x.sub(cx).pow(2)).sub(yy.sub(cy).pow(2)).add(beta),target=Y[i].sub(c0.reduce((s,a,k)=>s.add(a.mul(T[i].pow(k))),q(0)));assert(!target.eq(0)&&F.cmp(0)===target.cmp(0)&&yy.cmp(cy)>0,"strict cubic upper lobe");result.strictCubicSigns++}
 }
 result.lowerPatchBanks.push({seed,rows:T.length,columns:C.length,eps:eps.str(),u:u.str()})
}
console.log(JSON.stringify(result,null,2));