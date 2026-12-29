function omissionCeilControl(ns){
function ceilI(n,m){let a=BigInt(n),b=1n;for(let j=1n;j<=BigInt(m);j++){a*=2n*j;b*=2n*j+1n}return Number((a+b-1n)/b)}
return ns.map(n=>{let M=n*(n-3)+Math.floor(n*(n-3)/6),m=Math.ceil(3*M/n);return{n,M,exponentUpper:m,oldCeil:ceilI(n,6*n),newConservativeCeil:ceilI(n,m)}})
}
console.log(JSON.stringify(omissionCeilControl([16,100,1000,4096]),null,2));
