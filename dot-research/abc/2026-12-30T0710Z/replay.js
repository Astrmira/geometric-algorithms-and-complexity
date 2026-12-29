function omissionFourControls(ns){function ceilI(n,m,k){let a=BigInt(n),b=1n;for(let j=1n;j<=BigInt(m);j++){a*=BigInt(k)*j;b*=BigInt(k)*j+1n}return Number((a+b-1n)/b)}return ns.map(n=>{let M=3*n*n-20*n+30,m=Math.ceil(4*M/n);return{n,M,exponentUpper:m,oldSamePriorityCeil:ceilI(n,288*n,3),newConservativeCeil:ceilI(n,m,3)}})}
console.log(JSON.stringify(omissionFourControls([16,64,100]),null,2));
