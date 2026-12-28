
function run(){
const assert=(p,m)=>{if(!p)throw Error(m)};
function owners(rows,N){let O=Array.from({length:N},()=>[]);rows.forEach((row,r)=>row.forEach(v=>O[v].push(r)));assert(rows.length===N&&O.every(x=>x.length===3),"cubic");return O}
let latin=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)latin.push([i,3+j,6+(i+j)%3]);
let latinWords=Array.from({length:3},(_,j)=>Array.from({length:9},(_,i)=>Math.floor(i/3)===j?1:0));
let base=[];for(let t=0;t<3;t++)base.push([t,3+t,6+t]);let G=[[0,1,2],[3,4,5],[0,1,3],[2,4,5],[6,7,8],[6,7,8]];for(let i=0;i<6;i++)for(let v of G[i])base.push([v,9+2*i,10+2*i]);
let baseWords=[];for(let mask=0;mask<16;mask++){let x=Array(21).fill(0);for(let i=6;i<9;i++)x[i]=1;for(let g=0;g<4;g++)x[9+2*g+((mask>>g)&1)]=1;baseWords.push(x)}
function measure(rows,words){
 let N=rows.length,M=words.length,O=owners(rows,N),H=words.map(x=>x.map(v=>3*v-1));// twice real h
 assert(words.every(x=>rows.every(r=>r.reduce((s,v)=>s+x[v],0)===1)),"target");
 let X=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>H.reduce((s,h)=>s+h[i]*h[j],0)));// denominator4M
 for(let row of rows){assert(row.reduce((s,v)=>s+X[v][v],0)===6*M,"row trace");
 for(let j=0;j<N;j++)assert(row.reduce((s,v)=>s+X[v][j],0)===0,"A X=0")}
 let num=0,badPairs=0,byMat=[];
 for(let v=0;v<N;v++){let diff=O[v].map(r=>{let [i,j]=rows[r].filter(w=>w!==v);return H.map(h=>h[i]-h[j])});let mnum=0;
 for(let r=0;r<3;r++)for(let s=r+1;s<3;s++){let aa=diff[r].reduce((x,a)=>x+a*a,0),bb=diff[s].reduce((x,b)=>x+b*b,0),ab=diff[r].reduce((x,a,i)=>x+a*diff[s][i],0),z=aa+bb-2*Math.abs(ab);assert(z>=0,"residual");if(z)badPairs++;num+=z;mnum+=z;}byMat.push(mnum)}
 return {N,words:M,traceNumerator:X.reduce((s,r,i)=>s+r[i],0),traceDenominator:4*M,residualNumerator:num,residualDenominator:4*M,R:num/(4*M),badPairs,materialsWithResidual:byMat.filter(x=>x>0).length}
}
let res=[measure(latin,latinWords),measure(base,baseWords),measure(base,[baseWords[0]])];
assert(res[0].R===0&&res[1].R===81&&res[1].badPairs===18&&res[1].materialsWithResidual===6&&res[2].R===0,"strict mixture control");
return {status:"PASS",scope:"fixed abstract exact Gram mixtures, no raw/seed tuning",res}
}

console.log(JSON.stringify(run(),null,2));
