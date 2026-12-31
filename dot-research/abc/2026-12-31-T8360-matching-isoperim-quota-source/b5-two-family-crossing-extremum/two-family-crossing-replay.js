
function pathCertMatching(n){
 let memo=new Map;
 function all(a,b){if(a>b)return [[]];let key=a+','+b;if(memo.has(key))return memo.get(key);let Z=all(a+1,b).map(P=>P.slice());for(let j=a+1;j<=b;j++)for(let P of all(a+1,j-1))for(let Q of all(j+1,b))Z.push([[a,j],...P,...Q]);memo.set(key,Z);return Z}
 let k=Math.floor(n/2),limit=k*(k-1)/2,allP=all(0,n-1),maxGap=-1,maxCross=-1,gapP=null,crossPQ=null,dist={},motzkin=allP.length,checked=0;
 let cross=(a,b,c,d)=>a!==c&&a!==d&&b!==c&&b!==d&&((a<c&&c<b)!==(a<d&&d<b));
 for(let P of allP){
  let D=P.map(([a,b])=>Math.min(b-a-1,n-(b-a)-1)),sum=D.reduce((z,x)=>z+x,0);for(let s=1;s<k;s++){let C=D.filter(x=>x>=s).length;if(C>k-s)throw Error('long bound');checked++}
  if(sum>limit)throw Error('gap bound');if(sum>maxGap){maxGap=sum;gapP=P}
  let w=Array.from({length:n},()=>Array(n).fill(0));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let c=0;for(let [u,v]of P)c+=+cross(a,b,u,v);w[a][b]=c}
  let f=Array.from({length:n},()=>Array(n).fill(0)),ptr=Array.from({length:n},()=>Array(n).fill(-1)),v=(a,b)=>a>b?0:f[a][b];
  for(let len=2;len<=n;len++)for(let i=0;i+len<=n;i++){let j=i+len-1,best=v(i+1,j),b=-1;for(let z=i+1;z<=j;z++){let t=w[i][z]+v(i+1,z-1)+v(z+1,j);if(t>best){best=t;b=z}}f[i][j]=best;ptr[i][j]=b}
  let c=n>=2?f[0][n-1]:0;if(c>sum)throw Error('cross bound');dist[c]=(dist[c]||0)+1;
  if(c>maxCross){maxCross=c;let Q=[];function walk(i,j){if(i>=j)return;let z=ptr[i][j];if(z<0)walk(i+1,j);else{Q.push([i,z]);walk(i+1,z-1);walk(z+1,j)}}walk(0,n-1);let x=P.reduce((z,e)=>z+Q.filter(f=>cross(...e,...f)).length,0);if(x!==c)throw Error('DP witness');crossPQ={P,Q}}
 }return {n,motzkin,checked,limit,maxGap,maxCross,gapP,crossPQ,dist}
}

function certDiamond(n){
 let k=Math.floor(n/2);if(n<=3)return {n,cross:0,P:n>=2?[[0,1]]:[],Q:n>=2?[[0,1]]:[]};
 let r,u,l,m,p;
 if(n%2===0){r=k-1;if(k%2===0){u=l=m=p=k/2-1}else{u=l=r/2;m=p=r/2-1}}
 else{r=k;if(k%2===0){u=l=m=k/2;p=k/2-1}else{u=(k+1)/2;l=m=p=(k-1)/2}}
 if(u+m>r||m+l>r||l+p>r||p+u>r)throw Error('adjacent cuts');
 let L=Array(r),R=Array(r),T=Array(r),B=Array(r),old=[],by=new Set;
 function add(i,j){let q=i+','+j;if(by.has(q))throw Error('old duplicate');by.add(q);old.push([i,j]);return old.length-1}
 for(let j=u+1;j<=r-m;j++)T[j-1]=add(0,j);
 for(let i=1;i<=m;i++){let j=r-m+i;R[i-1]=T[j-1]=add(i,j)}
 for(let i=m+1;i<=r-l;i++)R[i-1]=add(i,r+1);
 for(let i=r-l+1;i<=r;i++){let j=2*r-l+1-i;R[i-1]=B[j-1]=add(i,j)}
 for(let j=r-l;j>=p+1;j--)B[j-1]=add(r+1,j);
 for(let i=r;i>=r-p+1;i--){let j=i-r+p;L[i-1]=B[j-1]=add(i,j)}
 for(let i=r-p;i>=u+1;i--)L[i-1]=add(i,0);
 for(let i=u;i>=1;i--){let j=u+1-i;L[i-1]=T[j-1]=add(i,j)}
 if(old.length!==n)throw Error('old count');
 let P=L.map((x,i)=>[x,R[i]].sort((a,b)=>a-b)),Q=T.map((x,i)=>[x,B[i]].sort((a,b)=>a-b));
 let cross=(a,b,c,d)=>a!==c&&a!==d&&b!==c&&b!==d&&((a<c&&c<b)!==(a<d&&d<b));
 for(let X of [P,Q]){if(new Set(X.flat()).size!==2*X.length)throw Error('match');for(let i=0;i<X.length;i++)for(let j=0;j<i;j++)if(cross(...X[i],...X[j]))throw Error('noncross')}
 let paid=(i,j)=>i+j>u+1&&i+j<2*r-l+1&&j-i<r-m&&j-i>p-r,count=0;
 for(let i=0;i<r;i++)for(let j=0;j<r;j++){let c=cross(...P[i],...Q[j]);if(c!==paid(i+1,j+1))throw Error('diamond mismatch');count+=+c}
 let bound=k*(k-1)/2-(n%2===0?Math.floor((k-1)/2):0);if(count!==bound)throw Error('diamond optimum');
 return {n,r,u,l,m,p,cross:count}
}
const out={small:Array.from({length:12},(_,i)=>pathCertMatching(i+2)),diamond:Array.from({length:197},(_,i)=>certDiamond(i+4))};console.log(JSON.stringify(out,null,2));
