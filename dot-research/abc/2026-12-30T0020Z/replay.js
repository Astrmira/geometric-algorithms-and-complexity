
const n=16,ALL=(1<<n)-1,P=Array.from({length:n},(_,i)=>[1,...Array.from({length:4},(_,j)=>(i>>j&1)?1:-1)])
function det(A){let n=A.length;if(n===1)return A[0][0];let s=0;for(let j=0;j<n;j++)if(A[0][j])s+=(j%2?-1:1)*A[0][j]*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j)));return s}
function pop(x){let k=0;while(x){x&=x-1;k++}return k}
function comb(m,k,fn,a=[],i=0){if(a.length===k){fn(a);return}for(let j=i;j<=m-k+a.length;j++){a.push(j);comb(m,k,fn,a,j+1);a.pop()}}
let rank4=new Uint8Array(1<<n),rank5=new Uint8Array(1<<n),H=new Map;
comb(n,4,I=>{let A=I.map(i=>P[i]),w=Array.from({length:5},(_,j)=>(j%2?-1:1)*det(A.map(r=>r.filter((_,k)=>k!==j))));if(!w.some(Boolean))return;rank4[I.reduce((m,i)=>m|(1<<i),0)]=1;let z=0,u=0,v=0;for(let i=0;i<n;i++){let s=w.reduce((a,c,j)=>a+c*P[i][j],0);if(s===0)z|=1<<i;else if(s>0)u|=1<<i;else v|=1<<i;}if(u>v)[u,v]=[v,u];H.set([z,u,v].join(','),[z,u,v])})
comb(n,5,I=>{if(det(I.map(i=>P[i])))rank5[I.reduce((m,i)=>m|(1<<i),0)]=1})
for(let i=0;i<n;i++)for(let s=0;s<=ALL;s++)if(s>>i&1){rank4[s]|=rank4[s^(1<<i)];rank5[s]|=rank5[s^(1<<i)]}
let total=0,good=0,non2=0,best=null,by={},fcounts=0,maskVisits=0;
function indep(S,F){return !F.some(e=>(e&S)===e)}
for(let S=0;S<=ALL;S++)if(rank5[S]){
 total++;let fs=new Set,ok=true;for(let [z,u,v] of H.values())if(((S&u)===0||(S&v)===0)&&rank4[S&z]){
    let f=S&z;if(pop(f)===4){ok=false;break}fs.add(f)
 }
 if(!ok)continue;good++;let F=[...fs],k=pop(S);fcounts+=F.length;let st=by[k]||(by[k]={count:0,minAlpha:k,maxFacets:0,non2:0});st.count++;st.maxFacets=Math.max(st.maxFacets,F.length);
 let alpha=0,two=false,aw=0,tw=0;for(let A=S;;A=(A-1)&S){maskVisits++;let c=pop(A);if(c>alpha||!two){if(indep(A,F)){if(c>alpha){alpha=c;aw=A}if(!two&&indep(S^A,F)){two=true;tw=A}}}if(!A)break}
 if(!two){non2++;st.non2++}
 if(alpha<st.minAlpha){st.minAlpha=alpha;st.example={S,alpha,F,aw,tw}}
 if(!best||alpha*best.k<best.alpha*k)best={S,k,alpha,F,aw,tw};
}
console.log(JSON.stringify({hyperplanes:H.size,fullDim:total,noSimplex:good,non2,facetCount:fcounts,maskVisits,by,best},null,2))
