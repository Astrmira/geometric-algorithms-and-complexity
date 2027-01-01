import itertools
T=list(itertools.combinations(range(6),3));idx={t:i for i,t in enumerate(T)}
Q=[tuple(idx[z] for z in itertools.combinations(t,3)) for t in itertools.combinations(range(6),4)]
allowed={1,3,7,8,12,14};U=[idx[1,k,5] for k in range(2,5)]
count=0;sig=set()
for m in range(1<<20):
 for a,b,c,d in Q:
  if (((m>>a)&1)*8+((m>>b)&1)*4+((m>>c)&1)*2+((m>>d)&1)) not in allowed:break
 else:
  count+=1;s=tuple((m>>i)&1 for i in U);assert len(set(s))==2;sig.add(s)
assert count==20
print(count,sorted(sig))