function main(){
function funnel(t){
let rows=[],h=[],pads=[],owners=[];function make(n,v){let a=[];for(let i=0;i<n;i++){a.push(h.length);h.push(v)}return a}
pads.push(make(3,0));for(let l=0;l<t;l++){let I=pads[l],O=make(I.length,2*l+1),J=make(4*I.length,2*l+2);owners.push(O);pads.push(J);
for(let i=0;i<I.length;i++){rows.push([I[i],I[(i+1)%I.length],O[i]]);rows.push([O[i],J[4*i],J[4*i+1]]);rows.push([O[i],J[4*i+2],J[4*i+3]])}}
let adj=Array.from(h,()=>[]);for(const row of rows)for(const v of row)for(const w of row)if(v!==w)adj[v].push(w);let T=new Set(pads[t]),u=h.map(x=>2*t-x),early=h.map((x,i)=>i).filter(i=>!T.has(i)),samples=[];
function fire(missing,extra){let s=new Set([...T].filter(i=>!missing.includes(i)).concat(extra)),c=adj.map((ns,i)=>s.has(i)?0:ns.length),f=Array(h.length).fill(0),fires=0;while(true){let v=c.findIndex((x,i)=>!s.has(i)&&x>=adj[i].length);if(v<0)break;f[v]++;fires++;c[v]-=adj[v].length;for(let j of adj[v])if(!s.has(j))c[j]++;if(fires>h.length*(2*t+1))throw Error("bound")}let e=early.filter(i=>f[i]!==u[i]).length;return {f,e,fires}}
for(let v of T){let z=fire([v],[]);if(z.e||z.f[v]!==1)throw Error("miss alone");samples.push(z.fires)}
let Y=pads[t].filter((x,i)=>i%4===0),z=fire(Y,[]);if(z.e||Y.some(i=>z.f[i]!==1))throw Error("miss set");let max=0;for(let x of early){let y=fire(Y,[x]);if(y.e>12*t+1)throw Error("combined");max=Math.max(max,y.e)}
return {t,materials:h.length,rows:rows.length,missingSingletonChecks:T.size,missingSet:Y.length,combinedTests:early.length,maxEarlyError:max,missingSetFirings:z.fires,minSingletonFirings:Math.min(...samples),maxSingletonFirings:Math.max(...samples)}
}return [1,2,3].map(funnel)
}
console.log(JSON.stringify(main(),null,2));
