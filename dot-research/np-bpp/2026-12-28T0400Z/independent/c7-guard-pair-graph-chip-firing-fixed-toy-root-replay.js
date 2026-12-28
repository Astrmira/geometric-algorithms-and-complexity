function main(){
function funnel(t){
let rows=[],h=[],pads=[],owners=[],p=3;function make(n,v){let a=[];for(let i=0;i<n;i++){a.push(h.length);h.push(v)}return a}
pads.push(make(p,0));for(let l=0;l<t;l++){let I=pads[l],O=make(I.length,2*l+1),J=make(4*I.length,2*l+2);owners.push(O);pads.push(J);
for(let i=0;i<I.length;i++){rows.push([I[i],I[(i+1)%I.length],O[i]]);rows.push([O[i],J[4*i],J[4*i+1]]);rows.push([O[i],J[4*i+2],J[4*i+3]])}}
let adj=Array.from(h,()=>[]);for(const row of rows)for(const v of row)for(const w of row)if(v!==w)adj[v].push(w);let T=new Set(pads[t]),u=h.map(x=>2*t-x),expected=h.map((x,i)=>T.has(i)?null:(x===0||x%2===1?2:1));let lu=adj.map((ns,i)=>ns.reduce((s,j)=>s+u[i]-u[j],0));if(lu.some((x,i)=>expected[i]!==null&&expected[i]!==x))throw Error("Lu");
function fire(extra){let s=new Set([...T,...extra]),c=adj.map((ns,i)=>s.has(i)?0:ns.length),f=Array(h.length).fill(0),fires=0;while(true){let v=c.findIndex((x,i)=>!s.has(i)&&x>=adj[i].length);if(v<0)break;f[v]++;fires++;c[v]-=adj[v].length;for(let j of adj[v])if(!s.has(j))c[j]++;if(fires>h.length*2*t)throw Error("bound")}if(f.some((x,i)=>x>u[i]))throw Error("least action");return {f,fires,error:f.filter((x,i)=>x!==u[i]).length}}
let clean=fire([]);if(clean.error)throw Error("wrong");let err=0,checks=0;for(let i=0;i<h.length;i++)if(!T.has(i)){let v=fire([i]);err=Math.max(err,v.error);checks++;if(v.error>12*t+1)throw Error("extra sink bound")}
return {t,materials:h.length,rows:rows.length,sinks:T.size,cleanFires:clean.fires,maxExtraSinkAffected:err,singleExtraSinkChecks:checks,maximumOdometer:Math.max(...u)}
}return [1,2,3].map(funnel)
}
console.log(JSON.stringify(main(),null,2));
