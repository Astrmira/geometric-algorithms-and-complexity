'use strict';
// Independent rational real-sphere local-cap check, no rounded membership tests.
const B=BigInt,gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a;};
const Q=(a,b=1n)=>{a=B(a);b=B(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];};
const add=(a,b)=>Q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{let d=a[0]*b[1]-a[1]*b[0];return d<0n?-1:d>0n?1:0;};
const floor=a=>a[0]>=0n?a[0]/a[1]:-((-a[0]+a[1]-1n)/a[1]),abs=a=>a[0]<0n?neg(a):a;
const dot=(a,b)=>a.reduce((z,x,j)=>add(z,mul(x,b[j])),Q(0)),sqr=a=>mul(a,a),dist=(a,b)=>dot(a.map((x,j)=>sub(x,b[j])),a.map((x,j)=>sub(x,b[j]))),scale=(a,s)=>a.map(x=>mul(x,s)),plus=(a,b)=>a.map((x,j)=>add(x,b[j])),minus=(a,b)=>a.map((x,j)=>sub(x,b[j]));
const A=(x,m)=>{if(!x)throw Error(m);},min=a=>a.reduce((x,y)=>cmp(x,y)<=0?x:y),max=a=>a.reduce((x,y)=>cmp(x,y)>=0?x:y);
function rotation([w,x,y,z]){let d=w*w+x*x+y*y+z*z;return [[w*w+x*x-y*y-z*z,2*(x*y-w*z),2*(x*z+w*y)],[2*(x*y+w*z),w*w-x*x+y*y-z*z,2*(y*z-w*x)],[2*(x*z-w*y),2*(y*z+w*x),w*w-x*x-y*y+z*z]].map(row=>row.map(v=>Q(v,d)));}
const rot=(M,x)=>M.map(v=>dot(v,x));
let stats={physicalBanks:0,marks:0,actualCircleDirections:0,planeNormalApprox:0,querySphereChecks:0,thickBoxCorners:0,coordinateZeroWidth:0,physicalInsideCaps:0,physicalMissesInsideCaps:0,crowdedFixtures:0,allNearCloneFixtures:0,maxActualCrowding:0};
for(let z=1;z<=32;z++){
 let s=Q(1,6+z%7),r=Q(1+z%9),r2=sqr(r),eps=Q(1,1000000000000n),eta=Q(1,8),M=rotation(z%8===3?[1,0,0,0]:[z+1,2,z%5+1,3-z%4]),C=[Q(z-11),Q(z%7),Q(z%5-3)],[a,b]=[[Q(4,5),Q(3,5)],[Q(12,13),Q(5,13)],[Q(20,101),Q(99,101)],[Q(0),Q(1)]][z%4],n=rot(M,[a,Q(0),b]),X=plus(C,scale(n,r)),P=[],I=[];
 let s2=sqr(s),R0=B((6+z%7)*8),nn=n.map(v=>Q(floor(add(mul(v,Q(R0)),Q(1,2))),R0));
 A(cmp(dist(nn,n),sqr(div(s,Q(4))))<=0,'rational grid normal');stats.planeNormalApprox++;
 let j=nn.reduce((h,v,i)=>cmp(abs(v),abs(nn[h]))>0?i:h,0),rest=[0,1,2].filter(h=>h!==j);A(cmp(abs(nn[j]),Q(1,3))>=0,'well-conditioned chart');
 const chart=p=>[dot(nn,minus(p,X)),...rest.map(i=>sub(p[i],X[i]))];
 function unchart(v){let y=[Q(0),Q(0),Q(0)];for(let i=0;i<2;i++)y[rest[i]]=v[i+1];y[j]=div(sub(v[0],dot(nn,y)),nn[j]);return plus(X,y);}
 for(let i=0;i<9;i++){let t=mul(s,Q(i-4,24)),t2=sqr(t),den=add(Q(1),t2),u=rot(M,[mul(a,div(sub(Q(1),t2),den)),mul(a,div(mul(Q(2),t),den)),b]),P0=plus(C,scale(u,r)),actual=plus(C,scale(u,mul(r,sub(Q(1),mul(eps,Q(i+1))))));A(cmp(dot(u,u),Q(1))===0&&cmp(dist(P0,X),sqr(mul(s,r)))<=0,'actual sphere chord');
 A(cmp(dist(actual,P0),sqr(mul(s2,r)))<=0&&cmp(dist(actual,C),r2)<0,'true mark near own actual sphere');stats.actualCircleDirections++;I.push(P.length);P.push(actual);stats.marks++;
 for(let l=1;l<=11;l++)P.push(plus(C,scale(u,mul(r,add(Q(1),mul(eps,Q(l)))))));}
 // An actual far miss not associated with a mark, verifies the filter excludes arbitrary stock.
 P.push(plus(C,scale(n,mul(r,Q(9)))));
 let marks=I.map(i=>chart(P[i])),box=marks[0].map((_,h)=>{let a=min(marks.map(v=>v[h])),b=max(marks.map(v=>v[h])),c=div(add(a,b),Q(2)),l=mul(div(sub(b,a),Q(2)),add(Q(1),eta));if(cmp(a,b)===0)stats.coordinateZeroWidth++;return[sub(c,l),add(c,l)];});
 function bound(y){let dx=minus(y,X),rad=dist(y,C),nd=abs(dot(n,dx));
 A(cmp(dist(y,X),sqr(mul(Q(32),mul(s,r))))<=0,'physical lateral cap');
 A(cmp(nd,mul(Q(16),mul(s2,r)))<=0,'physical normal cap');
 A(cmp(abs(sub(rad,r2)),mul(Q(1100),mul(s2,r2)))<=0,'squared radial shell');}
 for(let k=0;k<8;k++){let v=box.map((x,h)=>x[(k>>h)&1]);let y=unchart(v);A(chart(y).every((x,j)=>cmp(x,v[j])===0),'actual inverse normal chart');bound(y);stats.thickBoxCorners++;}
 let hits=0,misses=0;
 for(let i=0;i<P.length;i++){let trueHit=cmp(dist(P[i],C),r2)<=0;A(trueHit===I.includes(i),'actual sphere membership');stats.querySphereChecks++;
 let v=chart(P[i]),inside=v.every((x,h)=>cmp(x,box[h][0])>=0&&cmp(x,box[h][1])<=0);if(!inside)continue;
 bound(P[i]);stats.physicalInsideCaps++;if(trueHit)hits++;else{misses++;stats.physicalMissesInsideCaps++;}}
 A(hits===I.length,'all true marks retained');if(misses>=I.length*5)stats.crowdedFixtures++;if(misses===I.length*11)stats.allNearCloneFixtures++;
 stats.maxActualCrowding=Math.max(stats.maxActualCrowding,(hits+misses)/hits);stats.physicalBanks++;
}
console.log(JSON.stringify({complete:true,...stats},null,2));