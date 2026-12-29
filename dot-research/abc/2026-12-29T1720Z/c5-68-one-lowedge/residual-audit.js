function independent(){
 const pc = Array.from({length:256},(_,x)=>{let c=0;for(;x;x&=x-1)c++;return c});
 let edges=[];for(let a=0;a<8;a++)for(let b=a+1;b<8;b++)edges.push([a,b]);
 const elabel=Array.from({length:8},()=>Array(8).fill(-1));edges.forEach(([a,b],i)=>{elabel[a][b]=elabel[b][a]=i});
 const dcache=new Map();let dd=new Uint8Array(8),adj=new Uint8Array(8);
 const key=d=>d.reduce((k,v,i)=>k+v*2**(4*i),0);
 function buildD(from,remaining,mask){if(!remaining){let k=key(dd),arr=dcache.get(k);if(!arr){arr=[];dcache.set(k,arr)}arr.push(mask);return}
 for(let i=from;i<=28-remaining;i++){let [a,b]=edges[i];dd[a]++;dd[b]++;buildD(i+1,remaining-1,mask|(1<<i));dd[a]--;dd[b]--;}}
 buildD(0,6,0);
 const first=7,seconds=[56,25,11,7],stats=seconds.map((_,typ)=>({typ,Jtotal:0,matchD:0,capPass:0,lowPairPass:0,fullPairPass:0})),surv=[];
 const jDeg=new Uint8Array(8),jAdj=new Uint8Array(8),jEdges=[];
 function combos(start,left){if(left){for(let i=start;i<=28-left;i++){let [a,b]=edges[i];jDeg[a]++;jDeg[b]++;jAdj[a]|=1<<b;jAdj[b]|=1<<a;jEdges.push(i);combos(i+1,left-1);jEdges.pop();jAdj[a]^=1<<b;jAdj[b]^=1<<a;jDeg[a]--;jDeg[b]--;}return}
 for(let typ=2;typ<3;typ++){let S=seconds[typ],rd=Array.from({length:8},(_,i)=>jDeg[i]+1-((first>>i)&1)-((S>>i)&1));if(rd.some(v=>v<0||v>6))continue;let Ds=dcache.get(key(rd));if(!Ds)continue;let st=stats[typ];st.Jtotal++;st.matchD+=Ds.length;
 for(let D of Ds){let ok=true;
 // Direct independently coded pair-completion count from omitted-edge incidence inclusion-exclusion.
 for(let ji of jEdges){let [a,b]=edges[ji],ab=(1<<a)|(1<<b),inside= (D>>ji)&1,c=0;
 for(let k=0;k<8;k++)if(k!==a&&k!==b){let s=ab|(1<<k);let nn=6-rd[a]-rd[b]-rd[k]+inside+((D>>elabel[a][k])&1)+((D>>elabel[b][k])&1)+( !(first&s) ? 1:0)+( !(S&s) ?1:0);
 if(nn>=2&&++c>3){ok=false;break}}
 if(!ok)break} if(!ok)continue;st.capPass++;
 let R=[first,S];for(let i=0;i<28;i++)if(D&(1<<i)){let [a,b]=edges[i];R.push((1<<a)|(1<<b));}
 function checkLocal(M,A,low){let q=0,e=0;for(let a=0;a<A.length;a++)if(M&(1<<a)){q++;let cnt=low ? pc[A[a]&M] : 0;if(!low){for(let b=0;b<A.length;b++)if((A[a]&M)&(1<<b))cnt++;}if(cnt>1)return false;e+=cnt}return q<=5&&(q!==5||e===2);}
 for(let i=0;i<8&&ok;i++)for(let j=i+1;j<8;j++)if(!checkLocal(255^(R[i]|R[j]),jAdj,true)){ok=false;break}if(!ok)continue;st.lowPairPass++;
 let A=Array(16).fill(0);A[0]|=2;A[1]|=1;for(let i=0;i<8;i++)for(let j=0;j<8;j++)if(!(R[i]&(1<<j))){A[i]|=1<<(8+j);A[8+j]|=1<<i}for(let i=0;i<8;i++)A[8+i]|=jAdj[i]<<8;
 let failures=[]; for(let i=0;i<16;i++)for(let j=i+1;j<16;j++)if(!checkLocal(A[i]&A[j],A,false))failures.push([i,j]); surv.push({typ,R,A,failures}); if(failures.length){ok=false;continue;}st.fullPairPass++;surv.push({typ,R,A});
 }
 }
 }
 combos(0,5);
 return {stats,dcache:dcache.size,surv};
}
const r=independent(); if(r.surv.length!==24||!r.surv.every(x=>x.R.slice(2).every(y=>!(y&12))&&x.failures.some(([a,b])=>a===10&&b===11)))throw new Error('bad certificate'); console.log(JSON.stringify(r,null,2));
