// Exact Radon complete transition controls. Orthogonal regular simplex direct coordinates are rational
// in an ambient N coordinate realization whose span has dimension N-2; side squared 2, a common rescaling.
const B=BigInt;function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n;}
function q(a,b=1n){a=B(a);b=B(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];}
const Z=q(0),O=q(1);function add(a,b){return q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);}function sub(a,b){return q(a[0]*b[1]-a[1]*b[0],a[1]*b[1]);}function mul(a,b){return q(a[0]*b[0],a[1]*b[1]);}function div(a,b){return q(a[0]*b[1],a[1]*b[0]);}function cmp(a,b){let x=a[0]*b[1]-a[1]*b[0];return x>0n?1:x<0n?-1:0;}const sq=x=>mul(x,x);

let I={simplexBanks:0,thresholdRows:0,withinArcRows:0,withinPass:0,withinFail:0,crossArcRows:0,actualDistanceRows:0,projectionRows:0,nonuniformBanks:0,nonuniformArcs:0,nonuniformMomentRows:0,radonArcInequalities:0,radonSumRows:0,tensorRows:0,weightVarianceRows:0,nearEquidistantRows:0};let assertions=0;function ck(x,m){assertions++;if(!x)throw Error(m);}
const neg=a=>q(-a[0],a[1]),sum=a=>a.reduce(add,Z),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),norm=a=>dot(a,a),scale=(a,s)=>a.map(x=>mul(x,s)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),diff=(a,b)=>a.map((x,i)=>sub(x,b[i])),abs=x=>cmp(x,Z)<0?neg(x):x;
function stock(m,n){let N=m+n;return Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>sub(q(i===j?1:0),i<m&&j<m?q(1,m):i>=m&&j>=m?q(1,n):Z)));}
function distances(A,s,i,Q,k,strict=false){let M=norm(diff(Q,A[s])),T=norm(diff(Q,A[i])),bad=cmp(mul(sq(k),M),T)>0;if(!bad)return false;
 for(let j=0;j<A.length;j++)if(j!==s&&j!==i){let z=cmp(norm(diff(Q,A[j])),M);if(strict?z<=0:z<0)return false;}return true;}
function project(A,m,s,i,k){let N=A.length,n=N-m,x=A[s],y=A[i],RA=norm(x),RB=norm(A[s<m?m:0]),r2=add(RA,RB),del=sub(O,sq(k)),L=div(O,del),C=plus(scale(x,sub(O,L)),scale(y,L)),A0=div(sub(RA,RB),q(2)),aC=dot(C,x),gap=sub(A0,aC),P=plus(C,scale(x,div(gap,RA)));
 ck(cmp(gap,Z)>0&&cmp(dot(P,x),A0)===0,"exact averaged halfspace projection");let R2=mul(sq(mul(k,L)),norm(diff(x,y))),D2=norm(diff(P,C));ck(cmp(D2,div(sq(gap),RA))===0,"actual projection distance identity");
 let base=norm(diff(P,x));for(let j=0;j<N;j++)if(j!==s&&j!==i){let v=cmp(norm(diff(P,A[j])),base);ck((s<m)!==(j<m)?v===0:v>0,"full retained sink feasible");I.actualDistanceRows++;}
 let h=div(sub(q(2),r2),q(2)),left=add(h,mul(sub(O,h),sq(k))),right2=mul(q(2),mul(RA,sq(k))),pred=cmp(sq(left),right2)<0;ck(pred===(cmp(D2,R2)<0),"closed algebraic λ threshold vs projection distance");ck(pred===(cmp(mul(sq(k),norm(diff(P,x))),norm(diff(P,y)))>0),"independent true Euclidean bad query");I.projectionRows++;return{P,pred};}
function cut(m,n,k){let h=add(q(1,2*m),q(1,2*n)),RA=q(m-1,m),L=add(h,mul(sub(O,h),sq(k)));return cmp(sq(L),mul(q(2),mul(RA,sq(k))))<0;}
for(let m=2;m<=11;m++)for(let n=m;n<=m+3;n++){
 if(m+n>22)continue;let A=stock(m,n),N=A.length;I.simplexBanks++;
 // Exact lower-root bisection, plus near endpoints and interior values.
 let lo=Z,hi=O;if(m+n>4)for(let b=0;b<24;b++){let k=div(add(lo,hi),q(2));if(cut(m,n,k))hi=k;else lo=k;}
 let K=[q(1,100),q(99,100),q(1,2),q(3,4),q(1,4)];if(m+n>4)K.push(lo,hi);
 for(let k of K){if(cmp(k,Z)<=0||cmp(k,O)>=0)continue;I.thresholdRows++;
  for(let [s,i] of [[0,1],[m,m+1]]){let r=project(A,m,s,i,k);I.withinArcRows++;if(r.pred){ck(distances(A,s,i,r.P,k),"actual private within-group query");I.withinPass++;}else I.withinFail++;}
  for(let [s,i] of [[0,m],[m,0]]){ck(distances(A,s,i,A[i],k),"actual cross-group private query at target");I.crossArcRows++;}
 }
}
function mean(A,w){return A[0].map((_,j)=>sum(A.map((v,i)=>mul(v[j],w[i]))));}
function mom(A,w){return{a:sum(A.map((v,i)=>mul(w[i],norm(v)))),S:sum(w.map(sq)),D:sum(A.map((v,i)=>mul(sq(w[i]),norm(v)))),T:sum(w.map(x=>mul(x,sq(x))))};}
function checkRadon(A,m,alpha,beta,k,Q){let X=A.slice(0,m),Y=A.slice(m),n=Y.length,N=A.length;ck(mean(X,alpha).every(x=>cmp(x,Z)===0)&&mean(Y,beta).every(x=>cmp(x,Z)===0),"exact nonuniform Radon barycenters");
 let W=[...alpha,...beta],z=mom(X,alpha),v=mom(Y,beta),del=sub(O,sq(k)),AB=add(z.a,v.a),cross=Z,MX=Z,MN=null;
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){let d=norm(diff(A[i],A[j]));if(cmp(d,MX)>0)MX=d;if(MN===null||cmp(d,MN)<0)MN=d;if(i<m&&j>=m)cross=add(cross,mul(d,mul(W[i],W[j])));}
 ck(cmp(cross,AB)===0,"exact Radon variance identity");let tau=sub(O,sq(sq(sub(O,k)))),mmin=div(MN,MX);ck(cmp(mmin,sub(O,tau))>=0,"near-equidistant consequence");I.nearEquidistantRows++;
 let weightedL=Z;
 for(let s=0;s<N;s++)for(let i=0;i<N;i++)if(i!==s&&(s<m)===(i<m)){
  ck(distances(A,s,i,Q[s][i],k,true),"actual nonuniform perturbed private query");I.nonuniformArcs++;let b=s<m?v.a:z.a, lhs=sub(sub(mul(add(O,sq(k)),norm(A[s])),mul(del,b)),mul(q(2),dot(A[s],A[i]))),rhs2=mul(q(4),mul(sq(k),mul(norm(diff(A[s],A[i])),norm(A[s]))));
  ck(cmp(lhs,Z)<=0||cmp(sq(lhs),rhs2)<0,"actual nonradial halfspace necessary inequality");weightedL=add(weightedL,mul(lhs,mul(W[s],W[i])));I.radonArcInequalities++;
 }
 let DD=add(add(z.D,v.D),add(mul(v.a,z.S),mul(z.a,v.S))),LL=add(mul(q(2),mul(sq(k),AB)),mul(del,DD));ck(cmp(weightedL,LL)===0,"summed left side identity");ck(cmp(sq(LL),mul(q(8),mul(sq(k),sq(AB))))<=0,"summed Radon geometric inequality");I.radonSumRows++;
 // Normalize by max squared distance to test the moments in the proof.
 let A2=div(z.a,MX),B2=div(v.a,MX),XX=div(DD,MX),SS=add(z.S,v.S),TT=add(z.T,v.T),vv=add(sub(z.S,q(1,m)),sub(v.S,q(1,n)));
 ck(cmp(add(A2,B2),sub(O,tau))>=0&&cmp(add(A2,B2),O)<=0,"normalized variance bound");
 ck(cmp(SS,mul(q(2),tau))<=0&&cmp(SS,q(4,N))>=0,"Radon weight diffusion and mass bound");
 ck(cmp(XX,sub(mul(sub(O,mul(q(2),tau)),SS),TT))>=0,"third-moment lower");I.nonuniformMomentRows+=3;
 for(let [M,w,T,S] of [[m,alpha,z.T,z.S],[n,beta,v.T,v.S]]){let v0=sub(S,q(1,M)),re=sub(sub(T,q(1,M*M)),mul(q(3,M),v0));ck(cmp(re,Z)<=0||cmp(sq(re),mul(v0,sq(v0)))<=0,"exact centered cube variance bound");I.weightVarianceRows++;}
}
for(let m=2;m<=6;m++)for(let n=m;n<=m+3;n++){if(m+n===4)continue;let A=stock(m,n),N=A.length,k=q(9,10),Q=Array.from({length:N},()=>Array(N));
 // Construct strict-margin original witnesses by interpolation toward the source.
 for(let s=0;s<N;s++)for(let i=0;i<N;i++)if(i!==s){let P=(s<m)===(i<m)?project(A,m,s,i,k).P:A[i],ok=false;
  for(let t=1;t<=40;t++){let w=q(1,2n**B(t)),q0=plus(scale(P,sub(O,w)),scale(A[s],w));if(distances(A,s,i,q0,k,true)){Q[s][i]=q0;ok=true;break;}}
  ck(ok,"strict margin interpolated witness");
 }
 for(let b=1;b<=4;b++){let seen=false;
  for(let t=5;t<=40;t++){let den=2n**B(t),alpha=Array.from({length:m},(_,i)=>q(den+B(b*(2*i-m+1)),B(m)*den)),beta=Array.from({length:n},(_,i)=>q(den+B((b+1)*(n-1-2*i)),B(n)*den));if(alpha.some(x=>cmp(x,Z)<=0)||beta.some(x=>cmp(x,Z)<=0))continue;
   let X=A.slice(0,m),Y=A.slice(m),a=mean(X,alpha),c=mean(Y,beta),V=[...X.map(x=>diff(x,a)),...Y.map(y=>diff(y,c))];let good=true;
   for(let s=0;s<N&&good;s++)for(let i=0;i<N&&good;i++)if(i!==s)good=distances(V,s,i,Q[s][i],k,true);
   if(good){checkRadon(V,m,alpha,beta,k,Q);I.nonuniformBanks++;seen=true;break;}
  }ck(seen,"genuine strict-margin perturbed Radon stock");
 }
}
function binom(n,k){k=Math.min(k,n-k);let z=1n;for(let i=1;i<=k;i++)z=z*B(n-i+1)/B(i);return z;}
for(let d of [1,2,4,16,64,128,512,1024])for(let l of [32,40,64,100,256]){let eps=q(8,l),t=Math.ceil(12*d*(8/l)**2),D=binom(d+t-1,t),b=mul(q(D),q(eps[0]**B(2*t),eps[1]**B(2*t)));ck(cmp(b,q(1,2))<0,"exact tensor rank threshold");I.tensorRows++;}
console.log(JSON.stringify({I,assertions},null,2));