"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));
let skewFamilies=0,skewContactChecks=0,skewDifferentialChecks=0,skewNormalChecks=0,skewChordChecks=0;
for(let d of [q(1,3),q(2),q(17,5)]){
 for(let i=-8;i<=8;i++)for(let j=-6;j<=6;j++){
   let a=q(i,5),b=q(j,7),z=a.pow(2).sub(b.pow(2)).add(d.pow(2)).div(d.mul(2)),c=v(a,b,z),r2=b.pow(2).add(z.pow(2)),p1=v(a,0,0),p2=v(0,b,d);
   A(r2.cmp(0)>0&&d2(p1,c).eq(r2)&&d2(p2,c).eq(r2),"two true exact skew tangent contacts");skewContactChecks+=2;
   let ca=v(1,0,a.div(d)),cb=v(0,1,b.neg().div(d)),ha=z.mul(a).div(d),hb=b.sub(z.mul(b).div(d));
   A(norm(cross(ca,cb)).cmp(0)>0,"center surface rank2");
   for(let p of [p1,p2]){
    A(dot(sub(p,c),ca).eq(ha.neg())&&dot(sub(p,c),cb).eq(hb.neg()),"actual envelope differential equals negative half radius-squared derivative");skewDifferentialChecks+=2;
   }
   let w=sub(p2,p1);
   A(dot(w,ca).eq(0)&&dot(w,cb).eq(0),"two contacts lie on normal line to center tangent plane");skewNormalChecks++;
   for(let t of [q(-2),q(-1,3),q(0),q(1,4),q(1,2),q(3,4),q(1),q(5,4),q(3)]){
    let p=add(p1,scale(w,t)),power=d2(p,c).sub(r2);
    A(power.eq(t.mul(t.sub(1)).mul(norm(w)))&&power.eq(0)===(t.eq(0)||t.eq(1)),"exact sphere has only two points on the affine normal line");skewChordChecks++;
   }
   skewFamilies++;
 }
}
let curveFamilies=0,curveContactChecks=0,curveTangentChecks=0,curveOrthogonalityChecks=0,curveRegularChecks=0,curveDistinctChecks=0,curveDifferentialChecks=0,curveTruePowerChecks=0,curveInflatedTraceChecks=0,crossCurveLabels=0;
const radius=q(1,10),e=v(0,0,1);
function geom(t){
 let tt=t.pow(2),den=q(1).add(tt),c=v(t.sub(t.pow(3).div(3)),tt,0),w=v(q(1).sub(tt),t.mul(2),0),n=v(t.mul(-2).div(den),q(1).sub(tt).div(den),0);
 let np=v(tt.sub(1).mul(2).div(den.pow(2)),t.mul(-4).div(den.pow(2)),0);
 let N=[e,scale(e,q(-1)),n,add(scale(n,q(3,5)),scale(e,q(4,5)))],Np=[v(0,0,0),v(0,0,0),np,scale(np,q(3,5))];
 A(norm(w).eq(den.pow(2))&&norm(n).eq(1)&&dot(n,w).eq(0)&&dot(np,n).eq(0)&&norm(np).eq(q(4).div(den.pow(2))),"actual rational Pythagorean hodograph, normal and derivative identities");
 return {t,c,w,n,N,p:N.map(u=>add(c,scale(u,radius))),dp:Np.map(u=>add(w,scale(u,radius)))};
}
let stock=[],GS=[];
for(let j=-24;j<=24;j++){
 let Qr=geom(q(j,96));GS.push(Qr);for(let k=0;k<4;k++)stock.push({j,k,x:Qr.p[k]});
}
for(let i=0;i<stock.length;i++)for(let j=i+1;j<stock.length;j++)if(stock[i].k!==stock[j].k){A(!vecEq(stock[i].x,stock[j].x),"actual distinct support sample label across curves");crossCurveLabels++}
for(let Qr of GS){
 let {c,w,N,p,dp,t}=Qr;curveFamilies++;
 for(let k=0;k<4;k++){
   A(norm(N[k]).eq(1)&&dot(N[k],w).eq(0),"exact normal unit/perpendicular to center velocity");curveOrthogonalityChecks++;
   A(d2(p[k],c).eq(radius.pow(2)),"actual point lies on fixed-radius sphere");curveContactChecks++;
   A(dot(sub(p[k],c),dp[k]).eq(0),"actual support curve derivative tangent to sphere");curveTangentChecks++;
   A(norm(dp[k]).cmp(q(16,25))>=0,"regular support derivative >=4/5");curveRegularChecks++;
   A(dot(sub(p[k],c),w).eq(0),"envelope differential identity at fixed radius");curveDifferentialChecks++;
   for(let l=k+1;l<4;l++){A(!vecEq(p[k],p[l]),"four physical distinct contact points");curveDistinctChecks++}
 }
 let H=[],powers=[];for(let a of stock){let qv=d2(a.x,c).sub(radius.pow(2));powers.push(qv);if(qv.cmp(0)<=0)H.push(a);curveTruePowerChecks++}
 A(H.filter(a=>p.some(x=>vecEq(a.x,x))).length===4,"all four designated contacts included in actual closed ball trace");
 let gap=powers.filter(z=>z.cmp(0)>0).reduce((a,z)=>a.cmp(z)<=0?a:z),r2=radius.pow(2).add(gap.div(2));
 for(let k=0;k<stock.length;k++){let val=d2(stock[k].x,c).sub(r2);A(val.cmp(0)!==0&&(val.cmp(0)<0)===(powers[k].cmp(0)<=0),"tiny inflation of actual curved-support closed tangent sphere preserves exact trace");curveInflatedTraceChecks++}
}
let r4Centers=0,r4ContactChecks=0,r4DifferentialChecks=0,r4NormalPlaneChecks=0,r4DistinctChecks=0,r4CircleAffineChecks=0;
for(let i=-6;i<=8;i++)for(let j=-4;j<=6;j++){
 let x=q(i,3),y=q(j,5),s=x.pow(2).add(y.pow(2)),c=v(x,y,x.pow(2).sub(y.pow(2)),x.mul(y).mul(2)),b=s.add(q(1,4)),cx=v(1,0,x.mul(2),y.mul(2)),cy=v(0,1,y.mul(-2),x.mul(2));
 let list=[];
 for(let l=1;l<=10;l++){
   let z=q(l),D=q(1).add(z.pow(2)),a=q(1).sub(z.pow(2)).div(D),b0=z.mul(2).div(D),u=v(a,b0,0,0),foot=v(0,0,a.pow(2).sub(b0.pow(2)).div(-4),a.mul(b0).div(-2)),t=dot(u,c),p=add(foot,scale(u,t)),pc=sub(p,c);
   A(norm(pc).eq(b.pow(2))&&dot(pc,u).eq(0),"true R4 sphere contacts actual line orthogonally");r4ContactChecks++;
   A(dot(pc,cx).eq(b.mul(x).mul(-2))&&dot(pc,cy).eq(b.mul(y).mul(-2)),"true R4 envelope differential with varying radius");r4DifferentialChecks+=2;
   for(let old of list){let dd=sub(p,old);A(norm(dd).cmp(0)>0,"distinct R4 tangent points");r4DistinctChecks++;A(dot(dd,cx).eq(0)&&dot(dd,cy).eq(0),"contact differences lie in 2D normal plane");r4NormalPlaneChecks++}
   list.push(p);
 }
 // The two tangent vectors are orthogonal with equal squared norm 1+4s. Project center onto affine contact plane.
 A(dot(cx,cy).eq(0)&&norm(cx).eq(q(1).add(s.mul(4)))&&norm(cy).eq(norm(cx)),"center graph tangent vectors orthogonal and nonzero");
 let h=norm(cx),offset=add(scale(cx,b.mul(x).mul(-2).div(h)),scale(cy,b.mul(y).mul(-2).div(h))),cp=add(c,offset),circleR=b.pow(2).sub(norm(offset));
 A(circleR.cmp(0)>0,"nondegenerate contact circle in normal affine plane");
 for(let p of list){A(d2(p,cp).eq(circleR)&&dot(sub(p,cp),cx).eq(0)&&dot(sub(p,cp),cy).eq(0),"all actual R4 contacts lie on the same normal-plane circle");r4CircleAffineChecks++}
 r4Centers++;
}
const result={skewFamilies,skewContactChecks,skewDifferentialChecks,skewNormalChecks,skewChordChecks,curveFamilies,curveContactChecks,curveTangentChecks,curveOrthogonalityChecks,curveRegularChecks,curveDistinctChecks,curveDifferentialChecks,curveTruePowerChecks,curveInflatedTraceChecks,crossCurveLabels,r4Centers,r4ContactChecks,r4DifferentialChecks,r4NormalPlaneChecks,r4DistinctChecks,r4CircleAffineChecks};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
