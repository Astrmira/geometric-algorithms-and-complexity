// Exact local witness multiplicity in actual triangle-chain NAE4/NAE4/NAE3 owner charts.
function run(){let local=[];function F(L,a,b,R){let s=0;for(let c=0;c<2;c++){const wa=+(a!==b)+ +(a!==c)+ +(a!==L),wb=+(b!==a)+ +(b!==c)+ +(b!==R),wc=+(c!==a)+ +(c!==b);s+=wa*wb*wc}return s}
for(let L=0;L<2;L++)for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let R=0;R<2;R++){const l=+(L!==a),r=+(R!==b),expected=a===b?2*(1+l)*(1+r):4+3*l+3*r+2*l*r,v=F(L,a,b,R);if(v!==expected)throw Error("local transfer");local.push({L,a,b,R,v})}
const results=[];for(let t of [1,2,4,8]){let mass=[0n,0n,0n,0n];for(let a=0;a<2;a++)mass[1*2+a]=1n;for(let i=0;i<t;i++){const next=[0n,0n,0n,0n];for(let L=0;L<2;L++)for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let R=0;R<2;R++)next[2*b+R]+=mass[2*L+a]*BigInt(F(L,a,b,R));mass=next}let Z=mass[0]+mass[2];results.push({t,Z:String(Z),lastPairMass:mass.map(String)})}
return {localCases:local.length,local,results,scope:"semantic owner witness weights, no physical compiler replay"};
}
run()
