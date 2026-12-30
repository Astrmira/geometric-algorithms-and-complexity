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


const R={familyBanks:0,oneInclusionSamples:0,splitIdentities:0,packingExpectation:0,hypergeomChecks:0,clipBoundChecks:0,actualSpaces:0,actualSites:0,actualGram:0,actualGraph:0,actualBin:0,actualDistinct:0,actualBallTraces:0,actualBallSigns:0,actualPower:0,physicalBanks:[]};
const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n},subsets=(n,m)=>range(1<<n).filter(x=>pc(x)===m);
function proj(fam,S){let M=new Map;for(let F of fam){let h=F&S;M.set(h,1+(M.get(h)||0))}return M;}
function vc(fam,n){let v=0;for(let S=0;S<(1<<n);S++)if(pc(S)>v&&proj(fam,S).size===2**pc(S))v=pc(S);return v;}
function choose(n,k){if(k<0||k>n)return 0n;k=Math.min(k,n-k);let a=1n;for(let i=1;i<=k;i++)a=a*B(n-i+1)/B(i);return a}
function famControl(fam,n){
 fam=[...new Set(fam)];let F=fam.length,d=Math.max(1,vc(fam,n)),kap=n;for(let i=0;i<F;i++)for(let j=0;j<i;j++)kap=Math.min(kap,pc(fam[i]^fam[j]));A(F>=2&&kap>=1,'distinct family');
 for(let m=2;m<=n;m++){
  let fullSamples=subsets(n,m),smalls=subsets(n,m-1),totalWeight=0n,smallProj=0n,smallWeight=0n;
  for(let S of fullSamples){
   let P=proj(fam,S),w=0;for(let [f,c] of P)for(let i=0;i<n;i++)if((S>>i&1)&&!(f>>i&1)){let other=P.get(f|(1<<i));if(other)w+=Math.min(c,other);}
   A(w<=d*F,'weighted one-inclusion');totalWeight+=B(w);R.oneInclusionSamples++;
  }
  for(let S of smalls){
   let clusters=new Map;for(let f of fam){let k=f&S;if(!clusters.has(k))clusters.set(k,[]);clusters.get(k).push(f);}
   smallProj+=B(clusters.size);
   for(let a of clusters.values()){
    let pairSum=0,productSum=0,minSum=0;for(let i=0;i<a.length;i++)for(let j=0;j<i;j++)pairSum+=pc(a[i]^a[j]);
    for(let x=0;x<n;x++)if(!(S>>x&1)){let c=a.filter(s=>s>>x&1).length;productSum+=c*(a.length-c);minSum+=Math.min(c,a.length-c);}
    A(productSum===pairSum&&pairSum>=kap*a.length*(a.length-1)/2&&2*minSum>=kap*(a.length-1),'exact cluster split bound');smallWeight+=B(minSum);R.splitIdentities++;
   }
  }
  A(q(totalWeight,B(fullSamples.length*m)).eq(q(smallWeight,B(smalls.length*(n-m+1)))),'sample order equivalence');
  let left=q(smallProj,B(smalls.length)),right=q(F).mul(q(1).sub(q(2*d*(n-m+1),m*kap)));
  A(left.cmp(right)>=0,'exact expected projected family packing inequality');R.packingExpectation++;
 }
 R.familyBanks++;
}
for(let n of [6,8,10,12])for(let k of [2,Math.floor(n/2),n-1])famControl(range(n-k+1).map(i=>((1<<k)-1)<<i),n);
for(let [a,b] of [[2,3],[3,3]]){let fam=[];for(let x1=0;x1<a;x1++)for(let x2=x1;x2<a;x2++)for(let y1=0;y1<b;y1++)for(let y2=y1;y2<b;y2++){let h=0;for(let x=x1;x<=x2;x++)for(let y=y1;y<=y2;y++)h|=1<<(x*b+y);fam.push(h)}famControl(fam,a*b);}
for(let n of [12,25,64,119,257])for(let ni of [1,Math.floor(n/3),Math.floor(2*n/3),n])for(let h of [1,Math.floor(n/5),Math.floor(n/2),n])for(let M of [1,2,5,11,23]){
 let den=choose(n-1,h-1),tail=0n,sum=0n,moment=0n;
 for(let j=0;j<=Math.min(ni-1,h-1);j++){let count=choose(ni-1,j)*choose(n-ni,h-1-j);sum+=count;moment+=B(j+1)*count;if(j+1>M)tail+=count;}
 A(sum===den&&q(moment,den).eq(q(1).add(q((h-1)*(ni-1),n-1))),'exact conditional occupancy');
 A(q(tail,den).cmp(q(moment,den*B(M)))<=0,'conditional Markov clipping');
 let unconditional=q(tail,den).mul(q(h,n)),direct=q(tail,choose(n,h));A(unconditional.eq(direct),'label-inclusion normalization');R.hypergeomChecks+=3;
}
let aa=16;
for(let n of [64,127,257,1024,10001])for(let K of [20,40,63,127,500])if(K<=n)for(let ni of [1,Math.floor(n/3),n]){
 let m=Math.ceil(aa*n/K);if(m>n)continue;let P=max(q(1),q(ni,K)),Me=q(32*aa).mul(q(1).add(P.mul(2*(aa+1))));let M=(Me.a+Me.b-1n)/Me.b;
 let mean=q(1).add(q((m-2)*(ni-1),n-1));
 A(mean.cmp(q(1).add(P.mul(2*(aa+1))))<=0,'conditional occupancy bound');
 let expected=q(Math.min(2*K-1,n)).mul(q(m-1,n)).mul(mean).div(M);A(expected.cmp(q(1,16))<=0,'uniform lost-hit expectation');R.clipBoundChecks++;
}
// Physical controls: arbitrary-size near-duplicate clouds modulo tested finite sizes.
for(let [bits,sbits,n,rep] of [[12,22,5,6],[15,30,6,8]]){
 let t0=dyad(bits),e=t0.pow(4),width=t0.pow(2).mul(32),step=width.mul(2),s=dyad(sbits),W=[V0,Ds[0],add(Ds[1],scale(J1,s)),add(Ds[2],scale(Jx,s))],WI=W.map(x=>raw(x,common(x))),G=WI.map(x=>WI.map(y=>dotI(x,y))),detG=det(G),rho=s.pow(2).mul(e).mul(16),c0=s.pow(2).div(16),eta=step.pow(4).div(4),gamma=c0.mul(eta).div(16),X=[],tt=[],counts=[];
 A(rank(W)===4&&W.every(x=>sr(x).eq(0)),'actual moving W');R.actualSpaces++;
 for(let i=0;i<n;i++){
  let t=step.mul(i+1).add(width.div(4)),m=rep+(i%3);tt.push(t);counts.push(m);
  for(let j=0;j<m;j++){
   let zt=t.add(step.pow(6).mul(q(j+1,m+1))),z=v(zt,zt.pow(2),zt.pow(3)),x=sx(scale(z,s)),E=x[3].sub(1).add(s.mul(x[1]).div(2)),actualT=x[0].div(s),actualQ=x[1].div(s),XX=v(1,...x),Pden=common(XX),ui=raw(XX,Pden),VV=outI(ui,ui),vv=WI.map(M=>dotI(M,VV)),aug=G.map((r,h)=>[...r,vv[h]]);aug.push([...vv,dotI(VV,VV)]);let del2=q(det(aug),detG*Pden**4n);
   A(norm(x).eq(1)&&del2.cmp(0)>=0&&del2.cmp(rho.pow(2))<=0,'individual true Gram layer');R.actualSites++;R.actualGram++;
   A(actualQ.sub(actualT.pow(2)).abs().cmp(e)<=0&&E.abs().cmp(rho)<=0,'actual projected noisy curvature and radial residual');R.actualGraph+=2;
   A(actualT.cmp(step.mul(i+1))>0&&actualT.cmp(step.mul(i+1).add(width))<0,'actual bin occupancy');R.actualBin++;
   if(X.length){A(actualT.cmp(X.at(-1).t)>0,'strictly distinct physical labels');R.actualDistinct++;}
   X.push({x,i,t:actualT});
  }
 }
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let a=tt[i],b=tt[j],n1=c0.mul(a).mul(b).mul(a.add(b)).mul(2).div(s),n2=c0.mul(q(1).sub(a.pow(2).add(a.mul(b).mul(4)).add(b.pow(2)))).div(s),n3=c0.mul(a.add(b)).mul(2).div(s),plus=q(1,4),minus=c0.mul(eta.sub(a.pow(2).mul(b.pow(2)))),n4=plus.add(minus).div(2),k=plus.sub(minus).div(2),normal=v(n1,n2,n3,n4);
  A(norm(normal).cmp(1)<=0&&n4.add(k).cmp(0)>0,'literal bounded ball normal');let center=scale(normal.slice(0,3),q(2).div(n4.add(k))),rad2=norm(normal.slice(0,3)).mul(q(4).div(n4.add(k).pow(2))).add(n4.sub(k).mul(q(4).div(n4.add(k))));
  // sx maps u to (u*h,2h-1), h=1/(1+||u||²/4); hence u=x_t/h. Positive n4+k gives bounded ball.
  let count=0;
  for(let p of X){let score=dot(normal,p.x).sub(k),hit=p.i===i||p.i===j;
   A(score.abs().cmp(gamma)>=0&&(score.cmp(0)>0)===hit,'true physical label-by-label cloud pair trace');R.actualBallSigns++;if(hit)count++;
   let h=p.x[3].add(1).div(2),uu=scale(p.x.slice(0,3),q(1).div(h)),power=rad2.sub(norm(sub(uu,center)));
   A(power.mul(n4.add(k)).mul(h).div(4).eq(score)&&(power.cmp(0)>0)===hit,'actual Euclidean bounded ball power');R.actualPower++;
  }
  A(count===counts[i]+counts[j]&&count>=2*rep,'physical heavy threshold trace');
  R.actualBallTraces++;
 }
 let k=rep*2,PK=max(q(1),q(Math.max(...counts),k));A(PK.eq(1),'threshold-local population ratio');
 R.physicalBanks.push({bits,sbits,n,rep,L:X.length,populations:counts,threshold:k,PK:PK.str(),gamma:gamma.str(),rho:rho.str()});
}
if(typeof console!=="undefined")console.log(JSON.stringify(R,null,2));else text(JSON.stringify(R,null,2));
