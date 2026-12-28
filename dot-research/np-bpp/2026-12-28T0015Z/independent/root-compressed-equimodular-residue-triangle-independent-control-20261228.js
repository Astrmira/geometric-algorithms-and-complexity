// Independent exact finite residue query: triangle grouped directions with index-4 core and order-2 exception.
const V=[[-2,0],[2,-2],[0,-1]],S=[7,7,7];const all=new Set();
for(let a=0;a<=S[0];a++)for(let b=0;b<=S[1];b++)for(let c=0;c<=S[2];c++)all.add([-2*a+2*b,-2*b-c].join(","));
const via=new Set();for(let residue=0;residue<2;residue++)for(let a=0;a<=S[0];a++)for(let b=0;b<=S[1];b++)for(let k=0;k<=Math.floor((S[2]-residue)/2);k++)via.add([-2*a+2*b,-2*b-2*k-residue].join(","));
if(all.size!==via.size||[...all].some(x=>!via.has(x)))throw Error("bad image");
let checked=0;for(let dx=-14;dx<=14;dx++)for(let dy=-21;dy<=0;dy++){let exists=false;const r=((dy%2)+2)%2;for(let b=0;b<=7;b++){const a=b-dx/2,k=(-dy-r)/2-b;if(Number.isInteger(a)&&Number.isInteger(k)&&a>=0&&a<=7&&k>=0&&k<=Math.floor((7-r)/2)){exists=true;break;}}if(exists!==all.has([dx,dy].join(",")))throw Error("query mismatch");checked++;}
const minors=[V[0][0]*V[1][1]-V[0][1]*V[1][0],V[0][0]*V[2][1]-V[0][1]*V[2][0],V[1][0]*V[2][1]-V[1][1]*V[2][0]].map(Math.abs);
console.log(JSON.stringify({V,S,minors,fullIndex:2,coreIndex:4,exceptionOrder:2,rawChoices:8**3,distinctOutputs:all.size,queryChecks:checked,mismatches:0}));
