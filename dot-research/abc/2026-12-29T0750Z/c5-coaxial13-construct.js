
function solveProfile(N,target=5){
 const R=N.length,tot=N.reduce((s,x)=>s+x,0),pc=m=>{let n=0;while(m){n+=m&1;m>>=1}return n};
 let bank=N.map(n=>{let b=[];for(let m=0;m<1<<n;m++){if(n===1||(m&((m<<1)|(m>>(n-1))))) {if(n>1)continue};b.push({m,k:pc(m),indices:Array.from({length:n},(_,i)=>i).filter(i=>m&(1<<i))})}return b});
 let opts=[];function make(r,k,A){if(r===R){if(k===target)opts.push(A);return}for(let t of bank[r])if(k+t.k<=target)make(r+1,k+t.k,[...A,t.indices])}make(0,0,[]);
 const left=[...N];left[0]--;let word=[0],st=new Uint8Array(R),M=N.map(n=>new Uint32Array(n)),done=new Uint8Array(R);done[0]=1;
 let count=0,failCount=0,min=Infinity,freq={},firstFail=null;
 function check(){
  for(let i=0;i<R;i++){M[i].fill(0);st[i]=0}
  for(let i=0;i<tot;i++){let r=word[i];st[r]=(st[r]+1)%N[r];for(let j=0;j<R;j++)M[j][st[j]]|=1<<i}
  let good=0;
  for(let O of opts){
   let once=0,twice=0,fail=false;
   for(let i=0;i<R;i++){let b=0;for(let j of O[i])b|=M[i][j];if(twice&b){fail=true;break};twice|=once&b;once|=b}
   if(!fail)good++;
  }
  count++;freq[good]=(freq[good]||0)+1;min=Math.min(min,good);if(!good){failCount++;if(firstFail===null)firstFail=word.join("")}
 }
 function visit(){
  if(word.length===tot){check();return}
  for(let r=0;r<R;r++)if(left[r]){
   if(!done[r]&&r>0&&Array.from({length:r-1},(_,i)=>i+1).some(i=>N[i]===N[r]&&!done[i]))continue;
   let old=done[r];done[r]=1;left[r]--;word.push(r);visit();word.pop();left[r]++;done[r]=old;
  }
 }
 if(opts.length)visit();return {N,choices:opts.length,count,failCount,min,firstFail,freq};
}

function partitions(N){
 let L=[];function f(r,c,a){if(!r){L.push(a);return}if(a.length===4)return;for(let x=Math.min(r,c);x>=1;x--)f(r-x,x,[...a,x])}f(N,N,[]);
 let counts={one:0,two:0,three:0,residual:0},residual=[];
 for(let p of L){let [a,b=0,c=0]=p,k=Math.floor(a/2),l=Math.floor(b/2);let name=a-Math.ceil(a/3)>=5?"one":k+l>=5?"two":c>=2&&k+l>=4&&(1+Math.floor((a+b)/c))*k*l<a*b?"three":"residual";counts[name]++;if(name==="residual")residual.push(p)}
 return {N,partitions:L.length,counts,residual};
}
function realFailure(){
 const rings=[[2,6,10,14,18,22],[8,20],[12,0],[16,4]],off=[];let n=0;
 for(let r of rings){off.push(n);n+=r.length}
 const d=(a,b)=>Math.min(Math.abs(a-b),24-Math.abs(a-b));
 const states=Array.from({length:12},(_,i)=>rings.map((r,j)=>r.map((a,k)=>({k:off[j]+k,d:d(a,2*i+1)})).sort((a,b)=>a.d-b.d).map(x=>x.k)));
 let freq={},min=100,choices=0;
 for(let m=0;m<1<<12;m++)if(m.toString(2).replaceAll("0","").length===5){let z=Math.max(...states.map(s=>s.reduce((q,r)=>{let k=0;for(let i of r){if(m&(1<<i))k++;else break}return q+k},0)));freq[z]=(freq[z]||0)+1;min=Math.min(min,z);choices++}
 return {rings,states,prefixHistogram:freq,min,choices};
}
function run(){
 const partitions0=[12,13,14].map(partitions);
 const census12=partitions0[0].residual.filter(a=>a[0]+a[1]<10).map(p=>solveProfile(p));
 const census13=partitions0[1].residual.map(p=>solveProfile(p));
 const census14=partitions0[2].residual.map(p=>solveProfile(p));
 return {partitions:partitions0,census12,census13,census14,real:realFailure()};
}
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run(),null,2));
