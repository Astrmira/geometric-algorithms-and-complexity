"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const A=assert,range=n=>Array.from({length:n},(_,i)=>i),min=(a,b)=>a.cmp(b)<0?a:b;
const result={geometry:[],actualPowerChecks:0,normalizedDeletionChecks:0,posteriorBayesChecks:0,rankSeparatorChecks:0,packageBanks:[],packagePatchChecks:0,sampleCouplingChecks:0,packageActualTraceChecks:0};
function logq(x){return Math.log(Number(x.a))-Math.log(Number(x.b))}
function entropy(weights){return weights.reduce((s,p)=>p.eq(0)?s:s-Math.exp(logq(p))*logq(p),0)}
for(let [M,K,b,bits] of [[6,256,3,100],[9,256,4,240]]){
 let W=dyad(bits),hs=range(M).map(i=>W.mul(q(3*i,2))),colors=[];
 for(let i=0;i<K/2;i++){let t=q(i,K/2),D=q(1).add(t.pow(2)),u=v(q(1).sub(t.pow(2)).div(D),t.mul(2).div(D));colors.push(u);colors.push(scale(u,q(-1)))}
 A(new Set(colors.map(x=>x.map(y=>y.str()).join("|"))).size===K,"distinct rational center colors");
 for(let x of colors)A(norm(x).eq(1),"literal rational unit circle");
 // A rational nonzero triangle determinant has denominator at most (2(K/2)^2)^3.
 // Circle noncollinearity proves no strip of radius < 1/[100 K^6] can hold 3 centers.
 let rho=q(1,100n*BigInt(K)**6n);
 A(rho.mul(4).cmp(q(1,2n*(2n*BigInt(K/2)**2n)**3n))<0,"strip-area bound below rational triangle determinant");
 let pts=[],bags=Array.from({length:M},()=>Array.from({length:K},()=>[]));
 function insert(g,z,H,central){let id=pts.length,p=v(colors[g][0],colors[g][1],z);pts.push({p,g,H,central});
 for(let i of H)bags[i][g].push(id)}
 for(let i of range(M))for(let g of range(K))for(let j of range(b)){
   let z=hs[i].add(W.mul(q(j,100*b)));
   insert(g,z,[i],j===0);
 }
 for(let i=0;i<M-1;i++)for(let g of [4*i,4*i+1])for(let j of range(2*b)){
   let z=hs[i].add(W.mul(q(3,4))).add(W.mul(q(j,400*b)));
   insert(g,z,[i,i+1],false);
 }
 const r2=q(1).add(W.pow(2));
 for(let p of pts){let H=[];for(let i of range(M)){let d=norm(sub(p.p,v(0,0,hs[i]))).sub(r2);A(!d.eq(0),"strict physical sphere score");if(d.cmp(0)<0)H.push(i);result.actualPowerChecks++}
 A(H.join(",")===p.H.join(","),"actual full weighted bag trace")}
 let maxcost=q(0),maxover=0,minbag=Infinity,maxbag=0;
 for(let i of range(M)){
   for(let B of bags[i]){minbag=Math.min(minbag,B.length);maxbag=Math.max(maxbag,B.length)}
   for(let j of range(M))if(j!==i){
     let s=q(0),over=0;for(let g of range(K)){let ct=bags[i][g].filter(h=>pts[h].H.includes(j)).length;over+=ct;s=s.add(q(ct,bags[i][g].length))}
     s=s.div(K);A(s.cmp(q(1,100))<0,"relative bag deletion cost small despite many shared labels");if(Math.abs(i-j)===1)A(over===4*b&&over>b,"absolute overlap exceeds min bag");result.normalizedDeletionChecks++;
     maxcost=max(maxcost,s);maxover=Math.max(maxover,over);
   }
 }
 // T_I=h_i is robust to any normalized deletion of cost .01:
 // central labels have weight >=1/(K maxbag); at most .01 K maxbag can go.
 A(q(K,100).mul(maxbag).cmp(q(K,2).sub(2))<0,"central color survival depth, antipodal centerpoint");
 for(let i of range(M))for(let j=i+1;j<M;j++){
   let Aij=hs[i].add(hs[j]).div(2);
   A(Aij.cmp(hs[i])>0&&Aij.cmp(hs[j])<0,"true strict height order separator");result.rankSeparatorChecks++;
   for(let t=j+1;t<M;t++){let Ajt=hs[j].add(hs[t]).div(2);A(Ajt.cmp(Aij)>0,"strict affine sign chain at all colors");result.rankSeparatorChecks++}
 }
 // Independently verify effective density Bayes inequality on arbitrary weighted split nodes.
 let Wtot=M*(M+1)/2,mu=range(M).map(i=>q(i+1,Wtot)),split=Math.ceil(M/2),nodes=[range(split),range(M-split).map(i=>split+i)],pmu=nodes.map(vv=>vv.reduce((a,i)=>a.add(mu[i]),q(0)));
 let err=q(0),checkInfo=q(0);let counts=[];
 for(let P of pts){
   let marg=q(0),by=[q(0),q(0)];
   for(let i of P.H){let w=mu[i].div(bags[i][P.g].length);marg=marg.add(w);let z=i<split?0:1;by[z]=by[z].add(w)}
   for(let j of range(2))if(by[j].cmp(0)>0){
     let posterior=by[j].div(marg),cond=by[j].div(pmu[j]);
     A(cond.cmp(q(1,minbag))<=0,"conditional uniform-bag mixture upper");
     A(pmu[j].cmp(q(minbag).mul(marg).mul(posterior))>=0,"exact density Bayes inequality");result.posteriorBayesChecks++;
   }
   if(by[0].cmp(0)>0&&by[1].cmp(0)>0)err=err.add(by[0].mul(by[1]).mul(2).div(marg).div(K));
 }
 // Every original ball has equal k except endpoint queries; only the bag lemma geometry is tested.
 result.geometry.push({M,K,minBag:minbag,maxBag:maxbag,maxOverlap:maxover,maxBagDeletionCost:maxcost.str(),N:pts.length,heightBits:bits,exactPosteriorSideMismatch:err.str()});
}
// Package tails on an explicit 1D ball stock: ball intervals induce all contiguous traces.
// Number of fixed-size subsets with no t-consecutive zero-run, using exact integer DP.
function goodCount(k,s,t){
 let dp=Array.from({length:s+1},()=>Array(t).fill(0n));dp[0][0]=1n;
 for(let i=0;i<k;i++){let n=Array.from({length:s+1},()=>Array(t).fill(0n));for(let a=0;a<=s;a++)for(let r=0;r<t;r++)if(dp[a][r]){
   if(a<s)n[a+1][0]+=dp[a][r];if(r+1<t)n[a][r+1]+=dp[a][r]
 };dp=n}
 return dp[s].reduce((x,y)=>x+y,0n);
}
function choose(n,k){if(k<0||k>n)return 0n;let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r}
function onto(s,j){let n=0n;for(let h=0;h<=j;h++)n+=(h%2?-1n:1n)*choose(j,h)*BigInt(j-h)**BigInt(s);return n}
for(let k of [12,20,40])for(let t of [2,3,5,8].filter(x=>x<=k)){
 // Every t-interval really is a radius-(t/2-1/4) ball on the integer line, centered at its midpoint.
 let patch=new Set(range(Math.floor(k/t)).map(i=>(i+1)*t-1));
 for(let i=0;i<=k-t;i++){
   let c=q(2*i+t-1,2),r=q(2*t-1,4),H=range(k).filter(j=>q(j).sub(c).pow(2).cmp(r.pow(2))<0);
   A(H.length===t&&H[0]===i&&H[t-1]===i+t-1,"actual contiguous physical t-ball trace");result.packageActualTraceChecks++;
   A(H.some(j=>patch.has(j)),"explicit deterministic t-net");result.packagePatchChecks++;
 }
 let lambda=q(1,4),pFail=q(0);
 for(let s=0;s<=k;s++){let bad=choose(k,s)-goodCount(k,s,t);pFail=pFail.add(q(bad).mul(lambda.pow(s)).mul(q(1).sub(lambda).pow(k-s)))}
 let S=Math.floor(k/3),uniformBad=q(choose(k,S)-goodCount(k,S,t),choose(k,S)),iidBad=q(0),total=q(0);
 for(let j=0;j<=S;j++){let prob=q(choose(k,j)*onto(S,j),BigInt(k)**BigInt(S)),bad=q(choose(k,j)-goodCount(k,j,t),choose(k,j));
   total=total.add(prob);iidBad=iidBad.add(prob.mul(bad))}
 A(total.eq(1)&&uniformBad.cmp(iidBad)<=0,"exact iid vs nonreplacement augmentation coupling");result.sampleCouplingChecks++;
 result.packageBanks.push({k,t,lambda:lambda.str(),patchSize:patch.size,bernoulliMissProbability:pFail.str(),fixedWithoutReplacementMiss:uniformBad.str(),iidMissProbability:iidBad.str()});
}

// Implicit many-layer real-ball bank: each layer is the same literal axial stock recipe.
// The finite sign table is audited above; here only weighted quantile reference choices are replayed.
{
 let M=8192,W=dyad(1000),w=range(M).map(i=>1+i%7),pre=[0];for(let x of w)pre.push(pre.at(-1)+x);
 let mass=(l,r)=>pre[r]-pre[l],nodes=[[0,M,0]],stats={M,depth:0,active:0,terminal:0,selectedReferences:0,strictOrderChecks:0};
 while(nodes.length){
   let [l,r,dep]=nodes.pop(),n=mass(l,r);stats.depth=Math.max(stats.depth,dep);
   if(n<=512){stats.terminal++;continue}
   let mid=l+1;while(mid<r-1&&mass(l,mid)*2<n)mid++;
   if(mid>l+1&&Math.abs(mass(l,mid-1)*2-n)<Math.abs(mass(l,mid)*2-n))mid--;
   A(3*Math.max(mass(l,mid),mass(mid,r))<=2*n,"weighted median cuts bounded mass ratio");stats.active++;
   let target=n/20,a=mid,b=mid,c=mid,d=mid;
   while(a>l&&mass(a,mid)<target)a--;
   b=a;while(b>l&&mass(b,a)<target)b--;
   while(c<r&&mass(mid,c)<target)c++;
   d=c;while(d<r&&mass(c,d)<target)d++;
   let bands=[[b,a],[a,mid],[mid,c],[c,d]];
   A(bands.every(z=>mass(...z)>=target&&mass(...z)<=2*target),"four weighted adjacent bands");
   let refs=[];
   for(let [u,v] of bands){let good=range(v-u).map(i=>u+i).find(i=>refs.every(j=>Math.abs(i-j)>=2));A(good!==undefined,"reference choice avoids adjacent-overlap real balls");refs.push(good);stats.selectedReferences++}
   let hs=refs.map(i=>W.mul(q(3*i,2)));
   for(let j=1;j<hs.length;j++){A(hs[j].cmp(hs[j-1])>0,"strict tiny-height weighted references");stats.strictOrderChecks++}
   for(let j=0;j+2<hs.length;j++){A(hs[j].add(hs[j+1]).div(2).cmp(hs[j+1].add(hs[j+2]).div(2))<0,"actual affine difference sign chain");stats.strictOrderChecks++}
   nodes.push([l,mid,dep+1],[mid,r,dep+1])
 }
 result.weightedMedian=stats;
}
console.log(JSON.stringify(result,null,2));
