function localAudit(H0,Rnum=1n,Rden=10n){
 const N=1n<<44n,min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,floor=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ceil=(a,b)=>-floor(-a,b),I=x=>[BigInt(x)*N,BigInt(x)*N],rat=(a,b)=>[floor(a*N,b),ceil(a*N,b)],
 add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]],sub=(a,b)=>add(a,neg(b)),
 mul=(a,b)=>{let e=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]];return [floor(e.reduce(min),N),ceil(e.reduce(max),N)]},
 square=a=>{let l=a[0]<=0n&&a[1]>=0n?0n:min(a[0]*a[0],a[1]*a[1]),h=max(a[0]*a[0],a[1]*a[1]);return [floor(l,N),ceil(h,N)]},
 div=(a,b)=>{if(b[0]<=0n)throw Error('nonpositive denom');let e=[floor(a[0]*N,b[0]),floor(a[0]*N,b[1]),floor(a[1]*N,b[0]),floor(a[1]*N,b[1])],f=[ceil(a[0]*N,b[0]),ceil(a[0]*N,b[1]),ceil(a[1]*N,b[0]),ceil(a[1]*N,b[1])];return [e.reduce(min),f.reduce(max)]},
 scale=(a,n)=>mul(a,I(n)),mx=(a,b)=>[max(a[0],b[0]),max(a[1],b[1])],
 HH=BigInt(H0),isqrt=n=>{let a=0n,b=1n;while(b*b<=n)b*=2n;while(b-a>1n){let m=(a+b)/2n;if(m*m<=n)a=m;else b=m}return a},zlo=isqrt((HH+2n)*N*N/2n)-N,zz=[zlo,zlo+1n],k=div(I(HH),scale(zz,4)),theta0=div(scale(zz,4),I(HH)),alpha=scale(square(k),8),half=rat(1n,2n),quarter=rat(1n,4n),sixteen=I(16),stats={nodes:0,f1:0,f2:0,sum2:0,empty:0,maxdepth:0};
 let unit=[0n,N],sign=[-N,N],r=[0n,ceil(N*Rnum,Rden)],stack=[];
 for(let [j,v] of [[1,1n],[1,-1n],[2,1n],[3,1n]]){let a=[r,sign,unit,unit,sign];a[j]=I(v);stack.push([...a,0])}
 while(stack.length){let [rr,D,E,Aa,Bb,dep]=stack.pop();stats.nodes++;stats.maxdepth=Math.max(stats.maxdepth,dep);
 if(Bb[0]>Aa[1]||Bb[1]<-Aa[1]){stats.empty++;continue}
 // interval tighten from |Bb|<=Aa
 Bb=[max(Bb[0],-Aa[1]),min(Bb[1],Aa[1])];Aa=[max(Aa[0],Bb[0]>0n?Bb[0]:Bb[1]<0n?-Bb[1]:0n),Aa[1]];
 let th=add(theta0,mul(rr,D)),A=div(mul(alpha,square(th)),I(4)),q=add(half,mul(rr,Bb)),d=sub(Aa,Bb);d=[max(0n,d[0]),d[1]];
 let re=mul(rr,E),den=sub(I(1),scale(re,2)),Xc=div(mul(E,sub(I(1),re)),scale(add(sub(I(1),re),square(re)),2));
 let Xx=add(sub(div(mul(A,d),I(2)),mul(k,D)),mul(rr,sub(mul(A,mul(Aa,Bb)),div(mul(alpha,square(D)),sixteen))));
 let X=mx(Xc,Xx);
 let f1=sub(sub(add(mul(mul(A,q),d),div(scale(mul(th,Aa),HH),I(2))),mul(add(I(2),zz),X)),mul(add(rat(HH,4n),k),D));
 // f2 normalized, using exact X_mass-q= r E(.5+r(2Bb-Aa))/(1-2rE).
 let V=div(mul(E,add(half,mul(rr,sub(scale(Bb,2),Aa)))),den),ApB=add(Aa,Bb);ApB=[max(0n,ApB[0]),ApB[1]];
 let extra=mul(A,mul(ApB,V));
 let f2=add(sub(sub(sub(sub(add(neg(div(scale(D,HH),I(4))),div(mul(alpha,mul(rr,square(D))),sixteen)),mul(A,mul(rr,square(Bb)))),div(scale(mul(th,Bb),HH),I(2))),mul(add(I(1),zz),X)),mul(rr,extra)),E);
 if(f1[1]<0n){stats.f1++;continue}if(f2[1]<0n){stats.f2++;continue}
 let denAM=sub(zz,mul(rr,add(mul(zz,X),mul(k,D)))),AM=div(square(sub(mul(k,D),mul(zz,X))),denAM);
 let S=div(mul(rr,mul(E,square(E))),add(sub(I(1),re),square(re)));
 S=add(S,mul(mul(add(I(1),zz),square(k)),square(D)));
 S=sub(S,div(scale(mul(d,D),HH),I(2)));
 S=sub(S,scale(mul(A,square(Bb)),2));
 S=sub(S,scale(mul(zz,mul(A,mul(Aa,Bb))),2));
 S=sub(S,extra);
 S=sub(S,div(mul(mul(zz,alpha),mul(rr,mul(d,square(D)))),I(4)));
 S=sub(S,AM);
 if(S[1]<0n){stats.sum2++;continue}
 let Arr=[rr,D,E,Aa,Bb],w=Arr.map(([a,b],j)=>(b-a)*[5n,10n,10n,10n,10n][j]),j=0;for(let i=1;i<5;i++)if(w[i]>w[j])j=i;let [a,b]=Arr[j];if(b-a<=1n||stats.nodes>10000000)throw Error('local unresolved '+[dep,...Arr.flat().map(String)].join(','));
 let m=(a+b)/2n,L=Arr.slice(),H=Arr.slice();L[j]=[a,m];H[j]=[m,b];stack.push([...L,dep+1],[...H,dep+1]);
 }return {...stats,r0:Rnum.toString()+'/'+Rden.toString(),grid:N.toString()}
}

function exteriorAudit(H0){
 const N=1n<<40n,K=1n,rho=N,eps=0n,eps1=0n,HH=BigInt(H0),D=1000000000000n,isqrt=n=>{let a=0n,b=1n;while(b*b<=n)b*=2n;while(b-a>1n){let m=(a+b)/2n;if(m*m<=n)a=m;else b=m}return a},rlo=isqrt((2n*HH+4n)*D*D),ahi=(HH+4n)*D+2n*(rlo+1n),tlo=(2n*rlo-4n*D)/HH,thi=(2n*(rlo+1n)-4n*D+HH-1n)/HH;
 const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,ceil=(a,b)=>(a+b-1n)/b,stats={nodes:0,first:0,second:0,empty:0,local:0,depth:0},stack=[[[0n,N],[0n,N/2n],[0n,N],[0n,N],0]];
 while(stack.length){let [T,P,Q,V,dep]=stack.pop(),[t,u]=T,[p,P1]=P,[q,Q1]=Q,[v,V1]=V;stats.nodes++;stats.depth=Math.max(stats.depth,dep);
 if(p>Q1||p+q>N||q*N>V1*(N-p)){stats.empty++;continue}
 if(5n*p>=2n*N&&10n*v>=9n*N&&t*D>=(thi-D/10n)*N&&u*D<=(tlo+D/10n)*N){stats.local++;continue}
 let Alo=ahi*t*t/(4n*D*N),Ahi=ceil(ahi*u*u,4n*D*N),g=min(V1,ceil(V1*V1+(N-V1)**2n,N)),cap=ceil(rho*g,N+g),z=min(ceil(Ahi*P1*Q1,N*N),cap),pen=max(0n,Alo*p*q/(N*N)-cap-eps);
 // exact maximization of q(1-q+P1) over its interval, in fixed-point units.
 let Qfactor;if(2n*q>=N+P1)Qfactor=ceil(q*(N-q+P1),N);else if(2n*Q1<=N+P1)Qfactor=ceil(Q1*(N-Q1+P1),N);else Qfactor=ceil((N+P1)**2n,4n*N);
 let F1base=ceil(Ahi*Qfactor,N)-HH*t*p/(2n*N)-2n*pen,gap=N-F1base,sq=HH*z*(N-t);
 if(gap>0n&&gap*gap>sq){stats.first++;continue}
 let x=0n;if(2n*v>N){let num=q*N-(N-v)*(N-p);if(num>0n)x=num/(2n*V1-N)}
 if(x>N-p){stats.empty++;continue}
 let d=max(0n,q-P1),z2=Q1-d*x/N; if(z2<0n){stats.empty++;continue}
 let F2base=ceil(Ahi*z2,N)-HH*t*q/(2n*N)+ceil(rho*(N-v),N)+eps1-pen;gap=N-F2base;
 if(gap>0n&&gap*gap>sq){stats.second++;continue}
 let A=[T,P,Q,V],w=A.map(([a,b],i)=>(b-a)*[10n,12n,13n,7n][i]),j=0;for(let i=1;i<4;i++)if(w[i]>w[j])j=i;let [a,b]=A[j];if(b-a<=1n)throw Error('unclosed leaf');let m=(a+b)/2n,L=A.slice(),H=A.slice();L[j]=[a,m];H[j]=[m,b];stack.push([...L,dep+1],[...H,dep+1]);
 }
 return {...stats,grid:N.toString(),K:K.toString(),alphaUpper:ahi.toString()+'/'+D.toString(),h:H0}
}

function upperControls(){
 const bi=x=>BigInt(x),R=(n,d=1n)=>[bi(n),bi(d)],add=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]],neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>[a[0]*b[0],a[1]*b[1]],cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],sq=a=>mul(a,a),scale=(a,k,d=1n)=>mul(a,R(k,d)),sum=a=>a.reduce(add,R(0)),ceil=(a,b)=>(a+b-1n)/b;
 let rec=[],cases=0,odd=0,even=0,assertions=0;const chk=(b,s)=>{assertions++;if(!b)throw Error(s)};
 for(let h=1n;h<=32n;h++){
  let g=1n;while(g*g<2n*h+4n)g++;let alpha=h+5n+2n*g,D=10000n,T=1n;
  while(alpha*T*T<=8n*D*D)T++;let best=T,bestMargin=R(-1);for(let t=T;t<=D;t++){let v=R(t,D),x=scale(sq(v),alpha,16n),y=sub(R(1),x),l=scale(sq(add(R(1),scale(v,h,4n))),1n,h+2n),g1=sub(x,y),g2=sub(y,l),gmin=cmp(g1,g2)<0n?g1:g2;if(cmp(gmin,bestMargin)>0n){best=t;bestMargin=gmin}if(g2[0]<0n)break}T=best;
  let theta=R(T,D),A16=scale(sq(theta),alpha,16n),limlo=scale(sq(add(R(1),scale(theta,h,4n))),1n,h+2n),limnorm=sub(R(1),A16);
  chk(cmp(limnorm,limlo)>0n&&cmp(A16,limnorm)>0n,'strict limiting interval');
  for(let K of [10000n,10001n,1000000n,1000001n]){
   let M=K+h,c=2n*ceil(alpha*K,2n*h*h),r=M/2n,rp=M-r,kap=scale(add(R(r,rp),R(rp,r)),1n,2n),ss=scale(sq(theta),h*h,16n*M*K),H=scale(theta,h,2n*K);
   let Z=sub(sub(R(M-1n,K),H),mul(add(R(1),scale(kap,c*M)),ss)),U=add(sub(R(-1n,K),H),scale(ss,c*M-1n)),L=scale(limlo,K-2n,K);
   chk(Z[0]>0n&&cmp(Z,U)<0n&&cmp(Z,L)>0n,'physical norm/pair/simplex margins');
   chk(cmp(add(scale(R(rp,r),r),R(-rp)),R(0))===0n,'projection sums first');
   chk(cmp(add(scale(R(r,rp),rp),R(-r)),R(0))===0n,'projection sums second');
   chk(cmp(add(scale(sq(R(rp,r)),r),R(rp)),R(M*rp,r))===0n,'projection norm');
   chk(cmp(add(R(-rp),R(-r)),R(-M))===0n,'projection mixed');
   if(M%2n)odd++;else even++;cases++;
   if(K===10000n)rec.push({h:String(h),alpha:String(alpha),theta:String(T)+'/'+String(D),c:String(c)})
  }
 }return {cases,odd,even,assertions,records:rec}
}
console.log(JSON.stringify({thresholds:[1,2,3,4].map(h=>({h,local:localAudit(h,1n,10n),exterior:exteriorAudit(h)})),upper:upperControls()},null,2))
