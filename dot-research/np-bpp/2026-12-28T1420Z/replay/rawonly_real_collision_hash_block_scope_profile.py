import json,sys,collections,hashlib,math,itertools,struct,random,subprocess,array,os
raw=open(sys.argv[1],'rb').read();R=json.loads(raw)['rows'];N=len(R);B={}
for r in R:
 v=sum(1<<i for i in r)
 while v:
  j=v.bit_length()-1
  if j in B:v^=B[j]
  else:B[j]=v;break
A=[];d=0
for i in range(N):
 if i not in B:A.append(1<<d);d+=1;continue
 v=B[i]^(1<<i);q=0
 while v:
  b=v&-v;q^=A[b.bit_length()-1];v^=b
 A.append(q)
assert d+len(B)==N and all(A[i]^A[j]^A[k]==0 for i,j,k in R)
mu=collections.Counter(A);mu.pop(0,None);S=sorted(mu)
# Exact linear Xor hash, random-looking fixed seed; retry only if actual hash collision, verify every candidate.
for retry in range(8):
 rng=random.Random(20261228+retry);tags=[rng.getrandbits(64) for _ in range(d)];hs=[]
 for v in S:
  q=0;w=v
  while w:b=w&-w;q^=tags[b.bit_length()-1];w^=b
  hs.append(q)
 if len(set(hs))==len(hs):break
else:raise RuntimeError('hash injectivity not acquired')
stem=sys.argv[2].removesuffix('.json');open(stem+'.hash.bin','wb').write(struct.pack('<I',len(hs))+struct.pack('<'+'Q'*len(hs),*hs))
subprocess.run(['./actual_normal_triples_hash_scan',stem+'.hash.bin',stem+'.triples.bin'],check=True)
Q=collections.Counter();cnt=0;false=0
for i,j,k in struct.iter_unpack('<III',open(stem+'.triples.bin','rb').read()):
 a,b,c=S[i],S[j],S[k]
 if a^b!=c:false+=1;continue
 Q[a]+=min(mu[b],mu[c]);Q[b]+=min(mu[a],mu[c]);Q[c]+=min(mu[a],mu[b]);cnt+=1
print('N',N,'d',d,'s',len(S),'verified complete ternary',cnt,'false candidates',false,'thresholds',collections.Counter(Q.values()),flush=True)
def profile(t):
 H=sorted(h for h,n in Q.items() if n>=t);b={};basis=[];parent=[]
 def find(i):
  while parent[i]!=i:parent[i]=parent[parent[i]];i=parent[i]
  return i
 def red(v):
  q=0
  while v:
   j=v.bit_length()-1
   if j in b:u,m=b[j];v^=u;q^=m
   else:break
  return v,q
 def add(v,merge):
  w,m=red(v)
  if w:
   j=len(basis);basis.append(v);parent.append(j);b[w.bit_length()-1]=(w,m^(1<<j));return True
  if merge:
   ids=[]
   while m:
    bit=m&-m;ids.append(bit.bit_length()-1);m^=bit
   if ids:
    j=find(ids[0])
    for i in ids[1:]:parent[find(i)]=j
  return False
 for v in H:add(v,True)
 rank0=len(basis);ncomp=len(set(find(i) for i in range(rank0)))
 for v in sorted(S,key=lambda v:(-mu[v],v)):add(v,False)
 assert len(basis)==d
 C=collections.Counter(find(i) for i in range(d));maps={0:()}
 for v in S:
  w,m=red(v);assert not w
  z=set()
  while m:
   q=m&-m;m^=q;z.add(find(q.bit_length()-1))
  maps[v]=tuple(sorted(z))
 ownerhist=collections.Counter();normalhist=collections.Counter()
 for r in R:ownerhist[len(set(j for i in r for j in maps[A[i]]))]+=1
 for v in S:normalhist[len(maps[v])]+=1
 return {'threshold':t,'high_directions':len(H),'rank_high':rank0,'high_components':ncomp,'block_rank_hist':dict(collections.Counter(C.values())),'max_block_rank':max(C.values()),'normal_scope_hist':dict(normalhist),'owner_scope_hist':dict(ownerhist),'paid_over3':sum(n for j,n in ownerhist.items() if j>3)}
rec=[]
for t in sorted(set(Q.values()),reverse=True):
 p=profile(t);print(p,flush=True);rec.append(p)
out={'scope':'actual complete ternary relation hash-filter scan, every candidate full normal XOR verified; linear hash injective on labels means no missing real triple. Weighted collisions restricted to existing real normals, not virtual. Fixed thresholds all nonzero real collision masses, complement singleton extension and owner scope census, no solver or universal.','raw_sha256':hashlib.sha256(raw).hexdigest(),'N':N,'d':d,'s':len(S),'verified_complete_ternary':cnt,'false_candidates':false,'records':rec}
open(sys.argv[2],'w').write(json.dumps(out,indent=2)+'\n')
