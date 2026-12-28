# Independent replay: decode measured actual physical word and check all rows;
# independently validate every projected table against its pair clauses and mode witness.
import sys,json,hashlib,itertools
raw=open(sys.argv[1],'rb').read()
r=json.load(open(sys.argv[2]));a=json.load(open(sys.argv[3]))
assert hashlib.sha256(raw).hexdigest()==r['raw_sha256']
D=json.loads(raw);N=len(D['rows']);p=bytes.fromhex(r['packed_word_hex'])
assert hashlib.sha256(p).hexdigest()==r['packed_word_sha256']
x=[(p[i//8]>>(i%8))&1 for i in range(N)]
assert hashlib.sha256(bytes(x)).hexdigest()==r['word_sha256']
assert N==58800 and sum(x)==N//3 and all(sum(x[i] for i in row)==1 for row in D['rows'])
y={int(k):v for k,v in r['mode_assignment'].items()};clauses=set()
for t in a['tables']:
 sc=t['scope'];b=int(t['allowed_bitmask_hex'],16);C=t['pair_clauses']
 for z in itertools.product(range(3),repeat=len(sc)):
  k=sum(v*3**i for i,v in enumerate(z));assert bool(b>>k&1)==all(not(z[i]==u and z[j]==v) for i,u,j,v in C)
 z=[y[i] for i in sc];assert b>>sum(v*3**i for i,v in enumerate(z))&1
 clauses.update((sc[i],u,sc[j],v) for i,u,j,v in C)
assert clauses==set(map(tuple,a['all_pair_clauses'])) and len(clauses)==836 and len(y)==280
assert all(not(y[i]==u and y[j]==v) for i,u,j,v in clauses)
print(json.dumps({'rows':N,'W':sum(x),'D':0,'mode_vars':len(y),'tables':len(a['tables']),'clauses':len(clauses),'word_sha256':r['word_sha256']}))
