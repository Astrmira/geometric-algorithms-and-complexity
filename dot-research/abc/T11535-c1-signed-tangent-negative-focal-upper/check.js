"use strict";
let assertions=0,allowed=0,negativeFocal=0,positiveFocal=0,tubes=0;
const assert=p=>{++assertions;if(!p)throw Error("failed")};
for(let D=1n;D<=6n;D++)for(let a=-20n;a<=20n;a++)for(let b=a;b<=20n;b++){
// a/D,b/D are sorted radius-scaled curvatures.
const badPlus=(D-a>=0n&&D-b>=0n)&&(D-a===0n||D-b===0n);
const badMinus=(D+a>=0n&&D+b>=0n)&&(D+a===0n||D+b===0n);
assert(badPlus===(b===D));assert(badMinus===(a===-D));
const safe=(b!==D&&a!==-D);
assert(safe===(!badPlus&&!badMinus));
if(safe)allowed++;
if((a===D&&b>D)||(b===-D&&a<-D)){assert(safe);negativeFocal++}
if(b===D||a===-D){assert(!safe);positiveFocal++}
}
for(let D=1n;D<=12n;D++)for(let A=-50n;A<=50n;A++)if(A!==D){
// r*kSpine.V=A/D, g=(D-A)/D, r*kOther=-A/(D-A)
let den=D-A,num=-A;if(den<0n){den=-den;num=-num}
assert((num<den)===(A<D));assert((num>den)===(A>D));
assert((num===den)===false);
tubes++;
}
process.stdout.write(JSON.stringify({assertions,allowed,negativeFocal,positiveFocal,tubes})+"\n");
