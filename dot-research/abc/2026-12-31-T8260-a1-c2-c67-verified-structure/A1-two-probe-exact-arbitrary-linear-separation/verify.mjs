function controls(){
 const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a||1n},R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]},A=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),M=(a,b)=>R(a[0]*b[0],a[1]*b[1]),N=a=>[-a[0],a[1]],S=(a,b)=>A(a,N(b)),D=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],min=(a,b)=>cmp(a,b)<=0n?a:b,max=(a,b)=>cmp(a,b)>=0n?a:b,sq=a=>M(a,a),times=(a,n,d=1n)=>M(a,R(n,d)),one=R(1),zero=R(0),sgn=x=>x>0n?1:x<0n?-1:0,dot=(a,b)=>a.reduce((s,x,i)=>A(s,M(x,b[i])),zero);
 function rs(X,Y,W){if(!W)return sgn(X[0]);let x=sgn(X[0]),y=sgn(Y[0]);if(!x)return y;if(!y||x===y)return x;return x*sgn(cmp(sq(X),times(sq(Y),W)))}
 function rs2(X,Y,Q,Z,T){let a=rs(X,Y,Q),b=T?sgn(Z[0]):0;if(!a)return b;if(!b||a===b)return a;return a*rs(S(A(sq(X),times(sq(Y),Q)),times(sq(Z),T)),times(M(X,Y),2),Q)}
 let rng=0x785341da,rand=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng},rv=()=>BigInt(rand()%2001)-1000n,stats={banks:0,unitVectors:0,deterministicAnchors:0,maxNetN:0,activeBranchLabels:0,anglePairs:0,activeOtherBranches:0,randomQueries:0,onePotential:0,zeroPotential:0,checks:0,maxM:0};
 function C(b,w){stats.checks++;if(!b)throw Error(w)}
 const L=R(3,5),eta=R(4,5),eta2=sq(eta),unit=t=>[D(S(one,sq(t)),A(one,sq(t))),D(times(t,2),A(one,sq(t)))];
 for(let m of [2,4,8,12,20,32,50,80]){
  let U=Array.from({length:m},(_,j)=>unit(R(2*j-(m-1),5*(m-1)))),delta=R(4);for(let j=0;j<m;j++){C(cmp(dot(U[j],U[j]),one)===0n&&U[j][0][0]>0n&&cmp(times(R(abs(U[j][1][0]),U[j][1][1]),2),U[j][0])<0n,'true small-angle unit branch');for(let k=0;k<j;k++){delta=min(delta,times(S(one,dot(U[j],U[k])),2));stats.anglePairs++}}C(delta[0]>0n,'distinct branches');
  let eps=times(delta,1,32),p=times(times(delta,3,4),1,1000),ar=unit(p),a=ar[0],r=ar[1];C(a[0]>0n&&r[0]>0n&&cmp(A(sq(a),sq(r)),one)===0n,'true branch norms');C(cmp(A(eps,M(r,D(eta,L))),times(delta,1,8))<0n,'rare competitive disjoint caps');
  let Ngrid=1n;while(cmp(R(1,2n*Ngrid*Ngrid),eps)>0n)Ngrid++;let Amap=new Map();function au(u){Amap.set(u.flat().join(','),u)}for(let t=0n;t<=Ngrid;t++){let v=unit(R(t,Ngrid));for(let k=0;k<4;k++){au(v);v=[N(v[1]),v[0]]}}U.forEach(au);let Anch=[...Amap.values()];C(cmp(R(1,2n*Ngrid*Ngrid),eps)<=0n,'net exact angle bound');for(let u of Anch)C(cmp(dot(u,u),one)===0n,'actual deterministic unit net');
  for(let j=0;j<m;j++){let u=U[j],y=M(L,D(u[1],u[0])),B=D(L,u[0]),z2=S(eta2,sq(y));C(cmp(A(sq(B),z2),one)===0n&&cmp(z2,sq(B))>0n,'actual active unit query radius');C(cmp(times(z2,r[0]*r[0],r[1]*r[1]),sq(M(S(one,a),B)))>0n,'true branch exceeds deterministic net at active query');C(Amap.has(u.flat().join(',')),'matching deterministic base included');for(let k=0;k<m;k++)if(k!==j){C(cmp(M(a,dot(U[j],U[k])),one)<0n,'other branch strictly below best base');stats.activeOtherBranches++}stats.activeBranchLabels+=2}
  C(cmp(U[0][1],U[m-1][1])!==0n,'selector active span');stats.deterministicAnchors+=Anch.length;stats.unitVectors+=Anch.length+2*m;stats.maxNetN=Math.max(stats.maxNetN,Number(Ngrid));
  for(let t=0;t<60;t++){let raw=Array.from({length:m+1},rv),Q=raw.reduce((s,x)=>s+x*x,0n);if(!Q){raw[0]=1n;Q=1n}let T=Q-raw[0]*raw[0],y=times(eta,raw[0]),base=u=>[M(L,u[0]),M(y,u[1])],comp=(u,v)=>rs(S(u[1],v[1]),S(u[0],v[0]),Q);let B0=base(Anch[0]);for(let u of Anch){let z=base(u);if(comp(z,B0)>0)B0=z}
   let active=[],all=[];for(let j=0;j<m;j++){let b=base(U[j]),A0=M(a,b[0]),B1=M(a,b[1]);if(rs2(S(B1,B0[1]),S(A0,B0[0]),Q,M(r,eta),T)>0)active.push(j);all.push([A0,A(B1,times(M(r,eta),abs(raw[j+1])))])}
   C(active.length<=1,'true single competitive branch on measured y');let chosen=B0;if(active.length){stats.onePotential++;if(comp(all[active[0]],chosen)>0)chosen=all[active[0]]}else stats.zeroPotential++;
   C(comp(chosen,B0)>=0&&all.every(z=>comp(chosen,z)>=0),'actual two-probe exact max');stats.randomQueries++
  }
 stats.banks++;stats.maxM=m;
 }
 return stats
}
console.log(JSON.stringify(controls(),null,2))