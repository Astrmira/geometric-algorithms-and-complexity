function control(){
 const mod=(x,p)=>(x%p+p)%p;let st=0x62f92ad;function rnd(k){st^=st<<13;st^=st>>>17;st^=st<<5;return(st>>>0)%k}
 let tests=0,blocks=0,blockTests=0,allCombos=0,witnesses=0,nonzero=0;
 const panels=[];
 for(let [d2,d3] of [[1,2],[2,2],[1,4],[3,2]]){let k=d2+1,n=k+d3*(2**k-1),local={d2,d3,n,trials:0,blocks:0,checked:0,maxBlock:0};
  for(let t=0;t<60;t++){
   // Full mixed mode spaces, binary subcube selects actual two distinct native modes per group.
   let sizes=Array.from({length:n},()=>2+rnd(2)),a=sizes.map(q=>rnd(q)),b=a.map((v,i)=>(v+1+rnd(sizes[i]-1))%sizes[i]);
   function bank(p,cnt){let Q=[];for(let r=0;r<cnt;r++){let terms=sizes.map(q=>Array.from({length:q},()=>rnd(p)));Q.push({terms,target:mod(terms.reduce((s,row,i)=>s+row[a[i]],0),p)})}return Q}
   const F2=bank(2,d2),F3=bank(3,d3/2);
   function pass(bank,p,active){for(let q of bank){let val=0;for(let i=0;i<n;i++)val+=q.terms[i][active.has(i)?b[i]:a[i]];if(mod(val,p)!==q.target)return false}return true}
   let S=[],start=0;
   for(let j=0;j<k;j++){
    const size=d3*2**j+1;local.maxBlock=Math.max(local.maxBlock,size);let good=null;
    // d2<=3 gives max size17. Enumerate subsets in increasing binary mask and stop at witness.
    for(let mask=1;mask<2**size;mask++){let cand=[];for(let i=0;i<size;i++)if((mask>>i)&1)cand.push(start+i);let all=true;for(let u=0;u<2**j;u++){let set=new Set(cand);for(let l=0;l<j;l++)if((u>>l)&1)for(let x of S[l])set.add(x);blockTests++;local.checked++;if(!pass(F3,3,set)){all=false;break}}if(all){good=cand;break}}
    if(!good)throw Error("block missing");S.push(good);blocks++;local.blocks++;start+=size;
   }
   if(start!==n)throw Error("size");let found=false;
   for(let m=0;m<2**k;m++){let set=new Set();for(let j=0;j<k;j++)if((m>>j)&1)for(let x of S[j])set.add(x);if(!pass(F3,3,set))throw Error("bad zero cube");allCombos++;if(m&&pass(F2,2,set)){found=true;nonzero+=set.size}}
   if(!found)throw Error("OR contradiction");witnesses++;tests++;local.trials++;
  }panels.push(local)
 }
 return {tests,blocks,blockTests,allCombos,witnesses,nonzero,panels}
}if(typeof require!=="undefined")console.log(JSON.stringify(control(),null,2));