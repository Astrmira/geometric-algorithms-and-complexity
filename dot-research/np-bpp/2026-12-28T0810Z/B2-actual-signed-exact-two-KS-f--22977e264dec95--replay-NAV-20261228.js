// Fixed collapsed Peres KS context rows from independently verified ray generator.
// Actual labels 0..56; anchor 57. Exact BigInt 2-saturation/closure, no raw data.
// Reconstruct context rows with prior B2-actual-signed-exact-two-KS...control script.
const F={rows:[[0,5,24],[0,9,28],[0,14,20],[0,17,31],[1,6,24],[2,4,24],[3,7,24],[3,8,15],[5,11,25],[5,12,23],[5,22,26],[7,10,13],[16,18,31],[17,30,32],[19,26,27],[21,22,29],[1,16,33],[1,32,34],[2,18,35],[2,30,36],[4,19,37],[4,29,38],[6,21,39],[6,27,40],[8,25,41],[8,28,42],[9,27,43],[9,29,44],[10,23,45],[10,28,46],[11,18,47],[11,32,48],[12,16,49],[12,30,50],[13,20,51],[13,25,52],[14,19,53],[14,21,54],[15,20,55],[15,23,56]]};
const result=(function(){
const rows=F.rows; const m=58, anchor=57, full=rows.map(t=>[...t,anchor]); 
const unit=(i,j=null,s=1n)=>Array.from({length:m},(_,k)=>k===i?1n:k===j?s:0n);
const abs=x=>x<0n?-x:x; const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c}return a};
function prim(row){let d=0n;for(let x of row)d=gcd(d,x);if(!d)return row;let x=row.find(x=>x!==0n);if(x<0n)d=-d;return row.map(y=>y/d)}
function piv(row){return row.findIndex(x=>x!==0n)}
function reduction(B,row){row=prim(row.slice());for(let b of B){let p=piv(b);if(row[p]){let a=row[p],c=b[p];row=prim(row.map((x,i)=>c*x-a*b[i]))}}return row}
function push(B,row){let r=reduction(B,row),p=piv(r);if(p<0)return false;B.push(r);B.sort((a,b)=>piv(a)-piv(b));return true}
function basis(R){let B=[];for(let row of R)push(B,row);return B}
const mask=r=>r.reduce((a,x,i)=>a ^ ((abs(x)%2n)<<BigInt(i)),0n), hi=x=>x.toString(2).length-1;
function dep(R){let B=new Map();for(let i=0;i<R.length;i++){let v=mask(R[i]),w=1n<<BigInt(i);while(v){let j=hi(v),b=B.get(j);if(b){v^=b[0];w^=b[1]}else{B.set(j,[v,w]);break}}if(v===0n)return w}return 0n}
function sat(B){let R=B.map(r=>r.slice()),steps=0;while(true){let D=dep(R);if(!D)break;let row=Array(m).fill(0n);for(let i=0;i<R.length;i++)if(D>>BigInt(i)&1n)for(let j=0;j<m;j++)row[j]+=R[i][j];if(row.some(x=>x%2n))throw Error("odd sum");R[hi(D)]=row.map(x=>x/2n);if(++steps>10000)throw Error("budget")}return {R,steps}}
function chart(R){let B=new Map();for(let r of R){let sum=r.reduce((a,x)=>a+x,0n);if(sum%2n)return null;let v=mask(r),c=Number(abs(sum/2n)%2n);while(v){let j=hi(v),b=B.get(j);if(b){v^=b[0];c^=b[1]}else{B.set(j,[v,c]);break}}if(!v&&c)return null}
 let forms=[],consts=[],nf=0;for(let i=0;i<m;i++){let row=B.get(i);if(!row){forms.push(1n<<BigInt(nf++));consts.push(0)}else{let v=row[0]^(1n<<BigInt(i)),a=0n,c=row[1];for(let j=0;j<i;j++)if(v>>BigInt(j)&1n){a^=forms[j];c^=consts[j]}forms.push(a);consts.push(c)}}return {forms,consts,nf}}
function projectAlpha(C,t){let f=[],constant=0;for(let j=1;j<4;j++){f.push(C.forms[t[0]]^C.forms[t[j]]);constant^=(1^C.consts[t[0]]^C.consts[t[j]])<<(j-1)}let S=new Set([constant]);for(let i=0;i<C.nf;i++){let v=0;for(let j=0;j<3;j++)v ^= Number(f[j]>>BigInt(i)&1n)<<j;for(let s of [...S])S.add(s^v)}return [...S].sort((a,b)=>a-b)}
let orig=full.map(t=>Array.from({length:m},(_,i)=>t.includes(i)?1n:0n)),M=orig.slice(),results=[];
for(let step=0;step<=m;step++){let B=basis(M),rec={step,rank:B.length,dimension:m-B.length};results.push(rec);let candidates=[],noncoloops=0,zeroAxes=0,localRanks={};
for(let i=0;i<m;i++)if(piv(reduction(B,unit(i)))<0){rec.status="NO-zero-readout";rec.zeroReadout=i;return results;}
for(let k=0;k<full.length;k++){let t=full[k],axes=[1,2,3].map(j=>unit(t[0],t[j]));let LB=B.slice();for(let a of axes)push(LB,a);let lr=LB.length-B.length;localRanks[lr]=(localRanks[lr]||0)+1;
 let nc=0;for(let j=0;j<3;j++){let a=axes[j];if(piv(reduction(B,a))<0)zeroAxes++;let O=B.slice();for(let k=0;k<3;k++)if(k!==j)push(O,axes[k]);if(piv(reduction(O,a))<0){nc++;noncoloops++;candidates.push({type:"coloop-zero",row:a})}}
 if(nc===3){rec.status="NO-no-coloop";rec.row=k;return results;}}
rec.localRanks=localRanks;rec.zeroAxes=zeroAxes;rec.noncoloops=noncoloops;
let {R,steps}=sat(B);rec.steps2sat=steps;let C=chart(R);if(!C){rec.status="NO-integer-parity";return results;}rec.gf2dim=C.nf;
let pairN=0;for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)if(C.forms[i]===C.forms[j]){let b=C.consts[i]^C.consts[j];pairN++;candidates.push({type:"pair",row:unit(i,j,b?1n:-1n)})}
rec.pairN=pairN;
let hist={},excluded=0;for(let k=0;k<full.length;k++){let t=full[k],S=projectAlpha(C,t),one=[1,2,4].filter(q=>S.includes(q));let h=S.join(",");hist[h]=(hist[h]||0)+1;if(!one.length){rec.status="NO-local-activation";rec.row=k;rec.alpha=S;rec.hist=hist;return results;}for(let j=0;j<3;j++)if(!one.includes(1<<j)){excluded++;candidates.push({type:"alpha-zero",row:unit(t[0],t[j+1])})}}
rec.alphaHistogram=hist;rec.excluded=excluded;
let Cnt={};for(let c of candidates)if(push(B,c.row)){M.push(c.row);Cnt[c.type]=(Cnt[c.type]||0)+1}
rec.gains=Cnt;rec.newRank=B.length;
if(rec.newRank===rec.rank){rec.status="FIXED";return results}
}
throw Error("rank budget");

})();
console.log(JSON.stringify(result,null,2));
