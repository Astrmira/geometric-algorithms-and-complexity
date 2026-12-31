function main(){
let stats={asserts:0,sampleTraces:0,implications:0,exclusionWitnesses:0,triSignChecks:0};
const ass=(s,m)=>{stats.asserts++;if(!s)throw Error(m)};
function mass(mask,W){return W.reduce((s,w,i)=>s+(mask>>i&1?w:0),0)}
function depth(M,W){let n=W.length,d=0;for(let i=0;i<n;i++)for(let j=i;j<n;j++){let x=Math.min(...M.filter(m=>(m>>i&1)&&(m>>j&1)).map(m=>mass(m,W)));ass(Number.isFinite(x),"missing pair");d=Math.max(d,x)}return d}
function compress(M,W){
 let n=W.length,d=depth(M,W),C=M.filter(m=>mass(m,W)<=d),imp=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>C.every(m=>!(m>>i&1)||(m>>j&1))));
 let max=[];for(let i=0;i<n;i++)if(!imp.some((r,j)=>r[i]&&!imp[i][j])&&!max.some(j=>imp[i][j]&&imp[j][i]))max.push(i);
 let assign=Array.from({length:n},(_,j)=>max.findIndex(i=>imp[i][j]));ass(assign.every(i=>i>=0),"no ancestor");
 let w=Array(max.length).fill(0);W.forEach((x,i)=>w[assign[i]]+=x);
 let proj=m=>max.reduce((q,i,j)=>q|((m>>i&1)<<j),0),M2=[...new Set(M.map(proj))];
 for(let m of C){ass(mass(proj(m),w)<=mass(m,W),"transfer gained mass");stats.sampleTraces++}
 for(let i=0;i<max.length;i++)for(let j=0;j<max.length;j++)if(i!==j){ass(C.some(m=>(m>>max[i]&1)&&!(m>>max[j]&1)),"missing exclusive witness");stats.exclusionWitnesses++}
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&imp[i][j])stats.implications++;
 ass(depth(M2,w)<=d,"bad depth after transfer");return {d,C:C.length,reps:max,assign,w,newD:depth(M2,w),imp:imp.map(r=>r.map((v,i)=>v?i:-1).filter(i=>i>=0))}
}
// Actual 3-column spatial stock. Any independent choice of prefix on each noncollinear projection is an affine plane trace.
let M=[],cols=[[0,1,2],[3,4],[5,6]],W=[1,2,3,1,1,1,2];
for(let a=0;a<=cols[0].length;a++)for(let b=0;b<=cols[1].length;b++)for(let c=0;c<=cols[2].length;c++){let z=0;for(let [j,k] of [a,b,c].entries())for(let i of cols[j].slice(0,k))z|=1<<i;M.push(z)}
let stack=compress(M,W);ass(stack.d===9&&stack.reps.join(",")==="2,4,6"&&stack.w.join(",")==="6,2,3"&&stack.newD===9,"stack result");
const P=[[47582604,-5363437,26075595],[-33700976,61538637,37409597],[-58032274,-64011516,76324663],[-36004459,78465977,92701814],[-41562078,4094557,21630559],[-24323677,42542123,22919461],[-59472572,-68550395,78621492],[55039980,-3169753,29828991],[40996028,-6519614,24309082],[-28224832,44174539,26633441],[-35160528,84484491,124741683],[-18497930,40070052,20582975],[-67399944,-70586553,84273469]].map(p=>p.map(BigInt)),n=P.length,sg=x=>x<0n?-1:x>0n?1:0,xy=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[j][1]-P[i][1])*(P[k][0]-P[i][0]),det=(i,j,k,l)=>-xy(j,k,l)*P[i][2]+xy(i,k,l)*P[j][2]-xy(i,j,l)*P[k][2]+xy(i,j,k)*P[l][2];
let tr=new Set(),expo=new Set();
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let a=xy(i,j,k);ass(a!==0n,"collinear");let L=0;
 for(let l=0;l<n;l++)if(![i,j,k].includes(l)){let d=det(i,j,k,l);ass(d!==0n,"coplanar");stats.triSignChecks++;if(sg(d)*sg(a)<0)L|=1<<l}
 for(let mask=0;mask<8;mask++){let m=L|((mask&1)<<i)|(((mask>>1)&1)<<j)|(((mask>>2)&1)<<k);tr.add(m);if(m&&(m&(m-1))===0)expo.add(Math.log2(m))}
}
let physical=compress([...tr],Array(n).fill(1));ass(physical.d===4&&physical.reps.length===13&&expo.size===11,"wrong hidden antichain");
return {stats,stack,physical:{...physical,exposed:[...expo].sort((a,b)=>a-b),allTraces:tr.size}}
}
console.log(JSON.stringify(main(),null,2))