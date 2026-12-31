function controls(){
 const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a||1n},R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]},A=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),M=(a,b)=>R(a[0]*b[0],a[1]*b[1]),N=a=>[-a[0],a[1]],S=(a,b)=>A(a,N(b)),D=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],min=(a,b)=>cmp(a,b)<=0n?a:b,max=(a,b)=>cmp(a,b)>=0n?a:b,sq=a=>M(a,a),times=(a,n,d=1n)=>M(a,R(n,d)),one=R(1),zero=R(0),sgn=x=>x>0n?1:x<0n?-1:0,chk=(b,why)=>{if(!b)throw Error(why)},dot=(a,b)=>a.reduce((s,x,i)=>A(s,M(x,b[i])),zero);
 function radSign(X,Y,W){if(!W)return sgn(X[0]);let x=sgn(X[0]),y=sgn(Y[0]);if(!x)return y;if(!y||x===y)return x;return x*sgn(cmp(sq(X),times(sq(Y),W)))}
 function potential(b,r,T,ell,Q){let ds=radSign(N(b),ell,Q);if(ds<0)return true;let X=S(S(times(sq(r),T),times(sq(ell),Q)),sq(b)),Y=times(M(ell,b),2);return radSign(X,Y,Q)>0}
 let rng=0x881072ab,rand=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng},rv=()=>BigInt(rand()%2001)-1000n,stats={banks:0,actualUnitVectors:0,branchPairs:0,missingQueries:0,otherScores:0,randomQueries:0,targetedQueries:0,zeroPotential:0,onePotential:0,checks:0,maxM:0};
 let a=R(4,5),r=R(3,5);chk(cmp(A(sq(a),sq(r)),one)===0n,'unit branch');stats.checks++;
 for(let m of [4,6,8,12,20,32,50,80]){let k=BigInt(m/2),V=[];for(let i=0n;i<k;i++){let d=k*k+i*i,v=[R(k*k-i*i,d),R(2n*k*i,d)];V.push(v,v.map(N))}let delta=R(2);
 for(let i=0;i<m;i++){chk(cmp(dot(V[i],V[i]),one)===0n,'unit selector');stats.checks++;for(let j=0;j<i;j++)delta=min(delta,S(one,dot(V[i],V[j])))}let ell=S(one,times(M(sq(a),delta),1,8));chk(ell[0]>0n&&cmp(ell,one)<0n&&cmp(sq(ell),S(one,times(M(sq(a),delta),1,2)))>0n,'strict threshold');stats.checks++;
 for(let j=0;j<m;j++){chk(cmp(ell,one)<0n&&cmp(S(sq(a),sq(r)),one)<0n,'center/opposite scores below');stats.checks++;stats.missingQueries+=2;
 for(let l=0;l<m;l++)if(l!==j){let co=dot(V[j],V[l]);chk(cmp(M(sq(a),co),one)<0n,'other branch score strictly lower');stats.checks++;stats.otherScores++;if(l<j){let avg=A(times(M(sq(a),A(one,co)),1,2),sq(r));chk(cmp(avg,sq(ell))<0n,'two branch potential impossible');stats.branchPairs++;stats.checks++}}
 }
 function query(raw,targeted){let Q=raw.reduce((s,x)=>s+x*x,0n);if(!Q){raw[0]=1n;Q=1n}let T=Q-raw[0]**2n-raw[1]**2n,base=V.map(v=>M(a,A(times(v[0],raw[0]),times(v[1],raw[1])))),active=base.map((b,j)=>potential(b,r,T,ell,Q)?j:-1).filter(j=>j>=0),actual=base.map((b,j)=>A(b,times(r,abs(raw[j+2])))),best=actual.reduce(max);chk(active.length<=1,'actual potential unique');stats.checks++;
 if(active.length===0){chk(radSign(best,N(ell),Q)<=0,'center exact');stats.zeroPotential++}
 else {let j=active[0],s=actual[j];if(radSign(s,N(ell),Q)>0)chk(cmp(s,best)===0n,'branch exact');else chk(radSign(best,N(ell),Q)<=0,'center after branch exact');stats.onePotential++}
 stats.checks++;if(targeted)stats.targetedQueries++;else stats.randomQueries++;
 }
 for(let t=0;t<500;t++)query(Array.from({length:m+2},rv),false);
 for(let j=0;j<m;j++)for(let sign of [-1n,1n]){let coord=[M(a,V[j][0]),M(a,V[j][1]),...Array.from({length:m},(_,i)=>i===j?times(r,sign):zero)],den=coord.reduce((s,v)=>s*v[1]/gcd(s,v[1]),1n),raw=coord.map(v=>v[0]*(den/v[1]));query(raw,true)}
 stats.banks++;stats.actualUnitVectors+=2*m+1;stats.maxM=m;
 }
 return stats;
}
console.log(JSON.stringify(controls(),null,2))