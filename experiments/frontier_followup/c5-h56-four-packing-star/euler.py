from itertools import combinations
from collections import Counter
def bits(m):
 while m:
  yield (m&-m).bit_length()-1;m&=m-1
def conn(m):
 if not m:return True
 f=m&-m;seen=0
 while f:
  v=f&-f;seen|=v; f=(f|G[v.bit_length()-1])&m&~seen
 return seen==m
def cyc(m):return conn(m) and all((G[i]&m).bit_count()==2 for i in bits(m))
def edges(m):return {(1<<i)|(1<<j) for i,j in combinations(bits(m),2) if G[i]>>j&1}
def facets(m):
 x=m;F=[]
 while x:
  if x.bit_count()>=3 and cyc(x) and conn(m^x):F.append(x)
  x=(x-1)&m
 if len(F)!=2+len(edges(m))-m.bit_count():return []
 if Counter(e for f in F for e in edges(f))!=Counter({e:2 for e in edges(m)}):return []
 return F
def compatible(a,b):
 s=a&b
 if s.bit_count()<2:return True
 if s.bit_count()==2:return conn(s)
 return s in faces[a] and s in faces[b]
import sys
reps=open(sys.argv[1]).read().splitlines()
cells=open(sys.argv[2]).read().splitlines()
assert len(reps)==len(cells)==11
for idx,(l,w) in enumerate(zip(reps,cells)):
 H=list(map(int,l.split()[1:]));G=[65535^(1<<i)^h for i,h in enumerate(H)]
 faces={m:f for m in map(int,w.split()) if (f:=facets(m))}
 assert len(edges(65535))==64
 candidates=sorted(faces,key=int.bit_count,reverse=True)
 N=Counter(f for a in faces for f in faces[a])
 targets=set(edges(65535))
 for i,j in combinations(range(16),2):
  if H[i]>>j&1:
   W=H[i]&H[j];q=sum(1<<k for k in range(16) if k not in (i,j) and (H[k]&W).bit_count()>=2)
   for k in [i,j]:targets.add((1<<k)|q)
 masks=[sum(1<<i for i,m in enumerate(candidates) if t&m==t) for t in sorted(targets)]
 fr=[sum(1<<i for i,m in enumerate(candidates) if f in faces[m]) for f in N]
 conflicts=[sum(1<<j for j,b in enumerate(candidates) if not compatible(a,b)) for a in candidates]
 nt=Counter()
 allmask=(1<<len(candidates))-1
 def dfs(yes,avail,needs):
  nt[0]+=1
  if sum((v & (yes|avail))!=0 for v in fr)-yes.bit_count()<49:return
  if sum(bool(v&yes) for v in fr)-(yes|avail).bit_count()>49:return
  domains=[]
  for w in needs:
   if w&yes:continue
   d=w&avail
   if not d:return
   domains.append(d)
  if not domains:
   if not avail:
    raise AssertionError(('surviving full-cell set',idx,[candidates[i] for i in bits(yes)]))
   small=avail&-avail
   dfs(yes,avail^small,[])
  else:small=min(domains,key=int.bit_count)
  for i in bits(small):
   avail^=1<<i
   active=yes|(1<<i)
   rem=avail&~conflicts[i]
   for f in fr:
    if f>>i&1 and (active&f).bit_count()==2:rem&=~f
   dfs(active,rem,domains)

 dfs(0,allmask,masks)
 print('chart',idx,'candidates',len(candidates),'nodes',nt[0],'leaves 0',flush=True)
