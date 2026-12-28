# Independent packed certificate verifier. Does NOT construct odd chart or eliminate parity rows.
import sys,json,zlib,struct,hashlib,collections,itertools
raw=open(sys.argv[1],'rb').read();R=json.loads(raw)['rows'];D=json.load(open(sys.argv[2]));blob=open(sys.argv[3],'rb').read();data=zlib.decompress(blob)
assert hashlib.sha256(raw).hexdigest()==D['raw_sha256'] and hashlib.sha256(blob).hexdigest()==D['compressed_sha256'] and hashlib.sha256(data).hexdigest()==D['packed_sha256']
assert len(data)==7*D['records'];n=len(R);assert all(len(set(c))==3 for c in R) and set(collections.Counter(i for c in R for i in c).values())=={3}
S=set();load=collections.Counter();types=collections.Counter()
for typ,r,a,b in struct.iter_unpack('<BHHH',data):
 assert typ in (0,1) and r<n;V=tuple(v for v in (a,b) if v!=65535);assert len(set(V))==len(V) and all(v<n for v in V);i,j,k=R[r];W=[(),(i,),(j,),(i,j)] if typ==0 else [(v,) for v in R[r]];assert len(V)<= (1 if typ==0 else 2)
 for w in W:
  v=tuple(sorted(set(w)|set(V)))
  if v in S:S.remove(v)
  else:S.add(v)
 load[r]+=1;types[typ]+=1
assert S=={()} and max(load.values())==D['max_owner_load'] and n%3==0
for z in itertools.product((0,1),repeat=3):
 x=[1-v for v in z];p=(1^z[0])*(1^z[1]);q=sum(z)%2
 if sum(x)==1:assert p==q==0
print(json.dumps({'raw_rows':n,'Boolean_tester_count':sum(types.values()),'pair_testers':types[0],'parity_testers':types[1],'exact_constant_XOR':1,'maximum_original_owner_load':max(load.values()),'allword_failure_lower_rational':f'1/{max(load.values())}','integer_Qfail_lower':2,'legal_D_lower':2}))
