import sys,itertools,json,collections,hashlib
C=itertools.combinations;n=7;V=list(range(n));REPS=json.load(open(sys.argv[1]));U=(1<<n)-1
def mask(x):return sum(1<<i for i in x)
R=[]
for x in REPS:
 N=[0]*n
 for a,b in x['E']:N[a]|=1<<b;N[b]|=1<<a
 assert x['isolated']==[i for i in V if not N[i]]and len(x['isolated'])<=1
 R.append(tuple(N))
def isom(A,B):
 da=[x.bit_count()for x in A];db=[x.bit_count()for x in B]
 if sorted(da)!=sorted(db):return False
 def rec(M,used):
  if len(M)==n:return True
  choices=[]
  for a in V:
   if a in M:continue
   Q=[b for b in V if not used>>b&1 and da[a]==db[b]and all(bool(A[a]>>x&1)==bool(B[b]>>y&1)for x,y in M.items())]
   if not Q:return False
   choices.append((len(Q),a,Q))
  _,a,Q=min(choices)
  for b in Q:
   M[a]=b
   if rec(M,used|(1<<b)):return True
   del M[a]
  return False
 return rec({},0)
for A,B in C(R,2):assert not isom(A,B)
counts=collections.Counter();repcount=[0]*len(R);N=[0]*n
def rec(i):
 if i==n:
  counts['bounded_degree_triangle_free']+=1
  if any(max((N[v]&mask(S)).bit_count()for v in S)<=1 for S in C(V,5)):return
  counts['low5_not_immediate_safe']+=1
  for a,b in C(V,2):
   if not N[a]>>b&1:continue
   W=U&~(mask((a,b))|N[a]|N[b])
   if W.bit_count()>3:return
   if W.bit_count()==3 and sum(bool(N[a]>>b&1)for a,b in C([j for j in V if W>>j&1],2))!=2:return
  counts['low_surviving']+=1
  M=[k for k,A in enumerate(R)if isom(tuple(N),A)];assert len(M)==1;repcount[M[0]]+=1
  return
 V0=[j for j in V[i+1:]if N[j].bit_count()<3]
 for r in range(min(3-N[i].bit_count(),len(V0))+1):
  for K in C(V0,r):
   B=mask(K)
   if any(N[j]&N[i]for j in K):continue
   if any(N[j]>>k&1 for j,k in C(K,2)):continue
   N[i]|=B
   for j in K:N[j]|=1<<i
   rec(i+1)
   for j in K:N[j]^=1<<i
   N[i]^=B
rec(0)
assert sum(repcount)==counts['low_surviving']
out=dict(counts=dict(counts),rep_frequencies=repcount)
raw=json.dumps(out,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),flush=True);assert out==json.load(open(sys.argv[2]));print('MATCH',flush=True)
