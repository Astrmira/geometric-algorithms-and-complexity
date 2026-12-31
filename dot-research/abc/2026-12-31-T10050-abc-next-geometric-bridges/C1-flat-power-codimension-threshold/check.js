"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));
let count={assertions:0,graphJetBanks:0,secondRankChecks:0,translatedRotatedBanks:0,actualSecondFlatSpherePowers:0,higherJetGainBanks:0,higherJetRows:0,sphereGraphJetBanks:0,actualAmbientPowers:0,homogeneousSpanRanks:0,strictSignChecks:0};
function ck(ok,msg){count.assertions++;if(!ok)throw Error(msg);}
function qck(a,b,msg){ck(eq(a,b),msg);}
function rank(rows,n){
 let A=rows.map(r=>r.slice()),r=0;
 for(let j=0;j<n&&r<A.length;j++){
  let k=r;while(k<A.length&&!A[k][j][0])k++;if(k===A.length)continue;
  [A[r],A[k]]=[A[k],A[r]];let t=A[r][j];for(let i=j;i<n;i++)A[r][i]=div(A[r][i],t);
  for(let i=r+1;i<A.length;i++)if(A[i][j][0]){let t0=A[i][j];for(let l=j;l<n;l++)A[i][l]=sub(A[i][l],mul(t0,A[r][l]));}
  r++;
 }
 return r;
}
function rotate(v,bank){let w=v.slice(),n=w.length;if(!bank)return w;
 for(let s=0;s<Math.max(1,n-1);s++){
  let i=(s+bank)%n,j=(i+1)%n;if(i===j)continue;let [c,t]=bank%2?[F(3,5),F(4,5)]:[F(5,13),F(-12,13)],x=w[i],y=w[j];
  w[i]=sub(mul(c,x),mul(t,y));w[j]=add(mul(t,x),mul(c,y));
 }return w;}
const lift=(P)=>cat(P,[norm(P),O]);
const d1lift=(P,u)=>cat(u,[mul(T,dot(P,u)),Z]);
const d2lift=(P,u,v,w)=>cat(w,[mul(T,add(dot(u,v),dot(P,w))),Z]);
let seed=971;function rn(){seed=(1664525*seed+1013904223)>>>0;return (seed%11)-5;}
for(let m=1;m<=5;m++)for(let c=0;c<=8;c++)for(let bank=0;bank<8;bank++){
 let d=m+c,P=Array.from({length:d},(_,i)=>F(rn(),i+2)),U=Array.from({length:m},(_,i)=>rotate(unit(d,i),bank));let pairs=[],second=[],first=U.map(u=>d1lift(P,u));
 for(let i=0;i<m;i++)for(let j=i;j<m;j++){
  let arr=Array.from({length:c},(_,a)=>{if(a===0&&bank>=4)return i===j?O:Z;if(bank===0)return Z;return F(rn(),1+(a+i+j)%3);}),V=rotate(cat(zeros(m),arr),bank);
  qck(dot(U[i],U[j]),i===j?O:Z,"orthonormal chart tangents");for(let k=0;k<m;k++)qck(dot(V,U[k]),Z,"true graph normal Hessian");
  pairs.push(cat(arr,[i===j?T:Z]));second.push(d2lift(P,U[i],U[j],V));
 }
 let r2=rank(pairs,c+1),r=rank(first.concat(second),d+2),ri=rank([lift(P)].concat(first,second),d+2);
 ck(r2>=1,"metric provides new paired rank");ck(r===m+r2,"actual positive second jet rank");ck(ri===r+1,"homogeneous value independent");
 ck(d+2-r===c+2-r2&&d+2-ri===c+1-r2,"exact J/I dimension formula");ck(d+2-ri<=c,"codimension ceiling");
 count.graphJetBanks++;count.secondRankChecks++;if(bank)count.translatedRotatedBanks++;
 if(c&&bank>=4){
  let normal=rotate(unit(d,m),bank),center=plus(P,normal),rad2=F(7,3),coeff=cat(scale(center,F(-2)),[O,sub(norm(center),rad2)]);
  for(let row of first.concat(second))qck(dot(coeff,row),Z,"actual sphere derivative-only flat on graph with first shape identity");
  qck(dot(coeff,lift(P)),sub(O,rad2),"actual nonzero value does not belong to I");count.actualSecondFlatSpherePowers++;
 }
}
function fact(n){let a=1n;for(let i=2;i<=n;i++)a*=BigInt(i);return a;}
for(let m=1;m<=5;m++)for(let c=1;c<=8;c++){
 let d=m+c,P=rotate(Array.from({length:d},(_,i)=>F(i+1,i+3)),3),U=Array.from({length:m},(_,i)=>rotate(unit(d,i),3));
 // Polynomial chart X=P+sum t_i U_i+sum_{j=0}^{c-1} t_1^(j+3) N_j;
 // compute true t_1 lifted norm derivatives from its exact polynomial coefficients.
 let coef=Array.from({length:c+3},()=>zeros(d));coef[0]=P;coef[1]=U[0];for(let j=0;j<c;j++)coef[j+3]=rotate(unit(d,m+j),3);
 let first=U.map(u=>d1lift(P,u)),rows=first.concat([d2lift(P,U[0],U[0],zeros(d))]),r0=rank(rows,d+2);
 ck(r0===m+1,"flat affine base first plus paraboloid second rank");
 for(let j=0;j<c;j++){
  let n=j+3,q=Z;for(let i=0;i<=n;i++)q=add(q,dot(coef[i],coef[n-i]));let fn=F(fact(n)),row=cat(scale(coef[n],fn),[mul(fn,q),Z]);rows.push(row);
  ck(rank(rows,d+2)===r0+j+1,"independent higher normal lifted jet increases rank");count.higherJetRows++;
 }
 ck(rank(rows,d+2)===d+1,"all-order positive span saturated by actual polynomial chart");ck(rank([lift(P)].concat(rows),d+2)===d+2,"I∞ zero on this chart point");count.higherJetGainBanks++;
}
function stereo(t){let s=norm(t),den=add(O,s);return cat(scale(t,div(T,den)),[div(sub(O,s),den)]);}
for(let m of [1,2,3,5,7])for(let c=1;c<=9;c++){
 let k=c-1,d=m+c,base=cat(zeros(m),[O]),P=cat(base,Array.from({length:k},(_,i)=>F(i+1,2*i+3))),U=[];
 for(let i=0;i<m;i++)U.push(scale(unit(d,i),T));
 let rows=U.map(u=>d1lift(P,u));for(let i=0;i<m;i++)for(let j=i;j<m;j++)rows.push(d2lift(P,U[i],U[j],i===j?scale(unit(d,m),F(-4)):zeros(d)));
 ck(rank(rows,d+2)===m+1,"constant norm base exact second positive rank");ck(d+2-rank([lift(P)].concat(rows),d+2)===c,"flat graph I rank ceiling attained");
 count.sphereGraphJetBanks++;
 let queries=[{v:zeros(k),r2:O},{v:zeros(k),r2:T}];for(let j=0;j<k;j++)queries.push({v:unit(k,j),r2:F(3,2)});
 for(let j=0;j<4;j++)queries.push({v:Array.from({length:k},(_,i)=>F((i+1)*(j+2)-5,i+j+2)),r2:F(2+j,3)});
 let coeffs=[];
 for(let {v,r2} of queries){
  let C=cat(zeros(m+1),v),rr=add(O,r2),cf=cat(scale(C,F(-2)),[O,sub(norm(C),rr)]);coeffs.push(cf);
  for(let row of rows)qck(dot(cf,row),Z,"actual hidden-center sphere derivative flat on constant-norm base");
  for(let bank=0;bank<9;bank++){
   let S=stereo(Array.from({length:m},(_,j)=>F((j+bank)%7-3,j+bank+2)));qck(norm(S),O,"exact unit sphere base");
   let f=Array.from({length:k},(_,j)=>F((bank+j)%9-4,bank+2*j+2)),X=cat(S,f),actual=sub(norm(minus(X,C)),rr),hidden=sub(norm(minus(f,v)),r2),aff=add(add(norm(f),dot(scale(v,F(-2)),f)),sub(norm(v),r2));
   qck(actual,hidden,"true ambient ordinary sphere sign identity");qck(actual,aff,"exact affine feature test");qck(dot(cf,lift(X)),actual,"actual homogeneous coefficient identity");ck((actual[0]<=0n)===(hidden[0]<=0n),"physical strict/closed sign");count.actualAmbientPowers++;count.strictSignChecks++;
  }
 }
 ck(rank(coeffs,d+2)===c+1,"full common coefficient span dimension c+1");
 ck(rank(coeffs.concat([cat(zeros(d+1),[O])]),d+2)===c+1,"constant already lies in true power span");
 count.homogeneousSpanRanks++;
}
console.log(JSON.stringify(count,null,2));
