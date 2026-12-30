const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c;}return a;},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);if(!g)throw Error('div');return [a/g,b/g];},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],pow=(a,k)=>{let b=R(1);while(k--)b=mul(b,a);return b;};
function field(S,P){let zero=[R(0),R(0)],one=[R(1),R(0)],a=[R(0),R(1)],con=x=>[x,R(0)];
 const plus=(p,q)=>[add(p[0],q[0]),add(p[1],q[1])],minus=(p,q)=>[sub(p[0],q[0]),sub(p[1],q[1])],prod=(p,q)=>{let u=mul(p[1],q[1]);return[sub(mul(p[0],q[0]),mul(P,u)),add(add(mul(p[0],q[1]),mul(p[1],q[0])),mul(S,u))];};
 const inv=p=>{let c=[add(p[0],mul(S,p[1])),neg(p[1])],q=prod(p,c);if(q[1][0]||!q[0][0])throw Error('inv');return [div(c[0],q[0]),div(c[1],q[0])];},quot=(p,q)=>prod(p,inv(q)),power=(p,k)=>{let q=one;while(k--)q=prod(q,p);return q;};
 return{zero,one,a,con,plus,minus,prod,quot,power};
}
function run(lambda,b){
 let n=6,rows=Array.from({length:n},(_,i)=>[i,(i+1)%n,(i+b)%n]),count=Array(n+1).fill(0),Z=R(0),maxK=-1,minE=n,energyZ=R(0);
 for(let k=0;k<3**n;k++){let u=k,deg=Array(n).fill(0);for(let r of rows){deg[r[u%3]]++;u=Math.floor(u/3);}let t=deg.filter(a=>a===1||a===2).length;count[t]++;Z=add(Z,pow(lambda,t));maxK=Math.max(maxK,deg.reduce((a,b)=>a+b*b,0));}
 let tmin=count.findIndex(a=>a>0);
 for(let S=0;S<2**n;S++){let e=rows.reduce((q,r)=>q+Math.abs(r.filter(v=>(S>>v)&1).length-1),0);minE=Math.min(minE,e);energyZ=add(energyZ,pow(lambda,e));}
 if(minE!==tmin||maxK!==3*n-2*tmin)throw Error('saddle/optimum');
 let F=field(add(R(1),div(R(1),lambda)),R(1)),a=F.a,z=F.con(lambda),broot=F.minus(F.con(add(R(1),div(R(1),lambda))),a),p=F.quot(F.minus(z,a),F.minus(broot,a)),q=F.minus(F.one,p);
 for(let k=0;k<=3;k++){let x=F.plus(F.prod(q,F.power(a,k)),F.prod(p,F.power(broot,k))),v=k===1||k===2?lambda:R(1);if(!eq(x[0],v)||x[1][0])throw Error('moment');}
 let z2=F.zero;
 for(let S=0;S<2**n;S++){let A=Array.from({length:n},(_,i)=>(S>>i)&1?broot:a),pr=A.reduce((x,_,i)=>F.prod(x,(S>>i)&1?p:q),F.one),w=pr;for(let r of rows)w=F.prod(w,r.reduce((x,i)=>F.plus(x,A[i]),F.zero));z2=F.plus(z2,w);}
 if(!eq(z2[0],Z)||z2[1][0])throw Error('two-point partition');
 let H=field(R(-1),R(1)),omega=H.a,B=[H.one,omega,H.power(omega,2)],probs=[H.con(div(add(R(1),mul(R(2),lambda)),R(3))),...Array.from({length:2},()=>H.con(div(sub(R(1),lambda),R(3))))],z3=H.zero;
 for(let S=0;S<3**n;S++){let U=S,A=[],pr=H.one;for(let i=0;i<n;i++){let j=U%3;U=Math.floor(U/3);A.push(B[j]);pr=H.prod(pr,probs[j]);}let w=pr;for(let r of rows)w=H.prod(w,r.reduce((x,i)=>H.plus(x,A[i]),H.zero));z3=H.plus(z3,w);}
 if(!eq(z3[0],Z)||z3[1][0])throw Error('phase partition');
 let gaussian=Array.from({length:4},(_,k)=>(k*k-3*k)/2);if(gaussian.join(',')!=='0,-1,-1,0')throw Error('Gaussian moments');
 text({n,offsets:[0,1,b],lambda:lambda.join('/'),rowChoices:3**n,counts:count,tmin,exactCount:count[0],maxDegreeNormSquared:maxK,absEnergyMin:minE,Z:Z.join('/'),absEnergyZ:energyZ.join('/'),twoPointExact:true,phaseExact:true,gaussianExponents:gaussian});
}
run(R(1,4),2);run(R(1,8),2);run(R(1,4),3);run(R(1,8),3);
