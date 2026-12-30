'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a<0n?-a:a,b);return[a/g,b/g]};
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
const sq=a=>mul(a,a),abs=a=>a[0]<0n?neg(a):a,cmp=(a,b)=>{let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0};
const eq=(a,b)=>cmp(a,b)===0,Z=R(0),O=R(1),half=R(1,2),fmt=a=>a[0]+'/'+a[1];
const vadd=(u,v)=>u.map((x,i)=>add(x,v[i])),scale=(a,u)=>u.map(x=>mul(a,x)),dot=(u,v)=>u.reduce((s,x,i)=>add(s,mul(x,v[i])),Z);
const E=(d,j)=>Array.from({length:d},(_,i)=>i===j?O:Z);
function circ(t){let d=add(O,sq(t));return [div(sub(O,sq(t)),d),div(mul(R(2),t),d)]}
function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(1){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function pop(x){let n=0;while(x){x&=x-1;n++}return n}
function codeStock(m,p,mode){
 if(mode==='binary'){
   let a=[];for(let x=0;x<(1<<p)&&a.length<m;x++)if(a.every(v=>pop(x^v)>3*p/8))a.push(x);
   assert(a.length===m&&Number.isInteger(Math.sqrt(p)),'explicit rational binary code');
   return a.map(x=>Array.from({length:p},(_,j)=>R((x>>j&1)?1:-1,Math.sqrt(p))));
 }
 assert(m<=2*p,'orthoplex capacity');return Array.from({length:m},(_,i)=>scale(R(i%2?-1:1),E(p,Math.floor(i/2))));
}
function make(r,m,p=1,mode='orthoplex'){
 let odd=r%2, d=odd?p+2:3,P=(r-odd)/2,w=E(d,0),e1=E(d,1),e2=E(d,2);
 let U=[],table=[],codePairs=0;
 // fixed base latitude 3/5,4/5 and rational midpoint frame proposal near θ1+π/6.
 let mid=Math.atan2(3,4)+Math.PI/6;
 let [cm,sm]=circ(R(Math.round(1000000000*Math.tan(mid/2)),1000000000));
 let A=3n*100000n*BigInt(m)*BigInt(P+1)*BigInt(P+1);
 // azimuth parameter i/A, alpha surplus ~A^-2, all comparisons exact.
 let Q=1000n*A*A,t=R(isqrt(Q*Q/3n)-1n,Q),[ca,sa]=circ(t),r1=R(3,5),c1=R(4,5),r2=add(mul(r1,ca),mul(c1,sa)),c2=sub(mul(c1,ca),mul(r1,sa));
 for(let j=0;j<P;j++){
   let [cp,sp]=circ(R(j+1,(odd?100:10)*P)),v=vadd(scale(cp,e1),scale(sp,e2)),e=vadd(scale(neg(sp),e1),scale(cp,e2));
   let pole=vadd(scale(cm,w),scale(neg(sm),v)),az=vadd(scale(sm,w),scale(cm,v));
   assert(eq(dot(pole,pole),O)&&eq(dot(az,az),O)&&eq(dot(pole,az),Z)&&eq(dot(e,az),Z)&&eq(dot(e,pole),Z),'exact local frame');
   let aa=[],bb=[];
   for(let i=0;i<m;i++){
     let [cz,sz]=circ(R(i,A)),z=vadd(scale(cz,az),scale(sz,e));
     aa.push(vadd(scale(c1,pole),scale(r1,z)));bb.push(vadd(scale(c2,pole),scale(r2,z)));
   }
   U.push(...aa,...bb)
 }
 if(odd){
   let C=codeStock(m,p,mode);
   for(let i=0;i<m;i++)for(let j=0;j<i;j++){assert(cmp(dot(C[i],C[j]),R(1,4))<0,'strict projected code');codePairs++}
   for(let z of C)U.push([R(3,5),Z,...scale(R(4,5),z)]);
 }
 let n=r*m,comps=0,trueCount=0,falseCount=0,rows=Array.from({length:n},()=>[]),miss=new Set(),margin=null;
 assert(U.length===n,'label count');
 for(let i=0;i<n;i++){
   assert(eq(dot(U[i],U[i]),O),'actual rational unit');
   let gi=Math.floor(i/m);
   for(let j=0;j<n;j++){
    let gj=Math.floor(j/m),dij=dot(U[i],U[j]);let yes=cmp(dij,half)>0,expect;
    if(odd&&gi===r-1&&gj===r-1)expect=i===j;
    else if(gi===gj)expect=true;
    else if((gi^1)===gj&&gi<P*2&&gj<P*2)expect=i%m===j%m;
    else expect=true;
    assert(yes===expect,'actual shared multi-group table');
    if(i!==j){assert(cmp(dij,half)!==0,'strict margin');let gap=abs(sub(dij,half));if(!margin||cmp(gap,margin)<0)margin=gap;comps++}
    if(yes)trueCount++;else{falseCount++;rows[i].push(j)}
   }
   assert(rows[i].length===m-1,'regular miss count');
   miss.add(rows[i].join(','));
 }
 assert(miss.size===n,'all distinct miss patterns');
 let pairCal=0,mixed=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   let inter=rows[i].some(x=>rows[j].includes(x)),expect=Math.floor(i/m)!==Math.floor(j/m);
   assert((!inter)===expect,'complete integer optimizer set');
   pairCal++;if(!inter)mixed++;
 }
 assert(rows.every(x=>x.length>0),'no universal one-label cover');
 return {r,m,d,mode,sites:n,physicalComparisons:comps,trueCount,falseCount,pairCal,mixed,codePairs,margin:fmt(margin),W:n+'/'+(n-m+1)};
}
// Independent lens geometry bank with exact rational sphere points. The two anchors
// are algebraic (±1/2 in x,√3/2 in z), so lens containment is exact squared inequality.
function lens(d){
 const vals=[];const p=d-1;
 // stereographic pole on w; x coordinate one parameter, remainder E.
 let a=Array(p).fill(0);
 function rec(j){if(j===p){let t=a.map(x=>R(x,8)),n=dot(t,t),den=add(O,n),u=[div(sub(O,n),den),...t.map(x=>div(mul(R(2),x),den))];let z=u[0],x=u[1];
   if(cmp(z,Z)>0&&cmp(mul(R(3),sq(z)),sq(add(O,abs(x))))>0)vals.push(u);
   return}
   for(let k=-3;k<=3;k++){a[j]=k;rec(j+1)}
 }
 rec(0);let checked=0,implications=0,zero=0,negative=0;
 for(let i=0;i<vals.length;i++)for(let j=i+1;j<vals.length;j++){
  const u=vals[i],v=vals[j],ur=u.slice(2),vr=v.slice(2),nu=dot(ur,ur),nv=dot(vr,vr),dp=dot(ur,vr),full=dot(u,v);
  checked++;
  if(eq(nu,Z)||eq(nv,Z)){assert(cmp(full,half)>0,'lens zero residual universal');zero++}
  else if(cmp(dp,Z)>=0&&cmp(mul(R(16),sq(dp)),mul(nu,nv))>=0){assert(cmp(full,half)>0,'lens projection threshold');implications++}
  if(cmp(full,half)<=0){assert(!eq(nu,Z)&&!eq(nv,Z)&&(cmp(dp,Z)<0||cmp(mul(R(16),sq(dp)),mul(nu,nv))<0),'independent lens code necessity');negative++}
 }
 return {d,sites:vals.length,checked,implications,zero,independentPairs:negative};
}
let banks=[];
for(let r of [2,4,6,8,10])for(let m of [3,5,9,17])banks.push(make(r,m));
for(let r of [3,5,7,9])for(let [m,p,mode] of [[3,2,'orthoplex'],[4,2,'orthoplex'],[5,3,'orthoplex'],[6,3,'orthoplex'],[9,5,'orthoplex'],[17,16,'binary']])banks.push(make(r,m,p,mode));
let lenses=[lens(3),lens(4)];
const sums={physicalBanks:banks.length,sites:banks.reduce((s,x)=>s+x.sites,0),physicalComparisons:banks.reduce((s,x)=>s+x.physicalComparisons,0),optimizerPairs:banks.reduce((s,x)=>s+x.pairCal,0),mixedOptimalPairs:banks.reduce((s,x)=>s+x.mixed,0),codeComparisons:banks.reduce((s,x)=>s+x.codePairs,0),lensPairs:lenses.reduce((s,x)=>s+x.checked,0),lensImplications:lenses.reduce((s,x)=>s+x.implications,0),lensZero:lenses.reduce((s,x)=>s+x.zero,0),lensIndependentPairs:lenses.reduce((s,x)=>s+x.independentPairs,0),banks,lenses};
console.log(JSON.stringify(sums,null,2));