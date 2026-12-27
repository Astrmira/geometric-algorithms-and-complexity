// Exhaustive small GF(4)-stacked residual Jacobian matrix control.
function run(){
const cases=[];for(const m of [4,6,8]){
const k=m-2,rb=m;let max=0,maxLow=0,rank1=0,full=0,lowCandidates=0;const hist=Array(m+1).fill(0);
function rank(rows){rows=rows.slice();let q=0;for(let j=0;j<m;j++){let a=q;while(a<m&&!((rows[a]>>j)&1))a++;if(a===m)continue;[rows[a],rows[q]]=[rows[q],rows[a]];for(let b=q+1;b<m;b++)if((rows[b]>>j)&1)rows[b]^=rows[q];q++}return q}
function mul(a,b){let v=0;for(let j=0;j<2;j++){if((b>>j)&1)v^=a;a<<=1;if(a&4)a^=7}return v}
function matrix(a,t){const rows=Array(m).fill(0);for(let j=0;j<k;j++)if((a>>j)&1)rows[j]|=1<<j;for(let i=0;i<m/2;i++){let f=(t>>(2*i))&3;for(let j=0;j<2;j++){const v=mul(f,1<<j);for(let h=0;h<2;h++)if((v>>h)&1)rows[2*i+h]|=1<<(k+j)}}return rows}
const wt=x=>{let b=0;while(x){b++;x&=x-1}return b};
for(let t=0;t<(1<<rb);t++){let low=wt(t)<=2;if(low)lowCandidates++;for(let a=0;a<(1<<k);a++){let r=rank(matrix(a,t));hist[r]++;if(r===1){rank1++;if(t!==0)throw Error("rank1 nonzero residual")}max=Math.max(max,r);if(low)maxLow=Math.max(maxLow,r);if(r===m)full++}}
if(max!==m||maxLow!==m||rank1!==k)throw Error("parameter control");
cases.push({m,rank1Directions:rank1,fullRank:full,allMaps:1<<(rb+k),lowCandidates,max,maxLow,hist})
}return {cases,scope:"finite GF4 semantic matrix family; not raw compiler validation"};
}
run()
