function pc(x){let n=0;while(x){x&=x-1;n++}return n}
function solve(n,k,origin){
let M=1<<k,active=Array.from({length:M},(_,i)=>i).filter(x=>pc(x)<=2),init=new Int8Array(M).fill(-99);for(let x of active)init[x]=pc(x)+(origin&&pc(x)<=1?1:0);
let best=99,witness=null,hist={},stats={nodes:0,leaves:0,transitions:0};let t=n-k;
function go(d,u,V,word){stats.nodes++;if(d===t){let a=Math.max(...V);stats.leaves++;hist[a]=(hist[a]||0)+1;if(a<best){best=a;witness=word.slice()}return}
for(let x=0;x<Math.min(k,u+1);x++){let N=new Int8Array(M).fill(-99),b=1<<x;for(let m of active){let a=V[m];if(a<0)continue;let q=m&~b;if(a>N[q])N[q]=a;if(!(m&b)&&pc(q)<2&&a+1>N[q|b])N[q|b]=a+1;stats.transitions++}word.push(x);go(d+1,Math.max(u,x+1),N,word);word.pop()}}
go(0,0,init,[]);return {n,k,origin,best,witness,hist,stats};
}
const R=[];for(let origin of [false,true])for(let k=1;k<=4;k++)R.push(solve(16-(origin?1:0),k,origin));console.log(JSON.stringify(R,null,2));
