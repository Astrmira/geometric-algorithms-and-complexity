# Exact owner grouping of supported Boolean testers, no chart assumptions. Each U_r vanishes
# on every row-exact world; 1= XOR owner tests => sum U_r≥1, hence physical Q_fail≥1.
import json,sys,hashlib,zlib,struct,collections
raw=open(sys.argv[1],'rb').read();D=json.load(open(sys.argv[2]));R=json.loads(raw)['rows'];b=open(sys.argv[3],'rb').read();assert hashlib.sha256(raw).hexdigest()==D['raw_sha256'] and hashlib.sha256(b).hexdigest()==D['compressed_sha256'];data=zlib.decompress(b);assert hashlib.sha256(data).hexdigest()==D['packed_sha256'];groups=collections.defaultdict(set)
def xor(S,v):
 if v in S:S.remove(v)
 else:S.add(v)
for typ,r,a,b in struct.iter_unpack('<BHHH',data):
 V={v for v in (a,b) if v!=65535};i,j,k=R[r];W=[(),(i,),(j,),(i,j)] if typ==0 else [(v,) for v in R[r]]
 for w in W:xor(groups[r],tuple(sorted(V|set(w))))
S=set();g=[]
for r,h in sorted(groups.items()):
 if not h:continue
 for v in h:xor(S,v)
 g.append({'row':r,'monomials':[list(v) for v in sorted(h)]})
assert S=={()};n=len(R);assert n%3==0 and set(collections.Counter(i for c in R for i in c).values())=={3}
out={'raw_sha256':D['raw_sha256'],'N':n,'nonzero_actual_owner_tests':len(g),'grouped_polynomial_terms':sum(len(a['monomials']) for a in g),'allword_XOR_constant':1,'max_degree':max(len(v) for a in g for v in a['monomials']),'Qfail_lower':1,'integer_Qfail_lower':2,'legal_D_lower':2,'group_count_before_zero_drops':len(groups)}
open(sys.argv[4],'w').write(json.dumps(out,indent=2)+'\n');print(out)
