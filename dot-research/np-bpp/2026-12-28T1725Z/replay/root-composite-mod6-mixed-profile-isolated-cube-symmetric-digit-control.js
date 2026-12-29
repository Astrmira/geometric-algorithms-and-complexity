function controls(){
 let checked=0,cubeComparisons=0,tight=0;
 for(const qs of [[3,3],[2,3,2],[2,2,2,2],[3,2,2,2]]){let d=qs.length,n=qs.reduce((a,b)=>a*b,1),modes=Array.from({length:n},(_,x)=>{let a=[];for(let q of qs){a.push(x%q);x=Math.floor(x/q)}return a});
 let C=[];function gen(g,L,w){if(g===d){let mask=0;for(let i=0;i<n;i++)if(modes[i].every((v,j)=>L[j].includes(v)))mask|=1<<i;C.push({mask,w});return;}for(let a=0;a<qs[g];a++){gen(g+1,L.concat([[a]]),w);for(let b=a+1;b<qs[g];b++)gen(g+1,L.concat([[a,b]]),w*qs[g])}}gen(0,[],1);C.sort((a,b)=>b.w-a.w);
 // 24-mode panel sample fixed 4096 sets, exhaustive for ≤16.
 let state=0x69ad3f43;function rand(){state^=state<<13;state^=state>>>17;state^=state<<5;return state>>>0}
 function pop(x){let n=0;while(x){x&=x-1;n++}return n}
 let lim=n<=16?(1<<n)-1:4096;
 for(let z=1;z<=lim;z++){let S=n<=16?z:(rand()&((1<<n)-1))||1,hit;for(let c of C){cubeComparisons++;let u=S&c.mask;if(u&&!(u&(u-1))){hit=c;break}}if(!hit||pop(S)*hit.w<n)throw Error("density");if(pop(S)*hit.w===n)tight++;checked++}
 }
 // Symmetric CRT control: compute elementary symmetric mod p using Lucas digit at p^j, independently Pascal recurrence for all weights.
 let panels=[];for(let [a,b]of [[1,1],[2,1],[2,2],[3,2],[3,3],[4,3]]){
   let n=2**a*3**b-1,K=Math.max(2**(a-1),3**(b-1)),nonzero=0,checks=0;
   let rows2=Array(K+1).fill(0),rows3=Array(K+1).fill(0);rows2[0]=rows3[0]=1;
   for(let w=0;w<=n;w++){let f2=0,f3=0;for(let j=0;j<a;j++){let x=rows2[2**j];if(x!==Math.floor(w/2**j)%2)throw Error("Lucas2");f2|=x;checks++}for(let j=0;j<b;j++){let x=rows3[3**j];if(x!==Math.floor(w/3**j)%3)throw Error("Lucas3");f3|=x;checks++}let F=(3*Number(!!f2)+4*Number(!!f3))%6;if(Boolean(F)!==(w!==0))throw Error("OR");if(F)nonzero++;for(let j=K;j>0;j--){rows2[j]=(rows2[j]+rows2[j-1])%2;rows3[j]=(rows3[j]+rows3[j-1])%3}}
   panels.push({a,b,n,eqs:a+b,maxEqDegree:K,CRTdegree:Math.max(2**a-1,3**b-1),uniqueSupport:1,checks,nonzeroWeights:nonzero});
 }
 return{checked,cubeComparisons,tight,panels}
}if(typeof require!=="undefined")console.log(JSON.stringify(controls(),null,2));