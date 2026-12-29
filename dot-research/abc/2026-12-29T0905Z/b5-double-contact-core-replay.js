const ck=(x,m)=>{if(!x)throw Error(m)};
let reductionCounts={single:0,adjacent:0,opposite:0,triple:0},doubleEdgesChecked=0,ownerChecks=0;
const pc=x=>{let c=0;while(x){x&=x-1;c++}return c};
function majority(W,n){let X=[];for(let x=0;x<1<<n;x++)if(W&(1<<x))X.push(x);
 for(let i=0;i<X.length;i++)for(let j=i+1;j<X.length;j++)for(let k=j+1;k<X.length;k++){let [a,b,c]=[X[i],X[j],X[k]],m=(a&b)|(a&c)|(b&c);if(!(W&(1<<m)))return false}return true}
function patterns(n){let P=[];for(let support=1;support<(1<<n);support++)if(pc(support)<=2)for(let v=0;v<(1<<n);v++)if((v&support)===v){let m=0;for(let x=0;x<(1<<n);x++)if((x&support)===v)m|=1<<x;P.push({support,v,m,d:pc(support)})}return P}
function reduce(F,n,W,B,remove,fixed,rel,kind){
 const keep=[];for(let i=0;i<n;i++)if(!(remove&(1<<i)))keep.push(i);
 const good=x=>rel?((((x>>rel.u)^(x>>rel.v))&1)===rel.c):((x&remove)===fixed);
 function project(x){let y=0;for(let j=0;j<keep.length;j++)if(x&(1<<keep[j]))y|=1<<j;return y}
 let W0=0,W1=0;for(let x=0;x<1<<n;x++)if((W&(1<<x))&&good(x)){W0|=1<<x;W1|=1<<project(x)}
 const remaining=F.filter(p=>!B.includes(p));ck(W1&&remaining.length>0&&pc(W0)===pc(W1),'restriction/projection bijective');
 ck(majority(W1,keep.length),'minor sign bank majority');
 let used=0;
 for(let p of remaining){
  let m=p.support,v=p.v;if(rel&&((m>>rel.v)&1)){let a=((v>>rel.v)&1)^rel.c,u=1<<rel.u;if(m&u)ck(((v>>rel.u)&1)===a,'consistent merged sign');m|=u;if(a)v|=u;else v&=~u}
  m=project(m&~remove);v=project(v&~remove)&m;
  let orig=0,newT=0;ck((p.m&W0)===p.m,'remaining trace lies in residual fiber');
  for(let x=0;x<1<<n;x++)if(p.m&(1<<x))orig|=1<<project(x);
  for(let x=0;x<1<<keep.length;x++)if((W1&(1<<x))&&(x&m)===v)newT|=1<<x;
  ck(newT&&newT===orig&&!(used&newT),'trace bijection and disjointness');used|=newT
 }
 ck(remaining.length-2*keep.length>=F.length-2*n,'excess monotonic');reductionCounts[kind]++
}
function oppWords(a,b){return (a.v^b.v)===a.support}
function check(F,n,W){
 if(F.length<=4)return;
 let singles=F.filter(p=>p.d===1),blocks=new Map();
 for(let p of F)if(p.d===2){if(!blocks.has(p.support))blocks.set(p.support,[]);blocks.get(p.support).push(p)}
 let O=Array(n).fill(0),Oall=Array(n).fill(0),owner=0,dup=0;
 function own(v){ck(!(owner&v),'owner collision');owner|=v}
 for(let p of singles)own(p.support);
 for(let [s,L] of blocks){
  ck(L.length<=3,'4 words cover all W');dup+=L.length-1;
  if(L.some((p,i)=>L.some((q,j)=>j>i&&oppWords(p,q)))){let a=31-Math.clz32(s&-s),b=31-Math.clz32(s^(s&-s));Oall[a]|=1<<b;Oall[b]|=1<<a;doubleEdgesChecked++}
  if(L.length===3){own(s&-s);own(s^(s&-s))}
  if(L.length===2){if(oppWords(L[0],L[1])){let a=31-Math.clz32(s&-s),b=31-Math.clz32(s^(s&-s));O[a]|=1<<b;O[b]|=1<<a}else own(s^(L[0].v^L[1].v))}
 }
 let ov=0,oe=0;for(let i=0;i<n;i++){if(O[i])ov|=1<<i;oe+=pc(O[i]);ck(pc(O[i])<=1&&pc(Oall[i])<=1,'opposite matching');
  for(let j=0;j<n;j++)if(O[i]&(1<<j)){ck(!(O[i]&O[j]),'triangle');
   for(let a=0;a<n;a++)if(a!==j&&(O[i]&(1<<a)))for(let b=0;b<n;b++)if(b!==i&&b!==a&&(O[j]&(1<<b)))throw Error('P4')}
 }
 ck(!(owner&ov),'owner/opposite overlap');ck(oe/2===pc(ov)/2,'opposite edge matching');ck(singles.length+dup<=n-oe/2,'strong owner bound');ownerChecks++;
 for(let p of singles)reduce(F,n,W,[p],p.support,p.v^p.support,null,'single');
 for(let [s,L] of blocks){if(L.length===2){if(oppWords(L[0],L[1])){let u=31-Math.clz32(s&-s),v=31-Math.clz32(s^(s&-s));let c=1^((L[0].v>>u)&1)^((L[0].v>>v)&1);reduce(F,n,W,L,1<<v,null,{u,v,c},'opposite')}else{let m=s^(L[0].v^L[1].v);reduce(F,n,W,L,m,(L[0].v&m)^m,null,'adjacent')}}else if(L.length===3){let values=new Set(L.map(p=>p.v)),missing=0;for(let q=0;q<(1<<n);q++)if((q&s)===q&&!values.has(q))missing=q;reduce(F,n,W,L,s,missing,null,'triple')}}
}
let totalBanks=0,Families=0,large=0,max=0,nodes=0,examples=[];
let P=patterns(4);
for(let W=1;W<65536;W++)if(pc(W)>=5&&majority(W,4)){
 totalBanks++;let C=P.map(p=>({...p,m:p.m&W})).filter(p=>p.m);
 function dfs(start,U,F){nodes++;if(F.length>=5){large++;check(F,4,W);max=Math.max(max,F.length)}
  for(let i=start;i<C.length;i++)if(!(U&C[i].m))dfs(i+1,U|C[i].m,F.concat(C[i]))
 }
 dfs(0,0,[])
}
console.log(JSON.stringify({totalBanks,largeFamilies:large,maxLabels:max,nodes,doubleEdgesChecked,ownerChecks,reductionCounts},null,2));