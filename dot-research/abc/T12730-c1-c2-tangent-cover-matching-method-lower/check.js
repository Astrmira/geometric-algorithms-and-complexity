// Native integer check of the dyadic rational robust-layer stock, no floating point.
function isqrt(a){if(a<0n)throw Error("negative");if(a<2n)return a;let x=1n<<BigInt(Math.ceil(a.toString(2).length/2));for(;;){let y=(x+a/x)>>1n;if(y>=x)return x;x=y;}}
let assertions=0, cases=[], points=0;
function ok(x){assertions++;if(!x)throw Error("assertion "+assertions);}
for(let d=2;d<=4;d++) for(let j=7;j<=10;j++){
let h=1n<<BigInt(j), gDen=h*h, D=16n*gDen, step=D/h;
let Tnum=BigInt(d)*(gDen-2n), Tden=gDen+2n, lim=Number(h/BigInt(40*d));
let sumcnt=0,minLast=D*2n,maxLast=0n,maxDef=0n;
function gen(lev, sum){
 if(lev===d-1){
  let radNum=D*D*Tnum-sum*Tden;
  ok(radNum>0n);
  let last=isqrt(radNum/Tden);
  ok(last*last*Tden<=radNum && (last+1n)*(last+1n)*Tden>radNum);
  ok(last*2n>=D && last*2n<=3n*D);
  let full=sum+last*last, dD=BigInt(d)*D*D, num=dD-full, den=dD+full;
  ok(num>0n && den>0n);
  ok(num*gDen>=2n*den);
  ok(num*gDen<=3n*den);
  let gap=(radNum-last*last*Tden);
  ok(gap>=0n && gap<(2n*last+1n)*Tden);
  ok(num*gDen<=BigInt(5*d)*D*D);
  if(last<minLast)minLast=last;if(last>maxLast)maxLast=last;
  if(num>maxDef)maxDef=num;
  sumcnt++;return;
 }
 for(let z=-lim;z<=lim;z++){let x=D+BigInt(z)*step;ok(x*2n>=D && x*2n<=3n*D);gen(lev+1,sum+x*x);}
}
gen(0,0n);
ok(sumcnt===(2*lim+1)**(d-1));
points+=sumcnt;
cases.push({d,j,denominator:D.toString(),step:step.toString(),gridWidth:2*lim+1,points:sumcnt,minLast:minLast.toString(),maxLast:maxLast.toString(),maxDef:maxDef.toString()});
}
console.log(JSON.stringify({cases:cases.length,points,assertions,detail:cases},null,2));
