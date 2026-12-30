
const assert=(x,m)=>{if(!x)throw Error(m)},sg=x=>x>0?1:x<0?-1:0;
function modelMixed(rad){let k=rad.length,m=Math.max(...rad),M=[1];for(let p=0;p<k;p++)M.push(M.at(-1)*rad[p]);let digit=(a,p)=>Math.floor(a/M[p])%rad[p],first=(a,b)=>{for(let p=0;p<k;p++)if(digit(a,p)!==digit(b,p))return p;throw Error('equal');},pair=(a,b)=>M[first(a,b)],vs=(a,b)=>sg(digit(b,first(a,b))-digit(a,first(a,b))),order=(a,b)=>a===b?0:vs(b,a);return {m,k,rad,M,digit,first,pair,vs,order};}
function model(m,k){return modelMixed(Array(k).fill(m));}
function checkTree(C,allow,A){let {m,k,rad,M,digit,first,pair,vs,order}=C;assert(A.length===k+2&&new Set(A).size===A.length,'size');A=A.slice().sort((x,y)=>x-y);for(let a of A)assert(allow(a),'tree class');let a=A[0],u=a+1,b=null,c=null,p=null,levels=[];for(let v of A.slice(1)){let g=-1;for(let j=0;j<k;j++)if(v-a>M[j])g=j;assert(g>=0,'first gap');levels.push(g);}
for(let i=1;i<A.length-1;i++){let pp=first(A[i],A[i+1]);if(A[i]-a>M[pp]){b=A[i];c=A[i+1];p=pp;break;}}assert(b!==null,'gap chain');let q=0;if(p===0&&Math.min(digit(b,0),digit(c,0))<digit(u,0)&&digit(u,0)<Math.max(digit(b,0),digit(c,0))){for(let j=1;j<k;j++)q+=(rad[j]-1)*M[j];}else{for(let j=0;j<p;j++)q+=digit(b,j)*M[j];q+=(Math.min(digit(b,p),digit(c,p))+1)*M[p];for(let j=p+1;j<k;j++)q+=(rad[j]-1)*M[j];}
let F=[a,u,b,c,q].sort((x,y)=>x-y);assert(F[0]===a&&F[1]===u&&new Set(F).size===5,'first pair');assert(F.every(x=>x===u||digit(x,0)!==digit(u,0)),'u singleton');for(let z of F.slice(2)){let K=1;for(let w of F)if(w!==z)K=Math.max(K,pair(w,z));assert(z-u>K-1,'tail far');}
let O=[u,b,c,q].sort(order),colors=O.map(z=>z===u||z===q?0:1);assert(colors[0]===colors[2]&&colors[1]===colors[3]&&colors[0]!==colors[1],'angular');assert([u,q].every(z=>!allow(z)),'outside tree');
function V(G){let cost=0,sign=1;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){cost+=pair(G[i],G[j]);sign*=vs(G[i],G[j]);}return {cost,sign};}
let signs=[],checks=0;for(let i=0;i<5;i++){let G=F.filter((_,z)=>z!==i),costs=G.map((v,j)=>{let d=V(G.filter((_,h)=>h!==j));return {cost:2*v+d.cost,sign:(j%2?1:-1)*d.sign};});assert(costs.every((x,j)=>!j||x.cost>costs[0].cost),'affine');signs.push(costs[0].sign);checks+=3;}
let L=null;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){let d=V(F.filter((_,h)=>h!==i&&h!==j)),z={cost:4*F[i]+2*F[j]+d.cost,sign:((i+j)%2?-1:1)*d.sign};if(!i&&j===1)L=z;else{assert(z.cost>L.cost,'lift');checks++;}}
let pos=F.filter((_,i)=>signs[i]*L.sign*(i%2?-1:1)>0);assert(pos.join(',')===[a,b,c].join(','),'positive circuit');return {A,p,F,pos,u,q,levels,signs,lift:L.sign,checks};}

function treeControls(rad,N,kind){let C=modelMixed(rad),k=rad.length,seed=1684421+k,stats={},examples={},checks=0;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/2**32*n);}function H(v,p){let x=(Math.imul(v+17,0x9e3779b1)^Math.imul(p+39,0x85ebca6b))>>>0;x=(x^(x>>>16))>>>0;return Math.imul(x,0x7feb352d)>>>0;}function choices(v,p){let x=H(v,p),s=1+x%2,out=[];while(s<=rad[p]-3){out.push(s);x=(Math.imul(x,1664525)+1013904223)>>>0;s+=kind==='parity'?2:2+(x>>>30)%2;}return out;}
function allowed(a){if(a<0||a>=C.M[k])return false;for(let p=0;p<k;p++)if(!choices(a%C.M[p],p).includes(C.digit(a,p)))return false;return true;}
for(let t=0;t<N;t++){let A=[],tries=0;while(A.length<k+2){let a=0,start=0;tries++;if(t%3===1&&A.length&&tries<100){let p=rand(k);a=A[rand(A.length)]%C.M[p];start=p;}for(let p=start;p<k;p++){let z=choices(a,p);a+=z[rand(z.length)]*C.M[p];}if(!A.includes(a))A.push(a);assert(tries<10000,'pool');}
let r=checkTree(C,allowed,A);checks+=r.checks;stats[r.p]=(stats[r.p]||0)+1;if(!(r.p in examples))examples[r.p]=r;}
return {rad,N,kind,checks,stats,examples};}

console.log(JSON.stringify([[[10,12,14],"parity",10000],[[12,11,13,15],"gaps",10000],[[12,13,14,15,16],"parity",10000],[[10,11,12,13,14,15],"gaps",10000]].map(([r,k,n])=>treeControls(r,n,k))));
