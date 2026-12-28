
let fr=[[0,1,2],[0,3,4],[0,5,6],[1,3,7],[4,5,8],[7,8,9]];
let mn=[Infinity,Infinity], witness=[null,null], counts=[0,0];
for(let u=0;u<1024;u++){
 let bits=Array.from({length:10},(_,i)=>(u>>i)&1),v=fr.map(r=>r.reduce((s,i)=>s+bits[i],0));
 if(v.every(n=>n%2===1)){let f=bits[0],d=v.filter(n=>n===3).length;counts[f]++;if(d<mn[f]){mn[f]=d;witness[f]=bits;}}
}
let cm=[];
for(let x=0;x<2;x++)for(let t=0;t<2;t++){let best=Infinity,bestw=null;
 for(let a=0;a<2;a++)for(let f=0;f<2;f++)for(let g=0;g<2;g++){let r=x+a+f,s=t+a+g;if(r%2!==1||s%2!==1)continue;let d=(r===3?1:0)+(s===3?1:0)+mn[f]+mn[g];if(d<best){best=d;bestw=[a,f,g];}}
 cm.push({x,t,min:best,w:bestw});
}
let tab=[];
for(let s=0;s<8;s++){let x=[s&1,(s>>1)&1,(s>>2)&1],best=Infinity,w=null;
 for(let t=0;t<8;t++){let v=[t&1,(t>>1)&1,(t>>2)&1],cnt=v.reduce((a,b)=>a+b,0);if(cnt%2!==1)continue;let d=(cnt===3?1:0)+x.reduce((a,b,j)=>a+cm[2*b+v[j]].min,0);if(d<best){best=d;w=v;}}
 tab.push({x,min:best,t:w});
}
if(mn[0]!==0||mn[1]!==1||cm.some(r=>r.min!==Math.abs(r.x-r.t))||tab.some(r=>r.min!==(r.x.reduce((a,b)=>a+b,0)===1?0:1)))throw Error("table mismatch");
text({forceOddCounts:counts,forceMinQ3:mn,forceWitness:witness,copyTable:cm,centralTable:tab});
