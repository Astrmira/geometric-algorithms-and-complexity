(function run(){
function ok(v,m){if(!v)throw Error(m)}
function pc(n){let c=0;for(;n;n&=n-1)c++;return c}
let stats={graphs:0,boundaryCases:0,nonempty:0,fixedRaw:0,extremalMin:0,extremalMax:0,pricedFixed:0,productChecks:0,costChecks:0,pathSwaps:0,mixedSwaps:0,rawPairs:0,strictSlices:0},examples=[];
for(let n of[2,3])for(let g=0;g<1<<(n*n);g++){
 let E=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(g>>(i*n+j)&1)E.push([i,n+j]);stats.graphs++;let M=[];
 function rec(i,V,S,cost){if(i===E.length){M.push({V,S,cost});return}rec(i+1,V,S,cost);let [u,v]=E[i],b=(1<<u)|(1<<v);if(!(V&b))rec(i+1,V|b,S|1<<i,cost+((i*7+g*3)%9-4))}
 rec(0,0,0,0);let all=(1<<(2*n))-1,L=(1<<n)-1;
 function val(S){let V=0,cost=0;for(let i=0;i<E.length;i++)if(S>>i&1){let[u,v]=E[i],b=(1<<u)|(1<<v);if(V&b)return null;V|=b;cost+=((i*7+g*3)%9-4)}return{V,S,cost}}
 function paths(a,b){let diff=a.S^b.S,ad=Array.from({length:2*n},()=>[]);for(let i=0;i<E.length;i++)if(diff>>i&1){let[u,v]=E[i];ad[u].push([v,i]);ad[v].push([u,i])}let seen=new Set,out=[];for(let v=0;v<2*n;v++)if(ad[v].length&&!seen.has(v)){let Q=[v],F=0;seen.add(v);for(let x of Q)for(let[y,i]of ad[x]){F|=1<<i;if(!seen.has(y)){seen.add(y);Q.push(y)}}let ends=Q.filter(x=>ad[x].length===1);ok(ends.length===0||ends.length===2,'alt comp');if(ends.length)out.push({F,ends})}return out}
 for(let boundary=0;boundary<=all;boundary++){stats.boundaryCases++;let mandatory=all^boundary,T=new Map;for(let m of M)if((m.V&mandatory)===mandatory){let D=all^m.V;if(!T.has(D)||T.get(D).cost>m.cost)T.set(D,m)}if(!T.size)continue;stats.nonempty++;let D=[...T.keys()];
  const sameCounts=A=>A.every(x=>pc(x&L)===pc(A[0]&L)&&pc(x&~L)===pc(A[0]&~L));
  function check(A,label){let S=new Set(A),l=[...new Set(A.map(x=>x&L))],r=[...new Set(A.map(x=>x&~L))];stats.productChecks++;ok(S.size===l.length*r.length&&l.every(x=>r.every(y=>S.has(x|y))),label+' product');let a=l[0],b=r[0];for(let x of l)for(let y of r){stats.costChecks++;ok(T.get(x|y).cost===T.get(x|b).cost+T.get(a|y).cost-T.get(a|b).cost,label+' separability')}
   for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){let x=A[i],y=A[j],a=T.get(x),b=T.get(y),P=paths(a,b),F=0;for(let p of P){let [u,v]=p.ends;ok((u<n)===(v<n),'fixed-slice path same shore');ok(!!(x>>u&1)!==!!(x>>v&1),'fixed slice opposite status');if(u>=n)F|=p.F}let aa=val(a.S^F),bb=val(b.S^F);ok(aa&&bb&&((all^aa.V)===((x&L)|(y&~L)))&&((all^bb.V)===((y&L)|(x&~L)))&&aa.cost+bb.cost===a.cost+b.cost,'mixed path swap');stats.mixedSwaps++}
  }
  if(sameCounts(D)){stats.fixedRaw++;check(D,'raw')}
  let mn=Math.min(...D.map(pc)),mx=Math.max(...D.map(pc)),A=D.filter(x=>pc(x)===mn),B=D.filter(x=>pc(x)===mx);stats.extremalMin++;check(A,'min size');stats.extremalMax++;check(B,'max size');
  for(let h=0;h<3;h++){let price=Array.from({length:2*n},(_,i)=>((i*5+h*3+g)%7)-3),cost=d=>T.get(d).cost+price.reduce((z,w,i)=>z+(d>>i&1?w:0),0),c=Math.min(...D.map(cost)),O=D.filter(d=>cost(d)===c);if(sameCounts(O)){stats.pricedFixed++;check(O,'priced')}}
  // Verify every raw pair's individual alternating swaps and fixed internal coverage
  for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++){let a=T.get(D[i]),b=T.get(D[j]);stats.rawPairs++;for(let p of paths(a,b)){let x=val(a.S^p.F),y=val(b.S^p.F),m=(1<<p.ends[0])|(1<<p.ends[1]);ok(x&&y&&(x.V&mandatory)===mandatory&&(y.V&mandatory)===mandatory&&x.cost+y.cost===a.cost+b.cost&&((all^x.V)===(D[i]^m))&&((all^y.V)===(D[j]^m)),'raw alternate path swap');stats.pathSwaps++}}
  // record nonproduct middle slice (not claimed invariant)
  for(let a=0;a<=n;a++)for(let b=0;b<=n;b++){let S=D.filter(x=>pc(x&L)===a&&pc(x&~L)===b);if(!S.length)continue;let l=new Set(S.map(x=>x&L)),r=new Set(S.map(x=>x&~L));if(S.length<l.size*r.size){stats.strictSlices++;if(examples.length<4)examples.push({n,E,boundary,a,b,D:S,all:D})}}
 }
}
return{stats,examples}})();
