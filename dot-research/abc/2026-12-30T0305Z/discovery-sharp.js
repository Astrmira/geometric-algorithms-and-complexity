function sharpSphereControls(){
let seed=341278,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return(seed>>>0)/4294967296},unit=p=>{let r=Math.sqrt(p.reduce((s,x)=>s+x*x,0));return p.map(x=>x/r)},add=(x,s)=>unit(x.map(a=>a+s*(2*rand()-1))),R=[];
for(let k of [2,3])for(let n of [6,7,10,16]){
 let T=k===2?[[1,0,0,0],[-1,0,0,0]]:Array.from({length:3},(_,i)=>[Math.cos(2*Math.PI*i/3+.09),Math.sin(2*Math.PI*i/3+.09),0,0]),
 B=k===2?[[0,1,1,1],[0,1,-1,-1],[0,-1,1,-1],[0,-1,-1,1]].map(unit):Array.from({length:3},(_,i)=>[0,0,Math.cos(2*Math.PI*i/3+.43),Math.sin(2*Math.PI*i/3+.43)]),
 X=T.concat(B).map(p=>add(p,.0007));for(let i=6;i<n;i++)X.push(add(B[0],.012));
 let P=X.map(u=>u.slice(0,3).map(x=>String(Math.round(1e10*x/(1-u[3])))));R.push({k,n,P});
}return R
}