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

const sumQ=a=>a.reduce((s,x)=>add(s,x),zero),dotQ=(a,b)=>sumQ(a.map((x,i)=>mul(x,b[i]))),normQ=a=>dotQ(a,a),vsub=(a,b)=>a.map((x,i)=>sub(x,b[i]));

const absQ=a=>a[0]<0n?neg(a):a;
let rows=[],queries=[];
for(let x=-3n;x<=3n;x++)for(let y of [-2n,1n,4n])for(let z of [-1n,3n])rows.push({kind:0,R:[x*x,x,y,z,1n].map(Q0=>Q(Q0))});
for(let y of [-2n,1n,4n])for(let z of [-1n,3n]){
 rows.push({kind:1,R:[1n,0n,y,z,0n].map(Q0=>Q(Q0))});
 rows.push({kind:2,R:[0n,0n,y,z,0n].map(Q0=>Q(Q0))});
}
for(let a of [-2n,0n,3n])for(let c of [-3n,0n,5n])for(let d of [-7n,0n,2n])queries.push([a,1n,c,d,-1n].map(Q0=>Q(Q0)));
let st={strictRowsByChart:[0,0,0],trueParameterRows:rows.length,originalQueries:queries.length,exactChartScoreMatches:0,zeroKernelQueryIntervals:0,querySectors:[0,0,0,0],strictBallSignsAfterSector:0,positiveRadiusChecks:0,actualBallPowerChecks:0};
for(let r of rows){let [U,x,y,z,V]=r.R;ok(cmp(sq(x),mul(U,V))===0&&cmp(U,zero)>=0&&cmp(V,zero)>=0,"actual future Lorentz row");st.strictRowsByChart[r.kind]++}
for(let f of queries){let [a,b,c,d,e]=f;
 for(let r of rows){let [U,x,y,z,V]=r.R,score=dotQ(r.R,f),normal;
 if(r.kind===0)normal=sumQ([mul(a,sq(x)),mul(b,x),mul(c,y),mul(d,z),e]);
 else if(r.kind===1)normal=sumQ([a,mul(c,y),mul(d,z)]);
 else normal=sumQ([mul(c,y),mul(d,z)]);
 ok(cmp(normal,score)===0,"exact chart score");st.exactChartScoreMatches++}
 if(cmp(c,zero)===0&&cmp(d,zero)===0){let seq=[];for(let x=-3n;x<=3n;x++){let v=sumQ([mul(a,Q(x*x)),mul(b,Q(x)),e]);seq.push(cmp(v,zero)<0)}let runs=seq.reduce((s,x,i)=>s+(x&&!seq[i-1]?1:0),0);ok(runs<=2,"quadratic range at most two x intervals");st.zeroKernelQueryIntervals++;continue}
 let sector,coefC,coefD;const bigger=cmp(absQ(c),absQ(d))>=0;
 if(bigger){if(cmp(c,zero)>0){sector=0;coefC=c;coefD=d}else{sector=1;coefC=neg(c);coefD=d}}
 else{if(cmp(d,zero)>0){sector=2;coefC=d;coefD=c}else{sector=3;coefC=neg(d);coefD=c}}
 ok(cmp(coefC,zero)>0,"chosen query sector positive kernel");st.querySectors[sector]++;
 let lam=Q(1n,1n<<24n),eps=sq(lam),Uq=add(coefC,mul(lam,add(a,e))),Lq=[b,add(div(coefC,lam),mul(two,a)),div(coefD,lam)],K=div(a,lam),C=Lq.map(z=>neg(div(z,mul(two,Uq)))),r2=sub(normQ(C),div(K,Uq));ok(cmp(Uq,zero)>0&&cmp(r2,zero)>0,"true positive sector sphere");st.positiveRadiusChecks++;
 for(let r of rows.filter(r=>r.kind===0)){let [U,x,y,z,V]=r.R,yp=sector===0?y:sector===1?neg(y):sector===2?z:neg(z),zp=sector<2?z:y,w=[x,sub(mul(lam,yp),one),mul(lam,zp)],H=normQ(w),Vb=mul(lam,H),p=w.map(q=>div(q,Vb)),pow=sub(r2,normQ(vsub(p,C))),score=dotQ(r.R,f);
 let adjusted=add(score,mul(a,mul(eps,add(sq(yp),sq(zp)))));ok(cmp(adjusted,neg(mul(pow,mul(Vb,Uq))))===0,"actual sector sphere power");st.actualBallPowerChecks++;
 if(cmp(score,zero)!==0){ok((cmp(pow,zero)>0)===(cmp(score,zero)<0),"original strict sign preserved in sector");st.strictBallSignsAfterSector++;}
 }
}
console.log({complete:true,physicalAndChart:st});
