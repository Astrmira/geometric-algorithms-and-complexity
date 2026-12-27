#!/usr/bin/env python3
"""All local proper 4-state singleton cycle colorings; exact finite affine-envelope classification."""
import collections,itertools,json
def rank(vs):
 b={}
 for x in vs:
  while x:
   p=x.bit_length()-1
   if p not in b:b[p]=x;break
   x^=b[p]
 return len(b)
def matchable(d):
 a=[(d>>i)&1 for i in range(6)]
 return sum(a)%2==0 and all(not(a[i-1] and not a[i] and a[(i+1)%6]) for i in range(6))
def direct(d):
 need=63^d
 for mask in range(64):
  got=0
  for i in range(6):
   if mask>>i&1:
    part=(1<<i)|(1<<((i+1)%6))
    if got&part:break
    got|=part
  else:
   if got==need:return True
 return False
assert all(matchable(d)==direct(d) for d in range(64))
K={d for d in range(64) if direct(d)}
Pall=set()
for a in itertools.product(range(4),repeat=6):
 if any(a[i]==a[i-1] for i in range(6)):continue
 P=frozenset(sum((s not in [a[i],a[i-1]])<<i for i in range(6)) for s in range(4))
 assert P<=K;Pall.add(P)
def maxext(P):
 root=min(P);K0={x^root for x in K};U0=frozenset(x^root for x in P)
 assert len(U0)==2**rank(U0)
 seen=set();stack=[U0];ans=[]
 while stack:
  U=stack.pop()
  if U in seen:continue
  seen.add(U);ext=set()
  for d in K0-U:
   V=U|frozenset(x^d for x in U)
   if V<=K0:ext.add(V)
  if ext:stack.extend(ext)
  else:ans.append(frozenset(x^root for x in U))
 return sorted([sorted(x) for x in ans])
hist=collections.Counter();rec=[]
for P in sorted(Pall,key=lambda x:sorted(x)):
 a=maxext(P);dims=tuple(sorted(len(x).bit_length()-1 for x in a));hist[str((len(P),len(a),dims))]+=1
 rec.append([sorted(P),a])
# All affine valid spaces, enumerated from all actual singleton roots by closure.
all_aff=set()
for root in K:
 K0={x^root for x in K};stack=[frozenset({0})];seen=set()
 while stack:
  U=stack.pop()
  if U in seen:continue
  seen.add(U);all_aff.add(frozenset(x^root for x in U))
  for d in K0-U:
   V=U|frozenset(x^d for x in U)
   if V<=K0:stack.append(V)
affhist=collections.Counter(len(a).bit_length()-1 for a in all_aff)
print(json.dumps({"valid_port_masks":sorted(K),"baseline_planes":len(Pall),"maximal_extension_histogram":dict(hist),
 "all_valid_affine_dim_histogram":dict(affhist),"dimension3_spaces":sorted([sorted(X) for X in all_aff if len(X)==8]),
 "baseline_to_all_maximal_extensions":rec},sort_keys=True,indent=2))
