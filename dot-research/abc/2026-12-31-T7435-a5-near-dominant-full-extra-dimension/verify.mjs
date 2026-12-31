function replay(){
 function ck(x,m){if(!x)throw Error(m)}
 // x=Ks0/sigma < j, by isolating positive radicals and squaring only positive sides.
 function less(M0,K0,c0,j0){let M=BigInt(M0),K=BigInt(K0),c=BigInt(c0),j=BigInt(j0),h=M-K,V=K*(M-1n)+M;
 let diff=K*(h*h*((c+1n)*M-1n)-(h+j)*(h+j)*M)-j*j*V;
 return diff<=0n||diff*diff<4n*j*j*(h+j)*(h+j)*M*K*V}
 let o={parameterBanks:0,exactFullExtra:0,fullFromSimpleCondition:0,partialPositive:0,estimatedMinExtraSum:0,actualGramBanks:0,actualCoreCore:0,actualCoreSmall:0,actualSmallSmall:0,subsetMassChecks:0,examples:[]};
 for(let M=4;M<=43;M++)for(let K=3;K<M;K++)for(let c of [2,3,4,5,6,7,8,9,12,16,20,24,25,32,50,100,250]){
 let m=0;while(m<K-1&&!less(M,K,c,m+2))m++;let extra=K-1-m,h=M-K;
 // Independent direct numerical radicals only as cross-check of exact integer threshold routine.
 let a=(M-1)/(2*M-1),b=M/(2*M-1),T=Math.sqrt(a+b/K),S=K*(T-Math.sqrt(b)),sigma=(Math.sqrt(b)+Math.sqrt(b+(c*M-1)*(b-a)))/(c*M-1);
 let md=0;while(md<K-1&&S>=(md+2)*sigma)md++;ck(md===m,'exact threshold');
 let simple=h*h*(c+1)<=(h+4)*(h+4);if(simple)ck(m===0,'simple sufficient');
 o.parameterBanks++;o.estimatedMinExtraSum+=extra;if(m===0)o.exactFullExtra++;else if(extra>0)o.partialPositive++;if(simple)o.fullFromSimpleCondition++}
 for(let [M,K,c] of [[5,4,2],[6,5,24],[10,9,25],[10,8,8],[10,7,4],[12,8,3],[10,5,2],[25,24,32],[40,39,100],[40,39,250],[16,14,32],[9,6,10]]){
 let m=0;while(m<K-1&&!less(M,K,c,m+2))m++;o.examples.push({M,K,c,extraLower:K-1-m,extraUpper:K-1});
 if(c<=24){let rows=[];let D=1+c*(M-1)+(K-1),N=(2*M-1)*M*K*(K-1),base=M*M*K*(K-1);
 for(let g=0;g<c;g++)for(let i=0;i<M;i++)rows.push({g,v:Array.from({length:M},(_,j)=>M*(i===j)-1)});
 for(let i=0;i<K;i++)rows.push({g:c,v:Array.from({length:K},(_,j)=>K*(i===j)-1)});
 for(let i=0;i<rows.length;i++)for(let j=0;j<=i;j++){let p=rows[i],q=rows[j],val=base;
 if(p.g===q.g)val+=(p.g===c?M*(M-1):K*(K-1))*p.v.reduce((s,x,l)=>s+x*q.v[l],0);
 if(i===j){ck(val===N,'unit');continue}
 if(p.g===q.g)ck(val< N&&val<=(M-1)*M*K*(K-1),'within');else ck(val>=base,'cross');
 if(p.g===c&&q.g===c)o.actualSmallSmall++;else if(p.g===c||q.g===c)o.actualCoreSmall++;else o.actualCoreCore++}
 // Drop the last coordinate of each zero-sum block; nonzero block scalings do not affect rank.
 let A=rows.map(p=>{let a=Array(D).fill(0);a[0]=1;let start=1+p.g*(M-1);for(let j=0;j<p.v.length-1;j++)a[start+j]=(p.v[j]+101)%101;return a}),rank=0;
 for(let j=0;j<D;j++){let p=rank;while(p<A.length&&!A[p][j])p++;if(p===A.length)continue;[A[p],A[rank]]=[A[rank],A[p]];let piv=A[rank][j];
 for(let i=rank+1;i<A.length;i++)if(A[i][j]){let mult=A[i][j];for(let l=j;l<D;l++)A[i][l]=(piv*A[i][l]-mult*A[rank][l]+101*101)%101}rank++}
 ck(rank===D,'true span');o.actualGramBanks++}}
 // Verify the key sorted-mass and quadratic reduction combinatorially with exact integers.
 function rec(t,L){if(t===0){let s=L.reduce((a,b)=>a+b,0);for(let m=0;m+1<L.length;m++){let sum=L[m]+L[m+1];ck((m+2)*sum<=2*s,'pair trimming');ck(4*L[m]*L[m+1]<=sum*sum,'quadratic');o.subsetMassChecks++}return}
 for(let j=0;j<=(L.length?L.at(-1):10);j++)rec(t-1,L.concat(j))}
 rec(6,[]);rec(8,[]);
 return o
}
console.log(JSON.stringify(replay(),null,2));
