function controls(){
 const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a||1n},R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]},A=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),M=(a,b)=>R(a[0]*b[0],a[1]*b[1]),N=a=>[-a[0],a[1]],S=(a,b)=>A(a,N(b)),D=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],min=(a,b)=>cmp(a,b)<=0n?a:b,max=(a,b)=>cmp(a,b)>=0n?a:b,sq=a=>M(a,a),times=(a,n,d=1n)=>M(a,R(n,d)),one=R(1),zero=R(0),chk=(b,why)=>{if(!b)throw Error(why)},dot=(a,b)=>a.reduce((s,x,i)=>A(s,M(x,b[i])),zero);
 let rng=0x88751239,rand=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng},rv=()=>BigInt(rand()%2001)-1000n,stats={mBanks:0,actualUnitVectors:0,missingBranchPairs:0,branchOtherScores:0,adaptiveQueries:0,zeroBanks:0,diameterPairs:0,fixedQueries:0,checks:0,maxM:0};
 for(let m of [4,6,8,12,20,32,50,80]){let k=BigInt(m/2),V=[];
 for(let i=0n;i<k;i++){let d=k*k+i*i,v=[R(k*k-i*i,d),R(2n*k*i,d)];V.push(v,v.map(N))}
 let g=one;for(let i=0;i<m;i++){chk(cmp(dot(V[i],V[i]),one)===0n,'actual selector unit');stats.checks++;for(let j=0;j<i;j++)g=min(g,S(one,dot(V[i],V[j])))}chk(g[0]>0n,'distinct actual selectors');stats.checks++;
 let spin=times(g,1,100*m),a=D(S(one,sq(spin)),A(one,sq(spin))),r=D(times(spin,2),A(one,sq(spin))),y=D(r,M(a,g)),res2=S(one,sq(y));
 chk(cmp(A(sq(a),sq(r)),one)===0n&&res2[0]>0n,'true full unit vector norms');
 chk(cmp(times(res2,4),sq(R(199,100)))>0n,'sharp almost-two gap');stats.checks+=2;
 for(let j=0;j<m;j++){chk(cmp(M(a,y),r)>=0n,'center score drop');stats.checks++;stats.missingBranchPairs++;for(let l=0;l<m;l++)if(l!==j){let gap=M(M(a,y),S(one,dot(V[j],V[l])));chk(cmp(gap,r)>=0n,'other branch baseline drop');stats.checks++;stats.branchOtherScores++}}
 for(let t=0;t<400;t++){let raw=Array.from({length:m+2},rv),norm=raw.reduce((s,x)=>s+x*x,0n);if(!norm){raw[0]=1n;norm=1n}let base=V.map(v=>M(a,A(times(v[0],raw[0]),times(v[1],raw[1])))),j=0;for(let i=1;i<m;i++)if(cmp(base[i],base[j])>0n)j=i;let chosen=A(base[j],times(r,abs(raw[j+2]))),best=zero;for(let i=0;i<m;i++)best=max(best,A(base[i],times(r,abs(raw[i+2]))));let gap=S(best,chosen);chk(gap[0]>=0n&&cmp(sq(gap),times(sq(r),norm))<=0n,'true normalized query adaptive bound');stats.adaptiveQueries++;stats.checks++}
 stats.mBanks++;stats.actualUnitVectors+=2*m+1;stats.maxM=m;
 }
 for(let t=0;t<1000;t++){let d=2+rand()%9,k=rand()%d,n=2+rand()%24,B=Array.from({length:n},()=>Array.from({length:d},rv)),rd=(u,v)=>u.slice(k).reduce((s,x,i)=>s+(x-v[k+i])**2n,0n),rad=B.map(b=>B.reduce((m,v)=>{let q=rd(b,v);return q>m?q:m},0n)),tau2=rad.reduce((x,y)=>x<y?x:y);
 for(let i=0;i<n;i++)for(let j=0;j<i;j++){chk(rd(B[i],B[j])<=4n*tau2,'zero radius diameter');stats.diameterPairs++;stats.checks++}
 for(let i=0;i<20;i++){let q=Array.from({length:d},rv),norm=q.reduce((s,x)=>s+x*x,0n);if(!norm){q[0]=1n;norm=1n}let proj=B.map(b=>b.slice(0,k).reduce((s,x,i)=>s+x*q[i],0n)),whole=B.map(b=>b.reduce((s,x,i)=>s+x*q[i],0n)),chosen=0,best=0;for(let j=1;j<n;j++){if(proj[j]>proj[chosen])chosen=j;if(whole[j]>whole[best])best=j}let gap=whole[best]-whole[chosen];chk(gap>=0n&&gap*gap<=4n*tau2*norm,'fixed projected chosen uniform gap');stats.fixedQueries++;stats.checks++}
 stats.zeroBanks++
 }
 return stats;
}
console.log(JSON.stringify(controls(),null,2))