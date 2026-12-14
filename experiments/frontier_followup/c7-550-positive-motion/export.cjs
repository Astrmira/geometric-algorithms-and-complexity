const fs=require('fs');const s=fs.readFileSync(__dirname+'/site.cjs','utf8').split('\n').filter(l=>!l.startsWith('text({masks,total:')).join('\n');
console.log(eval(s+'\nJSON.stringify({D:String(D),P:Array.from({length:135},(_,i)=>M.get(i).map(String))})'));
