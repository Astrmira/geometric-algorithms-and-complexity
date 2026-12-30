/* Exact quadratic-radical covariance orientation minimax and finite Gaussian comparison control. */
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sgn=a=>a[0]<0n?-1:a[0]>0n?1:0,cmp=(a,b)=>sgn(sub(a,b)),zero=R(0),one=R(1),two=R(2),V=(x,y)=>[R(x),R(y)],va=(a,b)=>a.map((x,i)=>add(x,b[i])),vs=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,s)=>a.map(x=>mul(x,s)),dot=(a,b)=>add(mul(a[0],b[0]),mul(a[1],b[1])),norm=a=>dot(a,a),d2=(p,q)=>norm(vs(p,q)),cr=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0])),ori=(a,b,c)=>sgn(cr(vs(b,a),vs(c,a))),ser=a=>a.map(String),coord=p=>p.map(a=>a.map(String)),keyP=p=>p.map(a=>a.join("/")).join(",");
function lineKey(v,b){let A=[v[0],v[1],b].map((x,i)=>x[0]*[v[0],v[1],b].reduce((s,y,j)=>s*(j===i?1n:y[1]),1n)),g=A.reduce(gcd,0n);A=A.map(x=>x/g);if(A[0]<0n||(A[0]===0n&&A[1]<0n))A=A.map(x=>-x);return A.join(",")}
function fromKey(k){let a=k.split(",").map(x=>R(x));return {v:a.slice(0,2),b:a[2],ann:new Map(),points:new Set()}}


const rat=x=>Array.isArray(x)?R(x[0],x[1]):R(x),vec=x=>x.map(rat),sq=x=>mul(x,x),D=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),zero),norm2=a=>D(a,a),absR=x=>sgn(x)<0?neg(x):x;
function sign1(a,b,d){let x=sgn(a),y=sgn(b);if(!sgn(d))return x;if(!x)return y;if(!y||x===y)return x;return x*cmp(sq(a),mul(sq(b),d))}
function sign2(a,b,d,c,e){let x=sign1(a,b,d),y=sgn(c)*sgn(e);if(!x)return y;if(!y||x===y)return x;let aa=sub(add(sq(a),mul(sq(b),d)),mul(sq(c),e)),bb=mul(two,mul(a,b));return x*sign1(aa,bb,d)}
const acmp=(x,y)=>sign2(sub(x.a,y.a),x.b,x.d,neg(y.b),y.d),alg=(a,b,d)=>({a,b,d}),algSer=q=>({a:ser(q.a),b:ser(q.b),d:ser(q.d)}),av=(A,B)=>alg(add(A.a,B.a),add(A.b,B.b),A.d),am=(A,r)=>alg(mul(A.a,r),mul(A.b,r),A.d),aq=A=>alg(add(sq(A.a),mul(sq(A.b),A.d)),mul(two,mul(A.a,A.b)),A.d);
function aff(row,p){return alg(add(row.A,D(row.U,p.a)),D(row.U,p.b),p.d)}
function lineRows(A,large,small){let plus=div(add(large,small),two),minus=div(sub(large,small),two);return A.map(z=>{let [x,y]=z.a.map(t=>div(t,z.b));return {A:mul(plus,add(sq(x),sq(y))),U:[mul(minus,sub(sq(x),sq(y))),mul(sub(large,small),mul(x,y))]}})}
function at(p){return p.a.map((a,i)=>alg(a,p.b[i],p.d))}
function minOrient(rows){let C=[];for(let i=0;i<rows.length;i++){let u=rows[i].U,q=norm2(u);if(sgn(q))for(let t of [-1,1])C.push({a:[zero,zero],b:scale(u,div(R(t),q)),d:q,kind:[i]})}
for(let i=0;i<rows.length;i++)for(let j=0;j<i;j++){let u=vs(rows[i].U,rows[j].U),q=norm2(u),c=sub(rows[j].A,rows[i].A),delta=sub(q,sq(c));if(!sgn(q)||sgn(delta)<0)continue;for(let k of sgn(delta)?[-1,1]:[1])C.push({a:scale(u,div(c,q)),b:scale([neg(u[1]),u[0]],div(R(k),q)),d:delta,kind:[i,j]})}
if(!C.length)C.push({a:[one,zero],b:[zero,zero],d:zero,kind:[]});
let best=null,checks=0;for(let p of C){let A=at(p),q=av(aq(A[0]),aq(A[1]));assert(!acmp(q,alg(one,zero,zero)));let V=rows.map(r=>aff(r,p));if(p.kind.length===2)assert(acmp(V[p.kind[0]],V[p.kind[1]])===0);
let val=V.reduce((a,b)=>acmp(a,b)>=0?a:b);checks+=V.length;if(!best||acmp(val,best.val)<0)best={p,val,ties:1};else if(acmp(val,best.val)===0)best.ties++}
let sampled=0;for(let q=-80;q<=80;q++){let t=R(q,20),t2=sq(t),den=add(one,t2),p={a:[div(sub(one,t2),den),div(mul(two,t),den)],b:[zero,zero],d:zero};let val=rows.map(r=>aff(r,p)).reduce((a,b)=>acmp(a,b)>=0?a:b);assert(acmp(best.val,val)<=0);sampled++}let p={a:[R(-1),zero],b:[zero,zero],d:zero};assert(acmp(best.val,rows.map(r=>aff(r,p)).reduce((a,b)=>acmp(a,b)>=0?a:b))<=0);sampled++;
return {candidateCount:C.length,checks,sampled,best:{kind:best.p.kind,point:at(best.p).map(algSer),value:algSer(best.val),tiedCandidateRepresentations:best.ties}}}
let banks=[],seed=16879;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function run(raw,large,small,name){let A=raw.map(([a,b])=>({a:vec(a),b:rat(b)})),rows=lineRows(A,rat(large),rat(small));let res=minOrient(rows);banks.push({raw,large,small,name,...res});return res}
let raw=[[[[3,10],[4,5]],1],[[[5,26],[-12,13]],1]];let actual=run(raw,4,1,"unique cusp unequal derivatives");
assert(!acmp({a:rat(actual.best.value.a),b:rat(actual.best.value.b),d:rat(actual.best.value.d)},alg(one,zero,zero)));
run([[[1,0],1],[[-1,0],1],[[0,1],2]],5,1,"opposite directions same rate functions");
run([[[1,2],3],[[1,2],3],[[1,2],5]],4,1,"duplicate and dominated");
run([[[1,0],1],[[0,1],1]],3,1,"two symmetric optimum rotations");
run([[[2,-1],7],[[3,4],2]],1,1,"isotropic degeneracy");
for(let b=0;b<30;b++){let A=[],m=3+rnd(6);while(A.length<m){let x=rnd(13)-6,y=rnd(13)-6;if(x||y)A.push([[x,y],1+rnd(6)])}let v=1+rnd(3);run(A,v+1+rnd(5),v,"random rational rows")}
let a=raw.map(z=>vec(z[0])),P=a.map(x=>scale(x,div(two,norm2(x)))),phys=0,rate=0;
for(let i=-30;i<=30;i++)for(let j=-30;j<=30;j++){let q=[R(i,10),R(j,10)],inside=a.every(x=>cmp(D(x,q),one)<=0),direct=P.every(p=>cmp(norm2(q),norm2(vs(p,q)))<=0);assert(inside===direct);phys++}
function F(a,t){let den=add(one,sq(t));return add(norm2(a),div(mul(R(3),sq(add(a[0],mul(a[1],t)))),den))}
for(let j=-1000;j<=1000;j++){let t=R(j,131),Fs=a.map(x=>F(x,t));assert(j?Fs.some(x=>cmp(x,one)>0):Fs.every(x=>!cmp(x,one)));rate++}assert(a.every(x=>cmp(add(norm2(x),mul(R(3),sq(x[1]))),one)>0));rate++;
let derivatives=a.map(x=>neg(mul(R(6),mul(x[0],x[1]))));assert(!cmp(derivatives[0],R(-36,25))&&!cmp(derivatives[1],R(180,169)));
let dotWhitened=add(mul(R(4),mul(a[0][0],a[1][0])),mul(a[0][1],a[1][1]));assert(!cmp(dotWhitened,R(-33,65)));
const smax=R(1,256),denMax=add(one,div(sq(smax),R(16))),xy=x=>mul(x[0],x[1]),dy=x=>sub(sq(x[1]),sq(x[0])),nomMax=a.map(x=>mul(R(3,2),sub(div(mul(dy(x),smax),R(16)),div(xy(x),two))));
assert(cmp(div(nomMax[0],denMax),R(-179,1000))<=0);assert(cmp(nomMax[1],R(67,500))<=0);assert(sgn(nomMax[0])<0&&sgn(nomMax[1])>0);
function expUpper(x){if(sgn(x)<0)return add(add(one,x),div(sq(x),two));assert(cmp(x,R(3))<0);return add(add(one,x),div(sq(x),mul(two,sub(one,div(x,R(3))))))}
let tiltedUpper=add(expUpper(R(-179,1000)),mul(add(one,mul(R(67,500),smax)),expUpper(R(67,500))));
let reciprocal=div(one,smax),jointUpper=div(one,add(add(one,reciprocal),div(sq(reciprocal),two))),baseLower=sub(div(two,add(one,smax)),jointUpper);
assert(cmp(tiltedUpper,R(991,500))<0&&cmp(baseLower,R(249,125))>0&&cmp(tiltedUpper,baseLower)<0);
let finite=[];for(let p of [16,32,64,128,256,1024]){let s=R(1,p*p),t=div(neg(s),R(4)),Fs=a.map(x=>F(x,t)),E=Fs.map(f=>div(sub(f,one),mul(mul(two,s),f))),up=Fs.map((f,i)=>mul(div(add(one,f),two),expUpper(E[i]))).reduce(add,zero),q=div(one,s),lo=sub(div(two,add(one,s)),div(one,add(add(one,q),div(sq(q),two))));assert(cmp(up,lo)<0);finite.push({sigma:ser(R(1,p)),tan:ser(t),F:Fs.map(ser),scaledTiltedUpper:ser(up),scaledBaseLower:ser(lo)})}
let result={banks,reflectionSites:P.map(coord),physChecks:phys,rateChecks:rate,derivatives:derivatives.map(ser),activeCorrelation:ser(dotWhitened),tStarRatio:ser(R(125,169)),uniformProof:{sigmaMax:ser(R(1,16)),exponent1Upper:ser(div(nomMax[0],denMax)),exponent2Upper:ser(nomMax[1]),tiltedUpper:ser(tiltedUpper),baseLower:ser(baseLower)},finite};if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("A1CovRotateData",result);text({banks:banks.length,candidates:banks.reduce((s,x)=>s+x.candidateCount,0),checks:banks.reduce((s,x)=>s+x.checks,0),sampled:banks.reduce((s,x)=>s+x.sampled,0),physical:phys,rate,finite:finite.length,uniform:result.uniformProof})}
