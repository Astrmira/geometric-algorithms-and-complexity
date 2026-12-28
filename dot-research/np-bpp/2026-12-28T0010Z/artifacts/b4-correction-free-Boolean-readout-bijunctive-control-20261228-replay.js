function run(){
 const bit=(x,i)=>(x>>i)&1;
 const pairs=n=>{let a=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)a.push([i,j]);return a;};
 const unary=(D,i)=>D.reduce((m,x)=>m|(1<<bit(x,i)),0),menu=(D,i,j)=>D.reduce((m,x)=>m|(1<<(2*bit(x,i)+bit(x,j))),0);
 function exact2(D,n){return Array.from({length:1<<n},(_,x)=>x).filter(x=>Array.from({length:n},(_,i)=>i).every(i=>(unary(D,i)>>bit(x,i))&1)&&pairs(n).every(([i,j])=>(menu(D,i,j)>>(2*bit(x,i)+bit(x,j)))&1)).length===D.length;}
 const stats=[],bad=[];
 for(let n=1;n<=3;n++){
  let domains=0,readouts=0,bijunctive=0,aliasCount=0;
  for(let S=1;S<1<<(1<<n);S++){
   const D=Array.from({length:1<<n},(_,x)=>x).filter(x=>(S>>x)&1);
   if(!exact2(D,n))continue;domains++;
   for(let h=0;h<1<<D.length;h++){
    const E=D.map((x,i)=>x|(bit(h,i)<<n));
    const alias=h===0||h===(1<<D.length)-1||Array.from({length:n},(_,i)=>i).some(i=>[0,1].some(b=>D.every((x,j)=>bit(h,j)===(bit(x,i)^b))));
    const actual=exact2(E,n+1);readouts++;if(actual)bijunctive++;if(alias)aliasCount++;
    if(actual!==alias)bad.push({n,D,h,actual,alias});
   }
  }
  stats.push({n,domains,readouts,bijunctive,aliasCount});
 }
 return {stats,bad};
}
console.log(JSON.stringify(run(),null,2));
