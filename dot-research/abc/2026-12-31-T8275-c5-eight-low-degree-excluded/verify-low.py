import sys,itertools,json,collections,hashlib
C=itertools.combinations;n=8;V=list(range(n));REPS=json.load(open(sys.argv[1]));U=(1<<n)-1
def mask(x):return sum(1<<i for i in x)
R=[]
for x in REPS:
 N=[0]*n
 for a,b in x['E']:N[a]|=1<<b;N[b]|=1<<a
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
counts=collections.Counter();repcount=[0]*len(R)
# Enumerate each prescribed degree row bitmask. Every unlabeled graph permits
# first s degree2 labels, so no degree permutation case omitted.
def run(s):
 D=[2]*s+[3]*(n-s);N=[0]*n
 def rec(i):
  if i==n:
   assert [x.bit_count()for x in N]==D;counts['deg'+str(s)+'_triangle_free']+=1
   for a,b in C(V,2):
    if not N[a]>>b&1:continue
    if D[a]+D[b]<5:return
    W=U&~(mask((a,b))|N[a]|N[b])
    if W.bit_count()==3:
     ee=sum(bool(N[a]>>b&1)for a,b in C([j for j in V if W>>j&1],2))
     if ee!=2:return
   counts['deg'+str(s)+'_low_surviving']+=1
   M=[k for k,A in enumerate(R)if isom(tuple(N),A)];assert len(M)==1;repcount[M[0]]+=1
   return
  need=D[i]-N[i].bit_count()
  if need<0:return
  for K in C([j for j in V[i+1:]if N[j].bit_count()<D[j]],need):
   B=mask(K)
   # Any triangle whose largest two new endpoints already have an old common
   # neighbor at pivot i would contain edge i-j with j in K and old x.
   if any(N[j]&N[i]for j in K):continue
   if any(N[j]>>k&1 for j,k in C(K,2)):continue
   N[i]|=B
   for j in K:N[j]|=1<<i
   if all(0<=D[j]-N[j].bit_count()<=n-i-2 for j in V[i+1:]):rec(i+1)
   for j in K:N[j]^=1<<i
   N[i]^=B
 rec(0)
for s in [0,2,4]:run(s)
assert sum(repcount)==sum(v for k,v in counts.items()if k.endswith('_low_surviving'))
out=dict(counts=dict(counts),rep_frequencies=repcount)
raw=json.dumps(out,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),flush=True);assert out==json.load(open(sys.argv[2]));print('MATCH',flush=True)
