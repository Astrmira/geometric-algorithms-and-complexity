function replay(N){
 const lists=[];
 function rec(rem,cap,a){if(rem===0){lists.push(a);return;}if(a.length===4)return;for(let x=Math.min(rem,cap);x>=1;x--)rec(rem-x,x,[...a,x])}
 rec(N,N,[]);
 const counts={one:0,two:0,three:0,unresolved:0},cases=[],unresolved=[];
 for(const L of lists){
  const [a,b=0,c=0]=L,k=Math.floor(a/2),l=Math.floor(b/2);
  if(a-Math.ceil(a/3)>=5){counts.one++;continue}
  if(k+l>=5){counts.two++;continue}
  const states=c?1+Math.floor((a+b)/c):0;
  if(c>=2&&k+l>=4&&states*k*l<a*b){counts.three++;cases.push({L,states,numerator:states*k*l,denominator:a*b});continue}
  counts.unresolved++;unresolved.push(L);
 }
 return {N,partitions:lists.length,counts,cases,unresolved};
}
const all=[14,15,16].map(replay);if(all[0].partitions!==47||all[1].partitions!==54||all[2].partitions!==64||JSON.stringify(all[0].unresolved)!=="[[5,3,3,3]]"||all[1].unresolved.length||all[2].unresolved.length)throw Error("partition replay mismatch");
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(all,null,2));