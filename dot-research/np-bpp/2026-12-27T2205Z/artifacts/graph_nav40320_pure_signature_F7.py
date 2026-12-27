#!/usr/bin/env python3
"""Fixed top24 basis-coordinate contraction search for exact F7 survivor certificate."""
import json,itertools,collections,sys
P=[int(x,16) for x in json.load(open(sys.argv[1]))['pure']]
piv={};B=[];coords={}
for i,v in enumerate(P):
 if not v:continue
 x=v;r=0
 while x:
  k=x.bit_length()-1
  if k in piv:y,z=piv[k];x^=y;r^=z
  else:
   j=len(B);B.append(i);piv[k]=(x,r^(1<<j));r=1<<j;break
 coords[i]=r
assert len(B)==1439 and len(coords)==33408
# Verify coordinate reconstruction from actual basis signatures for every survivor.
# Full dictionary exact rank relation follows from row operations; independently check only selected survivors below.
sup=[0]*len(B)
for v in coords.values():
 while v:
  b=v&-v;sup[b.bit_length()-1]+=1;v^=b
top=sorted(range(len(B)),key=lambda j:(-sup[j],j))[:24]
# Predeclare top24 all triples. Cache actual row bit pattern projected onto top24.
proj={i:sum(((x>>j)&1)<<k for k,j in enumerate(top)) for i,x in coords.items()}
tested=0;found=None
for T in itertools.combinations(range(len(top)),3):
 tested+=1;surv={}
 for i,x in proj.items():
  q=sum(((x>>j)&1)<<k for k,j in enumerate(T))
  if q and q not in surv:surv[q]=i
  if len(surv)==7:break
 if len(surv)==7:
  j=[top[k] for k in T];contracted=[B[i] for i in range(len(B)) if i not in j]
  survivors=[surv[q] for q in range(1,8)]
  assert not set(contracted)&set(survivors)
  for q,i in enumerate(survivors,1):
   x=coords[i];y=0
   while x:
    b=x&-x;y^=P[B[b.bit_length()-1]];x^=b
   assert y==P[i]
   assert sum(((coords[i]>>a)&1)<<k for k,a in enumerate(j))==q
  # Independent exact reduction modulo contraction span (not using coordinate chart).
  cp={}
  def red(x):
   for k in sorted(cp,reverse=True):
    if x>>k&1:x^=cp[k]
   return x
  for i in contracted:
   x=red(P[i]);assert x;cp[x.bit_length()-1]=x
  Q=[red(P[i]) for i in survivors]
  assert len(cp)==1436 and len(set(Q))==7 and 0 not in Q
  assert all(Q[i-1]^Q[j-1]==(Q[(i^j)-1] if i!=j else 0) for i in range(1,8) for j in range(1,8))
  found=dict(kept_basis_coords=j,kept_basis_rows=[B[k] for k in j],contracted_basis_rows=contracted,survivor_rows=survivors,survivor_projected_labels=list(range(1,8)),independent_contraction_verified=True)
  break
r=dict(rank=len(B),ground=len(coords),top24_support=[sup[j] for j in top],triples_tested=tested,found_F7=found is not None,witness=found,scope='actual pure-error signature matroid only')
print(json.dumps(r,sort_keys=True,indent=2))
