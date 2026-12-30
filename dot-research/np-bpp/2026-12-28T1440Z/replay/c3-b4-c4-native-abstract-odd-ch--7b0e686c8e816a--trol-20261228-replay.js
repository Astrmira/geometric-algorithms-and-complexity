function replay(){
 const mod=(a,p)=>((a%p)+p)%p;
 function assert(x,m){if(!x)throw Error(m)}
 function pop(x){let r=0;while(x){x&=x-1;r++}return r}
 function coeff(truth,d,p){let n=1<<d,c=Array.from({length:n},(_,m)=>(truth>>>m)&1);for(let i=0;i<d;i++)for(let m=0;m<n;m++)if(m&(1<<i))c[m]=mod(c[m]-c[m^(1<<i)],p);return c}
 function degree(c){let r=0;for(let m=0;m<c.length;m++)if(c[m])r=Math.max(r,pop(m));return r}
 function checkPivot(c,d,p,r){if(!r)return 0;let n=1<<d,S=-1;for(let m=1;m<n;m++)if(pop(m)===r&&c[m]){S=m;break}assert(S>=0,"no nonzero top pivot");
   let tests=0;
   for(let T=0;T<n;T++)if(!(T&S)&&pop(T)===r){let z=2*c[S]*c[T];
     for(let I=(S-1)&S;I;I=(I-1)&S){if(I===S)continue;let J=S^I;
       for(let A=T;;A=(A-1)&T){if(pop(A)===r-pop(I))z+=c[I|A]*c[J|(T^A)];if(!A)break;}
     }
     assert(mod(z,p)===0,`top pivot coeff d=${d} p=${p} r=${r} S=${S} T=${T}`);tests++;
   }
   return tests;
 }
 let boolCases=0,pivotTests=0,hists=[];
 for(const p of [3,5,7])for(let d=1;d<=4;d++){
   let n=1<<d,h=Array(d+1).fill(0);
   for(let t=0;t<(1<<n);t++){let c=coeff(t,d,p),r=degree(c);h[r]++;boolCases++;pivotTests+=checkPivot(c,d,p,r)}
   hists.push({p,d,degreeHistogram:h});
 }
 function digits(x,p,n){let z=[];for(let i=0;i<n;i++){z.push(x%p);x=Math.floor(x/p)}return z}
 function truthFrom(c,d,p){let n=1<<d,t=0;for(let m=0;m<n;m++){let s=0;for(let j=m;;j=(j-1)&m){s+=c[j];if(!j)break}let a=mod(s,p);if(a>1)return -1;if(a)t|=1<<m}return t}
 function inv(a,p){for(let v=1;v<p;v++)if(mod(a*v,p)===1)return v;throw Error("inverse")}
 function catalogue(d,p){
   let n=1<<d,out=new Set,attempts=0;
   let lowerN=p**(d+1);
   function applyLower(top){for(let z=0;z<lowerN;z++){let c=top.slice(),a=digits(z,p,d+1);c[0]=a[0];for(let i=0;i<d;i++)c[1<<i]=a[i+1];attempts++;let t=truthFrom(c,d,p);if(t>=0)out.add(t)}}
   applyLower(Array(n).fill(0));
   for(let i=0;i<d;i++)for(let j=i+1;j<d;j++){
     let rest=Array.from({length:d},(_,k)=>k).filter(k=>k!==i&&k!==j);
     for(let c0=1;c0<p;c0++)for(let z=0;z<p**(2*rest.length);z++){
       let a=digits(z,p,2*rest.length),c=Array(n).fill(0);c[(1<<i)|(1<<j)]=c0;
       for(let k=0;k<rest.length;k++){c[(1<<i)|(1<<rest[k])]=a[k];c[(1<<j)|(1<<rest[k])]=a[k+rest.length]}
       for(let k=0;k<rest.length;k++)for(let l=k+1;l<rest.length;l++)c[(1<<rest[k])|(1<<rest[l])]=mod(-inv(c0,p)*(a[k]*a[l+rest.length]+a[l]*a[k+rest.length]),p);
       applyLower(c);
     }
   }
   let expected=new Set;for(let t=0;t<(1<<n);t++)if(degree(coeff(t,d,p))<=2)expected.add(t);
   assert(expected.size===out.size&&[...expected].every(t=>out.has(t)),"catalogue mismatch");
   return {d,p,attempts,BooleanMaps:out.size};
 }
 let cat=[catalogue(4,3),catalogue(3,5)];
 // A non-Boolean graded control with all cubic top coefficients on six bits in F5.
 let c=Array(64).fill(0);for(let m=0;m<64;m++)if(pop(m)===3)c[m]=1;
 let gradedOnlyChecks=checkPivot(c,6,5,3);assert(gradedOnlyChecks===1,"graded control");
 // F3 MOD3-of-sum Boolean function on six bits, degree two and nontrivial top pivots.
 let mod3=Array(64).fill(0).map((_,m)=>mod(pop(m),3)===0?1:0);
 for(let i=0;i<6;i++)for(let m=0;m<64;m++)if(m&(1<<i))mod3[m]=mod(mod3[m]-mod3[m^(1<<i)],3);
 assert(degree(mod3)===2,"MOD3 degree");let mod3PivotChecks=checkPivot(mod3,6,3,2);
 const n=4,fs=Array.from({length:16},(_,t)=>Array.from({length:n},(_,i)=>(t>>>i)&1));
 function relation(a,b,c){let R=[];for(let t=0;t<8;t++){let ok=true;for(let h=0;h<n;h++)if(a[(t>>0)&1][h]+b[(t>>1)&1][h]+c[(t>>2)&1][h]!==1){ok=false;break}if(ok)R.push(t)}return R}
 let pairs=[],same=[];
 for(let i=0;i<16;i++)for(let j=0;j<16;j++)if(i!==j){let pp=[fs[i],fs[j]];pairs.push(pp);if(pop(i)===pop(j))same.push(pp)}
 let equalMeanTriples=0,equalMeanMax=0;
 for(let a of same)for(let b of same)for(let c of same){let R=relation(a,b,c);equalMeanMax=Math.max(equalMeanMax,R.length);assert(R.length<=2,"equal mean hard");equalMeanTriples++}
 let lines=0;
 for(const p of [3,5,7])for(let a of pairs){let count=0;for(let t=0;t<p;t++)if(a[0].every((v,i)=>mod(v+t*(a[1][i]-v),p)<=1))count++;assert(count===2,"line Boolean count");lines++}
 let gr=new Map;
 for(let a of pairs){let diff=a[1].map((v,i)=>v-a[0][i]),lead=diff.find(v=>v!==0),key=diff.map(v=>v*lead).join(",");if(!gr.has(key))gr.set(key,[]);gr.get(key).push(a)}
 let projectiveTriples=0,projectiveHard=0,bidirectionalTriples=0;
 for(let [key,set] of gr){let v=key.split(",").map(Number),bidirectional=v.includes(-1);
   for(let a of set)for(let b of set)for(let c of set){
     let R=relation(a,b,c);projectiveTriples++;
     if(bidirectional){bidirectionalTriples++;assert(R.length===0,"both signs projective triple");}
     if(R.length===3){projectiveHard++;assert(!bidirectional,"hard signs");for(let h=0;h<n;h++)if(v[h]===0)for(let t=0;t<8;t++)assert(a[(t>>0)&1][h]+b[(t>>1)&1][h]+c[(t>>2)&1][h]===1,"inactive hard row")}
     assert(R.length<=3,"projective relation size");
   }
 }
 return {scope:"fixed abstract binary cubes and finite polynomial/selector calculations, no actual data",boolCases,pivotTests,hists,catalogues:cat,gradedOnlyChecks,mod3PivotChecks,equalMeanPairs:same.length,equalMeanTriples,equalMeanMax,lines,projectiveGroups:gr.size,projectiveTriples,projectiveHard,bidirectionalTriples,status:"all exact checks passed"};
}
console.log(JSON.stringify(replay(),null,2));
