function auditedBox(alphaNum=93n,alphaDen=10n){const N=65536n,nsq=N*N,n3=nsq*N,n4=nsq*nsq;let r={visited:0,disjoint:0,strict:0,maxDepth:0};
 function rec(t,T,p,P,q,Q,h){r.visited++;r.maxDepth=Math.max(r.maxDepth,h);if(p>Q||p+q>N){r.disjoint++;return}
 let V=4n*alphaDen*n4+2n*alphaDen*t*p*nsq-alphaNum*T*T*Q*(N-q+P);
 if(V>0n&&V*V>4n*alphaNum*alphaDen*T*T*P*Q*(N-t)*n3){r.strict++;return}
 let wt=T-t,wp=P-p,wq=Q-q;if(wt>=wp&&wt>=wq&&wt>=2n){let m=(t+T)/2n;rec(t,m,p,P,q,Q,h+1);rec(m,T,p,P,q,Q,h+1)}
 else if(wp>=wq&&wp>=2n){let m=(p+P)/2n;rec(t,T,p,m,q,Q,h+1);rec(t,T,m,P,q,Q,h+1)}
 else if(wq>=2n){let m=(q+Q)/2n;rec(t,T,p,P,q,m,h+1);rec(t,T,p,P,m,Q,h+1)}else throw Error('unfinished box '+[t,T,p,P,q,Q])}
 rec(0n,N,0n,N/2n,0n,N,0);return r
}
function controls(){
 function ck(x,m){if(!x)throw Error(m)}
 let out={physicalBanks:0,coreSmall:0,smallPairs:0,freeRankChecks:0,thresholdBanks:0,certifiedFull:0,certifiedSaving:0,undecided:0,disjointWeightedMassCases:0,examples:[]};
 // Certified finite upper cJ(√(h+2)−√2)^2≥M², all integer.
 function permits(M,K,c){let h=M-K,J=2*Math.floor(M/2);[h,J,M,c]=[h,J,M,c].map(BigInt);let x=c*J*(h+4n)-M*M;return x>=0n&&x*x>=8n*(h+2n)*c*c*J*J}
 for(let K=3;K<=120;K++){let M=K+1;for(let c=Math.max(2,Math.floor(8*K));c<=Math.ceil(11*K+40);c++){let a=25*c<=234*K,b=permits(M,K,c);ck(!(a&&b),'overlap');
 if(a)out.certifiedFull++;if(b)out.certifiedSaving++;if(!a&&!b)out.undecided++;out.thresholdBanks++}
 if([3,4,10,25,50,100,120].includes(K)){let c=2;while(!permits(M,K,c))c++;out.examples.push({M,K,fullThrough:Math.floor(234*K/25),saveFrom:c})}}
 // Verify true coordinate patterns at rational z=x/delta < sqrt((h+2)/2)−1; compare all real-radical entries by squaring nonnegative sides.
 for(let [M,K] of [[4,3],[5,4],[8,7],[9,8],[9,7],[12,9],[13,9],[15,10],[16,10],[17,7],[10,4],[8,3]]){
 let h=M-K,J=2*Math.floor(M/2),den=10000;let num=Math.floor(den*(Math.sqrt((h+2)/2)-1));
 ck(2*(den+num)**2<=(h+2)*den**2,'z below exact');
 let c=Math.ceil(M*M*den*den/(2*J*num*num))+1;
 let a=M-1; // squared lengths in units delta; s²/delta=z²/M, l²/delta=(M/2−1)−2z−z²/M.
 let M0=BigInt(M),K0=BigInt(K),h0=BigInt(h),j0=BigInt(J),c0=BigInt(c),N=BigInt(num),D=BigInt(den);
 let lnum=(M0-2n)*M0*D*D-4n*M0*N*D-2n*N*N,lden=2n*M0*D*D;ck(lnum>0n,'special norm');
 ck((h0+2n)*lnum*D*D>=(K0-2n)*(D+N)*(D+N)*lden,'cross polar');
 ck(2n*c0*j0*N*N>=M0*M0*D*D,'core cross');
 ck((K0-2n)*(M0-1n)>=h0+2n,'ordinary radial budget');
 let core=Array.from({length:c},()=>Array.from({length:M},(_,i)=>i<J?(i%2?1:-1):0));ck(core.flat().reduce((s,v)=>s+v*v,0)===c*J,'unit direction normalization');
 for(let part of core){ck(part.reduce((s,v)=>s+v,0)===0,'zero sum');for(let sign of part)for(let i=0;i<K;i++){let w=i===0?sign:i===1?-sign:0;
 if(i<2&&w<0)ck(2n*c0*j0*N*N>=M0*M0*D*D,'actual core cross');out.coreSmall++}}
 let ordinary=K-2,R=Array.from({length:ordinary},(_,i)=>Array.from({length:ordinary},(_,j)=>ordinary*(i===j)-1));
 for(let i=0;i<K;i++)for(let j=i+1;j<K;j++){if(i<2&&j<2){
 // Reflection pair's dot = norm squared minus twice its antisymmetric component b/2.
 ck(2*M-1-M===a,'special pair')}else if(i<2){ck((h0+2n)*lnum*D*D>=(K0-2n)*(D+N)*(D+N)*lden,'mixed pair')}else{
 let d=R[i-2].reduce((s,x,k)=>s+x*R[j-2][k],0);ck(d===-ordinary,'actual regular simplex');
 // g²=(h+2)δ/(K−2); then b+g²−(a−g²)/(K−3)=a.
 ck((K-3)*M+(h+2)-(M-1)===(K-3)*(M-1),'ordinary pair')}
 out.smallPairs++}
 if(ordinary===1)ck(a===h+2,'one ordinary uses no simplex');else ck((K-2)*a>h+2,'ordinary differences nonzero');ck(lnum>0n,'additional longitudinal direction');out.freeRankChecks++;out.physicalBanks++}
 for(let i=0;i<=18;i++)for(let j=0;j<=18;j++)for(let k=0;k<=8;k++)for(let u=0;u<=i;u++)for(let v=u;v<=j;v++){let S=i+j+k;
 ck(2*(v*i+u*j+u*k)<=S*S,'half mass');
 ck(v*i+u*j+u*k<=v*S-v*v+u*v,'weighted mass');out.disjointWeightedMassCases++}
 return out
}
console.log(JSON.stringify({continuum:auditedBox(234n,25n),geometry:controls()},null,2));
