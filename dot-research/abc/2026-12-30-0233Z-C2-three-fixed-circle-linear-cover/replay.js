"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));

const S=(...a)=>v(...a);const e1=v(1,0,0,0),e2=v(0,1,0,0),e3=v(0,0,1,0),e4=v(0,0,0,1);
function unit(t){let d=q(1).add(t.pow(2));return [q(1).sub(t.pow(2)).div(d),t.mul(2).div(d)]}
function proj(n,U){return U.reduce((s,u)=>add(s,scale(u,dot(n,u))),n.map(()=>q(0)))}
function r2rows(a,b){return norm(a).mul(norm(b)).sub(dot(a,b).pow(2))}
function peak(n,a,r,U,A0){let w=proj(n,U);A(norm(w).eq(A0.pow(2))&&A0.cmp(0)>0,'actual exact rational projected norm');let P=add(a,scale(w,r.div(A0)));A(norm(P).eq(1)&&dot(n,P).eq(dot(n,a).add(r.mul(A0))),'exact circle score peak on S3');return P}
function inv(y){let d=q(1).sub(y[3]);A(d.cmp(0)>0,'valid nonpole physical inverse projection');return y.slice(0,3).map(z=>z.div(d))}
function lift(x){let d=q(1).add(norm(x));return v(...scale(x,q(2).div(d)),q(1).sub(q(2).div(d)))}
function phys(n,k){let A0=k.sub(n[3]);A(A0.cmp(0)>0,'affine cap corresponds to genuine inside R3 ball');let c=scale(n.slice(0,3),q(1).div(A0)),b2=norm(c).sub(k.add(n[3]).div(A0));A(b2.cmp(0)>0,'positive actual squared radius');return {c,b2,A0}}
function physCheck(y,n,k,B){let x=inv(y);A(vecEq(lift(x),y),'exact inverse circle-lift point');let pw=d2(x,B.c).sub(B.b2);A(pw.mul(B.A0).eq(k.sub(dot(n,y)).mul(q(1).add(norm(x)))),'physical ball signed power matches S3 affine cap');return pw}
let regularBanks=[],regularContactChecks=0,regularFullRankChecks=0,regularActualPowers=0,regularLiftChecks=0,regularQueries=0;
for(let m of [4,8,16,32,64]){
 let h=q(1,m),eps=h.pow(2).div(64),rs=[q(6,5),q(6,5),q(1)],zs=[q(-3,5),q(3,5),q(0)],stock=[],centers=[],rhos=[];
 for(let i=0;i<3;i++){let D=q(1).add(rs[i].pow(2)).add(zs[i].pow(2));centers.push(v(0,0,zs[i].mul(2).div(D),q(1).sub(q(2).div(D))));rhos.push(rs[i].mul(2).div(D));A(norm(centers[i]).add(rhos[i].pow(2)).eq(1),'actual lifted physical circle center and radius');
  for(let j=0;j<=m;j++){let t=q(j,m).sub(q(1,2)),[a,b]=unit(t),p=v(rs[i].mul(a),rs[i].mul(b),zs[i]),y=lift(p);A(vecEq(y,add(centers[i],scale(v(a,b,0,0),rhos[i]))),'exact circle maps to S3 circle');stock.push({i,j,p,y})}
 }
 for(let j=0;j<=m;j++){let t=q(j,m).sub(q(1,2)),[a,b]=unit(t),n=v(a.mul(2),b.mul(2),0,1),maximum=[];
  for(let i=0;i<3;i++){let P=peak(n,centers[i],rhos[i],[e1,e2],q(2));A(dot(n,P).eq(2)&&vecEq(P,stock.find(s=>s.i===i&&s.j===j).y),'true three equal physical contact peaks');maximum.push(P);regularContactChecks++;}
  let d1=sub(maximum[1],maximum[0]),d2r=sub(maximum[2],maximum[0]);A(r2rows(d1,d2r).cmp(q(1,100))>0,'two peak-difference derivative rows separated and full rank');regularFullRankChecks++;
  let co=v(a.mul(q(2).sub(eps)),b.mul(q(2).sub(eps)),0),Ac=norm(co).sub(1),nr=v(...co,Ac.sub(1).div(2)),k=Ac.add(1).div(2),B0=phys(nr,k),H=0;
  A(vecEq(co,B0.c)&&B0.b2.eq(1),'computed physical exact unit ball from affine cap');for(let s of stock){let pw=physCheck(s.y,nr,k,B0);regularLiftChecks++;A(pw.eq(d2(s.p,co).sub(1))&&pw.cmp(0)!==0&&(pw.cmp(0)<0)===(s.j===j),'actual strict triple circle hits');regularActualPowers++;if(pw.cmp(0)<0)H++;}A(H===3,'exactly three singleton hits');regularQueries++;
 }
 regularBanks.push({m,N:stock.length,trueTriples:m+1});
}
let zeroBanks=[],zeroRankChecks=0,zeroExactIntersectionChecks=0,zeroGainChecks=0,zeroAsymmetricGapChecks=0,zeroThresholdContradictions=0,zeroTruePhysicalPowerChecks=0;
const w2=v(q(3,5),0,q(4,5),0),r2=q(3,5),a2=sub(e1,scale(w2,r2)),U2=[w2,e2],ell=v(0,0,q(3,5),q(4,5)),ellp=v(0,0,q(-4,5),q(3,5));
const w3=add(scale(e2,q(3,5)),scale(ell,q(4,5))),v3=add(scale(e1,q(3,5)),scale(ellp,q(4,5))),a3=sub(e2,scale(w3,q(3,5))),U3=[w3,v3];
A(norm(w2).eq(1)&&dot(w2,e2).eq(0)&&norm(a2).add(r2.pow(2)).eq(1)&&dot(a2,w2).eq(0)&&dot(a2,e2).eq(0),'actual second circle data');
A(norm(w3).eq(1)&&norm(v3).eq(1)&&dot(w3,v3).eq(0)&&dot(a3,w3).eq(0)&&dot(a3,v3).eq(0)&&norm(a3).add(q(3,5).pow(2)).eq(1),'actual rank2 third circle data');
A(norm(proj(e3,U2)).cmp(0)>0&&norm(proj(e4,U2)).eq(0),'actual one-rank projection restriction');zeroRankChecks++;
A(r2rows(proj(e3,U3),proj(e4,U3)).cmp(0)>0,'actual rank2 restriction');zeroRankChecks++;
A(vecEq(add(a2,scale(w2,r2)),e1)&&dot(e3,sub(e1,v(0,0,0,0))).eq(0)&&dot(e4,e1).eq(0),'zero linear form forces true intersection point on first circle');zeroExactIntersectionChecks++;
for(let L of [5,10,40,100,200]){
 let t=dyad(L),amp=q(4,5).div(q(4,5).mul(q(1).sub(t.pow(2))).div(t.mul(2)).add(q(9,25))),n=v(amp.mul(q(-3,5)),amp.mul(q(4,5)),1,0);
 let B=dot(n,w2),D=dot(n,e2),amp2=D.mul(q(1).add(t.pow(2))).div(t.mul(2));A(B.eq(D.mul(q(1).sub(t.pow(2))).div(t.mul(2)))&&norm(proj(n,U2)).eq(amp2.pow(2)),'exact positive rank1-case second projection norm');
 let p1=peak(n,v(0,0,0,0),q(1),[e1,e2],amp),p2=peak(n,a2,r2,U2,amp2),M1=dot(n,p1),M2=dot(n,p2),g1=M1.sub(dot(n,e1)),g2=M2.sub(dot(n,e1));
 A(vecEq(p1,v(q(-3,5),q(4,5),0,0))&&d2(p1,p2).cmp(1)>0&&d2(p1,e1).cmp(1)>0,'selected first peak and second near-intersection peak genuinely separated');zeroExactIntersectionChecks++;
 A(g1.eq(amp.mul(d2(p1,e1)).div(2))&&g1.eq(amp.mul(q(8,5))),'exact first-circle loss from fixed intersection point');zeroGainChecks++;
 A(g2.eq(r2.mul(amp2.sub(B)))&&g2.eq(r2.mul(D).mul(t))&&g2.cmp(amp.pow(2).mul(2))<0&&g2.cmp(0)>0,'exact nonzero quadratic second-circle gain');zeroGainChecks++;
 A(M1.sub(M2).cmp(amp)>0,'one-sided peak difference exceeds small-amplitude window budget');zeroAsymmetricGapChecks++;
 for(let h of [q(1,4),q(1,16),dyad(40)]){
  let [a,b]=unit(h),left=v(p1[0].mul(a).sub(p1[1].mul(b)),p1[0].mul(b).add(p1[1].mul(a)),0,0),right=v(p1[0].mul(a).add(p1[1].mul(b)),p1[1].mul(a).sub(p1[0].mul(b)),0,0);
  let lev=dot(n,left);A(lev.eq(dot(n,right))&&lev.cmp(M2)>0&&M1.sub(lev).cmp(amp.mul(h.pow(2)).mul(2))<=0,'no strict cap threshold can miss both neighbors and hit peak2');zeroThresholdContradictions++;
  let k=lev.add(M1).div(2),B0=phys(n,k);
  for(let [y,hit] of [[p1,true],[left,false],[right,false],[p2,false]]){let pw=physCheck(y,n,k,B0);A(pw.cmp(0)!==0&&(pw.cmp(0)<0)===hit,'actual physical ball selecting first but forced to miss even true second maximum');zeroTruePhysicalPowerChecks++}
 }
 zeroBanks.push({L,projectedSmallParameterBits:L,nonzeroGain:g2.str()});
}
let rankZeroChecks=0,rankDistinctKernelChecks=0,rankSharedKernelChecks=0,rankNoCommonCapChecks=0;
const U1=[e1,e2],U23=[e1,e3],U34=[e2,e4],Ushared=[e2,e3];
A(norm(proj(e3,U1)).eq(0)&&norm(proj(e4,U1)).eq(0),'rank zero projection equivalence for parallel planes');rankZeroChecks++;
let aParallel=scale(e3,q(3,5));A(dot(e4,aParallel).eq(0)&&dot(e3,aParallel).cmp(0)>0,'distinct parallel centers force finite two orthogonal normal directions');rankZeroChecks++;
for(let i=-20;i<=20;i++){let [a,b]=unit(q(i,10)),n0=v(0,0,a,b),A2=norm(proj(n0,U23)),A3=norm(proj(n0,U34));A(A2.add(A3).eq(1)&&(max(A2,A3)).cmp(q(1,2))>=0,'distinct rank1 kernels force one projection bounded away from zero');rankDistinctKernelChecks++}
A(norm(proj(e4,U23)).eq(0)&&norm(proj(e4,Ushared)).eq(0)&&norm(proj(e4,U1)).eq(0),'shared kernel all projections vanish');rankSharedKernelChecks++;
let ac=scale(e4,q(3,5));for(let s of [-1,1]){let n=scale(e4,q(s));A(dot(n,ac).abs().eq(q(3,5))&&!dot(n,ac).eq(0),'one distinct center level at shared kernel; no common cap for all circles');rankNoCommonCapChecks++}
let sectionBanks=[],sectionQueries=0,sectionActualPowers=0,sectionExactCircleChecks=0;
for(let m of [4,8,16,32,64]){
 let h=q(1,8*m),stock=[],rr=q(3,5),normals=[v(1,0,0),v(0,1,0),v(-1,0,0)];
 for(let i=0;i<3;i++){let P0=normals[i],Y=v(P0[1].neg(),P0[0],0),W=add(scale(P0,q(3,5)),v(0,0,q(4,5))),C=sub(P0,scale(W,rr));A(norm(C).add(rr.pow(2)).eq(1)&&dot(C,W).eq(0)&&dot(C,Y).eq(0)&&norm(W).eq(1)&&norm(Y).eq(1)&&dot(W,Y).eq(0),'actual distinct physical circle on unit sphere');
  for(let j=-m;j<=m;j++){let [a,b]=unit(h.mul(j)),p=add(C,scale(add(scale(W,a),scale(Y,b)),rr));A(norm(p).eq(1)&&p[2].eq(rr.mul(q(4,5)).mul(a.sub(1))),'actual physical circle on common sphere with isolated hemisphere contact');stock.push({i,j,p,y:lift(p)});sectionExactCircleChecks++}
 }
 for(let extra of [0,20,80,200]){let eps=h.pow(2).mul(dyad(extra)),eta=rr.mul(q(4,5)).mul(h.pow(2)).div(q(1).add(h.pow(2))),c=v(0,0,eps),b2=q(1).add(eps.pow(2)).add(eps.mul(eta).mul(2)),ac0=norm(c).sub(b2),n=v(...c,ac0.sub(1).div(2)),k=ac0.add(1).div(2),B0=phys(n,k),H=0;
  A(vecEq(c,B0.c)&&b2.eq(B0.b2),'true varying radius physical ball');
  for(let s of stock){let pw=physCheck(s.y,n,k,B0);A(pw.cmp(0)!==0&&(pw.cmp(0)<0)===(s.j===0),'real strict common-sphere circle singleton triple');sectionActualPowers++;if(pw.cmp(0)<0)H++}A(H===3,'exactly three physical hits');sectionQueries++;
 }
 sectionBanks.push({m,N:stock.length,extremeBits:200});
}
const result={regularBanks,regularContactChecks,regularFullRankChecks,regularActualPowers,regularLiftChecks,regularQueries,zeroBanks,zeroRankChecks,zeroExactIntersectionChecks,zeroGainChecks,zeroAsymmetricGapChecks,zeroThresholdContradictions,zeroTruePhysicalPowerChecks,rankZeroChecks,rankDistinctKernelChecks,rankSharedKernelChecks,rankNoCommonCapChecks,sectionBanks,sectionQueries,sectionActualPowers,sectionExactCircleChecks};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
