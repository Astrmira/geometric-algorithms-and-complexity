function test(qs,g){
const p=qs.length,h=qs.reduce((s,q)=>s+q-1,0),L=h+g,d=L+p,m=d+g,V=1<<m,full=V-1,rowMask=(1<<d)-1,roots=full^rowMask,vars=[];
for(let i=0;i<L;i++)vars.push([{row:(i*3)%23,alpha:2+i},{row:(i*3+1)%23,alpha:5+i}]);
for(let i=0;i<p;i++){let q=qs[i];vars.push([{row:25+2*i,ports:Array.from({length:q},(_,j)=>j%2===0?(i*3+j+1)%23:40+3*i+j),alpha:7+i},{row:26+2*i,ports:Array.from({length:q},(_,j)=>j%2===0?41+3*i+j:(i*3+j+2)%23),alpha:11+i}])}
for(let i=0;i<g;i++)vars.push([{ports:[25+2*i],alpha:13+i},{ports:[70+i],alpha:17+i}]);
let cols=[];for(let i=0;i<p;i++)for(let j=0;j<qs[i];j++)cols.push([L+i,j]);for(let i=0;i<g;i++)cols.push([d+i,0]);if(cols.length!==d)throw Error("size");
function mul(a,b){let r=0;while(b){if(b&1)r^=a;a=(a<<1)^((a&128)?283:0);b>>=1}return r}
function inv(a){let r=1,b=a,e=254;while(e){if(e&1)r=mul(r,b);b=mul(b,b);e>>=1}return r}
function entry(r,c){return 1+((r*71+c*19+r*c*37+((r+3)*(c+1)**2)%97)%255)}
function edge(i,a,j,b,k){return entry(vars[i][a].row,vars[j][b].ports[k])}
function det(A){A=A.map(r=>r.slice());let v=1;for(let j=0;j<A.length;j++){let i=j;while(i<A.length&&!A[i][j])i++;if(i===A.length)return 0;if(i!==j)[A[i],A[j]]=[A[j],A[i]];let q=A[j][j];v=mul(v,q);q=inv(q);for(let i=j+1;i<A.length;i++){let x=mul(A[i][j],q);for(let c=j;c<A.length;c++)A[i][c]^=mul(x,A[j][c])}}return v}
let direct=0,assign=Array(m).fill(0);function enumerate(i,w){if(i===m){let A=Array.from({length:d},(_,r)=>cols.map(([v,k])=>edge(r,assign[r],v,assign[v],k)));direct^=mul(w,det(A));return}for(let a=0;a<2;a++){assign[i]=a;enumerate(i+1,mul(w,vars[i][a].alpha))}}enumerate(0,1);
let memoF=new Map,memoH=new Map,memoJ=new Map,trans=0,cycleCloses=0;
function J(mask,i,a,ports){if(!ports)return mask===0?1:0;if(!mask||mask&roots)return 0;let key=[mask,i,a,ports].join(":");if(memoJ.has(key))return memoJ.get(key);let port=31-Math.clz32(ports&-ports),rest=ports^(1<<port),v=0;if(rest===0)v=H(mask,i,a,port);else for(let sub=(mask-1)&mask;sub;sub=(sub-1)&mask)v^=mul(H(sub,i,a,port),J(mask^sub,i,a,rest));memoJ.set(key,v);return v}
function F(mask,i,a){if(!(mask>>i&1)||mask&roots||i>=d)return 0;let key=mask+":"+i+":"+a;if(memoF.has(key))return memoF.get(key);let rest=mask^(1<<i),v=0;if(i<L){if(!rest)v=vars[i][a].alpha}else v=mul(J(rest,i,a,(1<<qs[i-L])-1),vars[i][a].alpha);memoF.set(key,v);return v}
function H(mask,i,a,k){if(!mask||mask&roots||mask>>i&1)return 0;let key=mask+":"+i+":"+a+":"+k;if(memoH.has(key))return memoH.get(key);let v=0;for(let j=0;j<d;j++)if(mask>>j&1)for(let b=0;b<2;b++)v^=mul(F(mask,j,b),edge(j,b,i,a,k));memoH.set(key,v);return v}
let Wtree=Array(V).fill(0),Wcycle=Array(V).fill(0);
for(let r=d;r<m;r++)for(let X=rowMask;X;X=(X-1)&rowMask)for(let a=0;a<2;a++)Wtree[X|(1<<r)]^=mul(vars[r][a].alpha,H(X,r,a,0))
for(let r=L;r<d;r++)for(let ra=0;ra<2;ra++)for(let rh=0;rh<qs[r-L];rh++){let states=Array.from({length:V},()=>new Map),avail=rowMask^(1<<r),rp=((1<<qs[r-L])-1)^(1<<rh);
for(let Y=avail;Y;Y=(Y-1)&avail){let z=mul(vars[r][ra].alpha,J(Y,r,ra,rp));if(z)states[Y|(1<<r)].set(2*r+ra,z)}
for(let mask=1;mask<V;mask++)for(let [key,z] of states[mask]){if(!z)continue;let last=key>>1,la=key&1;Wcycle[mask]^=mul(z,edge(last,la,r,ra,rh));cycleCloses++;let free=rowMask^mask;for(let w=r+1;w<d;w++)if(free>>w&1){let F0=free^(1<<w);for(let Y=F0;Y;Y=(Y-1)&F0)for(let a=0;a<2;a++)for(let q=0;q<qs[w-L];q++){let zz=mul(mul(mul(z,edge(last,la,w,a,q)),vars[w][a].alpha),J(Y,w,a,((1<<qs[w-L])-1)^(1<<q)));if(!zz)continue;let nm=mask|Y|(1<<w),kk=2*w+a;states[nm].set(kk,(states[nm].get(kk)||0)^zz);trans++}}}}
let dp=Array(V).fill(0);dp[0]=1;for(let mask=1;mask<V;mask++){let low=mask&-mask;for(let s=mask;s;s=(s-1)&mask)if(s&low)dp[mask]^=mul(Wtree[s]^Wcycle[s],dp[mask^s])}
if(dp[full]!==direct)throw Error("wrong");return {qs,g,h,m,d,direct,subset:dp[full],convStates:memoJ.size,cycleCloses,trans}}
function main(){return [test([3],1),test([2,3],1),test([3,4],1),test([2,3,2],1)]}
console.log(JSON.stringify(main(),null,2));
