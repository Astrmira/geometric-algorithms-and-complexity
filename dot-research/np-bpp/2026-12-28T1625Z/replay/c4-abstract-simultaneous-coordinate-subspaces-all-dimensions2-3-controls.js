function run(d){
 const n=1<<d, full=(1<<n)-1;
 const pop=x=>{let c=0;while(x){x&=x-1;c++}return c};
 function span(V){let S=1;for(const v of V){let Q=S;for(let x=0;x<n;x++)if(S>>x&1)Q|=1<<(x^v);S=Q}return S}
 const subs=[];for(let S=1;S<=full;S+=2){let ok=true;for(let x=0;x<n;x++)if(S>>x&1)for(let y=0;y<n;y++)if((S>>y&1)&&!(S>>(x^y)&1))ok=false;if(ok)subs.push(S)}
 const idx=new Map(subs.map((S,i)=>[S,i])),bases=[];
 function en(B,j){if(B.length===d){if(span(B)===full)bases.push(B);return}for(let x=j;x<n;x++)en(B.concat(x),x+1)}en([],1);
 function allowed(B){let A=0;for(let M=0;M<n;M++)A|=1<<idx.get(span(B.filter((_,j)=>M>>j&1)));return A}
 const ref=new Uint8Array(1<<subs.length);for(const B of bases){let A=allowed(B);for(let F=A;;F=(F-1)&A){ref[F]=1;if(!F)break}}
 function extend(B,F,T){
 const profiles=new Map(),coord=Array(n);
 for(let a=0;a<n;a++){let v=0;for(let j=0;j<d;j++)if(a>>j&1)v^=B[j];coord[v]=a}
 for(let j=0;j<d;j++){let P=0;for(let i=0;i<subs.length;i++)if((F>>i&1)&&(subs[i]>>B[j]&1))P|=1<<i;profiles.set(P,(profiles.get(P)||0)|(1<<j))}
 let rankSum=0,newB=[];
 for(const [P,W]of profiles){let U=0;for(const[Q,Z]of profiles)if((Q&P)===P)U|=Z;let projected=[],lifts=[],S=1;
 for(let x=0;x<n;x++){if(!(T>>x&1))continue;let a=coord[x];if(a&~U)continue;let p=a&W;if(!(S>>p&1)){projected.push(p);lifts.push(x);S=span(projected)}}
 rankSum+=projected.length;newB.push(...lifts);
 for(let j=0;j<d;j++)if((W>>j&1)&&!(S>>(1<<j)&1)){projected.push(1<<j);S=span(projected);newB.push(B[j])}}
 const dimT=Math.log2(pop(T));if(rankSum>dimT)throw Error("upper bound");if(rankSum!==dimT)return false;
 if(newB.length!==d||span(newB)!==full)throw Error("basis");
 for(let i=0;i<subs.length;i++)if((F>>i&1)&&span(newB.filter(v=>subs[i]>>v&1))!==subs[i])throw Error("old subspace");
 if(span(newB.filter(v=>T>>v&1))!==T)throw Error("new subspace");return true}
 let trials=0,accepted=0,rejected=0;for(const B of bases){let A=allowed(B);for(let F=A;;F=(F-1)&A){for(let i=0;i<subs.length;i++){if(F>>i&1)continue;let v=extend(B,F,subs[i]);if(v!==!!ref[F|(1<<i)])throw Error("disagree");trials++;if(v)accepted++;else rejected++}if(!F)break}}
 const positive=ref.reduce((a,b)=>a+b,0);return{dimension:d,subspaces:subs.length,bases:bases.length,families:ref.length,positive,negative:ref.length-positive,trials,accepted,rejected}}
console.log(JSON.stringify([run(2),run(3)],null,2));