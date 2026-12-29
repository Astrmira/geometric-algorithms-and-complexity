'use strict';
// Independent arithmetic replay. Run: node A1-volume-ellipsoid-query-batch-compression-replay.js
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t;}return a||1n;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,abs=a=>[a[0]<0n?-a[0]:a[0],a[1]];
const eq=(a,b)=>cmp(a,b)===0,Z=Q(0),ONE=Q(1),HALF=Q(1,2),minQ=(a,b)=>cmp(a,b)<=0?a:b;
function assert(x,msg){if(!x)throw Error(msg);}
function solve(A,B){let n=A.length,M=A.map((a,i)=>a.concat(B[i])),b=B[0].length;
 for(let j=0;j<n;j++){let k=j;while(k<n&&eq(M[k][j],Z))k++;assert(k<n,'singular');[M[k],M[j]]=[M[j],M[k]];
 let p=M[j][j];for(let i=j;i<n+b;i++)M[j][i]=div(M[j][i],p);
 for(let r=0;r<n;r++)if(r!==j&&!eq(M[r][j],Z)){p=M[r][j];for(let i=j;i<n+b;i++)M[r][i]=sub(M[r][i],mul(p,M[j][i]));}}
 return M.map(a=>a.slice(n));}
function psdRank(G){let A=G.map(r=>r.slice()),n=G.length,rank=0;
 for(let i=0;i<n;i++){let p=A[i][i];assert(cmp(p,Z)>=0,'not PSD');if(eq(p,Z)){for(let j=i+1;j<n;j++)assert(eq(A[i][j],Z),'zero diag nonzero row');continue;}rank++;
 for(let j=i+1;j<n;j++)for(let k=j;k<n;k++)A[j][k]=A[k][j]=sub(A[j][k],div(mul(A[i][j],A[i][k]),p));}return rank;}


const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),scale=(a,s)=>a.map(x=>mul(x,s)),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),sq=x=>mul(x,x),dist=(a,b)=>dot(minus(a,b),minus(a,b));
function unit(t){let den=add(ONE,sq(t));return [div(sub(ONE,sq(t)),den),div(mul(Q(2),t),den)];}
function refl(q,v){return minus(scale(v,mul(Q(2),dot(q,v))),q);}
function run(){
 const p0=[Z,Z],p1=[ONE,Z],dirs=[ [Q(-1),Z],...Array.from({length:65},(_,i)=>unit(Q(i-32,4)))];
 const pLow=Q(1532088886237n,1000000000000n),pHigh=Q(1532088886238n,1000000000000n);
 const poly=x=>add(sub(mul(sq(x),x),mul(Q(3),x)),ONE);
 assert(cmp(poly(pLow),Z)<0&&cmp(poly(pHigh),Z)>0,'rho narrow bracket');
 assert(cmp(poly(Q(31,20)),Z)>0&&cmp(sq(Q(31,20)),Q(61,25))<0,'rho square less 61/25');
 assert(cmp(sub(ONE,sq(Q(31,40))),Q(9,25))>0,'cos50>3/5');
 const cases=[],radii=[Q(3,5),Q(3,4),Q(5,6),Q(9,10),ONE];
 let pairs=0,rangeChecks=0,min=Q(1000000),arg=null;
 for(let p2 of dirs){if(cmp(p2[1],Z)<=0||cmp(dist(p2,p1),ONE)<0)continue;
  for(let r of radii){
   const sites=[p0,p1,p2],c=[[],[]],all=dirs.map(d=>scale(d,r)); 
   for(let q of all){const ds=sites.map(p=>dist(p,q));
    if(cmp(ds[1],ds[0])<0&&cmp(ds[1],ds[2])<0)c[0].push(q);
    if(cmp(ds[2],ds[0])<0&&cmp(ds[2],ds[1])<0)c[1].push(q);
   }
   let ct=0;
   for(let q1 of c[0])for(let q2 of c[1]){
    const Qq=[q1,q2,refl(q1,p2),refl(q2,p1)],rat=[];
    for(let i of [1,2]){let ds=Qq.map(q=>dist(q,sites[i])).sort(cmp);if(eq(ds[0],Z)){rat.push(Q(10000000));continue;}rat.push(div(ds[3],ds[0]));rangeChecks++;}
    const M=cmp(rat[0],rat[1])>=0?rat[0]:rat[1];
    assert(cmp(M,sq(pLow))>0,'finite exact family lower');
    if(cmp(M,min)<0){min=M;arg={p2:p2.map(x=>x.join('/')),r:r.join('/'),q1:q1.map(x=>x.join('/')),q2:q2.map(x=>x.join('/'))};}
    pairs++;ct++;
   }
   cases.push({p2:p2.map(x=>x.join('/')),r:r.join('/'),q1:c[0].length,q2:c[1].length,pairs:ct});
  }
 }
 return {stats:{banks:cases.length,pairs,rangeChecks},cases,minRatioSquared:min.join('/'),arg,bracket:[pLow.join('/'),pHigh.join('/')]};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));