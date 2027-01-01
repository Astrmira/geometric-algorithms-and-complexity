
function inter(a,b){return a[0]<b[0]&&b[0]<a[1]&&a[1]<b[1]||b[0]<a[0]&&a[0]<b[1]&&b[1]<a[1]}
function compat(A,B){let all=[...new Set(A.concat(B))].sort((a,b)=>a-b);for(let p of [0,1]){let j=0;for(let x of all){let C=(j+p)%2?B:A;if(C.includes(x))j++;if(j>=5)return false}}return true}

function ck(x,m){if(!x)throw Error(m)}
function size(h){let n=1;for(let i=0;i<h;i++)n=2*n*(n+1);return n}
function build(h,start,colors,F){if(h===0){colors[start]=0;return}let r=size(h-1),L=[],R=[],cur=start;
for(let p=0;p<r;p++){let port=cur;build(h-1,cur,colors,F);cur+=r;let anchor=cur++;colors[anchor]=0;L.push({port,anchor})}
for(let q=0;q<r;q++){let anchor=cur++;colors[anchor]=1;let port=cur;build(h-1,cur,colors,F);cur+=r;R.push({anchor,port})}
for(let p=0;p<r;p++)for(let q=0;q<r;q++)F.push([L[p].port+q,L[p].anchor,R[q].anchor,R[q].port+p]);ck(cur===start+size(h),"size")}
function test(h){let N=size(h),F=[],colors=Array(N);build(h,0,colors,F);let P=new Set,proper=0;for(let A of F){ck(A.every((x,i)=>!i||x>A[i-1]),"sort");ck(A.some(x=>colors[x]!==colors[A[0]]),"color");for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){let p=A[i]+','+A[j];ck(!P.has(p),"nonlinear");P.add(p)}}
for(let i=0;i<F.length;i++)for(let j=i+1;j<F.length;j++){ck(compat(F[i],F[j]),"nonproper");proper++}
let f=0,n=1;for(let i=0;i<h;i++){f=n*n+2*n*f;n=2*n*(n+1)}ck(f===F.length,"count");
return {h,N,tetra:F.length,pairs:P.size,properPairChecks:proper,colors:[colors.filter(x=>x===0).length,colors.filter(x=>x===1).length],minHittingEdges:F.length}}
console.log(JSON.stringify([1,2,3].map(test),null,2));
