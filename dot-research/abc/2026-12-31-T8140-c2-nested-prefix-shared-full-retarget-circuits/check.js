"use strict";
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a||1n}
function Q(n,d=1n){if(!d)throw Error("zero");if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const neg=a=>[-a[0],a[1]], sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]), div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
const sq=a=>mul(a,a), int=x=>[x,1n];
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const diff=(a,b)=>a.map((x,i)=>x-b[i]), norm=x=>dot(x,x);
const cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
function ok(x,msg){if(!x)throw Error(msg)}
const zero=Q(0n), one=Q(1n), two=Q(2n);
function between(lo,hi){if(lo&&hi&&cmp(lo,hi)>=0)return null;if(lo&&hi)return div(add(lo,hi),two);if(lo)return add(lo,one);if(hi)return sub(hi,one);return zero}
function bound(rows){// a*x<h, exact strict interval
 let lo=null,hi=null;for(const [a,h] of rows){if(!a){if(h<=0n)return null;continue}let x=Q(h,a);if(a>0n){if(!hi||cmp(x,hi)<0)hi=x}else if(!lo||cmp(x,lo)>0)lo=x}return between(lo,hi)
}
function offset(rows,v){// v={u,w,d}; x=D*Delta_x,y=D*Delta_y
 let p=[],n=[],x=[];
 for(const r of rows){let h=r.b*v.d-r.l[0]*v.u-r.l[1]*v.w;
 if(!r.a[1])x.push([r.a[0],h]);else (r.a[1]>0n?p:n).push([r.a[0],r.a[1],h])}
 for(const [A,B,H] of p)for(const [a,b,h] of n)x.push([B*a-b*A,B*h-b*H]);
 let X=bound(x);if(!X)return null;
 let lo=null,hi=null;
 for(const r of rows){let h=r.b*v.d-r.l[0]*v.u-r.l[1]*v.w;
 let rem=sub(int(h),mul(int(r.a[0]),X));
 if(!r.a[1]){ok(cmp(rem,zero)>0,"x strict");continue}
 let y=div(rem,int(r.a[1]));if(r.a[1]>0n){if(!hi||cmp(y,hi)<0)hi=y}else if(!lo||cmp(y,lo)>0)lo=y}
 let Y=between(lo,hi);if(!Y)return null;
 return [div(X,int(v.d)),div(Y,int(v.d))]
}
function make(P,o,vt,balls){let rows=[],origTests=0;for(let s=0;s<balls.length;s++){
 const {lambda:L,rr}=balls[s];ok(L%vt.d===0n,"integer fixture");
 let c=[o[0]+(L/vt.d)*vt.u,o[1]+(L/vt.d)*vt.w,o[2]+L];balls[s].c=c;
 let inside=[],outside=[];for(let i=0;i<P.length;i++){let d=norm(diff(P[i],c));(cmp(int(d),rr)<0?inside:outside).push(i);origTests++}
 ok(inside.length&&outside.length,"proper row");balls[s].inside=inside;
 for(let i of inside)for(let j of outside){let a=diff(P[j],P[i]).slice(0,2).map(x=>2n*x),g=norm(diff(P[j],c))-norm(diff(P[i],c));
 ok(g>0n,"actual strict gap");let l=a.map(x=>x*L),b=g+(l[0]*vt.u+l[1]*vt.w)/vt.d;rows.push({a,l,b,g,s,i,j})}
 }return {P,o,vt,balls,rows,origTests}}
function circuits(col){let rr=col.rows, out=[],num=[0,0,0,0];function emit(ii,yy){
 let A=[0n,0n],L=[0n,0n],B=0n,G=0n;
 for(let k=0;k<ii.length;k++){let r=rr[ii[k]],y=yy[k];ok(y>0n,"positive");A=A.map((a,j)=>a+y*r.a[j]);L=L.map((a,j)=>a+y*r.l[j]);B+=y*r.b;G+=y*r.g}
 ok(A[0]===0n&&A[1]===0n&&G>0n,"balanced exact circuit");ok(B*col.vt.d-L[0]*col.vt.u-L[1]*col.vt.w===G*col.vt.d,"circuit at original");
 num[ii.length]++;out.push({L,B,G,k:ii.length,ii,yy})
 }
 for(let i=0;i<rr.length;i++){let a=rr[i].a;if(!a[0]&&!a[1])emit([i],[1n]);else for(let j=i+1;j<rr.length;j++){let b=rr[j].a;if(cross(a,b)===0n&&dot(a,b)<0n)emit([i,j],[abs(b[0])+abs(b[1]),abs(a[0])+abs(a[1])]);}}
 for(let i=0;i<rr.length;i++)for(let j=i+1;j<rr.length;j++)for(let k=j+1;k<rr.length;k++){let a=rr[i].a,b=rr[j].a,c=rr[k].a;let y=[cross(b,c),cross(c,a),cross(a,b)];if(y.every(x=>x>0n))emit([i,j,k],y);else if(y.every(x=>x<0n))emit([i,j,k],y.map(x=>-x))}
 return {out,num}
}
function rsdist(p,c){return p.reduce((s,x,i)=>add(s,sq(sub(int(x),c[i]))),zero)}
function retarget(col,v,off){let z=0;for(let B of col.balls){let c=[add(int(col.o[0]),add(off[0],Q(B.lambda*v.u,v.d))),add(int(col.o[1]),add(off[1],Q(B.lambda*v.w,v.d))),int(col.o[2]+B.lambda)];
 let dp=col.P.map(x=>rsdist(x,c)),inside=new Set(B.inside),mx=null,mn=null;
 for(let i=0;i<dp.length;i++)if(inside.has(i)){if(!mx||cmp(dp[i],mx)>0)mx=dp[i]}else{if(!mn||cmp(dp[i],mn)<0)mn=dp[i]}
 ok(cmp(mx,mn)<0,"retarget gap");let rr=div(add(mx,mn),two);for(let i=0;i<dp.length;i++){ok((cmp(dp[i],rr)<0)===inside.has(i),"actual retarget sphere");z++}}
 return z
}

function fullRows(col,v){let rr=col.rows.map((r,i)=>{
 let p=col.P[r.i],q=col.P[r.j],B=2n*(q[2]-p[2])*v.d+r.a[0]*v.u+r.a[1]*v.w,C=norm(diff(q,col.o))-norm(diff(p,col.o));
 ok(C*col.vt.d-r.g*col.vt.d===col.balls[r.s].lambda*(2n*(q[2]-p[2])*col.vt.d+r.a[0]*col.vt.u+r.a[1]*col.vt.w),"direct physical base gap");return {...r,B,C,i}
 });
 let out=[];for(let s=0;s<col.balls.length;s++){let oneS=rr.filter(r=>r.s===s),p=oneS.filter(r=>r.B>0n),n=oneS.filter(r=>r.B<0n);
 for(let r of oneS.filter(r=>r.B===0n))out.push({a:r.a,b:r.C,l:[0n,0n],origin:[[r.i,1n]],s});
 for(let a of p)for(let b of n){let y=-b.B,z=a.B,A=a.a.map((x,i)=>y*x+z*b.a[i]),C=y*a.C+z*b.C;
 ok(y*a.B+z*b.B===0n,"longitudinal exact balance");out.push({a:A,b:C,l:[0n,0n],origin:[[a.i,y],[b.i,z]],s})}
 }return {rr,out}
}
function failCert(out){// enumerate <=3 actual eliminated positive circuits
 let ans=null;function tryIt(ii,yy){let a=[0n,0n],c=0n;ii.forEach((i,j)=>{let r=out[i],y=yy[j];a=a.map((x,k)=>x+y*r.a[k]);c+=y*r.b});ok(a.every(x=>x===0n),"outer balance");if(c<=0n){ans={ii,yy};return true}return false}
 for(let i=0;i<out.length;i++)if(out[i].a.every(x=>x===0n)&&tryIt([i],[1n]))return ans;
 for(let i=0;i<out.length;i++)for(let j=i+1;j<out.length;j++){let a=out[i].a,b=out[j].a;if(cross(a,b)===0n&&dot(a,b)<0n&&tryIt([i,j],[abs(b[0])+abs(b[1]),abs(a[0])+abs(a[1])]))return ans}
 for(let i=0;i<out.length;i++)for(let j=i+1;j<out.length;j++)for(let k=j+1;k<out.length;k++){let a=out[i].a,b=out[j].a,c=out[k].a,y=[cross(b,c),cross(c,a),cross(a,b)];if(y.every(x=>x>0n)&&tryIt([i,j,k],y))return ans;if(y.every(x=>x<0n)&&tryIt([i,j,k],y.map(x=>-x)))return ans}return null
}
function verifyCert(col,v,rr,out,cert){let W=new Map();for(let j=0;j<cert.ii.length;j++)for(let [i,w] of out[cert.ii[j]].origin)W.set(i,(W.get(i)||0n)+w*cert.yy[j]);
 let A=[0n,0n],C=0n,G=0n,L=[0n,0n],S=new Map();
 for(let [i,w] of W){ok(w>0n,"true positive");let r=rr[i];A=A.map((x,j)=>x+w*r.a[j]);L=L.map((x,j)=>x+w*r.l[j]);C+=w*r.C;G+=w*r.g;S.set(r.s,(S.get(r.s)||0n)+w*r.B)}
 ok(W.size<=6&&S.size<=3&&S.size>=2,"six comparisons three balls");ok(A.every(x=>x===0n)&&C<=0n&&G>0n&&[...S.values()].every(x=>x===0n),"true direct impossibility");
 let du=v.u*col.vt.d-col.vt.u*v.d,dw=v.w*col.vt.d-col.vt.w*v.d,den=v.d*col.vt.d;
 ok(G*den<=L[0]*du+L[1]*dw,"actual refined gap");ok(G*G*den*den<=norm(L)*(du*du+dw*dw),"actual Cauchy");
 return [W.size,S.size]
}
function recover(col,v,rr,Delta){let tests=0;
 for(let s=0;s<col.balls.length;s++){let lo=null,hi=null;
 for(let r of rr.filter(r=>r.s===s)){let rem=sub(int(r.C),add(mul(int(r.a[0]),Delta[0]),mul(int(r.a[1]),Delta[1])));if(!r.B){ok(cmp(rem,zero)>0,"zero longitudinal constraint");continue}let z=div(mul(rem,int(v.d)),int(r.B));if(r.B>0n){if(!hi||cmp(z,hi)<0)hi=z}else if(!lo||cmp(z,lo)>0)lo=z}
 let mu=between(lo,hi);ok(mu,"all longitudinal bounds");
 let c=[add(int(col.o[0]),add(Delta[0],mul(mu,Q(v.u,v.d)))),add(int(col.o[1]),add(Delta[1],mul(mu,Q(v.w,v.d)))),add(int(col.o[2]),mu)];
 let ds=col.P.map(p=>rsdist(p,c)),inset=new Set(col.balls[s].inside),mx=null,mn=null;
 for(let i=0;i<ds.length;i++)if(inset.has(i)){if(!mx||cmp(ds[i],mx)>0)mx=ds[i]}else if(!mn||cmp(ds[i],mn)<0)mn=ds[i];
 ok(cmp(mx,mn)<0,"actual new linear centers");let r2=div(add(mx,mn),two);for(let i=0;i<ds.length;i++){ok((cmp(ds[i],r2)<0)===inset.has(i),"actual real sphere sign");tests++}
 // independent original pair inequalities
 for(let r of rr.filter(r=>r.s===s)){let q=add(add(mul(int(r.a[0]),Delta[0]),mul(int(r.a[1]),Delta[1])),mul(Q(r.B,v.d),mu));ok(cmp(q,int(r.C))<0,"original exact inequalities")}
 }return tests
}

function isqrt(n){if(n<2n)return n;let x=1n<<BigInt((n.toString(2).length+1)>>1);while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function read(a,b){let x=0n;for(let bit of a.toString(2))x=x*b+BigInt(bit);return x}
function table(d){let n=1<<d,DD=4n**BigInt(d),base=4096n*DD*DD,R=base**BigInt(d),L=4096n*DD*DD*R, xs=Array.from({length:n},(_,s)=>read(s,base)),ts=xs.map((_,t)=>DD+read(t,4n)),rows=[],cols=[];
for(let i=0;i<=d;i++){let w=1<<i,h=1<<(d-i),U=base**BigInt(i),V=4n**BigInt(d-i);for(let x=0;x<n;x+=w)for(let t=0;t<n;t+=h){let tau=ts[t],M=isqrt((4n*tau*tau-V*V)*(128n*DD)**2n),p=[16n*U*U*tau,16n*U*U,L*xs[x]+R*U*M];rows.push({i,x,t,w,h,p})}}
for(let t=0;t<n;t++){let o=[L*R*ts[t],-L*R*ts[t]*ts[t]/2n,0n],rr=Q(o[0]*o[0]+o[1]*o[1]),balls=xs.map(x=>({lambda:L*x,rr}));cols.push({o,balls})}
return {n,rows,cols}}
let totals={banks:0,actualOriginalSigns:0,prefixCells:0,descendantCommonSigns:0,nestedConstraintChecks:0,targetChecks:0,coarseFeasibleFineFailure:0,sharedPrefixCertificateDescendants:0,actualTransferredGapChecks:0,sharedCertificateNewRow:0};
for(let d=2;d<=3;d++){
 let D=table(d),{n,rows,cols}=D,vt={u:0n,w:0n,d:1n};totals.banks++;
 for(let t=0;t<n;t++){let c=make(rows.map(r=>r.p),cols[t].o,vt,cols[t].balls.map(b=>({...b})));totals.actualOriginalSigns+=c.origTests;
 for(let s=0;s<n;s++)for(let i=0;i<rows.length;i++){let r=rows[i],yes=r.x<=s&&s<r.x+r.w&&r.t<=t&&t<r.t+r.h;
 ok(c.balls[s].inside.includes(i)===yes,"true physical dyadic signs")}}
 // Check all prefix depths, truncated labels at that depth and all descendants.
 for(let h=0;h<=d;h++){let step=1<<(d-h),subrows=rows.filter(r=>r.i<=h);
 for(let t0=0;t0<n;t0+=step){totals.prefixCells++;
 let tbase=make(subrows.map(r=>r.p),cols[t0].o,vt,cols[t0].balls.map(b=>({...b})));
 for(let t=t0;t<t0+step;t++){let col=make(subrows.map(r=>r.p),cols[t].o,vt,cols[t].balls.map(b=>({...b})));
 for(let s=0;s<n;s++){ok(col.balls[s].inside.join(",")===tbase.balls[s].inside.join(","),"truncated physical truth constant throughout prefix");totals.descendantCommonSigns+=subrows.length}}
 if(h>0){let old=subrows.filter(r=>r.i<h);for(let s=0;s<n;s++){let oldI=tbase.balls[s].inside.filter(i=>subrows[i].i<h);let oldCol=make(old.map(r=>r.p),cols[t0].o,vt,cols[t0].balls.map(b=>({...b})));ok(oldI.join(",")===oldCol.balls[s].inside.join(","),"nested truncated comparison constraints");totals.nestedConstraintChecks++}}
 }}
 // Search only immediate first level; stock small enough for independent exact full-direction solve.
 // For any target that is coarse feasible but fine infeasible, verify a geometric failure
 // certificate supported on actual depth<=1 labels and valid for every descendant.
 let h=1,step=n/2,subrows=rows.filter(r=>r.i<=h),coarse=rows.filter(r=>r.i===0);
 for(let t0=0;t0<n;t0+=step){
 let col=make(subrows.map(r=>r.p),cols[t0].o,vt,cols[t0].balls.map(b=>({...b}))),old=make(coarse.map(r=>r.p),cols[t0].o,vt,cols[t0].balls.map(b=>({...b})));
 // Exact tested target directions; break after first valid new-depth shared certificate.
 searchDirection: for(let v of [{u:10n**60n,w:0n,d:1n},{u:0n,w:10n**60n,d:1n},{u:10n**60n,w:10n**60n,d:1n},{u:-(10n**60n),w:0n,d:1n},{u:0n,w:-(10n**60n),d:1n}]){
 totals.targetChecks++;let F0=fullRows(old,v),off0=offset(F0.out,{u:0n,w:0n,d:1n});ok(off0,"coarse physical anchors feasible");recover(old,v,F0.rr,off0);
 let F=fullRows(col,v),off=offset(F.out,{u:0n,w:0n,d:1n});if(off){recover(col,v,F.rr,off);continue}
 totals.coarseFeasibleFineFailure++;let cert=failCert(F.out);ok(cert,"fine shared physical obstruction");
 verifyCert(col,v,F.rr,F.out,cert);
 let used=new Map();for(let j=0;j<cert.ii.length;j++)for(let [idx,w] of F.out[cert.ii[j]].origin)used.set(idx,(used.get(idx)||0n)+w*cert.yy[j]);
 ok([...used.keys()].some(i=>subrows[col.rows[i].i].i===1||subrows[col.rows[i].j].i===1),"must use genuine new-depth row");totals.sharedCertificateNewRow++;
 // The comparison rows are identical by prefix membership; C relative to pivot may change with t,
 // but global and per-ball balances make combined C invariant under the pivot shift.
 for(let t=t0;t<t0+step;t++){let col2=make(subrows.map(r=>r.p),cols[t].o,vt,cols[t].balls.map(b=>({...b}))),F2=fullRows(col2,v);
 ok(col2.rows.length===col.rows.length,"same actual comparison inventory");
 for(let i of used.keys()){let r=col.rows[i],z=col2.rows[i];ok(r.s===z.s&&r.i===z.i&&r.j===z.j,"shared true label pairs")}
 // outer constraints same orientation/combination because b target is physical, independent of t.
 ok(F2.out.length===F.out.length,"same eliminated comparison inventory");
 verifyCert(col2,v,F2.rr,F2.out,cert);totals.sharedPrefixCertificateDescendants++;totals.actualTransferredGapChecks++;
 }
 break searchDirection}
 }
}
console.log({complete:true,physical:totals});
