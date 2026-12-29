const fs=require('fs'), D=JSON.parse(fs.readFileSync(process.argv[2]||'meta.json','utf8'));
const path=require('path'),base=path.dirname(process.argv[2]||'meta.json');
let regular=[];for(let f of D.regularFiles)regular.push(...JSON.parse(fs.readFileSync(path.join(base,f),'utf8')));
function bits(n){n=BigInt(n);if(n<0n)n=-n;return n===0n?0:n.toString(2).length}
let oldBits=Math.max(...D.P.flat().map(bits)),maxDepth=Math.max(...regular.map(x=>x[1].length),...D.hybrid.concat(D.clone,D.reserved).map(x=>x.path.length)),centerBits=Math.max(...D.hybrid.flatMap(x=>x.center.num.concat([x.center.den])).map(bits)),radiusBits=Math.max(bits(D.R),...D.radii.map(x=>bits(x[1]))),coordBoundBits=bits(BigInt(D.R)*(1n<<BigInt(maxDepth))),exponent=4+1024+40*15;
if(Math.max(oldBits,maxDepth+1,centerBits,radiusBits,coordBoundBits)>=128||exponent-2048>=-1)throw Error('bound failed');
console.log(JSON.stringify({oldBits,maxDepth,centerBits,radiusBits,coordBoundBits,maxPrimitiveBits:Math.max(oldBits,maxDepth+1,centerBits,radiusBits,coordBoundBits),degree:16,l1BoundExponent:1024,coordinateBoxExponent:40,gradientBoundExponent:exponent,perturbationExponent:2048,changeBoundExponent:exponent-2048},null,2));
