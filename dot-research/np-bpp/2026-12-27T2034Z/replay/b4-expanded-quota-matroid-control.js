// Independent finite quota-basis equivalence for choosing one matrix row/column per option group.
function run(){let seed=19;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};const rg=[[0,1],[2,3,4],[5]],cg=[[0,1],[2,3,4]],R=6,C=5;
function rank(v,bits){let a=v.slice(),k=0;for(let j=0;j<bits;j++){let p=k;while(p<a.length&&!((a[p]>>j)&1))p++;if(p===a.length)continue;[a[k],a[p]]=[a[p],a[k]];for(let q=k+1;q<a.length;q++)if((a[q]>>j)&1)a[q]^=a[k];k++}return k}
const choices=(groups)=>groups.reduce((a,g)=>a.flatMap(x=>g.map(v=>[...x,v])),[[]]);
const pc=x=>{let n=0;while(x){n++;x&=x-1}return n};let checks=0,feasibleBases=0;
for(let t=0;t<100;t++){const B=Array.from({length:C},()=>rand(1<<R));let best=0;
for(const rr of choices(rg))for(const cc of choices(cg)){const cols=cc.map(j=>rr.reduce((v,r,i)=>v|(((B[j]>>r)&1)<<i),0));best=Math.max(best,rank(cols,rr.length));checks++}
let max=0;for(let s=0;s<(1<<(R+C));s++){if(pc(s)!==R)continue;if(rg.some(g=>g.filter(r=>(s>>r)&1).length<g.length-1)||cg.some(g=>g.filter(c=>(s>>(R+c))&1).length>1))continue;const v=[];for(let j=0;j<R;j++)if((s>>j)&1)v.push(1<<j);for(let j=0;j<C;j++)if((s>>(R+j))&1)v.push(B[j]);if(rank(v,R)!==R)continue;feasibleBases++;max=Math.max(max,pc(s>>R));}
if(max!==best)throw Error("quota basis equivalence")}
return {instances:100,actualSelections:checks,feasibleCommonBases:feasibleBases,scope:"finite arbitrary fixed expanded binary matrices; quota-basis equivalence, not weighted solver benchmark"};
}
run()
