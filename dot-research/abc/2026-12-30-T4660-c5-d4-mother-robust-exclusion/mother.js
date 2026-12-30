function d4MotherStock(seed,D,amp=97){
 let base=[[0,0,0]];for(let i=0;i<3;i++)for(let s of [-3,3]){let p=[0,0,0];p[i]=s;base.push(p);}for(let r of [1,3])for(let a of [-r,r])for(let b of [-r,r])for(let c of [-r,r])base.push([a,b,c]);
 let z=seed,rr=(a,b)=>{z=(Math.imul(z,1664525)+1013904223)>>>0;return a+Math.floor(z/4294967296*(b-a+1));};let P=base.map(p=>p.map(x=>BigInt(x)*BigInt(D)+BigInt(rr(-amp,amp))));return {P,base,seed,D,amp};
}
