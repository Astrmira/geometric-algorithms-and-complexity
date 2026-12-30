const P=[["-92349048","-40075774","-88976038"],["75000100000000","399142","56250150124135"],["74999900000000","400858","56249851875865"],["-149997013100000","-20000190233","224991149630398"],["-149997213100000","-20000209767","224991539136446"],["100000080921353","-59469121","100000072866668"],["62500048999255","64951818997030","81249951035087"],["175015926008305","-129891396597745","475023388426018"],["49999988772302","86602441755107","99999908927709"],["12499949399820","21650549497564","6249950410262"],["124981286491695","216513936207335","624985961210577"]].map(p=>p.map(BigInt));
function replay(){
 const n=P.length,S=(1<<n)-1,assert=(x,m)=>{if(!x)throw Error(m)},pop=x=>{let c=0;for(;x;x&=x-1)c++;return c};
 const ori=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 let full=new Set(),pay=Array.from({length:n},()=>new Set()),triples=0,comparisons=0;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){
  let I=[a,b,c],d=ori(P[a],P[b],P[c]),M=0;assert(d!==0n,'no collinear projection');triples++;
  for(let j=0;j<n;j++)if(!I.includes(j)){let q=P[j],r=d*q[2]-ori(q,P[b],P[c])*P[a][2]-ori(P[a],q,P[c])*P[b][2]-ori(P[a],P[b],q)*P[c][2];assert(r!==0n,'no coplanar quadruple');comparisons++;if((r<0n)===(d>0n))M|=1<<j;}
  for(let q=0;q<8;q++)full.add(M|((q&1)?1<<a:0)|((q&2)?1<<b:0)|((q&4)?1<<c:0));
  for(let i of I){let J=I.filter(j=>i!==j);for(let q=0;q<4;q++)pay[i].add(M|((q&1)?1<<J[0]:0)|((q&2)?1<<J[1]:0));}
 }
 const F=[...full],T=pay.map(x=>[...x]),compress=L=>{let K=[...new Set(L)].sort((a,b)=>pop(a)-pop(b)),R=[];for(let x of K)if(!R.some(y=>(x&y)===y))R.push(x);return R};
 let needed=[];
 for(let i=0;i<n;i++){
   needed.push(compress(F.filter(m=>m&(1<<i))));
   for(let j=i+1;j<n;j++) {
     const candidates=T[i].filter(m=>m&(1<<j)).concat(T[j].filter(m=>m&(1<<i)));
     needed.push(compress(candidates));
   }
 }
 let W=Array(n).fill(1),patterns=0,necessary=0,all=[],calls=0;
 function check(){
 patterns++;
 let M=new Int16Array(1<<n);for(let m=1;m<M.length;m++){let b=m&-m;M[m]=M[m^b]+W[31-Math.clz32(b)]}
 if(needed.some(L=>!L.some(m=>M[m]<=4)))return;necessary++;
 let f=Array(n).fill(0);for(let m of F)if(M[m]<=4)for(let x=m;x;x&=x-1)f[31-Math.clz32(x&-x)]|=m;
 let need=f.map((m,i)=>S&~m&~(1<<i)),U=[],E=[];
 for(let i=0;i<n;i++){let A=[...new Set(T[i].filter(m=>M[m]<=4).map(m=>m&need[i]))],B=new Set();for(let a of A)for(let q of A)B.add(a|q);
 let L=[...B].sort((a,b)=>pop(b)-pop(a)),C=[];for(let m of L)if(!C.some(x=>(x&m)===m))C.push(m);U.push(C);}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(need[i]&(1<<j))E.push([i,j]);
 let count=0,leaves=0,forced=0,memo=new Set();
 function dfs(R){
  count++;let key=R.join(',');if(memo.has(key))return false;memo.add(key);
  for(;;){
   let C=U.map((L,i)=>L.filter(m=>(m&R[i])===R[i]));
   if(C.some(L=>!L.length)){leaves++;return false;}
   let changed=false,best=null,bestCost=1e9;
   for(let [i,j] of E){let a=1<<j,b=1<<i;if((R[i]&a)||(R[j]&b))continue;
    let ai=C[i].filter(m=>m&a).length,aj=C[j].filter(m=>m&b).length;
    if(!ai&&!aj){leaves++;return false;}
    if(!ai){R[j]|=b;forced++;changed=true;break;}if(!aj){R[i]|=a;forced++;changed=true;break;}
    if(ai===C[i].length){R[i]|=a;forced++;changed=true;break;}
    if(aj===C[j].length){R[j]|=b;forced++;changed=true;break;}
    if(ai+aj<bestCost){best=[i,j];bestCost=ai+aj;}
   }
   if(changed)continue;
   if(!best){
    let selected=C.map(L=>L[0]);
    for(let [i,j] of E)assert((selected[i]&(1<<j))||(selected[j]&(1<<i)),'positive leaf pair check');
    return true;
   }
   let [i,j]=best,A=R.slice(),B=R.slice();A[i]|=1<<j;B[j]|=1<<i;
   return dfs(A)||dfs(B);
  }
 }
 let ok=dfs(Array(n).fill(0));assert(!ok,'unexpected compatible two-tangent assignment');
 all.push({W:W.slice(),edges:E.length,optionCounts:U.map(L=>L.length),calls:count,leaves,forced});calls+=count;
 }
 function go(i,s){if(i===n){if(s===19)check();return;}let l=Math.max(1,19-s-4*(n-i-1)),h=Math.min(4,19-s-(n-i-1));for(let w=l;w<=h;w++){W[i]=w;go(i+1,s+w)}}
 go(0,0);
 assert(patterns===32802&&necessary===27,'counts');
 return {P:P.map(p=>p.map(String)),stock:n,triples,comparisons,fullMasks:F.length,tangentMasks:T.map(x=>x.length),patterns,necessary,calls,patternsNecessary:all};
}
if(typeof module!=='undefined'&&typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(replay(),null,2));