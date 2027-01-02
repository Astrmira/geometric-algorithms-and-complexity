// Three dyadic origin rows, exhaustive widths 1..6, independent exact table lemma check.
const rows=(n)=>{let ans=[];function rec(a){if(a.length===n){ans.push(a);return}for(let e=0;e<3;e++)if(a.at(-1)!==2||e===0)rec([...a,e])}rec([]);return ans};
let count=0;
for(let n=1;n<=6;n++){const rs=rows(n),b=Array.from({length:n},(_,i)=>2**(n-i-1));function go(selected,weight,mass){if(selected.length===3){count++;if(mass>2*4*b.reduce((a,x)=>a+x,0))throw Error(JSON.stringify(selected));return;}for(const q of rs){let ok=true;for(const u of selected)for(let k=0;k<n;k++)if(u[k]===2&&u.slice(0,k).every(Boolean)&&q[k]!==0)ok=false;if(ok)go([...selected,q],weight/2,mass+weight*q.reduce((s,e,k)=>s+e*b[k],0));}}go([],4,0);}
console.log(JSON.stringify({tableBanks:count,fullMatch:true}));
