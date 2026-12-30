"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;
function solve(A,b){let n=b.length,A0=A.map((r,i)=>[...r,b[i]]);for(let k=0;k<n;k++){let i=k;while(i<n&&A0[i][k].eq(0))i++;assert(i<n,"nonsingular certificate");[A0[i],A0[k]]=[A0[k],A0[i]];let p=A0[k][k];for(let j=k;j<=n;j++)A0[k][j]=A0[k][j].div(p);for(let i=0;i<n;i++)if(i!==k){let r=A0[i][k];for(let j=k;j<=n;j++)A0[i][j]=A0[i][j].sub(r.mul(A0[k][j]));}}return A0.map(r=>r[n])}
const V=[q(1),q(1,8)],D=q(1,4),T=[v(0,0),V,scale(V,-1),[D,q(0)],[D.neg(),q(0)],[q(0),D],[q(0),D.neg()]];
let result={models:[],exactLiftEquations:0,positiveWeights:0,gridBanks:[],gridGadgetChecks:0};
for(let m=0;m<6;m++){
 let a=[q(1),q(1),q(-3),q(0),q(1),q(-1)][m],b=[q(2),q(-2),q(-1),q(3),q(1).add(dyad(80)),q(-1).sub(dyad(90))][m],
  f=(x,y)=>a.mul(x.pow(2)).add(b.mul(y.pow(2))).add(x.pow(3).mul(q(m+1,7))).sub(x.mul(y.pow(2)).mul(q(m+2,11))).add(y.pow(4).mul(q(m+3,13)));
 let records=[];for(let gap of [20,40,80,160,256]){if(m>=4&&gap<160)continue;let e=dyad(gap),P=T.map(z=>{let x=z[0].mul(e),y=z[1].mul(e);return [x,y,f(x,y)]}),F=P.map(p=>[q(1),p[0].div(e),p[1].div(e),p[2].div(e.pow(2)),norm(p).div(e.pow(2))]),sgn=[1,1,1,-1,-1,-1,-1],A=Array.from({length:5},(_,i)=>F.map((p,j)=>p[i].mul(sgn[j])));A.push(Array.from({length:7},(_,i)=>q(i<3?1:0)));let rhs=[q(0),q(0),q(0),q(0),q(0),q(1)],fixed=D.pow(2).div(norm(V)).div(2),col=1,b0=rhs.map((x,i)=>x.sub(A[i][col].mul(fixed))),M=A.map(r=>r.filter((_,j)=>j!==col)),W=solve(M,b0);W.splice(col,0,fixed);assert(W.every(x=>x.cmp(0)>0),"strict positive Radon weights");
 for(let i=0;i<A.length;i++){assert(dot(A[i],W).eq(rhs[i]),"exact signed lift dependence");result.exactLiftEquations++}
 let H=[0,1,2].reduce((s,i)=>add(s,scale([q(1),...P[i],norm(P[i])],W[i])),Array(5).fill(q(0))),N=[3,4,5,6].reduce((s,i)=>add(s,scale([q(1),...P[i],norm(P[i])],W[i])),Array(5).fill(q(0)));assert(H.every((x,i)=>x.eq(N[i]))&&H[0].eq(1),"physical convex hulls exact intersection");result.exactLiftEquations+=5;result.positiveWeights+=W.length;
 records.push({epsilonBits:gap,minWeight:W.reduce((a,b)=>a.cmp(b)<=0?a:b).str().slice(0,120),allPositive:true});
 }result.models.push({a:a.str(),b:b.str(),records})
}
for(let k0 of [64,128,256,512,1024]){let k=B(k0),M=1n<<B(4*k0),slope=M/(8n*k),A=M/(4n*k),seen=new Set(),count=0;
 let epsY=M/k;assert(epsY%2n===0n&&slope>0n&&slope<A);
 for(let i=k*2n/5n;i<=k*3n/5n;i+=12n)for(let j=M/5n;j<=M*3n/10n;j+=4n*epsY){let pts=[[i,j],[i+4n,j+epsY/2n],[i-4n,j-epsY/2n],[i+1n,j],[i-1n,j],[i,j+epsY],[i,j-epsY]],c=j-slope*i;assert(c>=0n&&c<M/2n,"allowed line");
  for(let d=0;d<7;d++){let [x,y]=pts[d];assert(x>=0n&&x<k&&y>=0n&&y<M);assert((y===slope*x+c)===(d<3),"line exact");let key=x+":"+y;assert(!seen.has(key),"disjoint gadgets");seen.add(key);result.gridGadgetChecks++}count++}
 result.gridBanks.push({k:k0,disjointGadgets:count,allSevenLabelsDistinct:seen.size,log10UnconditionedNoneBound:count*Math.log10(127/128)})
}
console.log(JSON.stringify(result,null,2));