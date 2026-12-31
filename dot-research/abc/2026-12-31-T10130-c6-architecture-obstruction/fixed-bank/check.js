const fs=require("fs"),path=require("path"),src=process.argv[2]||__dirname,base=process.argv[3]||path.join(src,"../c6-hj4-n4-full-visible-308"),read=(root,f)=>JSON.parse(fs.readFileSync(path.join(root,f),"utf8"));
const Y=read(base,"coordinates.json").map(v=>v.map(BigInt)),meta=read(base,"generated-meta.json"),C=read(src,"pairs.json"),selected=new Set(meta.lines.map(l=>l.e.join(","))),all=[];
for(let S=1;S<16;S++)for(let w=0;w<256;w++){let ds=[w>>6,(w>>4)&3,(w>>2)&3,w&3];if(ds.some((x,i)=>(S>>i&1)&&x!==0))continue;all.push([0,1,2,3].map(t=>ds.map((x,i)=>(S>>i&1)?t:x).reduce((a,x)=>4*a+x,0)))}
let checks=0;const ck=(x,m)=>{checks++;if(!x)throw Error(m+" "+checks)};ck(all.length===369&&selected.size===308,"line universe");ck(C.length===61&&new Set(C.flatMap(c=>[c.i,c.j])).size===122,"matching distinct");let shared=0,disjoint=0,terms=0;
for(let {i,j,A,B,common,terms:T} of C){
ck(JSON.stringify(A)===JSON.stringify(all[i])&&JSON.stringify(B)===JSON.stringify(all[j]),"line IDs");ck(!selected.has(A.join(","))&&selected.has(B.join(",")),"partitions");
let S=A.filter(x=>B.includes(x));ck(S.length<=1&&JSON.stringify(S)===JSON.stringify(common),"common labels");
let a=0n,b=0n,z=[0n,0n,0n];for(let {pair:[x,y],coefficient:k} of T){let q=BigInt(k);ck(q>0n,"positive");if(S.length){if(y===S[0]&&A.includes(x)&&x!==y)a+=q;else if(x===S[0]&&B.includes(y)&&x!==y)b+=q;else throw Error("invalid shared generator")}else ck(A.includes(x)&&B.includes(y),"disjoint generator");for(let r=0;r<3;r++)z[r]+=q*(Y[x][r]-Y[y][r]);terms++}
ck(z.every(x=>x===0n),"zero vector");if(S.length){ck(a>0n&&b>0n,"both shared cones used");shared++}else disjoint++;
}
ck(shared===5&&disjoint===56&&terms===244,"summary");
console.log(JSON.stringify({universe:369,properLower:308,disjointForbiddenPairs:disjoint,sharedForbiddenPairs:shared,matching:61,properUpper:369-61,terms,checks},null,2));