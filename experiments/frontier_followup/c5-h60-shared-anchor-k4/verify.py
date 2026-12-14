from itertools import combinations,permutations,product
from collections import Counter
P=list(combinations(range(6),2))
count=Counter();types=Counter()
for mask in range(1<<15):
 H=[0]*6
 for k,(a,b) in enumerate(P):
  if mask>>k&1:H[a]|=1<<b;H[b]|=1<<a
 if any(any((H[x]&H[a]&H[b]).bit_count()>1 for x in range(6)if (H[a]&H[b])>>x&1) for a,b in P):continue
 e=mask.bit_count();count[e]+=1
 if e!=11:continue
 G=[63^((1<<x)|H[x])for x in range(6)]
 un=set(range(6));K=[]
 while un:
  S={un.pop()};work=list(S)
  while work:
   u=work.pop()
   v={v for v in un if G[u]>>v&1};un-=v;S|=v;work+=list(v)
  K.append(tuple(sorted(G[x].bit_count()for x in S)))
 types[tuple(sorted(K))]+=1
assert max(count)==11
assert types=={((0,),(0,),(2,2,2,2)):45,((1,1,2),(1,1,2)):90}
print('six-site H cap',max(count),'at cap',sorted(types.items()))
L=(3,5,9,6,10,12);A=[];C=[];r=0
for s in product(range(4),repeat=6):
 if sum(s)!=6:continue
 good=True
 for p in permutations(range(4)):
  t=[0]*6
  for j,l in enumerate(L):t[L.index(sum(1<<p[x]for x in range(4)if l>>x&1))]=s[j]
  if tuple(t)<s:good=False;break
 if not good:continue
 r+=1
 u=[l for l,c in zip(L,s)if c];m=15
 for l in u:m&=l
 key=''.join(map(str,s))
 if m:A.append(key)
 if len(u)==2 and u[0]^u[1]==15 and sorted(s)==[0,0,0,0,3,3]:C.append(key)
assert (r,A,C)==(23,['000033','001023','002022'],['003300'])
print('canonical six-double rosters',r,'shared',A,'complementary triples',C)
for internal in ((1,1,1),(1,1,0)):
 legal=[]
 for j in range(3):
  for z in product(range(3),repeat=3):
   if sum(z)!=4 or z[j]>1:continue
   if z[j]+sum(w for w,k in zip(internal,z)if k==2)>1:continue
   legal.append((j,z))
 if internal[-1]:assert not legal
 else:
  assert len(legal)==4
  for j,z in legal:
   assert j in (0,1) and z[2]==2
   assert sum((int(j==i)+z[i]==2)for i in (0,1))==1
 print('four-double local selections at internal status',internal,legal)
