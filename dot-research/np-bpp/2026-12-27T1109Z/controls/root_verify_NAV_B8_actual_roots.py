"""Check all actual root flips against regenerated source rows, no target."""
import json,sys,collections
a=json.load(open(sys.argv[1]));p=json.load(open(sys.argv[2]));r=json.load(open(sys.argv[3]));Q=a['Q'];n=a['n'];rows=[[] for _ in range(a['m'])]
for v in range(n):
 i,x=divmod(v,Q);z=(((v+1)^0x9e3779b9)*0x85ebca6b)&0xffffffff;z^=z>>16;z=(z*0xc2b2ae35)&0xffffffff;z^=z>>13;p0=z%5;q=(z>>16)%4
 if q>=p0:q+=1
 for j in range(5):rows[j*Q+((x+a['shifts'][5*i+j])%Q)].append((v,int(j==p0 or j==q)))
w=p['word'];bad={i for i,row in enumerate(rows) if not any(w[v]==b for v,b in row)};assert len(bad)==8
for t in r['roots']:
 S=set(t['vars']);y=[b^int(i in S) for i,b in enumerate(w)];cnt=[sum(y[v]==b for v,b in row) for row in rows];fails={i for i,k in enumerate(cnt) if not k}
 assert sorted(fails)==t['fails'] and sorted(bad-fails)==t['gain'] and sorted(fails-bad)==t['loss'] and len(fails)==t['U'] and [cnt.count(i) for i in range(4)]==t['hist']
best=r['best'];y=[b^int(i in set(best['flips'])) for i,b in enumerate(w)];assert y==best['word']
print(json.dumps(dict(n=n,m=len(rows),before=len(bad),verified_roots=len(r['roots']),original_row_checks=len(rows)*len(r['roots']),best=best['U'],all_actual_losses_empty=all(not x['loss'] for x in r['roots']))))
