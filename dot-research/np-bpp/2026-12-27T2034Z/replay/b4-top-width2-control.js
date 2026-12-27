// Independent semantic TOP width2 local options and cyclic product ranks.
function run(){const out=[];for(let r of [2,3,4,6]){const m=2*r;
function rank(v){let a=v.slice(),k=0;for(let j=0;j<m;j++){let p=k;while(p<a.length&&!((a[p]>>j)&1))p++;if(p===a.length)continue;[a[k],a[p]]=[a[p],a[k]];for(let q=k+1;q<a.length;q++)if((a[q]>>j)&1)a[q]^=a[k];k++}return k}
let locals=[];for(let i=0;i<r;i++){let w=1<<i,e=1<<(r+i),f=1<<(r+(i+1)%r),p=[];for(let a=0;a<4;a++){let l=w^((a&1)?e:0)^((a&2)?f:0),u=e^((a&1)?f:0)^((a&2)?w^e:0);if(rank([l,u])!==2)throw Error("rank");p.push([l,u])}const set=p.map(([l,u])=>new Set([l,u,l^u]));if([...set[0]].some(x=>set.every(s=>s.has(x))))throw Error("common anchor");if(rank(p.flat())!==3)throw Error("not top");locals.push(p)}
let full=0,target=0,hist=Array(m+1).fill(0);for(let a=0;a<4**r;a++){let J=[];for(let i=0;i<r;i++)J.push(...locals[i][(a>>(2*i))&3]);const rk=rank(J);hist[rk]++;if(rk===m)full++;let need=((1<<r)-1)<<r;if(rank([...J,need])===rk)target++}
if(full<1)throw Error("no full");out.push({r,total:4**r,full,target,hist})}return {out,scope:"semantic TOP option matrix family, not raw D4 backfill"}
}
run()
