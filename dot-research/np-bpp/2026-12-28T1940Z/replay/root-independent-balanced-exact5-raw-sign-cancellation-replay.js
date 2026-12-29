function check(){
 const out=[];const pats=[[1,1,0],[1,0,1],[0,1,1],[1,0,0],[0,1,1]],offs=[0,1,2,0,1],d=16n;
 function A(x){if(!x)throw Error('assertion')}
 for(const n of [6,9,12,15]){
  let rows=[];for(let l=0;l<5;l++)for(let j=0;j<n/3;j++){let r=[];for(let i=0;i<3;i++){let v=(3*j+offs[l]+i)%n;r.push([v,pats[l][v%3]])}rows.push(r)}
  let deg=new Array(n).fill(0),pos=new Array(n).fill(0),seen=new Set,adj=Array.from({length:n},()=>new Set);
  for(const r of rows){A(new Set(r.map(x=>x[0])).size===3&&r.some(x=>x[1]));const k=r.slice().sort((a,b)=>a[0]-b[0]).map(x=>x.join(':')).join(',');A(!seen.has(k));seen.add(k);for(const [v,s] of r){deg[v]++;pos[v]+=s;for(const [w]of r)if(v!==w)adj[v].add(w)}}
  A(deg.every(x=>x===5)&&pos.every(x=>x===3));let reach=new Set([0]),q=[0];for(let i=0;i<q.length;i++)for(const v of adj[q[i]])if(!reach.has(v)){reach.add(v);q.push(v)}A(reach.size===n);
  let PN=0n,AN=0n,yes=0;for(let mask=0;mask<(1<<n);mask++){let p=1n,a=1n,total=0,good=true;for(const r of rows){let c=0,cpos=0;for(const [v,s] of r){let x=(mask>>v)&1;c+=+(x===s);cpos+=x}total+=c;if(c===0)good=false;p*=BigInt(c)*d+BigInt(3-c);a*=BigInt(cpos)*d+BigInt(3-cpos)}A(total<=3*n);if(good)yes++;PN+=p;AN+=a}A(yes>0);let m=rows.length;let boundN=(3n*d)**BigInt(m);let boundD=(2n**BigInt(n))*((9n*d+6n)**BigInt(m)); // denominator factor 5^-m
  A(AN>= (3n*d)**BigInt(m));A(AN*boundD>=PN*boundN*(5n**BigInt(m)));
  out.push({n,m,degree:5,positive:3,negative:2,connected:true,yes,PN:PN.toString(),AN:AN.toString(),ratio:Number(AN)/Number(PN),lower:Math.exp(n*((5/3)*Math.log(3/(1.8+1.2/16))-Math.log(2)))});
 }return out}
console.log(JSON.stringify(check(), null, 2));
