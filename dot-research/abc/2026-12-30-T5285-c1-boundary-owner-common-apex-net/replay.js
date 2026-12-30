
'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||"assert")};
let out={banks:[],interval_marker_cases:0,side_windows:0,marker_coverage_checks:0,owner_reconstruction_checks:0,distinct_conditional_codes:0,maximum_codes_per_label:0,at_least_half_checks:0};
function test(n,exhaustive){
 let nodes=[],leaf=[];
 function rec(a,b,parent=null){
  let U={a,b,parent,id:nodes.length,left:null,right:null,depth:parent?parent.depth+1:0};nodes.push(U);
  if(b-a>1){let m=Math.floor((a+b)/2);U.left=rec(a,m,U);U.right=rec(m,b,U)}
  else leaf[a]=U;
  return U;
 }
 let root=rec(0,n),codes=Array.from({length:n},()=>new Set),D=1+Math.ceil(Math.log2(n)),countBefore=out.interval_marker_cases;
 function ancestors(p){let A=[];for(let x=leaf[p];x;x=x.parent)A.push(x);return A}
 function lca(l,r){let V=new Set(ancestors(r));return ancestors(l).find(x=>V.has(x))}
 function sidePieces(p,stop,right){
   let A=[leaf[p]],x=leaf[p];
   while(x!==stop){let M=x.parent;assert(M);
     if(right&&M.left===x)A.push(M.right);
     if(!right&&M.right===x)A.push(M.left);
     x=M;
   }
   return A; // from the boundary leaf outward, each side grows into its own interval
 }
 function one(l,r,S){
   let U=lca(l,r),side;
   if(l===r)side=[[leaf[l]]];else side=[sidePieces(l,U.left,true),sidePieces(r,U.right,false)];
   let allPieces=side.flat(),covered=[];
   for(let V of allPieces)for(let i=V.a;i<V.b;i++)covered.push(i);
   covered.sort((a,b)=>a-b);assert(covered.length===r-l+1&&covered.every((v,i)=>v===l+i));
   let seen=new Set,large=0;
   for(let j=0;j<side.length;j++){
     let active=side[j].filter(V=>S.some(p=>V.a<=p&&p<V.b));if(!active.length)continue;
     let D0=active[0],E=active.at(-1),p=S.find(p=>D0.a<=p&&p<D0.b),a=Math.min(D0.a,E.a),b=Math.max(D0.b,E.b),A=ancestors(p);
     assert(A.includes(D0));assert(E===D0||A.some(V=>V.parent&&((V.parent.left===V&&V.parent.right===E)||(V.parent.right===V&&V.parent.left===E))));
     assert(a>=l&&b<=r+1);
     codes[p].add(j+":"+D0.id+":"+E.id);out.owner_reconstruction_checks++;out.side_windows++;
     let sideS=S.filter(p=>side[j].some(V=>V.a<=p&&p<V.b));assert(sideS.every(p=>a<=p&&p<b));
     for(let p of sideS){assert(!seen.has(p));seen.add(p);out.marker_coverage_checks++}
     large=Math.max(large,sideS.length);
   }
   assert(seen.size===S.length&&large*2>=S.length);out.at_least_half_checks++;out.interval_marker_cases++;
 }
 for(let l=0;l<n;l++)for(let r=l;r<n;r++){
   let k=r-l+1;
   if(exhaustive){
     for(let mask=1;mask<2**k;mask++){let S=[];for(let i=0;i<k;i++)if(mask>>i&1)S.push(l+i);one(l,r,S)}
   }else{
     let patterns=[];
     patterns.push(Array.from({length:k},(_,i)=>l+i));
     patterns.push([l]);if(r!==l)patterns.push([r],[l,r]);
     for(let s of [2,3,5,7])for(let a=0;a<s;a++){let S=[];for(let i=a;i<k;i+=s)S.push(l+i);if(S.length)patterns.push(S)}
     let R=[];for(let t=1;t<=k;t*=2){R.push(l+t-1);if(r-t+1!==l+t-1)R.push(r-t+1)};R=[...new Set(R)].sort((a,b)=>a-b);if(R.length)patterns.push(R);
     for(let S of patterns)one(l,r,S);
   }
 }
 let mx=0,sum=0;for(let C of codes){assert(C.size<=2*D*(D+1),"conditional bound");mx=Math.max(mx,C.size);sum+=C.size}
 out.maximum_codes_per_label=Math.max(out.maximum_codes_per_label,mx);out.distinct_conditional_codes+=sum;out.banks.push({n,exhaustive,cases:out.interval_marker_cases-countBefore,maxOwnerCodes:mx,heightCap:D});
}
for(let n of [5,8,11])test(n,true);
for(let n of [39,63,95])test(n,false);
console.log(JSON.stringify(out,null,2));
