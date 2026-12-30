console.log(JSON.stringify((()=>{/* A1 canonical optimiser-basis recourse and exact influence balls. Independent rational planar verifier. */
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),ng=a=>[-a[0],a[1]],sub=(a,b)=>add(a,ng(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,sq=a=>mul(a,a),sum=L=>L.reduce(add,R(0)),dot=(u,v)=>sum(u.map((x,k)=>mul(x,v[k]))),vsub=(u,v)=>u.map((x,k)=>sub(x,v[k])),vadd=(u,v)=>u.map((x,k)=>add(x,v[k])),scale=(a,v)=>v.map(x=>mul(a,x)),abs=a=>cmp(a,R(0))<0?ng(a):a,Z=[R(0),R(0)],eq=(a,b)=>a.length===b.length&&a.every((x,k)=>x===b[k]),eqvec=(a,b)=>a.every((x,k)=>cmp(x,b[k])===0);
let stats={asserts:0,banks:0,selectors:0,optimizerTransitions:0,changed:0,Lpos:0,LposInc:0,LposTie:0,LbasisTie:0,Lzero:0,LzeroActivate:0,RSlater:0,RSlaterStrict:0,RSlaterTie:0,RbasisTie:0,RnonSlater:0,RnonSlaterNeg:0,RnonSlaterPos:0,physicalBalls:0,doubleBall:0,recourseIdentities:0,closedOutside:0,closedBoundary:0,closedInside:0,closedLzero:0,closedRzero:0,closedRnonSlaterEmpty:0,closedRnonSlaterRay:0,closedBoundaryInc:0,closedBoundaryBasis:0,convexityTests:0,closerTests:0};
const A=(x,m)=>{stats.asserts++;if(!x)throw Error(m||"assert")},p2=(v)=>sub(sq(v[0]),sq(v[1])),fR=v=>cmp(v[0],R(0))>=0&&cmp(mul(R(4),abs(v[1])),mul(R(3),v[0]))<=0,strictR=v=>cmp(v[0],R(0))>0&&cmp(mul(R(4),abs(v[1])),mul(R(3),v[0]))<0;
const dirs=[[R(1),R(0)],[R(0),R(1)],[R(-1),R(0)],[R(0),R(-1)],[R(3,5),R(4,5)],[R(-4,5),R(3,5)]];
const trans=(v,z)=>[dot(v,z),dot(v,[ng(z[1]),z[0]])],untrans=(v,z)=>vadd(scale(v[0],z),scale(v[1],[ng(z[1]),z[0]]));
const inv=(x,y)=>{let d=vsub(y,x),r=dot(d,d);A(cmp(r,R(0))>0);return scale(div(R(1),r),d)};
function canonBetter(x,y){if(x.B.length!==y.B.length)return x.B.length<y.B.length;for(let k=0;k<x.B.length;k++)if(x.B[k]!==y.B[k])return x.B[k]<y.B[k];return cmp(x.q[0],y.q[0])<0||(cmp(x.q[0],y.q[0])===0&&cmp(x.q[1],y.q[1])<0)}
function optimize(V,type){let best={q:Z,B:[],val:R(0)},feas=[];function test(q,B){let val;if(type==="L"){val=p2(q);if(cmp(q[0],R(0))<=0||cmp(val,R(0))<=0)return}else{if(!fR(q))return;val=q[0];feas.push(q)}let cand={q,B:B.filter(x=>x>=0).sort((a,b)=>a-b),val};if(cmp(val,best.val)>0||(cmp(val,best.val)===0&&canonBetter(cand,best)))best=cand}
for(let v of V)test(v.w,[v.id]);for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){let p=V[i].w,d=vsub(V[j].w,p),tt=[];if(type==="L"){let aa=p2(d),bb=sub(mul(p[0],d[0]),mul(p[1],d[1]));if(cmp(aa,R(0))<0)tt.push(div(ng(bb),aa))}else for(let s of [-1,1]){let a=sub(mul(R(3),d[0]),mul(R(4*s),d[1])),b=sub(mul(R(3),p[0]),mul(R(4*s),p[1]));if(cmp(a,R(0)))tt.push(div(ng(b),a))}
for(let t of tt)if(cmp(t,R(0))>0&&cmp(t,R(1))<0)test(vadd(p,scale(t,d)),[V[i].id,V[j].id])}
if(type==="R"){best.slater=feas.some(strictR);if(!best.slater)for(let i=0;i<feas.length;i++)for(let j=i+1;j<feas.length;j++)if(strictR(scale(R(1,2),vadd(feas[i],feas[j]))))best.slater=true}
stats.selectors++;return best}
function lambdaInterval(V,q){let eta=[R(9,25),cmp(q[1],R(0))>0?R(-12,25):R(12,25)],lo=R(0),hi=null;for(let p of V){let d=vsub(p.w,q),a=dot(eta,d),b=d[0];if(cmp(a,R(0))===0){if(cmp(b,R(0))>0)return {eta,empty:true};continue}let x=div(ng(b),a);if(cmp(a,R(0))>0){if(hi===null||cmp(x,hi)<0)hi=x}else if(cmp(x,lo)>0)lo=x}return{eta,lo,hi,empty:hi!==null&&cmp(lo,hi)>0}}
function dualZero(V,w){let lo=R(-1),hi=R(1);for(let p of V){let [x,y]=p.w;if(cmp(y,R(0))===0){A(cmp(x,R(0))<=0);continue}let t=div(ng(x),y);if(cmp(y,R(0))>0){if(cmp(t,hi)<0)hi=t}else if(cmp(t,lo)>0)lo=t}A(cmp(lo,hi)<=0);let a=add(w[0],mul(lo,w[1])),b=add(w[0],mul(hi,w[1]));return cmp(a,R(0))>0&&cmp(b,R(0))>0}
function physSign(g,h,W,z,d){let s=cmp(dot(g,W),h),k=untrans(g,z),t=cmp(dot(k,d),mul(h,dot(d,d)));A(s===t,"original-space ball");stats.physicalBalls++;return s}

function zeroClosed(V,w,type){let lo=type==="L"?R(-1):R(-4,3),hi=type==="L"?R(1):R(4,3);for(let p of V){let [x,y]=p.w;if(cmp(y,R(0))===0){A(cmp(x,R(0))<=0);continue}let t=div(ng(x),y);if(cmp(y,R(0))>0){if(cmp(t,hi)<0)hi=t}else if(cmp(t,lo)>0)lo=t}A(cmp(lo,hi)<=0);let a=add(w[0],mul(lo,w[1])),b=add(w[0],mul(hi,w[1]));return Math.min(cmp(a,R(0)),cmp(b,R(0)))}
function closedClass(V,old,w,z,d,type){if(cmp(old.val,R(0))===0){if(type==="L")stats.closedLzero++;else stats.closedRzero++;return zeroClosed(V,w,type)}if(type==="L")return physSign([old.q[0],ng(old.q[1])],old.val,w,z,d);
if(strictR(old.q))return physSign([R(1),R(0)],old.val,w,z,d);let L=lambdaInterval(V,old.q);if(old.slater){A(!L.empty&&L.hi!==null);return Math.min(...[L.lo,L.hi].map(a=>physSign(vadd([R(1),R(0)],scale(a,L.eta)),old.val,w,z,d)))}
let s=cmp(dot(L.eta,w),R(0));if(L.empty){stats.closedRnonSlaterEmpty++;return s}A(L.hi===null);stats.closedRnonSlaterRay++;return Math.min(s,physSign(vadd([R(1),R(0)],scale(L.lo,L.eta)),old.val,w,z,d))}
function transition(V,old,next,w,newid,z,d,type){stats.optimizerTransitions++;let changed=!eq(old.B,next.B)||!eqvec(old.q,next.q);A(changed===next.B.includes(newid),"basis insertion iff");if(changed)stats.changed++;let inc=cmp(next.val,old.val)>0;A(cmp(next.val,old.val)>=0);let cc=closedClass(V,old,w,z,d,type);if(cc<0){stats.closedOutside++;A(!changed&&!inc,"outside closed shape")}else if(cc>0){stats.closedInside++;A(inc,"inside closed shape")}else{stats.closedBoundary++;if(inc)stats.closedBoundaryInc++;if(changed&&!inc)stats.closedBoundaryBasis++}if(changed&&!inc)A(cc===0);if(type==="L"){if(cmp(old.val,R(0))>0){stats.Lpos++;let g=[old.q[0],ng(old.q[1])],h=old.val,s=physSign(g,h,w,z,d);A(inc===(s>0),"Lorentz strict");if(s<0)A(!changed);if(s===0){stats.LposTie++;A(eqvec(old.q,next.q));if(changed)stats.LbasisTie++}if(inc)stats.LposInc++}
else{stats.Lzero++;let test=dualZero(V,w);A(test===inc,"zero activation");if(inc)stats.LzeroActivate++}}
else if(old.slater){stats.RSlater++;A(cmp(old.val,R(0))>0);let G;if(strictR(old.q))G=[[R(1),R(0)]];else{let L=lambdaInterval(V,old.q);A(!L.empty&&L.hi!==null,"Slater compact lambda");G=[vadd([R(1),R(0)],scale(L.lo,L.eta)),vadd([R(1),R(0)],scale(L.hi,L.eta))];stats.doubleBall++}let s=G.map(g=>physSign(g,old.val,w,z,d));A(inc===s.every(x=>x>0),"radial strict");if(s.some(x=>x<0))A(!changed);else if(s.some(x=>x===0)){stats.RSlaterTie++;if(changed)stats.RbasisTie++}else if(inc)stats.RSlaterStrict++}
else if(cmp(old.val,R(0))>0){stats.RnonSlater++;let L=lambdaInterval(V,old.q),s=cmp(dot(L.eta,w),R(0));if(s<0){A(!changed);stats.RnonSlaterNeg++}else if(s>0){stats.RnonSlaterPos++;if(L.empty)A(inc);else{let g=vadd([R(1),R(0)],scale(L.lo,L.eta));let t=physSign(g,old.val,w,z,d);A(inc===(t>0))}}}
return changed}
function parse(P){return P.map(p=>p.map(a=>Array.isArray(a)?R(...a):R(a)))}
let inputs=[
[[0,0],[2,1],[3,-2],[-1,4],[-3,-1],[5,0],[1,-3]],
[[0,0],[[2,5],[1,5]],[[2,5],[-1,5]],[[1,2],0],[0,3],[-1,0]],
[[0,0],[[4,25],[3,25]],[[8,100],[6,100]],[-2,0],[1,0],[1,-1]],
[[0,0],[1,2],[2,5],[-3,2],[0,-2],[3,0]]
];
let banks=[];for(let raw of inputs){let P=parse(raw),n=P.length,tab=new Map(),W=Array.from({length:n},(_,i)=>dirs.map(z=>P.map((p,j)=>i===j?null:trans(inv(P[i],P[j]),z))));
const make=(mask,x,k)=>[{id:-1,w:Z},...Array.from({length:n},(_,j)=>j).filter(j=>j!==x&&(mask>>j&1)).map(j=>({id:j,w:W[x][k][j]}))];
let maxChanged=0,totalChanged=0,totTransitions=0,identities=0;
for(let mask=1;mask<1<<n;mask++)for(let x=0;x<n;x++)if(mask>>x&1)for(let k=0;k<dirs.length;k++){let V=make(mask,x,k);for(let typ of ["L","R"])tab.set(mask+","+x+","+k+","+typ,optimize(V,typ))}
for(let mask=1;mask<1<<n;mask++){let sumCh=0,sumBases=0;for(let x=0;x<n;x++)if(mask>>x&1)for(let k=0;k<dirs.length;k++)for(let typ of ["L","R"])sumBases+=tab.get(mask+","+x+","+k+","+typ).B.length;
for(let y=0;y<n;y++)if(mask>>y&1){let prev=mask^(1<<y),ch=0;for(let x=0;x<n;x++)if(prev>>x&1)for(let k=0;k<dirs.length;k++){let V=make(prev,x,k),w=W[x][k][y],d=vsub(P[y],P[x]);for(let typ of ["L","R"]){let old=tab.get(prev+","+x+","+k+","+typ),next=tab.get(mask+","+x+","+k+","+typ);if(transition(V,old,next,w,y,dirs[k],d,typ))ch++;totTransitions++}}sumCh+=ch;totalChanged+=ch;if(ch>maxChanged)maxChanged=ch}
A(sumCh===sumBases,"exact backward incidence identity");stats.recourseIdentities++;identities++}

for(let mask=1;mask<1<<n;mask++)for(let x=0;x<n;x++)if(mask>>x&1)for(let k=0;k<dirs.length;k++)for(let typ of ["L","R"]){let V=make(mask,x,k),old=tab.get(mask+","+x+","+k+","+typ),Y=[];for(let y=0;y<n;y++)if(!(mask>>y&1)){let next=tab.get((mask|1<<y)+","+x+","+k+","+typ);if(cmp(next.val,old.val)>0)Y.push(y)}
function testMid(v){A(!eqvec(P[x],v),"source not intermediate");let w=trans(inv(P[x],v),dirs[k]),q=optimize(V.concat([{id:n,w}]),typ);A(cmp(q.val,old.val)>0,"physical convexity");}
for(let j of Y){testMid(scale(R(1,2),vadd(P[x],P[j])));stats.closerTests++}for(let j=0;j<Y.length;j++)for(let l=j+1;l<Y.length;l++){testMid(scale(R(1,2),vadd(P[Y[j]],P[Y[l]])));stats.convexityTests++}}
banks.push({P:raw,n,selectors:tab.size,transitions:totTransitions,changed:totalChanged,maxChanged,identities});stats.banks++}

let q=[R(4),R(3),R(0)],p=[R(8),R(6),R(1)],eta=[R(9,25),R(-12,25),R(0)],h=q[0],special=[];
A(cmp(dot(eta,q),R(0))===0&&cmp(dot(eta,p),R(0))===0&&cmp(p[0],h)>0);
function f3(v){return cmp(v[0],R(0))>=0&&cmp(mul(R(16),add(sq(v[1]),sq(v[2]))),mul(R(9),sq(v[0])))<=0}
A(f3(q)&&!f3(p)&&cmp(p[2],R(0))>0);
function phys(w){return scale(div(R(1),dot(w,w)),w)}
for(let e of [{w:[R(1),R(0),R(0)],expected:1,hit:[R(25,4),R(9,2),R(3,4)]},{w:[R(1),R(1),R(0)],expected:-1},{w:[R(8),R(6),R(-1)],expected:0,hit:[R(8),R(6),R(0)]},{w:[R(2),R(3,2),R(0)],expected:0}]){
let s=cmp(dot(eta,e.w),R(0));A(s===e.expected);A(cmp(dot(eta,phys(e.w)),R(0))===s);if(e.hit){A(f3(e.hit)&&cmp(e.hit[0],h)>0);let hh=s>0?vadd(scale(R(3,4),p),scale(R(1,4),e.w)):scale(R(1,2),vadd(p,e.w));A(eqvec(e.hit,hh))}else if(s===0)A(f3(e.w)&&cmp(e.w[0],h)<0&&cmp(e.w[2],R(0))===0);special.push({w:e.w.map(a=>a.map(String)),physical:phys(e.w).map(a=>a.map(String)),closedClass:s,strictIncrease:!!e.hit,strictWitness:e.hit?.map(a=>a.map(String))});
}
return{stats,banks,dirCoordinates:dirs.map(z=>z.map(x=>x.map(String))),radialC:[4,5],nonSlaterEmpty3D:{q:q.map(a=>a.map(String)),p:p.map(a=>a.map(String)),physicalQ:phys(q).map(a=>a.map(String)),physicalP:phys(p).map(a=>a.map(String)),cases:special}};

})(),null,2));
