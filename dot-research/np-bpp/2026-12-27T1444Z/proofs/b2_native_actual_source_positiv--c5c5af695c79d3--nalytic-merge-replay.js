function verify(){const base=[[[0,1],[1,1],[4,1]],[[0,1],[4,0],[5,1]],[[2,1],[5,0],[6,1]],[[0,1],[3,1],[6,0]],[[0,0],[1,1],[7,1]],[[2,1],[7,0],[8,1]],[[0,0],[3,1],[8,0]],[[1,0],[2,0],[3,0]]];
const ab=x=>x<0n?-x:x,gcd=(a,b)=>{a=ab(a);b=ab(b);while(b)[a,b]=[b,a%b];return a},mat=(rows,n)=>rows.map(row=>Array.from({length:n},(_,v)=>{let r=row.find(([w])=>v===w);return r?BigInt(r[1]?1:-1):0n}));
function rank(A){A=A.map(r=>r.slice());let r=0;for(let c=0;c<A[0].length;c++){let p=A.findIndex((x,i)=>i>=r&&x[c]!==0n);if(p<0)continue;[A[p],A[r]]=[A[r],A[p]];let f=A[r][c];for(let j=r+1;j<A.length;j++)if(A[j][c]!==0n){let z=A[j][c];A[j]=A[j].map((x,k)=>f*x-z*A[r][k]);let g=A[j].reduce((a,b)=>gcd(a,b),0n);if(g>1n)A[j]=A[j].map(x=>x/g)}r++;if(r===A.length)break}return r}
let detail=[],good=[];for(let spare=4;spare<=8;spare++){const e=[4,5,6,7,8].filter(x=>x!==spare);for(let j=1;j<4;j++){const p=[e[0],e[j]],q=e.filter(x=>!p.includes(x));for(let a=0;a<2;a++)for(let b=0;b<2;b++){let M=Array.from({length:9},(_,v)=>[v,0]);M[p[1]]=[p[0],a];M[q[1]]=[q[0],b];const ids=[...new Set(M.map(x=>x[0]))].sort((a,b)=>a-b),ren=new Map(ids.map((x,i)=>[x,i])),rows=base.map(r=>r.map(([v,s])=>[ren.get(M[v][0]),s^M[v][1]])),proper=rows.every(r=>new Set(r.map(x=>x[0])).size===3);if(!proper){detail.push({spare,p,q,a,b,proper});continue}
const rr=rank(mat(rows,7)),sing=[false,false,false];let targets=0;for(let t=0;t<128;t++){let x=Array.from({length:7},(_,v)=>(t>>v)&1);if(rows.every(r=>r.some(([v,b])=>x[v]===b))){targets++;if(x[0]===0&&x.slice(1,4).reduce((a,b)=>a+b,0)===1)sing[x.slice(1,4).indexOf(1)]=true}}
detail.push({spare,p,q,a,b,proper,rank:rr,sing,targets});if(rr===7&&sing.every(Boolean))good.push({spare,p,q,a,b,rows,targets})
}}}
const first=good[0],weights=[2,2,2,2,3,3,3,5],D=mat(first.rows,7),balance=Array.from({length:7},(_,v)=>D.reduce((s,r,i)=>s+BigInt(weights[i])*r[v],0n).toString());
function det(M){if(!M.length)return 1n;if(M.length===1)return M[0][0];return M[0].reduce((s,a,j)=>s+(j%2?-1n:1n)*a*det(M.slice(1).map(r=>r.filter((_,i)=>i!==j))),0n)}
const states=weights.map((w,i)=>[1,2,3].filter(k=>{let V=new Set([0]);for(let j=0;j<weights.length;j++)if(i!==j){let W=new Set;for(const s of V)for(let t=0;t<=2;t++)W.add(s+weights[j]*t);V=W}return V.has(11-w*(k-1))}));
let singleton=[];for(let t=0;t<128;t++){let x=Array.from({length:7},(_,v)=>(t>>v)&1);if(x[0]===0&&x.slice(1,4).reduce((a,b)=>a+b,0)===1&&first.rows.every(r=>r.some(([v,b])=>x[v]===b)))singleton.push(x)}
const lp=[.5,0,0,0,.5,.5,.5],lpCounts=first.rows.map(r=>r.reduce((s,[v,b])=>s+(b?lp[v]:1-lp[v]),0));
return{checked:detail.length,proper:detail.filter(x=>x.proper).length,rank7:detail.filter(x=>x.proper&&x.rank===7).length,good:good.length,first,rankHist:Object.fromEntries([5,6,7].map(r=>[r,detail.filter(x=>x.rank===r).length])),balance,detFirst7:det(D.slice(0,7)).toString(),states,singleton,lpCounts,detail}
}
// Call verify(); fixed 60 analytic merge bank, exact BigInt rank and determinant.
