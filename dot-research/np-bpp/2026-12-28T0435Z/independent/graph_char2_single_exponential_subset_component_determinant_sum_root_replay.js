function test(p,g){
const L=p+g,M=p,Q=g,d=L+M,m=d+Q,V=1<<m,full=V-1,rowMask=(1<<d)-1,mergeMask=((1<<p)-1)<<L,roots=full^rowMask,vars=[];
for(let i=0;i<L;i++)vars.push([{row:(i*3)%17,alpha:2+i},{row:(i*3+1)%17,alpha:5+i}]);
for(let i=0;i<p;i++)vars.push([{row:20+2*i,ports:[(i*3+1)%17,40+2*i],alpha:7+i},{row:21+2*i,ports:[41+2*i,(i*3+2)%17],alpha:11+i}]);
for(let i=0;i<Q;i++)vars.push([{ports:[20+2*i],alpha:13+i},{ports:[50+i],alpha:17+i}]);
function mul(a,b){let r=0;while(b){if(b&1)r^=a;a=(a<<1)^((a&128)?283:0);b>>=1}return r}
function inv(a){let r=1,b=a,e=254;while(e){if(e&1)r=mul(r,b);b=mul(b,b);e>>=1}return r}
function entry(r,c){return 1+((r*71+c*19+r*c*37+((r+3)*(c+1)**2)%97)%255)}
function edge(i,a,j,b,h){return entry(vars[i][a].row,vars[j][b].ports[h])}
function col(c){if(c<2*p)return [L+(c>>1),c%2];return[d+c-2*p,0]}
function det(A){A=A.map(r=>r.slice());let v=1;for(let j=0;j<A.length;j++){let i=j;while(i<A.length&&!A[i][j])i++;if(i===A.length)return 0;if(i!==j)[A[i],A[j]]=[A[j],A[i]];let q=A[j][j];v=mul(v,q);q=inv(q);for(let i=j+1;i<A.length;i++){let x=mul(A[i][j],q);for(let c=j;c<A.length;c++)A[i][c]^=mul(x,A[j][c])}}return v}
let direct=0,assign=Array(m).fill(0);function enumerate(i,w){if(i===m){let A=Array.from({length:d},(_,r)=>Array.from({length:d},(_,c)=>{let [v,h]=col(c);return edge(r,assign[r],v,assign[v],h)}));direct^=mul(w,det(A));return}for(let a=0;a<2;a++){assign[i]=a;enumerate(i+1,mul(w,vars[i][a].alpha))}}enumerate(0,1);
let memoF=new Map,memoH=new Map,trans=0,cycleCloses=0;
function F(mask,i,a){if(!(mask>>i&1)||mask&roots||i>=d)return 0;let key=mask+":"+i+":"+a;if(memoF.has(key))return memoF.get(key);let rest=mask^(1<<i),v=0;if(i<L){if(!rest)v=vars[i][a].alpha}else if(rest){for(let u=(rest-1)&rest;u;u=(u-1)&rest){let w=rest^u;if(!w)continue;v^=mul(H(u,i,a,0),H(w,i,a,1))}v=mul(v,vars[i][a].alpha)}memoF.set(key,v);return v}
function H(mask,i,a,h){if(!mask||mask&roots||mask>>i&1)return 0;let key=mask+":"+i+":"+a+":"+h;if(memoH.has(key))return memoH.get(key);let v=0;for(let j=0;j<d;j++)if(mask>>j&1)for(let b=0;b<2;b++)v^=mul(F(mask,j,b),edge(j,b,i,a,h));memoH.set(key,v);return v}
let W=Array(V).fill(0),Wcycle=Array(V).fill(0),Wtree=Array(V).fill(0);
for(let root=d;root<m;root++)for(let rest=rowMask;rest;rest=(rest-1)&rowMask){let mask=rest|(1<<root);for(let a=0;a<2;a++)Wtree[mask]^=mul(vars[root][a].alpha,H(rest,root,a,0))}
for(let r=L;r<d;r++)for(let ra=0;ra<2;ra++)for(let rh=0;rh<2;rh++){let states=Array.from({length:V},()=>new Map),avail=rowMask^(1<<r);
for(let Y=avail;Y;Y=(Y-1)&avail){let z=mul(vars[r][ra].alpha,H(Y,r,ra,1-rh));if(z)states[Y|(1<<r)].set(2*r+ra,z)}
for(let mask=1;mask<V;mask++){if(mask&roots)continue;for(let [key,z] of states[mask]){if(!z)continue;let last=key>>1,la=key&1;Wcycle[mask]^=mul(z,edge(last,la,r,ra,rh));cycleCloses++;let free=rowMask^mask;for(let w=r+1;w<d;w++)if(free>>w&1){let F0=free^(1<<w);for(let Y=F0;Y;Y=(Y-1)&F0)for(let a=0;a<2;a++)for(let h=0;h<2;h++){let zz=mul(mul(mul(z,edge(last,la,w,a,h)),vars[w][a].alpha),H(Y,w,a,1-h));if(!zz)continue;let nm=mask|Y|(1<<w),kk=2*w+a;states[nm].set(kk,(states[nm].get(kk)||0)^zz);trans++}}}}}
for(let i=1;i<V;i++)W[i]=Wtree[i]^Wcycle[i];let dp=Array(V).fill(0);dp[0]=1;for(let mask=1;mask<V;mask++){let low=mask&-mask;for(let s=mask;s;s=(s-1)&mask)if(s&low)dp[mask]^=mul(W[s],dp[mask^s])}
if(dp[full]!==direct)throw Error("mismatch p"+p+" g"+g+" "+direct+" "+dp[full]);return {p,g,d,m,direct,subsetDP:dp[full],treeMemo:memoF.size,messageMemo:memoH.size,cycleCloses,trans,nonzeroCycleComponents:Wcycle.filter(Boolean).length}
}function main(){return [test(1,1),test(2,1),test(2,2),test(3,1),test(3,2)]}
console.log(JSON.stringify(main(),null,2));
