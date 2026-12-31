'use strict';
// Actual 3D sphere signs and exact conservative affine-parameter slice proxies.
const B=BigInt,ab=x=>x<0n?-x:x,gcd=(x,y)=>{x=ab(x);y=ab(y);while(y){let z=x%y;x=y;y=z;}return x;},A=(x,m)=>{if(!x)throw Error(m);},sg=x=>x<0n?-1:x>0n?1:0;
function Q(n,d=1n){n=B(n);d=B(d);if(!d)throw Error('zero denominator');if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return[n/g,d/g];}
const add=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),neg=x=>[-x[0],x[1]],sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>Q(x[0]*y[0],x[1]*y[1]),div=(x,y)=>Q(x[0]*y[1],x[1]*y[0]),cmp=(x,y)=>sg(x[0]*y[1]-x[1]*y[0]),aq=x=>x[0]<0n?neg(x):x;
const dot=(x,y)=>x.reduce((z,a,j)=>z+a*y[j],0n),norm=x=>dot(x,x),dotq=(x,y)=>x.reduce((z,a,j)=>add(z,mul(a,y[j])),Q(0)),power=(p,c,r)=>r-p.reduce((z,a,j)=>z+(a-c[j])**2n,0n);
function floor(n,d){return n>=0n?n/d:-((-n+d-1n)/d);}
function grid(l,M,side){
 if(!l)return Q(0n);let a=ab(l),base=1n<<B(a.toString(2).length-1),x=side<0?floor(l*M,base):-floor(-l*M,base);
 return Q(x*base,M);
}
let variants=[
 {ell:[1n,0n,0n,0n],offset:0n,v:[1n,0n,0n,0n]},
 {ell:[0n,1n,0n,0n],offset:5n,v:[0n,1n,0n,-3n]},
 {ell:[0n,0n,1n,0n],offset:-9n,v:[0n,0n,1n,5n]},
 {ell:[0n,0n,0n,1n],offset:0n,v:[0n,0n,0n,1n]},
 {ell:[1n,2n,-1n,0n],offset:4n,v:[1n,0n,0n,-2n]},
 {ell:[2n,0n,0n,1n],offset:-7n,v:[0n,0n,0n,1n]}];
for(let v of variants)A(dot(v.ell,v.v)===1n,'dual variation');
let S={stocks:0,actualBallRows:0,originalSphereChecks:0,affineSliceChecks:0,conservativeSignChecks:0,exact3DHalfspaceChecks:0,robustTrueMarkers:0,robustZeroProductMarkers:0,subsetFalsePositives:0,nonrobustLostTrue:0,actualBoundaryCases:0,coefficientZeroCases:0,normalizerZero:0,distinctPrototypeNames:0};
let proto=new Set,etaDen=8n,M=4n*etaDen;
for(let seed=1;seed<=12;seed++){
 let P=Array.from({length:27},(_,i)=>[B((i*7+seed)%19-9),B((i*i+3*seed)%23-11),B((i*5+seed)%13-6)]);
 P.push([0n,0n,0n]);S.stocks++;
 for(let q=0;q<31;q++){let c=[B(q%9-4),B((q*7+seed)%13-6),B((q*5+seed)%9-4)],r2=B((q*7+seed)%49),closed=q%2===0,th=[2n*c[0],2n*c[1],2n*c[2],r2-norm(c)],F=P.map(p=>power(p,c,r2)),phi=P.map(p=>[...p,1n]);
 let hit=f=>closed?f>=0n:f>0n;for(let i=0;i<P.length;i++){A(F[i]===dot(th,phi[i])-norm(P[i]),'actual ball coefficient expansion');S.originalSphereChecks++;if(!F[i])S.actualBoundaryCases++;}
 if(!F.some(hit))continue;S.actualBallRows++;
 for(let j=0;j<variants.length;j++){let {ell,offset,v}=variants[j],l=dot(ell,th)+offset,k=ell.findIndex(x=>x!==0n);if(l===0n)S.coefficientZeroCases++;
 for(let sign of [1,-1]){let z=grid(l,M,sign>0?-1:1),inc=sub(z,Q(l)),T=th.map((x,h)=>add(Q(x),mul(inc,Q(v[h]))));
 A(cmp(add(dotq(ell.map(x=>Q(x)),T),Q(offset)),z)===0,'normalized fixed coefficient slice');
 A(cmp(mul(Q(4n*etaDen),aq(inc)),Q(ab(l)))<=0,'small conservative relative coefficient round');
 proto.add(j+'|'+z.join('/'));S.affineSliceChecks++;
 for(let i=0;i<P.length;i++){let raw=dot(v,phi[i]);if(sign>0?raw<0n:raw>=0n)continue;
 let Pq=phi[i].map(x=>Q(x)),test=add(dotq(T,Pq),Q(-norm(P[i]))),f2=add(Q(F[i]),mul(inc,Q(raw)));
 A(cmp(test,f2)===0&&cmp(test,Q(F[i]))<=0,'exact conservative score with fixed sign class');
 let P0=phi[i][k],base=add(Q(-norm(P[i])),mul(div(sub(z,Q(offset)),Q(ell[k])),Q(P0))),other=[];
 for(let h=0;h<4;h++)if(h!==k)other.push({coord:sub(Q(phi[i][h]),div(Q(ell[h]*P0),Q(ell[k]))),coef:T[h]});
 let baseSign=sg(base[0]);if(!baseSign)S.normalizerZero++;
 let val=baseSign===0?dotq(other.map(o=>o.coord),other.map(o=>o.coef)):add(Q(B(baseSign)),dotq(other.map(o=>div(o.coord,aq(base))),other.map(o=>o.coef)));
 A(sg(test[0])===sg(val[0]),'actual fixed-slice three-dimensional affine halfspace after sign partition');
 S.exact3DHalfspaceChecks++;S.conservativeSignChecks++;
 let got=closed?test[0]>=0n:test[0]>0n;
 A(!got||hit(F[i]),'no false-positive physical labels');
 if(hit(F[i])){let robust=F[i]*etaDen>=ab(l*raw);
 if(robust){A(got,'every real relative robust mark survives');S.robustTrueMarkers++;if(!l||!raw)S.robustZeroProductMarkers++;}
 else if(!got)S.nonrobustLostTrue++;}
 }
 }
 }
 }
}
S.distinctPrototypeNames=proto.size;
console.log(JSON.stringify({complete:true,...S},null,2));