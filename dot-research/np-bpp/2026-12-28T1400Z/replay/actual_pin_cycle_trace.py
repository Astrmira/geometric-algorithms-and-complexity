import json,struct,sys,collections,hashlib
raw=open(sys.argv[1],'rb').read();R=json.loads(raw)['rows'];N=len(R)
aliases=json.load(open(sys.argv[2]))['read'];bb=open(sys.argv[3],'rb').read();k,w=struct.unpack_from('<II',bb);B=8*w;D=[int.from_bytes(bb[8+i*B:8+(i+1)*B],'little') for i in range(k)]
a=[D[i] if i>=0 else 0 for i,b in aliases];s=[b for i,b in aliases]
cert=json.load(open(sys.argv[4]));initial=cert['records'][0]['rank_before'];rank=initial;P={};trace=[]
def reduce(v,b=0):
 for j,(u,e) in sorted(P.items(),reverse=True):
  if v>>j&1:v^=u;b^=e
 return v,b
def profile():
 labels=set(a)-{0};dsu={v:v for v in labels}
 def f(x):
  while dsu[x]!=x:dsu[x]=dsu[dsu[x]];x=dsu[x]
  return x
 for row in R:
  q=[a[i] for i in row]
  if all(q):dsu[f(q[1])]=f(q[0]);dsu[f(q[2])]=f(q[0])
 c=collections.Counter(f(v) for v in labels);size=len(labels);r=size-rank;beta=2*r-size+len(c)
 return {'d':rank,'s':size,'relation_rank':r,'c':len(c),'cycle_excess':beta,'component_size_hist':dict(collections.Counter(c.values()))}
trace.append(profile())
for stage,rec in enumerate(cert['records']):
 for atom in rec['certificate_atoms']:
  if len(atom['U'])!=1:continue
  h,e=reduce(int(atom['U'][0],16),1-atom['phase'])
  if not h:assert e==0;continue
  assert h in set(a),'non-actual pin in rank2 bank'
  previous=trace[-1];P[h.bit_length()-1]=(h,e);j=h.bit_length()-1
  # Existing a has already been reduced by previous pins, so single quotient is sufficient.
  for i,v in enumerate(a):
   if v>>j&1:a[i]^=h;s[i]^=e
  rank-=1;new=profile();assert new['cycle_excess']<=previous['cycle_excess']
  trace.append(dict(new,stage=stage,pin=hex(h),drop=previous['cycle_excess']-new['cycle_excess']))
 assert rank==rec['rank_after']
 assert all(a[i]^a[j]^a[k]==0 and s[i]^s[j]^s[k]==1 for i,j,k in R)
 print('stage',stage,'d',rank,'b',trace[-1]['cycle_excess'],flush=True)
out={'scope':'actual rank2 sequential unary pins are current actual labels, complete ternary relation span follows from full raw and actual-pin quotient theorem; intrinsic cycle excess trace','raw_sha256':hashlib.sha256(raw).hexdigest(),'initial':trace[0],'final':trace[-1],'independent_pins':len(P),'strict_decrease_count':sum(v.get('drop',0)>0 for v in trace),'largest_drop':max(v.get('drop',0) for v in trace),'trace':trace}
open(sys.argv[5],'w').write(json.dumps(out,indent=2)+'\n')
print({k:v for k,v in out.items() if k!='trace'},flush=True)
