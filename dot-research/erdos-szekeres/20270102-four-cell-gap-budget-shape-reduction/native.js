function run(){
function ranks(a,b){let n=a.length,G=[],H=[];let r=[];for(let i=0;i<n;i++){let x=1;for(let j=0;j<i;j++)if(a[j]<a[i])x=Math.max(x,r[j]+1);r[i]=x;G[i]=Math.max(i?G[i-1]:0,x)}for(let i=n-1;i>=0;i--){let x=1;for(let j=i+1;j<n;j++)if(b[j]>b[i])x=Math.max(x,r[j]+1);r[i]=x;H[i]=Math.max(i<n-1?H[i+1]:0,x)}return {G,H}}
let stat={stocks:0,gaps:0,Q4:0,paletteBig:0,minMarkerHeight2:0,failed:0,allUVCmp:0,boundaryCmp:0,byN:[],randomNoCoherent:0,randomPhysical:0,sideCases:{}},bad=[];
function check(A,C,n){
stat.stocks++;let {G,H}=ranks(C,A),g1=G[n-1],g2=H[0],P=0;for(let t=0;t<n;t++)P+=(G[t]-(t?G[t-1]:0))*H[t];
for(let h=0;h<=n;h++){stat.gaps++;
let low=ranks(C.slice(0,h),A.slice(0,h)),high=ranks(C.slice(h),A.slice(h)),p=h?G[h-1]:0,q=h<n?H[h]:0,r=h?low.H[0]:0,s=h<n?high.G.at(-1):0;
function calc(u,v){let L=0,R=0;for(let i=0;i<h;i++)L+=(G[i]-(i?G[i-1]:0))*Math.max(H[i],v+low.H[i]);for(let i=h;i<n;i++)R+=(H[i]-(i+1<n?H[i+1]:0))*Math.max(G[i],u+high.G[i-h]);return L+R-p*q+Math.max(0,u-p)*Math.max(0,v-q)-u*v}
function direct(u,v){let sum=0,pr=0;for(let i=0;i<=n;i++){if(i===h){let g=Math.max(p,u),k=Math.max(q,v);sum+=(g-pr)*k;pr=g}if(i===n)break;let g=i<h?G[i]:Math.max(G[i],u+high.G[i-h]),k=i<h?Math.max(H[i],v+low.H[i]):H[i];sum+=(g-pr)*k;pr=g}return sum-u*v}
let min=Infinity,ht2=false;for(let u=1;u<=Math.max(1,p);u++)for(let v=1;v<=Math.max(1,q);v++){let z=calc(u,v);if(z<min){min=z;ht2=false}if(z===min&&Math.min(Math.max(g1,u+s),Math.max(g2,v+r))<=2)ht2=true;if(p&&q){let bound=p+q+r+s-2-(u<p&&v<q?1:0);if(z<bound)throw Error("boundary");stat.boundaryCmp++}}
for(let u=1;u<=n+1;u++)for(let v=1;v<=n+1;v++){let x=calc(u,v),y=direct(u,v);if(x!==y||x<min)throw Error("formula");stat.allUVCmp++}
if(min===4){stat.Q4++;if(P>4){stat.paletteBig++;if(!ht2){stat.failed++;bad.push({A,C,h,p,q,r,s,g1,g2,P});throw Error("theorem fail "+JSON.stringify(bad.at(-1)))}stat.minMarkerHeight2++;let key=[p,q,r,s,g1,g2].join();stat.sideCases[key]=(stat.sideCases[key]||0)+1}}
}}
for(let n=1;n<=6;n++){let a=new Int32Array(n),c=new Int32Array(n),all=(1<<n)-1,pred=new Int32Array(n),before={...stat};
function ec(i,mask){if(i===n){check(Array.from(a),Array.from(c),n);return}let avail=all&~mask;while(avail){let bit=avail&-avail;avail^=bit;let j=31-Math.clz32(bit);if(pred[j]&~mask)continue;c[j]=i;ec(i+1,mask|bit)}}
function ea(i,mask){if(i===n){pred.fill(0);for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)if(a[x]<a[y])pred[x]|=1<<y;ec(0,0);return}let avail=all&~mask;while(avail){let bit=avail&-avail;avail^=bit;a[i]=31-Math.clz32(bit);ea(i+1,mask|bit)}}ea(0,0);stat.byN.push({n,stocks:stat.stocks-before.stocks,gaps:stat.gaps-before.gaps,Q4:stat.Q4-before.Q4,paletteBig:stat.paletteBig-before.paletteBig});}
let seed=0xe55a197;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}
for(let t=0;t<2000;t++){let n=3+rnd(18),A=[],C=[],D=[],aset=new Set,cset=new Set,dset=new Set;while(A.length<n){let a=rnd(1000000),c=rnd(1000000),d=-a-c;if(aset.has(a)||cset.has(c)||dset.has(d))continue;aset.add(a);cset.add(c);dset.add(d);A.push(a);C.push(c);D.push(d)}let order=Array.from({length:n},(_,i)=>i).sort((i,j)=>D[i]-D[j]);check(order.map(i=>A[i]),order.map(i=>C[i]),n);stat.randomPhysical++}
return stat}

console.log(JSON.stringify(run()));
