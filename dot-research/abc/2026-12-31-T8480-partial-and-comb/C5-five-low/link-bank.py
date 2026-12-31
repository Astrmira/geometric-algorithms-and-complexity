import itertools,collections,json,time
C=itertools.combinations
def bank(n):
 V=range(n);P=list(C(V,2));T=list(C(V,3));m=len(P);idx={e:i for i,e in enumerate(P)};tt=[(x,sum(1<<idx[e]for e in C(x,2)))for x in T]
 def connected(S,N):
  if not S:return True
  q=S&-S;seen=q
  while q:
   i=q.bit_length()-1;q^=1<<i;t=N[i]&S&~seen;seen|=t;q|=t
  return seen==S
 out=[];counts=collections.Counter()
 # Enumerate missing edges (smaller subset), exact labeled at min degree.
 for zz in C(range(m),m-(3*n-6)):
  z=sum(1<<i for i in zz);e=((1<<m)-1)^z;N=[0]*n
  for i,(a,b)in enumerate(P):
   if e>>i&1:N[a]|=1<<b;N[b]|=1<<a
  if min(a.bit_count()for a in N)<3 or not connected((1<<n)-1,N):continue
  counts['min3_connected']+=1;Fs=[];ec=collections.Counter()
  for t,tm in tt:
   if tm&e!=tm:continue
   S=((1<<n)-1)^sum(1<<i for i in t)
   if connected(S,N):Fs.append(t);ec.update(C(t,2))
  if len(Fs)!=2*n-4 or any(ec[a]!=2 for i,a in enumerate(P)if e>>i&1):continue
  ok=True
  for a in V:
   X=N[a];A=[0]*n
   for t in Fs:
    if a in t:
     b,c=[x for x in t if x!=a];A[b]|=1<<c;A[c]|=1<<b
   if any(A[i].bit_count()!=2 for i in V if X>>i&1)or not connected(X,A):ok=False;break
  if not ok:continue
  counts['sphere']+=1;f=tuple(sum(1<<i for i in t)for t in Fs);out.append((e,f))
 print('BANK',n,dict(counts),len(out),flush=True)
 return out
R={n:bank(n)for n in [5,6,7]}
print('RAW',json.dumps(R,separators=(',',':')),flush=True)
