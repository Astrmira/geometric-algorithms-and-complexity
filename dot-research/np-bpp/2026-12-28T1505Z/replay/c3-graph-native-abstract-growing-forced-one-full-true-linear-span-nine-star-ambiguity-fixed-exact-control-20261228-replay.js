
function run(){
const assert=(p,m)=>{if(!p)throw Error(m)};
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sum=a=>a.reduce(add,R(0)),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),str=a=>a[0]+"/"+a[1];
function rref(A,d){A=A.map(row=>row.map(x=>x.slice()));let piv=[],r=0;
 for(let j=0;j<d&&r<A.length;j++){let p=r;while(p<A.length&&A[p][j][0]===0n)p++;if(p===A.length)continue;[A[p],A[r]]=[A[r],A[p]];let c=A[r][j];for(let k=j;k<d;k++)A[r][k]=div(A[r][k],c);for(let i=0;i<A.length;i++)if(i!==r&&A[i][j][0]){let t=A[i][j];for(let k=j;k<d;k++)A[i][k]=sub(A[i][k],mul(t,A[r][k]))}piv.push(j);r++}
 return {A,piv,rank:r}}
function nullcols(A,d){let e=rref(A,d),cols=[];for(let k=0;k<d;k++)if(!e.piv.includes(k)){let x=Array.from({length:d},()=>R(0));x[k]=R(1);e.piv.forEach((j,r)=>x[j]=neg(e.A[r][k]));cols.push(x)}return cols}
const rank=(A,d)=>rref(A,d).rank;
const fromcols=(cols,n)=>Array.from({length:n},(_,i)=>cols.map(c=>c[i]));
function owners(rows,N){let o=Array.from({length:N},()=>[]);rows.forEach((row,r)=>{assert(row.length===3&&new Set(row).size===3,"proper");row.forEach(v=>o[v].push(r))});assert(rows.length===N&&o.every(a=>a.length===3),"cubic");return o}
let four=[];for(let a of [1,-1])for(let b of [1,-1])four.push([1,a,b]);
let nine=[[1,0,0,0]];for(let a of [3,-3])for(let b of [3,-3])for(let c of [3,-3])nine.push([1,a,b,c]);
function projGood(lines,mode){let S=new Set;for(let x of lines){let w=mode===4?x.slice(1):x.slice();if(w.every(y=>!y))continue;let i=w.findIndex(y=>y!==0),sig=w[i]>0?1:-1;S.add(w.map(y=>Math.sign(y)*sig).join(","))}return S.size<=1}
function runone(rows,mode,forcedAlign){
 let N=rows.length,O=owners(rows,N),A=rows.map(row=>Array.from({length:N},(_,i)=>R(row.includes(i)?1:0))),K=fromcols(nullcols(A,N),N),initial=K[0].length,rounds=[],rejected=false,why=null;
 for(let it=0;it<=N;it++){
 let d=K[0].length;if(!d){rejected=true;why="zero kernel";break}
 let C=[],amb=0,forced=[],hist={};
 for(let v=0;v<N;v++){
 let W=O[v].map(r=>{let [a,b]=rows[r].filter(i=>i!==v);return K[a].map((x,j)=>sub(x,K[b][j]))});
 let V=mode===4?[K[v],...W]:W,rr=rank(V,d),lines=(mode===4?nine:four).filter(sig=>rank(V.map((row,i)=>[...row,R(sig[i])]),d+1)===rr);
 let key=rr+":"+lines.length;hist[key]=(hist[key]||0)+1;
 if(mode===4&&!lines.length){rejected=true;why="empty star "+v;break}
 if(!projGood(lines,mode))amb++;
 if(mode===4){let sel=lines.some(x=>x.slice(1).every(y=>!y)),uns=lines.some(x=>x.slice(1).some(y=>y));if(sel!==uns)forced.push([v,sel?1:-2])}
 let orth=nullcols(lines.map(sig=>sig.map(x=>R(x))),V.length);
 for(let l of orth)C.push(Array.from({length:d},(_,j)=>dot(l,V.map(row=>row[j]))));
 }
 if(rejected){rounds.push({d,amb,forced:forced.length,hist,rejection:why});break}
 if(forcedAlign&&forced.length>1){let [a,as]=forced[0];for(let [v,vs] of forced.slice(1))C.push(K[v].map((x,j)=>sub(mul(R(vs),x),mul(R(as),K[a][j]))))}
 let Z=nullcols(C,d),drop=d-Z.length;rounds.push({d,amb,forced:forced.length,hist,drop});if(!drop){let zero=rows.some(row=>row.every(v=>K[v].every(x=>!x[0])));if(zero){rejected=true;why="zero row"}break}
 K=K.map(row=>Z.map(x=>dot(row,x)));
 }
 return {mode,forcedAlign,initial,rounds,finalDimension:K[0].length,rejected,why}
}

let cases=[];
for(let m of [1,2,4]){
 let rows=[],groups=[],aGroupCount=4*m;
 for(let i=0;i<m;i++){
  let a=6*i,b=6*m+3*i;
  for(let t=0;t<3;t++)rows.push([a+t,a+3+t,b+t]);
  groups.push([a,a+1,a+2],[a+3,a+4,a+5],[a,a+1,a+3],[a+2,a+4,a+5]);
 }
 for(let i=0;i<m;i++){let b=6*m+3*i;groups.push([b,b+1,b+2])}
 for(let i=0;i<m;i++){let b=6*m+3*i,prev=6*m+3*((i+m-1)%m);groups.push([b,b+1,prev+2])}
 for(let g=0;g<groups.length;g++)for(let v of groups[g])rows.push([v,9*m+2*g,9*m+2*g+1]);
 let N=21*m,O=owners(rows,N),seen=new Set([0]),queue=[0];
 for(let i=0;i<queue.length;i++)for(let r of O[queue[i]])for(let v of rows[r])if(!seen.has(v)){seen.add(v);queue.push(v)}
 assert(seen.size===N,"connected");
 let out=runone(rows,4,true);
 assert(out.initial===1+6*m&&out.finalDimension===1+4*m&&!out.rejected,"rank scope");
 let last=out.rounds[out.rounds.length-1];assert(last.amb===6*m,"ambiguity count");
 // Exact actual true target span by one baseline and local private flips.
 let word=Array(N).fill(0);for(let i=6*m;i<9*m;i++)word[i]=1;
 for(let g=0;g<aGroupCount;g++)word[9*m+2*g]=1;
 let words=[word];for(let g=0;g<aGroupCount;g++){let x=word.slice();x[9*m+2*g]=0;x[9*m+2*g+1]=1;words.push(x)}
 for(let x of words)assert(rows.every(row=>row.reduce((s,v)=>s+x[v],0)===1),"actual exact");
 let H=words.map(x=>x.map(v=>R(3*v-1)));// 2h_x
 assert(rank(H,N)===1+4*m,"full true linear ray span");
 cases.push({m,N,initial:out.initial,finalDimension:out.finalDimension,ambiguous:last.amb,forced:last.forced,hist:last.hist,trueSpanRank:rank(H,N),controls:words.length})
}
return {status:"PASS",scope:"fixed proper short-girth analytic bases, no raw highgirth lift",cases}
}

console.log(JSON.stringify(run(),null,2));
