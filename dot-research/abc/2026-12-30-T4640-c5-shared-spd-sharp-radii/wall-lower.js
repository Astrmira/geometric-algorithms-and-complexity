function metricWallLower(bank){
 let targets=bank.targets.map(t=>{let best=null,idx=null;for(let [i,sign]of t.rows)if(sign===-1){let r=bank.circuits[i].R.map(BigInt),w=r[0]+r[1]+r[2],n=3n*dot(r,r)-w*w;assert(w>0n&&n>0n,'finite trace-normalized wall distance');let z=Q(3n*w*w,n);if(!best||cmp(z,best)>0){best=z;idx=i;}}assert(best,'seed target absent');return {m:t.m,d2:best.map(String),circuit:bank.circuits[idx].m};});
 let holes=bank.H.map(H=>{let i=H.slice().sort((a,b)=>cmp(Q(...targets[a].d2),Q(...targets[b].d2)))[0];return targets[i];}),j=holes.slice().sort((a,b)=>cmp(Q(...b.d2),Q(...a.d2)))[0];
 return {targets,holes,bound:j.d2};
}