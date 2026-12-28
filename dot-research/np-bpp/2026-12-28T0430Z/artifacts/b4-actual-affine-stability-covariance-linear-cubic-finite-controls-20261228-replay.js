const out=(()=>{

const parity=x=>{let p=0;while(x){p^=1;x&=x-1}return p},pop=x=>{let c=0;while(x){c++;x&=x-1}return c};
/* exhaustive all affine subsets of F2^4, generated uniquely as bitmask span closures */
let n=4,spaces=new Set([1]);for(let u=1;u<1<<n;u++){let nxt=[...spaces];for(let S of nxt){let T=S;for(let x=0;x<1<<n;x++)if((S>>x)&1)T|=1<<(x^u);spaces.add(T)}}
let charts=new Set();for(let S of spaces)for(let a=0;a<1<<n;a++){let T=0;for(let x=0;x<1<<n;x++)if((S>>x)&1)T|=1<<(x^a);charts.add(T)}
function arr(T){return Array.from({length:16},(_,x)=>x).filter(x=>(T>>x)&1)}
function classGood(words){let rep=words[0],groups=new Map();
 for(let i=0;i<n;i++){let label=words.reduce((m,x,j)=>m|(((x^rep)>>i&1)<<j),0);if(!label)continue;
 let a=groups.get(label)||[];a.push(i);groups.set(label,a)}
 for(let g of groups.values())if(g.length>2||(g.length===2&&((rep>>g[0]&1)===(rep>>g[1]&1))))return false;
 return words.length===2**groups.size
}
function conditionalBad(words){for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const rest=((1<<n)-1)^ (1<<i) ^ (1<<j);
 for(let P=rest;;P=(P-1)&rest){for(let val=P;;val=(val-1)&P){let M=0;for(let w of words)if((w&P)===val)M|=1<<((w>>i&1)+2*(w>>j&1));if(M===9)return true;if(val===0)break}
 if(P===0)break}}
 return false}
function mconvex(words){const A=words.map(w=>[n-pop(w),...Array.from({length:n},(_,i)=>w>>i&1)]),H=new Set(A.map(a=>a.join(','))); 
 for(let x of A)for(let y of A)for(let i=0;i<=n;i++)if(x[i]>y[i]){let ok=false;
 for(let j=0;j<=n;j++)if(x[j]<y[j]){let xp=x.slice(),yp=y.slice();xp[i]--;xp[j]++;yp[i]++;yp[j]--;if(H.has(xp.join(','))&&H.has(yp.join(',')))ok=true}
 if(!ok)return false}
 return true}
let good=0,bad=0,counts={};for(let T of charts){const w=arr(T),g=classGood(w),b=conditionalBad(w),m=mconvex(w);if(g===b||m!==g)throw Error('classification mismatch '+T);g?good++:bad++;let d=Math.log2(w.length),row=counts[d]||[0,0];row[g?0:1]++;counts[d]=row;}
/* exact row inequality grid, denominator 16: multiply all by 4*16^3 */
let grid=0,muOne=0;const h=16;
for(let a=0;a<=h;a++)for(let b=0;b<=h;b++)for(let c=0;c<=h;c++){let m=a+b+c,S=a*b+b*c+c*a,P=a*b*c;
 const F4=3*(h-m)**2*h+2*S*h-16*P;
 if(F4<0)throw Error('SR row bound');
 if(m===h){const V=(m*h-a*a-b*b-c*c)*h,Def=V-4*P;if(9*Def<7*V)throw Error('uniform row bound');muOne++;}
grid++}
const N=9,rows=[...Array.from({length:3},(_,i)=>[3*i,3*i+1,3*i+2]),...Array.from({length:3},(_,j)=>[j,3+j,6+j]),...Array.from({length:3},(_,k)=>Array.from({length:3},(_,i)=>3*i+(i+k)%3))], masks=rows.map(r=>r.reduce((s,i)=>s|1<<i,0));
const deg=Array(N).fill(0),pair=new Set();for(let r of rows){for(let i of r)deg[i]++;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let key=[r[i],r[j]].sort((a,b)=>a-b).join(',');if(pair.has(key))throw Error('pair duplicate');pair.add(key)}}if(deg.some(x=>x!==3))throw Error('degree');
let odd=[],legal=[],exact=0,sumD=0,sumSquare=0,sumQ3=0;
for(let x=0;x<1<<N;x++){const c=masks.map(r=>pop(x&r));if(c.every(k=>k%2===1))odd.push(x);if(pop(x)===3){legal.push(x);let D=c.filter(k=>k%2===0).length,Q3=c.filter(k=>k===3).length,E=c.reduce((s,k)=>s+(k-1)**2,0);if(E!==D+4*Q3||E>3*D)throw Error('histogram');sumD+=D;sumSquare+=E;sumQ3+=Q3;if(D===0)exact++}}
let minD=N;for(let i=0;i<odd.length;i++)for(let j=i+1;j<odd.length;j++)minD=Math.min(minD,pop(odd[i]^odd[j]));
return {affine4:{linearSpaces:spaces.size,charts:charts.size,accepted:good,rejected:bad,counts},rowGrid:{grid,muOne},actualN9:{rows,degree:deg,distinctPairs:pair.size,oddWords:odd.length,minDistance:minD,legalWeight3Words:legal.length,exactWords:exact,sumD,sumSquare,sumQ3,meanD:sumD/legal.length,meanSquare:sumSquare/legal.length,meanQ3:sumQ3/legal.length,V:2,meanErrorSquared:0}};

})();
console.log(JSON.stringify(out,null,2));
