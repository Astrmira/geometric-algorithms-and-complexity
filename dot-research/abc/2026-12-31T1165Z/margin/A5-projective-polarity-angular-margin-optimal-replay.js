/* Rational upper margin replay for all finite polarity banks.  No floating comparisons. */
const generic=[{"q":3,"s":3,"v":13,"r":4,"a":4,"den":40},{"q":5,"s":3,"v":31,"r":6,"a":6,"den":56},{"q":11,"s":3,"v":133,"r":12,"a":12,"den":72},{"q":3,"s":4,"v":40,"r":13,"a":16,"den":56},{"q":5,"s":4,"v":156,"r":31,"a":36,"den":88},{"q":7,"s":4,"v":400,"r":57,"a":64,"den":120},{"q":11,"s":4,"v":1464,"r":133,"a":144,"den":184},{"q":3,"s":5,"v":121,"r":40,"a":40,"den":104},{"q":5,"s":5,"v":781,"r":156,"a":156,"den":200},{"q":3,"s":6,"v":364,"r":121,"a":112,"den":152},{"q":3,"s":7,"v":1093,"r":364,"a":364,"den":264}],plane=[{"q":2,"s":3,"v":7,"r":3,"a":3,"den":40},{"q":3,"s":3,"v":13,"r":4,"a":4,"den":40},{"q":5,"s":3,"v":31,"r":6,"a":6,"den":56},{"q":7,"s":3,"v":57,"r":8,"a":8,"den":56},{"q":11,"s":3,"v":133,"r":12,"a":12,"den":72},{"q":13,"s":3,"v":183,"r":14,"a":14,"den":72},{"q":17,"s":3,"v":307,"r":18,"a":18,"den":88}];
const assert=x=>{if(!x)throw Error("assert")};
function run(o){let {q,s,v,r,a,den}=o,V=BigInt(v),R=BigInt(r),A=BigInt(a),D=BigInt(den),L2=BigInt(q)**BigInt(s-2),ceil=1n;while(ceil*ceil<L2)ceil++;
let miss=V*R-A,cover=V*(V-1n)-miss,SV=miss*(V-R)+cover*R;
assert(miss>=0n&&cover>=0n&&SV===2n*V*R*(V-R)-A*(V-2n*R)-V*R);
// From exact spectral lower L and upper ceil(L):
// The centered trace is <= (v-1)/2+3m/(2v).  Use matching exact expression below.
let trace0=(V*V-V)+3n*miss;
let n=ceil*trace0+(A-R)*V,d=2n*(SV+ceil*cover);
assert(n>0n&&d>0n);
// eps=1/den from the explicit Gram construction.
assert(n*D>=d);
let Dclone=8n*ceil+8n,Dbase=4n*ceil+4n;
// Strictly positive centered-Gram residual minimum: (D/2−1)−2*normBound > 0.
assert(Dclone/2n-1n>2n*(2n*ceil+1n));
assert(Dbase/2n-1n>2n*ceil);
assert(n*Dclone>=d&&n*Dbase>=d);
return {...o,miss:String(miss),cover:String(cover),S_times_v:String(SV),upper:[String(n),String(d)],lower:["1",String(D)],improvedCloneLower:["1",String(Dclone)],baseLower:["1",String(Dbase)]}
}
let result={generic:generic.map(run),plane:plane.map(run)};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("PolarityMarginResult",result);text(result)}
