// Independent rank-one symmetric canonical distinct-group coefficient completion.
let s=832026;function rnd(n){s=(Math.imul(s,1664525)+1013904223)>>>0;return s%n}
function comb(n,d){let out=[];function rec(a,j){if(a.length===d){out.push(a);return}for(let k=j;k<n;k++)rec(a.concat(k),k+1)}rec([],0);return out}
function tuples(groups,width){let out=[[]];for(let g of groups){let z=[];for(let a of out)for(let j=0;j<width[g];j++)z.push(a.concat(j));out=z}return out}
function key(g,a){return g.map((x,i)=>[x,a[i]]).sort((x,y)=>x[0]-y[0]).map(x=>x.join(':')).join(',')}
function inv(a,p){if(!a)throw Error('zero inv');for(let i=1;i<p;i++)if(a*i%p===1)return i}
function parse(table,width,n,d,p){let Centry=[...table].find(([k,v])=>v!==0);if(!Centry)return {zero:true,H:width.map(w=>Array(w).fill(0)),c:0};let [kk,C]=Centry,pa=kk.split(',').map(k=>k.split(':').map(Number)),A=pa.map(x=>x[0]),a=pa.map(x=>x[1]),active=new Set(),ac=new Map();for(let [k,v] of table)if(v)for(let [i,j] of k.split(',').map(k=>k.split(':').map(Number))){active.add(i);ac.set(i,j)}
const cf=(g,x)=>table.get(key(g,x))||0,H=width.map(w=>Array(w).fill(0));let c=C,anch=Array(d).fill(1);
if(active.size>d){let j=[...active].find(i=>!A.includes(i)),b=ac.get(j);for(let i=0;i<d;i++){let g=A.slice(),x=a.slice();g[i]=j;x[i]=b;let v=cf(g,x);if(!v)return null;anch[i]=C*inv(v,p)%p}c=C*inv(anch.reduce((x,y)=>x*y%p,1),p)%p;}
for(let i=0;i<d;i++)for(let j=0;j<width[A[i]];j++){let x=a.slice();x[i]=j;H[A[i]][j]=cf(A,x)*inv(C,p)*anch[i]%p;}
for(let g=0;g<n;g++)if(!A.includes(g))for(let j=0;j<width[g];j++){let aa=A.slice(),xx=a.slice();aa[0]=g;xx[0]=j;H[g][j]=cf(aa,xx)*inv(C,p)*anch[0]%p;}
for(let G of comb(n,d))for(let x of tuples(G,width)){let v=G.reduce((z,g,i)=>z*H[g][x[i]]%p,c);if(v!==cf(G,x))return null;}return {c,H};}
let out={banks:0,coefficientChecks:0,nonzero:0,exactD:0,corruptedRejected:0,corruptedAcceptedVerified:0,zero:0};
for(let p of [2,3])for(let d of [2,3,4])for(let t=0;t<30;t++){let n=d+rnd(7),w=Array.from({length:n},()=>1+rnd(2)),H=w.map(k=>Array.from({length:k},()=>rnd(p))),c=1+rnd(p-1),table=new Map();for(let G of comb(n,d))for(let x of tuples(G,w))table.set(key(G,x),G.reduce((z,g,i)=>z*H[g][x[i]]%p,c));let v=parse(table,w,n,d,p);if(!v)throw Error('miss rank one');if(v.zero)out.zero++;else{out.nonzero++;if(v.H.filter(x=>x.some(Boolean)).length===d)out.exactD++}out.coefficientChecks+=table.size;let keys=[...table.keys()],k=keys[rnd(keys.length)];table.set(k,(table.get(k)+1)%p);let bad=parse(table,w,n,d,p);if(bad)out.corruptedAcceptedVerified++;else out.corruptedRejected++;out.banks++;}

console.log(JSON.stringify(out,null,2));
