function test(){
 let st=0x198ca7;function rnd(k){st^=st<<13;st^=st>>>17;st^=st<<5;return(st>>>0)%k}const mod=(x,p)=>(x%p+p)%p;
 function rank(A,p){if(!A.length||!A[0].length)return 0;A=A.map(r=>r.slice());let r=0;for(let j=0;j<A[0].length;j++){let i=A.findIndex((x,i)=>i>=r&&x[j]);if(i<0)continue;[A[i],A[r]]=[A[r],A[i]];if(A[r][j]===2)A[r]=A[r].map(z=>mod(2*z,p));for(let i=r+1;i<A.length;i++)if(A[i][j]){let c=A[i][j];for(let k=j;k<A[i].length;k++)A[i][k]=mod(A[i][k]-c*A[r][k],p)}r++}return r}
 let tests=0,partitions=0,lipschitz=0,tight=0,results=[];
 for(let t=0;t<48;t++){let p=t%2?2:3,n=2+rnd(6),A;do{A=Array.from({length:n},()=>Array.from({length:n},()=>rnd(p)))}while(rank(A,p)!==n);let ranks=[],sum=0,bad=0;
  for(let mask=0;mask<(1<<(2*n));mask++){let I=[],J=[];for(let i=0;i<n;i++){if((mask>>i)&1)I.push(i);if((mask>>(n+i))&1)J.push(i)}let r=rank(I.map(i=>J.map(j=>A[i][j])),p);ranks.push(r);sum+=r;bad+=Number(8*r<n);partitions++}
  if(4*sum<n*ranks.length)throw Error("expect");if(4*sum===n*ranks.length)tight++;
  for(let m=0;m<ranks.length;m++)for(let i=0;i<2*n;i++){if(Math.abs(ranks[m]-ranks[m^(1<<i)])>1)throw Error("lip");lipschitz++}
  if(bad/ranks.length>Math.exp(-n/64)+1e-15)throw Error("tail");tests++;
 }
 for(let n of [16,32,64,128,256,512]){let total=4n**BigInt(n),num=0n,choose=1n;for(let j=0;j<=n;j++){if(8*j<n)num+=choose*3n**BigInt(n-j);choose=choose*BigInt(n-j)/BigInt(j+1)}let ratio=Number(num*10n**30n/total)/1e30;if(ratio>Math.exp(-n/64)+1e-15)throw Error("identity tail");results.push({n,tail:ratio,bound:Math.exp(-n/64)})}
 return{tests,partitions,lipschitz,tight,identity:results}
}if(typeof require!=="undefined")console.log(JSON.stringify(test(),null,2));