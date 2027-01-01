// 295 exact physical powers and rank/plane certificates.
let assertions=0,banks=0,physicalPowers=0,strictInside=0,strictOutside=0,lowerPackings=0,paletteLayers=0,resonanceLayers=0,lowerDimLayers=0,freePlaneLayers=0,bentLayers=0,graphRankControls=0,affineWidthControls=0,sameBranchControls=0;
function ok(x,m){assertions++;if(!x)throw Error(m);}
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c;}return a||1n;}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>{let v=a[0]*b[1]-a[1]*b[0];return v<0n?-1:v>0n?1:0;};
const z=R(0),one=R(1),sum=a=>a.reduce(add,z),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),scale=(a,t)=>a.map(x=>mul(x,t)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),norm=a=>dot(a,a),distance=(a,b)=>norm(minus(a,b)),zero=d=>Array(d).fill(z),unit=(d,i)=>Array.from({length:d},(_,j)=>R(i===j?1:0));
const A=(a)=>a.map(x=>R(x)),V=(p)=>[one,...p,norm(p)];
function det(M){let a=M.map(x=>x.slice()),v=one,n=a.length;for(let i=0;i<n;i++){let j=i;while(j<n&&!cmp(a[j][i],z))j++;if(j===n)return z;if(j!==i){[a[i],a[j]]=[a[j],a[i]];v=neg(v);}let b=a[i][i];v=mul(v,b);for(let j=i+1;j<n;j++){let f=div(a[j][i],b);for(let k=i;k<n;k++)a[j][k]=sub(a[j][k],mul(f,a[i][k]));}}return v;}
function sqrtFloor(a,bit=82n){ok(cmp(a,z)>=0,"nonnegative sqrt");let D=1n<<bit,n=a[0]*D*D/a[1],l=0n,h=1n;while(h*h<=n)h*=2n;while(h-l>1n){let m=(h+l)/2n;if(m*m<=n)l=m;else h=m;}let b=R(l,D);ok(cmp(sq(b),a)<=0&&cmp(sq(R(l+1n,D)),a)>0,"exact rational sqrt enclosure");return b;}
function check(E,clouds,B,eps){
 let keys=new Set();for(let i=0;i<E.length;i++)for(let j=0;j<B.length;j++){let p=clouds[i][j];ok(cmp(distance(p,E[i]),sq(eps))<0,"within fixed parent microcloud");let s=p.map(x=>x.join("/")).join(",");ok(!keys.has(s),"distinct physical labels");keys.add(s);
 for(let l=0;l<B.length;l++){let y=sub(distance(p,B[l].c),sq(B[l].r));physicalPowers++;if(j===l){strictInside++;ok(cmp(y,z)<0,"strict own-layer ball power");}else{strictOutside++;ok(cmp(y,z)>0,"strict other-layer exclusion");}}
 }
 banks++;lowerPackings+=B.length;
}
function hyperSphere(d,rho=one){return Array.from({length:d-1},(_,i)=>[scale(unit(d,i),rho),scale(unit(d,i),neg(rho))]).flat();}
let eps=R(1,100);
for(let d=2;d<=6;d++){
 // Exact congruent radius palette resonance.
 let E=hyperSphere(d),M=7+d,h=R(1,1000*M),rho=sub(one,div(sq(h),R(8))),n=unit(d,d-1);
 let times=Array.from({length:M},(_,j)=>mul(h,R(j-3))),B=times.map(t=>({c:scale(n,t),r:one})),clouds=E.map(p=>times.map(t=>plus(scale(p,rho),scale(n,t))));
 check(E,clouds,B,eps);resonanceLayers+=M;
 // Both signed branches for every prescribed radius > rho: exact rational radii and heights.
 let S=Array.from({length:2+d},(_,i)=>{let a=R(i+2),b=div(one,a);return {r:div(add(a,b),R(2)),t:div(sub(a,b),R(2))};});
 let v=sub(one,R(1,1n<<40n)),eta=sub(one,sq(v)),H=S.flatMap(x=>[{r:x.r,h:div(x.t,v)},{r:x.r,h:neg(div(x.t,v))}]),gap=null;
 for(let i=0;i<H.length;i++)for(let j=0;j<i;j++){let q=sq(sub(H[i].h,H[j].h));if(gap===null||cmp(q,gap)<0)gap=q;}
 let D0=div(mul(eta,gap),R(2));B=H.map(x=>({c:scale(n,x.h),r:x.r}));
 let L=H.map(x=>{let t=mul(eta,x.h),RR=sub(add(one,mul(eta,sq(x.h))),add(sq(t),D0)),rr=sqrtFloor(RR);return {t,rr,RR};});
 clouds=E.map(p=>L.map(x=>plus(scale(p,x.rr),scale(n,x.t))));
 for(let j=0;j<H.length;j++)for(let l=0;l<H.length;l++){
  let ideal=sub(mul(eta,sq(sub(H[j].h,H[l].h))),D0),actual=sub(distance(clouds[0][l],B[j].c),sq(B[j].r));ok(cmp(sub(actual,ideal),sub(sq(L[l].rr),L[l].RR))===0,"exact palette identity plus certified sqrt rounding");
 }
 check(E,clouds,B,eps);paletteLayers+=B.length;
 // The finite-palette same branch upper obstruction: congruent powers differ by a plane through midpoint.
 let coarse=hyperSphere(d),r=R(5,4),h0=R(3,4),ee=R(1,1n<<30n),base=scale(n,h0);
 for(let j=0;j<60;j++){
  let a=base.map((v,i)=>add(v,mul(ee,R((i*19+j*7)%11-5,50)))),b=base.map((v,i)=>add(v,mul(ee,R((i*7+j*13+1)%13-6,50))));
  let w=minus(a,b);if(cmp(norm(w),z)===0)continue;let m=scale(plus(a,b),R(1,2));
  ok(coarse.some(p=>cmp(sq(dot(w,minus(p,m))),mul(sq(ee),norm(w)))>0),"same congruent branch cannot have difference plane cross all epsilon clouds");sameBranchControls++;
 }
 // No two disjoint transverse balls for a full-dimensional parent simplex.
 let full=[zero(d),...Array.from({length:d},(_,i)=>unit(d,i))],ee2=R(1,1000);
 for(let j=0;j<100;j++){
  let normal=Array.from({length:d},(_,i)=>R((j*17+i*29)%31-15));if(cmp(norm(normal),z)===0)continue;
  let vals=full.map(p=>dot(normal,p)),lo=vals.reduce((a,b)=>cmp(a,b)<0?a:b),hi=vals.reduce((a,b)=>cmp(a,b)>0?a:b);
  ok(cmp(sq(sub(hi,lo)),mul(R(4),mul(sq(ee2),norm(normal))))>0,"explicit positive width exceeds two epsilon for every tested normal");affineWidthControls++;
 }
 // Noncospherical hyperplane stock and two actual huge spheres, both orientations.
 let P=[zero(d),...Array.from({length:d-1},(_,i)=>unit(d,i)),scale(unit(d,0),R(2))],t=R(1,1000),r0=R(10000),BB=[1,-1].map(s=>({c:scale(n,mul(R(s),r0)),r:r0})),CC=P.map(p=>[1,-1].map(s=>plus(p,scale(n,mul(R(s),t)))));
 check(P,CC,BB,eps);freePlaneLayers+=2;
 let rows=P.map(p=>[one,...p.slice(0,d-1),norm(p)]);ok(cmp(det(rows),z)!==0,"noncospherical affine hyperplane exact rank");
 for(let s=0;s<90;s++){
  let Q=P.map((p,j)=>p.map((x,i)=>add(x,R((s*19+j*17+i*11)%101-50,1000000))));
  let X=Q.map(p=>[one,...p.slice(0,d-1),norm(p)]);
  ok(cmp(det(X),z)!==0,"near graph intersections retain full noncospherical evaluation rank");graphRankControls++;
 }
 // Lower-dimensional cospherical affine span, fixed radius, many directions in two spare dimensions.
 let s=d-2,PP=s?Array.from({length:s},(_,i)=>[scale(unit(d,i),R(3)),scale(unit(d,i),R(-3))]).flat():[zero(d)],rho0=s?R(3):z,delta=s?R(4):R(5),tt=R(1,800),m0=8+d;
 let dirs=Array.from({length:m0},(_,j)=>{let a=R(j+1,m0+1),den=add(one,sq(a));return plus(scale(unit(d,d-2),div(sub(one,sq(a)),den)),scale(n,div(mul(R(2),a),den)));});
 let mg=one;for(let i=0;i<m0;i++)for(let j=0;j<i;j++){let v=sub(one,dot(dirs[i],dirs[j]));if(cmp(v,mg)<0)mg=v;}
 let gam=div(mul(tt,mg),R(16)),D=sub(add(delta,tt),gam);B=dirs.map(u=>({c:scale(u,D),r:R(5)}));clouds=PP.map(p=>dirs.map(u=>plus(p,scale(u,tt))));
 check(PP,clouds,B,eps);lowerDimLayers+=m0;
 // Noncospherical low-dimensional parents bent almost flat onto a hyperplane sphere.
 if(d>=3){let P=[scale(unit(d,0),R(-2)),zero(d),unit(d,0),scale(unit(d,0),R(3))],n0=unit(d,d-2),rr=R(100000),h=R(1,10000),rho=sub(rr,div(sq(h),mul(R(8),rr))),o=scale(n0,rho);
  let bent=P.map(p=>plus(p,scale(n0,sub(rho,sqrtFloor(sub(sq(rho),norm(p)))))));
  let M=9,times=Array.from({length:M},(_,j)=>mul(h,R(j-4)));B=times.map(t=>({c:plus(o,scale(n,t)),r:rr}));clouds=bent.map(p=>times.map(t=>plus(p,scale(n,t))));
  check(P,clouds,B,eps);bentLayers+=M;
 }
}
console.log(JSON.stringify({scope:"295 sharp finite microcloud disjoint-transversal layers, radius palette and real-ball powers",banks,physicalPowers,strictInside,strictOutside,lowerPackings,paletteLayers,resonanceLayers,lowerDimLayers,freePlaneLayers,bentLayers,graphRankControls,affineWidthControls,sameBranchControls,assertions}));
