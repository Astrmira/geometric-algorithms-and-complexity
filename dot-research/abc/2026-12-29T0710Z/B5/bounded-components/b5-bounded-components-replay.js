/* B5 bounded hidden-component clique ceiling: finite controls of the analytic proof. */
const ck=(x,m)=>{if(!x)throw Error(m)};
function prufer(n,P){
 if(n===1)return [];
 let d=Array(n).fill(1);for(const p of P)d[p]++;let E=[];
 for(const p of P){let a=d.indexOf(1);ck(a>=0,'no leaf');E.push([a,p]);d[a]--;d[p]--}
 const ends=d.map((x,i)=>x===1?i:-1).filter(x=>x>=0);E.push(ends);return E
}
const pop=x=>{let k=0;while(x){x&=x-1n;k++}return k};
function masks(n,E){
 let full=(1n<<BigInt(1<<n))-1n;
 return E.map(([i,j])=>Array.from({length:4},(_,a)=>{let m=0n;for(let x=0;x<(1<<n);x++)if(((x>>i)&1)+2*((x>>j)&1)!==a)m|=1n<<BigInt(x);return m}))
}
let treeControls=[];
for(let n=1;n<=5;n++){
 let treeCount=0,banks=0,min=Infinity,max=-Infinity;
 function test(E){treeCount++;const M=masks(n,E),full=(1n<<BigInt(1<<n))-1n;
 function rec(i,W){if(i===M.length){banks++;let s=pop(W);min=Math.min(min,s);max=Math.max(max,s);ck(s<=2**(n-1)+1,'tree cap');for(let j=0;j<n;j++)for(let a=0;a<2;a++){let found=false;for(let x=0;x<(1<<n);x++)if((W&(1n<<BigInt(x)))&&(((x>>j)&1)===a))found=true;ck(found,'tree literal must extend')}return}
  for(const f of M[i])rec(i+1,W&f)
 }
 rec(0,full)}
 function gen(P){if(P.length===Math.max(0,n-2)){test(prufer(n,P));return}for(let i=0;i<n;i++)gen(P.concat(i))}
 gen([]);ck(max===2**(n-1)+1,'star equality');treeControls.push({n,treeCount,banks,min,max})
}
let diagonals=0,shortLinks=0;
const between=(a,b,x,m)=>{let u=(x-a+m)%m,v=(b-a+m)%m;return u>0&&u<v};
const cross=(a,b,c,d,m)=>new Set([a,b,c,d]).size===4&&(between(a,b,c,m)!==between(a,b,d,m));
for(let m=5;m<=128;m++){
 for(let i=0;i<m;i++){ck(cross((i+m-1)%m,(i+1)%m,i,(i+2)%m,m),'adjacent short diagonals');shortLinks++}
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){
  if(j===i+1||i===0&&j===m-1)continue;
  ck(cross(i,j,(i+m-1)%m,(i+1)%m,m),'arbitrary diagonal connects to short chord');diagonals++
 }
}
let bounds=[];
for(let s=1;s<=12;s++){
 const Q=2**(s-1)+1,c=s<=6?2*s:5*s-6,L=Math.min(2*Q,2*c+1),D=Q*L;
 bounds.push({s,Q,cUpper:c,cofacialCap:L,componentDegreeCap:D,cliqueCap:Math.floor(3*D/2)})
}
console.log(JSON.stringify({treeControls,crossingControl:{polygons:124,diagonals,shortLinks},bounds},null,2));