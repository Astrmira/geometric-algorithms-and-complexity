const q=7;
function perms(a){if(a.length===0)return [[]];let out=[];for(let i=0;i<a.length;i++)for(let p of perms([...a.slice(0,i),...a.slice(i+1)]))out.push([a[i],...p]);return out}
function pairs(p,s){let out=[];for(let i=0;i<q;i++)for(let j=i+1;j<q;j++)if((i<s)===(j<s))out.push([p[i],p[j]]);return out}
let As=perms([2,3,4,5,6]).map(p=>pairs([0,1,...p],7)),Bs=[];
for(let p of perms([1,2,3,4,5,6]))for(let s=4;s<=q;s++)Bs.push(pairs([0,...p],s));
const mask=127;
function acyclic(m,D){while(m){let n=m;for(let i=0;i<q;i++)if((m>>i&1)&&!(D[i]&m))n^=1<<i;if(n===m)return false;m=n}return true}
function allows(D){const M=new Uint8Array(q);for(let x=0;x<q;x++)for(let y=x+1;y<q;y++)if((D[x]>>y&1)&&(D[y]>>x&1)){M[x]|=1<<y;M[y]|=1<<x}
 for(let x=0;x<q;x++)for(let y=x+1;y<q;y++)if((M[x]>>y&1)&&(M[x]&M[y]))return false;
 for(let m=1;m<=mask;m+=2)if(acyclic(m,D)&&acyclic(mask^m,D))return true;
 return false;
}
function match(M,offset){let own=new Int8Array(q).fill(-1);
 function dfs(i){let v=M[offset+i]&~seen;while(v){let b=v&-v;v^=b;let j=31-Math.clz32(b);if(seen&b)continue;seen|=b;if(own[j]<0||dfs(own[j])){own[j]=i;return true}}return false}
 let ans=0,seen=0;for(let i=0;i<q;i++){seen=0;if(dfs(i))ans++}return ans}

const bits=Array.from({length:49},(_,i)=>1n<<BigInt(i));
const rmax=+(process.argv[2]||2);
function pop(m){let k=0;while(m){m&=m-1n;k++}return k}
function covers(E,r){
 let out=new Set;
 function go(m,k){let edge;for(let e of E)if(!(m&e[0])&&!(m&e[1])){edge=e;break}
  if(edge===undefined){out.add(m);return}if(k===0)return;
  go(m|edge[0],k-1);go(m|edge[1],k-1)
 }go(0n,r);
 // superset filtering optional; sort by size and keep inclusion-minimal
 let list=Array.from(out).sort((a,b)=>pop(a)-pop(b));let min=[];
 for(let m of list)if(!min.some(x=>(m&x)===x))min.push(m);
 return min
}
function findCycle(D,mask){
 let ns=new Uint8Array(q);let stack=[];
 function dfs(x){ns[x]=1;stack.push(x);
  let v=D[x]&mask;while(v){let z=v&-v;v^=z;let y=31-Math.clz32(z);
   if(ns[y]===1){let k=stack.indexOf(y);return stack.slice(k)}
   if(ns[y]===0){let p=dfs(y);if(p)return p}
  }stack.pop();ns[x]=2;return null
 }
 for(let x=0;x<q;x++)if((mask>>x&1)&&ns[x]===0){let p=dfs(x);if(p)return p}return null
}
function tryPartition(m,full,Cov){
 let memo=new Set;
 function run(del){
  if(memo.has(del))return null;memo.add(del);visits++;
  let D=new Uint8Array(q);
  for(let x=0;x<q;x++){let same=(m>>x&1)?m:mask^m;let v=full[x]&same;while(v){let z=v&-v;v^=z;let y=31-Math.clz32(z),cc=Cov[x*q+y];if(!cc.some(c=>(del&c)===c))D[x]|=z}}
  let best=null,nopts=10000;
  function options(arcs){
   let O=new Set;
   for(let [x,y]of arcs)for(let c of Cov[x*q+y]){let z=c|del;if(pop(z)<=rmax)O.add(z)}
   return O
  }
  // Choose the current mutual cycle with fewest possible covers.
  for(let x=0;x<q;x++){let v=D[x];while(v){let z=v&-v;v^=z;let y=31-Math.clz32(z);if(y>x&&(D[y]>>x&1)){let O=options([[x,y],[y,x]]);if(O.size<nopts){best=O;nopts=O.size;if(!nopts)return null}}}}
  if(best===null){let cy=findCycle(D,m)||findCycle(D,mask^m);if(!cy)return del;best=options(cy.map((x,i)=>[x,cy[(i+1)%cy.length]]))}
  for(let z of best){let a=run(z);if(a!==null)return a}
  return null
 }
 return run(0n)
}
let layouts=0,partitions=0,visits=0,found=null,all=0;
outer:for(let ai=0;ai<As.length;ai++)for(let bi=0;bi<Bs.length;bi++){
 let A=As[ai],B=Bs[bi];let Ev=Array.from({length:q*q},()=>[]);let full=new Uint8Array(q);
 for(let [i,k] of A)for(let [j,l]of B){let x=(i+j)%q,y=(k+l)%q;if(x!==y){Ev[x*q+y].push([bits[i*q+j],bits[k*q+l]]);full[x]|=1<<y}}
 let Cov=Ev.map(E=>covers(E,rmax));let D=new Uint8Array(q);
 for(let x=0;x<q;x++)for(let y=0;y<q;y++)if(x!==y&&(full[x]>>y&1)&&!Cov[x*q+y].length)D[x]|=1<<y;
 all++;
 if(!allows(D))continue;layouts++;
 for(let m=1;m<=mask;m+=2)if(acyclic(m,D)&&acyclic(mask^m,D)){partitions++;let f=tryPartition(m,full,Cov);if(f!==null){found={ai,bi,A,B,m,remove:bits.map((b,i)=>(f&b)?i:-1).filter(x=>x>=0)};break outer}}
}
console.log(JSON.stringify({rmax,all,layouts,partitions,visits,found}));

