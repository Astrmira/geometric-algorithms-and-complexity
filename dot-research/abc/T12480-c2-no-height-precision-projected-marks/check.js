"use strict";
const K=160,M=16,S=100000000n,H=2n*S*BigInt(K*K),rad=10n*H,step=19n*H;
const q=Array.from({length:K},(_,i)=>[S*BigInt(i),S*BigInt(i*i)]),points=[],map=new Map(),cols=[];
let counts={colors:K,balls:M,parabolicTripleDetChecks:0,actualBallSigns:0,overlapChecks:0,separatorChecks:0,affineCrossings:0,nearLineColorChecks:0,maximumNearLineColors:0,distinctMarks:0,sharedMarks:0};
if(2n*S*S<=8n*H)throw Error("scale too small");
for(let i=0;i<K;i++)for(let j=i+1;j<K;j++)for(let l=j+1;l<K;l++){
 const a=q[i],b=q[j],c=q[l],det=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 const expect=S*S*BigInt((j-i)*(l-i)*(l-j));
 if(det!==expect||det<=8n*H)throw Error("three disks line width");
 counts.parabolicTripleDetChecks++;
}
let seed=105783;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
const abs=x=>x<0n?-x:x;
function pt(x,y,z,g){let k=[x,y,z].join(",");if(map.has(k))return map.get(k);let p=points.length;points.push({x,y,z,g});map.set(k,p);return p;}
for(let i=0;i<M;i++){
 let ids=[];for(let g=0;g<K;g++){
  const [x,y]=q[g];
  if(i>0&&g===(i-1)%K){ids.push(pt(x,y,BigInt(i-1)*step+step/2n,g));}
  else if(i<M-1&&g===i%K){ids.push(pt(x,y,BigInt(i)*step+step/2n,g));}
  else ids.push(pt(x+BigInt(rnd(3)-1),y+BigInt(rnd(3)-1),BigInt(i)*step+BigInt(rnd(5)-2),g));
 }
 if(new Set(ids).size!==K)throw Error("mark uniqueness");
 cols.push(new Set(ids));
}
counts.distinctMarks=points.length;counts.sharedMarks=M*K-points.length;
const R2=rad*rad;
for(let i=0;i<M;i++){
 const z=BigInt(i)*step;
 for(let p=0;p<points.length;p++){
  const a=points[p],d=a.x*a.x+a.y*a.y+(a.z-z)**2n,inside=d<R2;
  if(inside!==cols[i].has(p))throw Error("actual ball signs");
  const [x,y]=q[a.g];if((a.x-x)**2n+(a.y-y)**2n>4n)throw Error("carrier radius");
  counts.actualBallSigns++;
 }
}
for(let i=0;i<M;i++)for(let j=i+1;j<M;j++){
 const A=BigInt(i+j)*step/2n,overlap=[...cols[i]].filter(p=>cols[j].has(p)).length;
 if(overlap!==(j===i+1?1:0))throw Error("overlap");
 counts.overlapChecks++;
 for(let p of cols[i])if(!cols[j].has(p)){if(points[p].z>=A)throw Error("separator lower");counts.separatorChecks++;}
 for(let p of cols[j])if(!cols[i].has(p)){if(points[p].z<=A)throw Error("separator upper");counts.separatorChecks++;}
}
for(let a=0;a<1200;a++){
 const g=rnd(K),[x,y]=q[g];
 let A=BigInt(rnd(231)-115),B=BigInt(rnd(231)-115);if(!A&&!B)A=1n;
 const p=[x+BigInt(rnd(3)-1),y+BigInt(rnd(3)-1)],v=[x+BigInt(rnd(3)-1),y+BigInt(rnd(3)-1)];
 let s1=A*p[0]+B*p[1],s2=A*v[0]+B*v[1];if(s1===s2)continue;
 let C=-(s1+s2);A*=2n;B*=2n;
 let z1=A*p[0]+B*p[1]+C,z2=A*v[0]+B*v[1]+C;
 if(z1*z2>=0n)throw Error("cross signs");
 const Q=A*A+B*B,dd=A*x+B*y+C;
 if(dd*dd>4n*Q)throw Error("zero line crossing disk");
 counts.affineCrossings++;
 let near=0;for(const [xx,yy]of q){let z=A*xx+B*yy+C;if(z*z<=4n*Q)near++;counts.nearLineColorChecks++;}
 if(near>2)throw Error("line hits >2 disks");
 counts.maximumNearLineColors=Math.max(counts.maximumNearLineColors,near);
}
console.log(JSON.stringify(counts,null,2));
