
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
let latin=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)latin.push([i,3+j,6+(i+j)%3]);
let cyc=Array.from({length:6},(_,i)=>[i,(i+1)%6,(i+3)%6]);
let base=[];for(let t=0;t<3;t++)base.push([t,3+t,6+t]);let G=[[0,1,2],[3,4,5],[0,1,3],[2,4,5],[6,7,8],[6,7,8]];for(let i=0;i<6;i++)for(let v of G[i])base.push([v,9+2*i,10+2*i]);
let k1=[];for(let i=0;i<6;i++)k1.push([6+i%2,i,(i+1)%6]);let ee=[];for(let i=8;i<12;i++)for(let j=i+1;j<12;j++)ee.push([i,j]);for(let i=0;i<6;i++)k1.push([i,...ee[i]]);
let res=[];
for(let rows of [cyc,latin,base,k1])res.push({N:rows.length,runs:[runone(rows,3,false),runone(rows,4,false),runone(rows,4,true)]});
return {status:"PASS",scope:"fixed previously declared abstract proper cubic controls, exact rational subspace closure, no raw",res}
}

console.log(JSON.stringify(run(),null,2));
