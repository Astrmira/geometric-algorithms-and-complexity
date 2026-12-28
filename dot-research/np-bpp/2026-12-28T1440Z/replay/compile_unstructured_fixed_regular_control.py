# Existing positive exact-one compiler reused on fixed independently generated unpadded regular source.
# Pure logical control (low-size girth only); raw solver receives no source IDs or labels.
import json,sys,random,collections,hashlib
src=open(sys.argv[1]).read().split('cases=[];checks=0')[0];exec(src,globals())
d=json.load(open(sys.argv[2]));q=int(sys.argv[3]);F=d['formulas'][q];orig=[[(abs(l)-1,int(l>0)) for l in c] for c in F['clauses']];C=compile(168,orig);N=C['N'];assert N==58800
r=random.Random(307013+q);p=r.sample(range(N),N);rows=[tuple(p[i] for i in row) for row in C['raw']];r.shuffle(rows)
s=json.dumps({'N':N,'rows':rows},separators=(',',':'));open(sys.argv[4],'w').write(s)
print({'seed':F['seed'],'N':N,'raw_sha256':hashlib.sha256(s.encode()).hexdigest(),'source_labels_not_in_raw':True})
