// Finite common-anchor cycle block matrix check.
function run(){
const out=[];for(let r of [2,3,5,8]){const m=2*r;function rank(v){let a=v.slice(),k=0;for(let j=0;j<m;j++){let p=k;while(p<a.length&&!((a[p]>>j)&1))p++;if(p===a.length)continue;[a[p],a[k]]=[a[k],a[p]];for(let q=k+1;q<a.length;q++)if((a[q]>>j)&1)a[q]^=a[k];k++}return k}
let full=0,target=0,rank1Variations=0,lowRank=99,hist=Array(m+1).fill(0);
for(let a=0;a<(1<<r);a++){let J=[],D=[];for(let i=0;i<r;i++){let w=1<<i,e=1<<(r+i),f=1<<(r+(i+1)%r);if((a>>i)&1){J.push(f,w);D.push(w^f,e^w)}else{J.push(w,e);D.push(0,0)}}let q=rank(J);hist[q]++;let need=((1<<r)-1)<<r,ok=rank([...J,need])===q;target+=ok?1:0;full+=q===m?1:0;let d=rank(D);if(d===1)rank1Variations++;if(a)lowRank=Math.min(lowRank,d)}
if(full!==2||target!==2||rank1Variations||lowRank!==2)throw Error("strict control");out.push({r,allChoices:1<<r,full,target,rank1Variations,minNonzeroVariationRank:lowRank,hist})}
return {out,scope:"semantic width2 cycle carrier only; not physical D4 backfill"};
}
run()
