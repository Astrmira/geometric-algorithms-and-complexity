
const N=Number(process.argv[2]||8); if(N!==8&&N!==9)throw Error('use n=8 or n=9');
let n=N,all=(1<<n)-1,O0=Array.from({length:n},(_,i)=>i),c=[],d=new Int16Array(n),I1=new Int16Array(n),I2=new Int16Array(n),pred=new Int32Array(n);
let Q={n,cOrders:0,cRole0HeightAndNonloop:0,cRole0Robust:0,dExtensionsAfterCFilter:0,gsum:n,gsumAndAllNonloop:0,allHeightRobust:0,Jtested:0,counter:null,minJminusN:null,hist:{}};
function height(order,rank){let e=new Int16Array(n),g=0;for(let i=0;i<n;i++){let a=rank[order[i]],v=1;for(let j=0;j<i;j++)if(rank[order[j]]<a&&e[j]+1>v)v=e[j]+1;e[i]=v;if(v>g)g=v;}return {g,e};}
function robust(order,rank,T){let f=new Int16Array(n),cnt=new Int16Array(T.g+1);for(let i=n-1;i>=0;i--){let a=rank[order[i]],v=1;for(let j=i+1;j<n;j++)if(rank[order[j]]>a&&f[j]+1>v)v=f[j]+1;f[i]=v;if(T.e[i]+f[i]-1===T.g)cnt[T.e[i]]++;}for(let i=1;i<=T.g;i++)if(cnt[i]<2)return false;return true;}
function loops(order,rank){let m=n+1,k=0;for(let i=n-1;i>=0;i--){let a=rank[order[i]];if(a<m){m=a;k++;}}return k;}
function arcs(O,I,r){let s=(r+1)%3,L=Array.from({length:n+1},()=>new Int16Array(n));for(let a=0;a<n;a++){let f=new Int16Array(n);for(let i=a;i<n;i++){let b=I[s][O[r][i]],v=1;for(let j=a;j<i;j++)if(I[s][O[r][j]]<b&&f[j]+1>v)v=f[j]+1;f[i]=v;if(v>L[a][b])L[a][b]=v;}for(let b=1;b<n;b++)if(L[a][b-1]>L[a][b])L[a][b]=L[a][b-1];}let E=[];for(let a=0;a<n;a++)for(let b=0;b<n;b++){let m=L[a][b]-L[a+1][b]-(b?L[a][b-1]-L[a+1][b-1]:0);if(m){if(m!==1)throw Error('critical unit');E.push([a,b]);}}return E;}
function jcount(O,I){let E=[0,1,2].map(r=>arcs(O,I,r)),J=0;for(let a of E[0])for(let b of E[1])if(a[1]<=b[0])for(let c of E[2])if(b[1]<=c[0]&&c[1]<=a[0]){let L=false,H=false;for(let x=0;x<n&&!(L&&H);x++){let A=I[0][x],C=I[1][x],D=I[2][x];if(A>=c[1]&&C>=a[1]&&D>=b[1])L=true;if(A<=a[0]&&C<=b[0]&&D<=c[0])H=true;}J+=L&&H;}return {J,E};}
function leaf(g0){
 Q.dExtensionsAfterCFilter++;let T1=height(c,I2),T2=height(d,O0);if(g0+T1.g+T2.g!==n||T1.g<2||T2.g<2)return;Q.gsumAndAllNonloop++;if(!robust(c,I2,T1)||!robust(d,O0,T2))return;Q.allHeightRobust++;let O=[O0,c.slice(),Array.from(d)],I=[O0,Array.from(I1),Array.from(I2)],T=jcount(O,I);if(T.E.reduce((z,A)=>z+A.length,0)!==n)throw Error('height/arc mismatch');Q.Jtested++;let k=T.J-n;Q.hist[k]=(Q.hist[k]||0)+1;Q.minJminusN=Q.minJminusN===null?k:Math.min(k,Q.minJminusN);if(k<0&&!Q.counter)Q.counter={O,I,g:[g0,T1.g,T2.g],J:T.J,E:T.E};
}
function ddfs(used,pos,g0){if(pos===n-1){d[pos]=0;I2[0]=pos;leaf(g0);return;}let rem=all^used;rem&=~1;while(rem){let b=rem&-rem;rem^=b;let x=31-Math.clz32(b);if(pred[x]&~used)continue;d[pos]=x;I2[x]=pos;ddfs(used|b,pos+1,g0);}}
function cLeaf(){Q.cOrders++;let p=c[n-1];if(p===0)return;for(let i=0;i<n;i++)I1[c[i]]=i;let T=height(O0,I1);if(T.g<2||T.g>n-4||T.g===loops(O0,I1))return;Q.cRole0HeightAndNonloop++;if(!robust(O0,I1,T))return;Q.cRole0Robust++;
 pred.fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(I1[i]<I1[j])pred[i]|=1<<j;if(pred[p])throw Error("forced first");d[0]=p;I2[p]=0;ddfs(1<<p,1,T.g);}
function cdfs(used){if(used===all){cLeaf();return;}let rem=all^used;while(rem){let b=rem&-rem;rem^=b;let x=31-Math.clz32(b);c.push(x);cdfs(used|b);c.pop();}}
cdfs(0);console.log(JSON.stringify(Q,null,2));
