const P=[["-92349048","-40075774","-88976038"],["91149048","39475774","90976038"],["75000100000000","399142","56250150124135"],["74999900000000","400858","56249851875865"],["-149997013100000","-20000190233","224991149630398"],["-149997213100000","-20000209767","224991539136446"],["100000080921353","-59469121","100000072866668"],["99999920278647","59669121","99999931533332"],["62500048999255","64951818997030","81249951035087"],["62499949000745","64951992202970","81250049286339"],["175015926008305","-129891396597745","475023388426018"],["175015825991695","-129891223402255","475022798885252"],["49999988772302","86602441755107","99999908927709"],["50000011627698","86602640444893","100000095971834"],["12500049400180","21650722702436","6250052160431"],["12499949399820","21650549497564","6249950410262"],["124981186508305","216513762992665","624985171703030"],["124981286491695","216513936207335","624985961210577"]].map(p=>p.map(BigInt));
function replay(){
 const n=P.length,assert=(x,m)=>{if(!x)throw Error(m)},pop=x=>{let c=0;for(;x;x&=x-1)c++;return c},ori=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 function catalogue(P){let n=P.length,T=new Map(),tests=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let a=P[i],b=P[j],c=P[k],D=ori(a,b,c);assert(D!==0n,'GP projection');let M=0;for(let v=0;v<n;v++)if(v!==i&&v!==j&&v!==k){let q=P[v],z=D*q[2]-ori(q,b,c)*a[2]-ori(a,q,c)*b[2]-ori(a,b,q)*c[2];assert(z!==0n,'GP lift');tests++;if((z<0n)===(D>0n))M|=1<<v;}
 for(let s=0;s<8;s++){let X=M|((s&1)?1<<i:0)|((s&2)?1<<j:0)|((s&4)?1<<k:0);T.set(X,{triple:[i,j,k],inside:M,signs:s})}}return{T,tests}}
 const {T,tests}=catalogue(P),full=[...T.keys()];
 function check(S,k){let C=Array(n).fill(0);for(let M of full){let x=M&S;if(pop(x)>k)continue;for(let y=x;y;y&=y-1)C[31-Math.clz32(y&-y)]|=x;}
 let miss=0;for(let i=0;i<n;i++)if(S&(1<<i))miss+=pop(S&~C[i]&~(1<<i));return miss/2}
 let banks=[];
 for(let m of [13,14,15,16,17,18]){let best=1e9,stock=null,count=0,hist={};function go(i,h,S){if(!h){count++;let x=check(S,4);hist[x]=(hist[x]||0)+1;if(x<best){best=x;stock=S}return}if(n-i<h)return;go(i+1,h-1,S|1<<i);go(i+1,h,S)}go(0,m,0);banks.push({m,best,stock,count,hist})}
 assert(banks[0].best===0&&banks[1].best===2&&banks[2].best===6,'best expected');
 // Fresh complete direct 13-point catalogue; recover one actual strict cap per pair.
 let S=banks[0].stock,labels=Array.from({length:n},(_,i)=>i).filter(i=>S&(1<<i)),Q=labels.map(i=>P[i]),C=catalogue(Q),witnesses=[];
 for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++){let match=[...C.T].find(([m])=>pop(m)<=4&&(m&(1<<i))&&(m&(1<<j)));assert(match,'direct actual 13-stock pair witness');let [m,t]=match;witnesses.push({pair:[i,j],mask:m,...t})}
 let masks3=[...C.T.keys()].filter(m=>pop(m)<=3),bad3=0;for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++)if(!masks3.some(m=>(m&(1<<i))&&(m&(1<<j))))bad3++;
 assert(bad3>0,'maximum exactly four');
 return {stock:P.map(p=>p.map(String)),originalCatalog:full.length,tests,banks,direct13:{labels,points:Q.map(p=>p.map(String)),catalog:C.T.size,tests:C.tests,bad3,witnesses}};
}
if(typeof module!=='undefined'&&typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(replay(),null,2));