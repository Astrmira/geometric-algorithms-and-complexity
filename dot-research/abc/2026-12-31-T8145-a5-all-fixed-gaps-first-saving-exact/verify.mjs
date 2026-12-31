function analyticControls(){
 const R=(n,d=1n)=>[BigInt(n),BigInt(d)],A=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]],M=(a,b)=>[a[0]*b[0],a[1]*b[1]],N=a=>[-a[0],a[1]],S=(a,b)=>A(a,N(b)),D=(a,b)=>[a[0]*b[1],a[1]*b[0]],cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],min=(a,b)=>cmp(a,b)<=0n?a:b,sq=a=>M(a,a),times=(a,n,d=1n)=>M(a,R(n,d)),one=R(1),sum=xs=>xs.reduce(A,R(0)),chk=(b,why)=>{if(!b)throw Error(why)};
 function H(s,x,y){let cap=D(sq(s),A(one,sq(s))),z=min(times(M(x,y),2),cap);return A(A(S(times(y,2),M(y,sum([times(x,2),y,D(S(y,x),s)]))),times(S(one,s),1,2)),times(z,3,2))}
 function mx(s){let cap=D(sq(s),A(one,sq(s)));if(cmp(s,R(1,2))<=0n)return sum([R(1,3),times(S(one,s),1,2),times(cap,3,2)]);let q=D(s,A(one,s)),rhs=sum([q,times(M(D(A(one,s),s),cap),1,2),times(S(one,s),1,2)]),gap=D(M(sq(S(one,s)),sum([one,s,sq(s)])),times(M(A(one,s),A(one,sq(s))),2));chk(cmp(rhs,S(one,gap))===0n,'factorized exact deficit');return rhs}
 let stats={grid:0,gridEqual:0,analyticMaximizers:0,cauchy:0,cauchyEqual:0,atom:0,checks:0};
 for(let G of [24,40]){for(let i=1;i<=G;i++){let s=R(i,G),m=mx(s),cap=D(sq(s),A(one,sq(s))),y=2*i<=G?R(1,3):D(s,A(one,s)),x=2*i<=G?y:D(cap,times(y,2));chk(cmp(H(s,x,y),m)===0n,'exact maximizer');chk(cmp(m,one)<=0n&&((cmp(m,one)===0n)===(i===G)),'strict sigma gap');stats.analyticMaximizers++;stats.checks+=2;
 for(let j=0;j<=2*G;j++)for(let l=0;l<=j;l++){let x=R(l,G),y=R(j,G),v=H(s,x,y);chk(cmp(v,m)<=0n,'envelope maximum control');let eq=cmp(v,one)===0n;chk(eq===(i===G&&2*l===G&&2*j===G),'equality control');stats.grid++;stats.gridEqual+=+eq;stats.checks+=2}
 }}
 let triples=[[0n,1n,1n],[1n,0n,1n]];for(let m=2n;m<=20n;m++)for(let n=1n;n<m;n++){let a=m*m-n*n,b=2n*m*n,c=m*m+n*n;triples.push([a,b,c],[b,a,c])}
 for(let [a,ap,B] of triples)for(let [v,d,U] of triples){chk(a*a+ap*ap===B*B&&v*v+d*d===U*U,'actual pythagoras');chk(a*v+ap*d<=B*U,'actual cauchy');stats.cauchy++;stats.cauchyEqual+=+(a*v+ap*d===B*U);stats.checks+=2}
 let rng=0x25467321;function rand(){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng}
 for(let t=0;t<400;t++){let n=1+rand()%80,w=Array.from({length:n},()=>1n+BigInt(rand()%500)),mass=Array.from({length:n},()=>BigInt(rand()%1000)),ws=w.reduce((a,b)=>a+b),total=mass.reduce((a,b)=>a+b)+1n+BigInt(rand()%1000),idx=Array.from({length:n},(_,i)=>i).sort((a,b)=>w[a]>w[b]?-1:w[a]<w[b]?1:0),q=R(idx.reduce((z,j)=>z+w[j]*mass[j],0n),ws*total),S_N=R(mass.reduce((a,b)=>a+b),total);for(let k=1;k<=n;k++){let top=idx.slice(0,k),rest=idx.slice(k),mk=R(top.reduce((z,j)=>z+w[j],0n),ws),x=R(top.reduce((z,j)=>z+mass[j],0n),total),tail=k<n?R(w[idx[k]],ws):R(0),tail2=R(rest.reduce((z,j)=>z+w[j]*w[j],0n),ws*ws);chk(cmp(tail2,M(tail,S(one,mk)))<=0n&&cmp(tail,R(1,k+1))<=0n,'sorted probability tail');chk(cmp(q,A(M(mk,x),M(tail,S_N)))<=0n,'selected comparator mass bound');stats.atom++;stats.checks+=2}}
 return stats;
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
console.log(JSON.stringify({analytic:analyticControls(),upper:upperControls()},null,2))
