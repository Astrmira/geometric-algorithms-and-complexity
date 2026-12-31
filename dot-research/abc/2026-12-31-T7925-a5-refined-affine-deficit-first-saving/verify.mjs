function exactAudit(){
 const N=1n<<40n,K=10000n,rho=(N*(K+1n)+K-1n)/K,eps=(2n*N+K-1n)/K,eps1=(N+K-1n)/K;
 const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,ceil=(a,b)=>(a+b-1n)/b,stats={nodes:0,first:0,second:0,empty:0,depth:0},stack=[[[0n,N],[0n,N/2n],[0n,N],[0n,N],0]];
 while(stack.length){let [T,P,Q,V,dep]=stack.pop(),[t,u]=T,[p,P1]=P,[q,Q1]=Q,[v,V1]=V;stats.nodes++;stats.depth=Math.max(stats.depth,dep);
 if(p>Q1||p+q>N||q*N>V1*(N-p)){stats.empty++;continue}
 let Alo=98n*t*t/(40n*N),Ahi=ceil(98n*u*u,40n*N),cap=ceil(rho*V1,N+V1),z=min(ceil(Ahi*P1*Q1,N*N),cap),pen=max(0n,Alo*p*q/(N*N)-cap-eps);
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
 return {...stats,grid:N.toString(),K:K.toString(),alpha:'49/5'}
}
function exactAudit81(){
 const N=1n<<40n,K=1000000n,rho=(N*(K+1n)+K-1n)/K,eps=(2n*N+K-1n)/K,eps1=(N+K-1n)/K;
 const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,ceil=(a,b)=>(a+b-1n)/b,stats={nodes:0,first:0,second:0,empty:0,depth:0},stack=[[[0n,N],[0n,N/2n],[0n,N],[0n,N],0]];
 while(stack.length){let [T,P,Q,V,dep]=stack.pop(),[t,u]=T,[p,P1]=P,[q,Q1]=Q,[v,V1]=V;stats.nodes++;stats.depth=Math.max(stats.depth,dep);
 if(p>Q1||p+q>N||q*N>V1*(N-p)){stats.empty++;continue}
 let Alo=981n*t*t/(400n*N),Ahi=ceil(981n*u*u,400n*N),cap=ceil(rho*V1,N+V1),z=min(ceil(Ahi*P1*Q1,N*N),cap),pen=max(0n,Alo*p*q/(N*N)-cap-eps);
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
 return {...stats,grid:N.toString(),K:K.toString(),alpha:'981/100'}
}
console.log(JSON.stringify({K10000:exactAudit(),K1000000:exactAudit81()},null,2))