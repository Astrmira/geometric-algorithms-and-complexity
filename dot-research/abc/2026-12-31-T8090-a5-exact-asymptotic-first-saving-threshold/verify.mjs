function localAudit(Rnum=1n,Rden=100n){
 const N=1n<<44n,min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,floor=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ceil=(a,b)=>-floor(-a,b),I=x=>[BigInt(x)*N,BigInt(x)*N],rat=(a,b)=>[floor(a*N,b),ceil(a*N,b)],
 add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]],sub=(a,b)=>add(a,neg(b)),
 mul=(a,b)=>{let e=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]];return [floor(e.reduce(min),N),ceil(e.reduce(max),N)]},
 square=a=>{let l=a[0]<=0n&&a[1]>=0n?0n:min(a[0]*a[0],a[1]*a[1]),h=max(a[0]*a[0],a[1]*a[1]);return [floor(l,N),ceil(h,N)]},
 div=(a,b)=>{if(b[0]<=0n)throw Error('nonpositive denom');let e=[floor(a[0]*N,b[0]),floor(a[0]*N,b[1]),floor(a[1]*N,b[0]),floor(a[1]*N,b[1])],f=[ceil(a[0]*N,b[0]),ceil(a[0]*N,b[1]),ceil(a[1]*N,b[0]),ceil(a[1]*N,b[1])];return [e.reduce(min),f.reduce(max)]},
 scale=(a,n)=>mul(a,I(n)),mx=(a,b)=>[max(a[0],b[0]),max(a[1],b[1])],
 zz=[floor(224744871391n*N,1000000000000n),ceil(224744871392n*N,1000000000000n)],k=div(I(1),scale(zz,4)),theta0=scale(zz,4),alpha=div(I(1),scale(square(zz),2)),half=rat(1n,2n),quarter=rat(1n,4n),sixteen=I(16),stats={nodes:0,f1:0,f2:0,sum2:0,empty:0,maxdepth:0};
 let lo=1224744871391n,hi=1224744871392n,Q0=1000000000000n;if(!(2n*lo*lo<3n*Q0*Q0&&2n*hi*hi>3n*Q0*Q0))throw Error('zeta enclosure');let unit=[0n,N],sign=[-N,N],r=[0n,ceil(N*Rnum,Rden)],stack=[];
 for(let [j,v] of [[1,1n],[1,-1n],[2,1n],[3,1n]]){let a=[r,sign,unit,unit,sign];a[j]=I(v);stack.push([...a,0])}
 while(stack.length){let [rr,D,E,Aa,Bb,dep]=stack.pop();stats.nodes++;stats.maxdepth=Math.max(stats.maxdepth,dep);
 if(Bb[0]>Aa[1]||Bb[1]<-Aa[1]){stats.empty++;continue}
 // interval tighten from |Bb|<=Aa
 Bb=[max(Bb[0],-Aa[1]),min(Bb[1],Aa[1])];Aa=[max(Aa[0],Bb[0]>0n?Bb[0]:Bb[1]<0n?-Bb[1]:0n),Aa[1]];
 let th=add(theta0,mul(rr,D)),A=div(mul(alpha,square(th)),I(4)),q=add(half,mul(rr,Bb)),d=sub(Aa,Bb);d=[max(0n,d[0]),d[1]];
 let re=mul(rr,E),den=sub(I(1),scale(re,2)),Xc=div(mul(E,sub(I(1),re)),scale(add(sub(I(1),re),square(re)),2));
 let Xx=add(sub(div(mul(A,d),I(2)),mul(k,D)),mul(rr,sub(mul(A,mul(Aa,Bb)),div(mul(alpha,square(D)),sixteen))));
 let X=mx(Xc,Xx);
 let f1=sub(sub(add(mul(mul(A,q),d),div(mul(th,Aa),I(2))),mul(add(I(2),zz),X)),mul(add(quarter,k),D));
 // f2 normalized, using exact X_mass-q= r E(.5+r(2Bb-Aa))/(1-2rE).
 let V=div(mul(E,add(half,mul(rr,sub(scale(Bb,2),Aa)))),den),ApB=add(Aa,Bb);ApB=[max(0n,ApB[0]),ApB[1]];
 let extra=mul(A,mul(ApB,V));
 let f2=add(sub(sub(sub(sub(add(neg(div(D,I(4))),div(mul(alpha,mul(rr,square(D))),sixteen)),mul(A,mul(rr,square(Bb)))),div(mul(th,Bb),I(2))),mul(add(I(1),zz),X)),mul(rr,extra)),E);
 if(f1[1]<0n){stats.f1++;continue}if(f2[1]<0n){stats.f2++;continue}
 let denAM=sub(zz,mul(rr,add(mul(zz,X),mul(k,D)))),AM=div(square(sub(mul(k,D),mul(zz,X))),denAM);
 let S=div(mul(rr,mul(E,square(E))),add(sub(I(1),re),square(re)));
 S=add(S,mul(mul(add(I(1),zz),square(k)),square(D)));
 S=sub(S,div(mul(d,D),I(2)));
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
function exteriorAudit(){
 const N=1n<<40n,K=1n,rho=N,eps=0n,eps1=0n;
 const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,ceil=(a,b)=>(a+b-1n)/b,stats={nodes:0,first:0,second:0,empty:0,local:0,depth:0},stack=[[[0n,N],[0n,N/2n],[0n,N],[0n,N],0]];
 if((4898979486n)**2n<=24n*1000000000n**2n)throw Error('alpha upper');let tlo=4898979485566n,thi=4898979485567n,Q0=1000000000000n;if(!(tlo*tlo<24n*Q0*Q0&&thi*thi>24n*Q0*Q0))throw Error('theta0 enclosure');while(stack.length){let [T,P,Q,V,dep]=stack.pop(),[t,u]=T,[p,P1]=P,[q,Q1]=Q,[v,V1]=V;stats.nodes++;stats.depth=Math.max(stats.depth,dep);
 if(p>Q1||p+q>N||q*N>V1*(N-p)){stats.empty++;continue}
 if(5n*p>=2n*N&&10n*v>=9n*N&&t*1000000000000n>=798979485567n*N&&u*1000000000000n<=998979485566n*N){stats.local++;continue}
 let Alo=9898979486n*t*t/(4000000000n*N),Ahi=ceil(9898979486n*u*u,4000000000n*N),g=min(V1,ceil(V1*V1+(N-V1)**2n,N)),cap=ceil(rho*g,N+g),z=min(ceil(Ahi*P1*Q1,N*N),cap),pen=max(0n,Alo*p*q/(N*N)-cap-eps);
 // exact maximization of q(1-q+P1) over its interval, in fixed-point units.
 let Qfactor;if(2n*q>=N+P1)Qfactor=ceil(q*(N-q+P1),N);else if(2n*Q1<=N+P1)Qfactor=ceil(Q1*(N-Q1+P1),N);else Qfactor=ceil((N+P1)**2n,4n*N);
 let F1base=ceil(Ahi*Qfactor,N)-t*p/(2n*N)-2n*pen,gap=N-F1base,sq=z*(N-t);
 if(gap>0n&&gap*gap>sq){stats.first++;continue}
 let x=0n;if(2n*v>N){let num=q*N-(N-v)*(N-p);if(num>0n)x=num/(2n*V1-N)}
 if(x>N-p){stats.empty++;continue}
 let d=max(0n,q-P1),z2=Q1-d*x/N; if(z2<0n){stats.empty++;continue}
 let F2base=ceil(Ahi*z2,N)-t*q/(2n*N)+ceil(rho*(N-v),N)+eps1-pen;gap=N-F2base;
 if(gap>0n&&gap*gap>sq){stats.second++;continue}
 let A=[T,P,Q,V],w=A.map(([a,b],i)=>(b-a)*[10n,12n,13n,7n][i]),j=0;for(let i=1;i<4;i++)if(w[i]>w[j])j=i;let [a,b]=A[j];if(b-a<=1n)throw Error('unclosed leaf');let m=(a+b)/2n,L=A.slice(),H=A.slice();L[j]=[a,m];H[j]=[m,b];stack.push([...L,dep+1],[...H,dep+1]);
 }
 return {...stats,grid:N.toString(),K:K.toString(),alpha:'upper 9.898979486, asymptotic'}
}
console.log(JSON.stringify({local:localAudit(1n,10n),exterior:exteriorAudit()},null,2))