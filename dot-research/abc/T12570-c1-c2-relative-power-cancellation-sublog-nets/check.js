"use strict";
let seed=981773;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
const abs=x=>x<0n?-x:x, sum=a=>a.reduce((a,b)=>a+b,0n),norm=a=>sum(a.map(x=>x*x));
let out={physicalTests:0,originTests:0,zeroCoordinateTests:0,robustHits:0,safeCodeHits:0,conservativeNormChecks:0,ratioChartChecks:0,winnerConstant:0,winnerSquare:0,winnerLinearSameMax:0,winnerLinearOtherMax:0,polygonBanks:0,polygonPoints:0,polygonInside:0,parallelPieces:0,trianglePieces:0,degeneratePieces:0};
for(let trial=0;trial<60000;trial++){
 let p=Array.from({length:3},()=>BigInt(rnd(101)-50)),c=Array.from({length:3},()=>BigInt(rnd(101)-50)),r=BigInt(1+rnd(125)),gammaDen=BigInt([2,4,8,16,32,64][rnd(6)]),D=32n*gammaDen;
 if(trial%17===0)p[rnd(3)]=0n;if(trial%89===0)p=[0n,0n,0n];
 if(trial%137===0){const H=1n<<BigInt(5+rnd(120));p=p.map(x=>x*H);c=c.map(x=>x*H);r*=H;}
 const a=r*r-norm(c),b=c.map(x=>2n*x),linear=b.map((x,j)=>x*p[j]),square=norm(p),g=a+sum(linear)-square,S=abs(a)+sum(linear.map(abs))+square;
 if(g!==r*r-norm(p.map((x,j)=>x-c[j])))throw Error("physical power");
 out.physicalTests++;
 if(!square){out.originTests++;continue;}
 if(p.some(x=>!x))out.zeroCoordinateTests++;
 let m=0;for(let j=1;j<3;j++)if(abs(p[j])>abs(p[m]))m=j;
 const pm2=p[m]*p[m];
 let kap=D;for(let j=0;j<3;j++)if(j!==m)kap+=(p[j]*p[j]*D+pm2-1n)/pm2;
 const effSq=kap*pm2,err=effSq-D*square;
 if(err<0n||err*gammaDen*16n>D*square)throw Error("conservative square");
 out.conservativeNormChecks++;
 const terms=[D*a,...linear.map(x=>D*x),-effSq],gt=sum(terms);
 if(gt>D*g)throw Error("overestimated sphere power");
 let w=0;for(let j=1;j<5;j++)if(abs(terms[j])>abs(terms[w]))w=j;
 const T=abs(terms[w]);
 if(w===0)out.winnerConstant++;else if(w===4)out.winnerSquare++;else if(w-1===m)out.winnerLinearSameMax++;else out.winnerLinearOtherMax++;
 let code=0n;
 for(let j=0;j<5;j++){
  const term=terms[j],aTerm=abs(term);if(!term)continue;
  if(j===w){code+=term>0n?D:-D;continue;}
  let low=aTerm*D/T;if(low===D)low=D-1n;const hi=low+1n;
  if(low*T>aTerm*D||hi*T<aTerm*D)throw Error("closed ratio bin");
  code+=term>0n?low:-hi;
  // Independent ratio identity in the fixed log monomial chart, before logs.
  let num,den;
  if(w===0){den=abs(a);if(j===4){num=kap*pm2;den*=D;}else num=abs(b[j-1])*abs(p[j-1]);}
  else if(w===4){den=kap*pm2;if(j===0)num=D*abs(a);else num=D*abs(b[j-1])*abs(p[j-1]);}
  else {const jj=w-1;den=abs(b[jj])*abs(p[jj]);if(j===0)num=abs(a);else if(j===4){num=kap*pm2;den*=D;}else num=abs(b[j-1])*abs(p[j-1]);}
  if(!den||num*T!==aTerm*den)throw Error("fixed monomial ratio chart");
  out.ratioChartChecks++;
 }
 const robust=g>0n&&g*gammaDen>=S;
 if(code>0n){out.safeCodeHits++;if(g<=0n||gt<=0n)throw Error("safe code false positive");}
 if(robust){out.robustHits++;if(code<=0n)throw Error("robust hit missing code");}
}
function between(v,a,b){return a<=v&&v<=b;}
function det(a,b,c){return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);}
function addTriangle(pieces,vs){
 const d=det(...vs);if(!d)return;
 for(let i=0;i<3;i++){
  const a=vs[i],b=vs[(i+1)%3],dx=a[0]-b[0],dy=a[1]-b[1];
  if(dx!==0&&dy!==0&&dx+dy!==0)throw Error("wrong fixed direction");
 }
 pieces.push((u,y)=>{
  const p=[u,y],D=Math.abs(d),sgn=d>0?1:-1;
  const s=[det(p,vs[1],vs[2])*sgn,det(vs[0],p,vs[2])*sgn,det(vs[0],vs[1],p)*sgn];
  return [0,1,2].some(i=>s[(i+1)%3]>=0&&2*s[(i+1)%3]<=D&&s[(i+2)%3]>=0&&2*s[(i+2)%3]<=D);
 });out.trianglePieces+=3;
}
function rect(pieces,U0,U1,Y0,Y1,diag=false){
 if(U0>U1||Y0>Y1)return;
 pieces.push((u,y)=>between(u,U0,U1)&&between(diag?u+y:y,Y0,Y1));
 if(U0===U1||Y0===Y1)out.degeneratePieces++;else out.parallelPieces++;
}
function cover(U0,U1,Y0,Y1,T0,T1){
 let cuts=[U0,U1,T0-Y0,T1-Y1,T0-Y1,T1-Y0].filter(u=>u>=U0&&u<=U1);
 cuts=[...new Set(cuts)].sort((a,b)=>a-b);let pieces=[];
 for(const a of cuts)rect(pieces,a,a,Math.max(Y0,T0-a),Math.min(Y1,T1-a));
 for(let i=0;i+1<cuts.length;i++){
  const a=cuts[i],b=cuts[i+1],mid=(a+b)/2;
  if(Math.max(Y0,T0-mid)>Math.min(Y1,T1-mid))continue;
  const lowDiag=T0-mid>Y0,hiDiag=T1-mid<Y1;
  if(lowDiag===hiDiag)rect(pieces,a,b,lowDiag?T0:Y0,hiDiag?T1:Y1,lowDiag);
  else if(!lowDiag&&hiDiag){
   rect(pieces,a,b,Y0,T1-b);
   addTriangle(pieces,[[a,T1-b],[a,T1-a],[b,T1-b]]);
  }else{
   rect(pieces,a,b,T0-a,Y1);
   addTriangle(pieces,[[a,T0-a],[b,T0-a],[b,T0-b]]);
  }
 }
 return pieces;
}
function interval(){let a=2*(rnd(25)-12),b=2*(rnd(25)-12);return a<=b?[a,b]:[b,a];}
for(let i=0;i<1800;i++){
 const U=interval(),Y=interval(),T=interval(),pieces=cover(...U,...Y,...T);
 for(let u=U[0]-2;u<=U[1]+2;u++)for(let y=Y[0]-2;y<=Y[1]+2;y++){
  const real=between(u,...U)&&between(y,...Y)&&between(u+y,...T),got=pieces.some(f=>f(u,y));
  if(real!==got)throw Error("exact polygon cover");
  if(real)out.polygonInside++;out.polygonPoints++;
 }
 out.polygonBanks++;
}
console.log(JSON.stringify(out,null,2));
