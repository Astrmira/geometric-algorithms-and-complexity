const Z=BigInt,abs=x=>x<0n?-x:x,sg=x=>x>0n?1:x<0n?-1:0,dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det=(a,b,c)=>dot(cross(a,b),c),det2=(a,b)=>a[0]*b[1]-a[1]*b[0],add=(a,b)=>a.map((x,i)=>x+b[i]);function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
const norm=a=>{let g=a.reduce((s,x)=>gcd(s,x),0n)||1n;return a.map(x=>x/g)},half=a=>a[1]>0n||a[1]===0n&&a[0]>=0n?0:1;
function Q(a,b=1n){if(!b)throw Error("zero denominator");let g=gcd(a,b);if(b<0n)g=-g;return [a/g,b/g]}
const qadd=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),qsub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),qmul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),qdiv=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>sg(a[0]*b[1]-b[0]*a[1]),qfmt=a=>a.map(String);
let checks=0;function ck(x,m){checks++;if(!x)throw Error(m)}
function generic(V){for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)for(let k=j+1;k<V.length;k++)if(!det(V[i],V[j],V[k]))return false;return true}
function sectors(V,i){let v=V[i],k=v.findIndex(x=>x!==0n),[a,b]=[0,1,2].filter(j=>j!==k),
 raw=(x,y)=>{let z=[0n,0n,0n];z[a]=v[k]*x;z[b]=v[k]*y;z[k]=-v[a]*x-v[b]*y;return z},R=new Map;
 for(let j=0;j<V.length;j++)if(j!==i){let h=[dot(raw(1n,0n),V[j]),dot(raw(0n,1n),V[j])];ck(h.some(x=>x),"nonparallel");for(let t of [1n,-1n]){let r=norm([-t*h[1],t*h[0]]);R.set(r.join(),r)}}
 let rays=[...R.values()].sort((x,y)=>half(x)-half(y)||-sg(det2(x,y)));ck(rays.length===2*(V.length-1),"generic ray count");return rays.map((x,j)=>{let y=rays[(j+1)%rays.length];ck(det2(x,y)>0n,"adjacent strict sector");let l=norm(raw(...add(x,y)));ck(dot(l,v)===0n&&V.every((w,k)=>k===i||dot(l,w)!==0n),"strict row");return l})
}
let V=[["48","-49","2"],["-15","9","-21"],["-37","-45","10"],["21","-37","-29"],["-11","5","-39"],["-27","-19","-19"]].map(r=>r.map(Z)),L=[["-1232","-1146","1491"],["54","55","-15"],["1375","-1263","-596"],["-1007","-936","465"],["-833","328","277"],["19","-17","-10"]].map(r=>r.map(Z)),S=L.map(l=>V.map(v=>sg(dot(l,v))));
ck(generic(V),"generic strict positive bank");
for(let i=0;i<6;i++)for(let j=0;j<6;j++)ck(i===j?S[i][j]===0:S[i][j]!==0&&S[i][j]===S[j][i],"reciprocal strict signs");
let triangles=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++)triangles.push({i,j,k,sign:S[i][j]*S[j][k]*S[k][i]});
ck(triangles.some(x=>x.sign>0)&&triangles.some(x=>x.sign<0),"mixed triangle products");
let X=cross(V[0],L[0]),Y=V[0],p=V.slice(1).map((v,i)=>({i:i+1,x:Q(dot(X,v),dot(L[0],v)),s:Q(-dot(L[i+1],X)*dot(Y,Y),dot(L[i+1],Y)*dot(X,X))})); // coordinate coeff slope = -(ℓ·X/||X||²)/(ℓ·Y/||Y||²)
let xo=p.slice().sort((a,b)=>cmp(a.x,b.x)).map(x=>x.i),ao=p.slice().sort((a,b)=>cmp(a.s,b.s)).map(x=>x.i),xx=[0,...xo],aa=[0,...ao],K=V.map((_,i)=>V.map((_,j)=>Z((xx.indexOf(j)-xx.indexOf(i))*(aa.indexOf(j)-aa.indexOf(i))*(i?S[0][i]:1)*(j?S[0][j]:1))));
for(let i=0;i<6;i++)for(let j=0;j<6;j++)ck(sg(K[i][j])===S[i][j],"explicit symmetric rank-four kernel sign");
let rows=V.map((_,i)=>sectors(V,i).map(l=>V.map(v=>sg(dot(l,v))))),switches=[];
for(let mask=0;mask<32;mask++){let signs=V.map((_,i)=>i===0?1:mask>>(i-1)&1?1:-1),bad=[];for(let i=0;i<6;i++)if(!rows[i].some(r=>r.every((s,j)=>j===i||s===signs[j])))bad.push(i);ck(bad.length>0,"no projectively convex orientation");switches.push({signs,bad})}
console.log(JSON.stringify({V:V.map(x=>x.map(String)),L:L.map(x=>x.map(String)),S,triangles,xOrder:xx,slopeOrder:aa,K:K.map(x=>x.map(String)),switches,checks}));
