import json,sys,collections,hashlib
raw=open(sys.argv[1],'rb').read();R=json.loads(raw)['rows'];N=len(R);T=[[] for _ in R]
for j,r in enumerate(R):
 for i in r:T[i].append(j)
P={}
for r in T:
 v=sum(1<<i for i in r)
 while v:
  j=v.bit_length()-1
  if j in P:v^=P[j]
  else:P[j]=v;break
A=[];d=0
for i in range(N):
 if i not in P:A.append(1<<d);d+=1;continue
 v=P[i]^(1<<i);q=0
 while v:
  bit=v&-v;q^=A[bit.bit_length()-1];v^=bit
 A.append(q)
assert d+len(P)==N and all(A[i]^A[j]^A[k]==0 for i,j,k in T)
G=collections.defaultdict(list)
for i,v in enumerate(A):G[v].append(i)
o={'raw_sha256':hashlib.sha256(raw).hexdigest(),'left_nullity':d,'signature_classes':len(G),'zero_signature_rows':len(G[0]),'pairs_same_nonzero_sig':sum(len(v)*(len(v)-1)//2 for k,v in G.items() if k),'class_size_hist':dict(collections.Counter(map(len,G.values()))),'groups':[[hex(k),v] for k,v in G.items()]}
open(sys.argv[2],'w').write(json.dumps(o,indent=2)+'\n');print({k:v for k,v in o.items() if k!='groups'},flush=True)
