// True local two-owner SCC policy response and arbitrary-depth chain counts.
function run(){const out=[];let mass=[0n,1n,0n,0n]; // bit0=a=1, bit1=b=0
for(let h=1;h<=11;h++){let next=[0n,0n,0n,0n];for(let z=0;z<4;z++){const U=z&1,V=z>>1;for(let x=0;x<4;x++){let u=x&1,v=x>>1;let choices=(+(u!==v)+ +(u!==U))*(+(v!==u)+ +(v!==V));next[x]+=mass[z]*BigInt(choices)}}mass=next;const Z=mass.reduce((s,w)=>s+w,0n),bad1=mass[0],bad2=mass[0]+mass[2],left=(5n**BigInt(h)-(-3n)**BigInt(h))/2n;if(Z!==5n**BigInt(h)||bad1!==0n||bad2!==left||mass[3]!==0n)throw Error("transfer");if([2,5,8,11].includes(h))out.push({h,Z:String(Z),R1falseMass:String(bad1),R2falseMass:String(bad2),opposite:true})}
return {out,scope:"actual local signed NAE semantic SCC chain, exact policy mass; no physical exact-five rerun"}}
run()
