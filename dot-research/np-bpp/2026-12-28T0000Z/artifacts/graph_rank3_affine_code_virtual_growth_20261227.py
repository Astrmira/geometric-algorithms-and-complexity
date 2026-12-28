#!/usr/bin/env python3
"""Fixed q=4,8,16 abstract parity-chart virtual generation; no physical stock."""
import itertools,json,sys
from collections import Counter
from pathlib import Path

def mask(pred,q):return sum(1<<m for m in range(q) if pred(m))
def vector(mask,q):return [int(bool(mask>>m&1)) for m in range(q)]
def affine_subspace(S,q):
 if S==0:return False
 pts=[i for i in range(q) if S>>i&1]
 if len(pts)&(len(pts)-1):return False
 a=pts[0];D={x^a for x in pts}
 return all((u^v) in D for u in D for v in D)

def check_triple(f,g,h,q):
 pats={((f>>i)&1,(g>>i)&1,(h>>i)&1) for i in range(q)}
 assert pats=={(0,0,0),(1,1,0),(1,0,1),(0,1,1)}
 # all actual codeword profiles are admitted in old projected lattice and
 # generate parity tetrahedron lattice, so this is full whole-flat menu.
 return True

def fwht(a):
 a=list(a);n=len(a);j=1
 while j<n:
  for i in range(0,n,2*j):
   for k in range(j):
    u,v=a[i+k],a[i+k+j];a[i+k]=u+v;a[i+k+j]=u-v
  j*=2
 return a

def exact_boolean_points(q):
 valid=[]
 for x in range(1<<(q-1)):
  # original coordinate x_i by ell=1,...,q-1; integer barycentric iff
  # Walsh inverse of signs (1,-1) is integral.
  z=fwht([1]+[1-2*((x>>(j-1))&1) for j in range(1,q)])
  if all(t%q==0 for t in z):
   zz=[t//q for t in z]
   assert sum(zz)==1 and sum(t*t for t in zz)==1
   valid.append(x)
 expected={sum((((ell&m).bit_count()%2)<<(ell-1)) for ell in range(1,q)) for m in range(q)}
 assert set(valid)==expected
 return len(valid)

def run(q):
 r=q.bit_length()-1
 assert q==1<<r and q in (4,8,16)
 universe=(1<<q)-1
 known={0,universe}
 for ell in range(1,q):
  f=mask(lambda m:(ell&m).bit_count()%2,q)
  known.add(f);known.add(universe^f)
 assert len(known)==2*q
 initial=len(known)
 subsets={s:[] for s in range(r+1)}
 for f in range(1,1<<q):
  if affine_subspace(f,q):subsets[r-(f.bit_count().bit_length()-1)].append(f)
 assert all(f in known for f in subsets[0]+subsets[1])
 steps_aff=0
 stage_aff=[len(known)]
 for s in range(2,r+1):
  prev=subsets[s-1]
  for target in subsets[s]:
   if target in known:continue
   supers=[f for f in prev if (f&target)==target]
   assert len(supers)>=2
   f,g=supers[:2];h=f^g
   assert f&g==target and h in prev and f in known and g in known and h in known
   check_triple(f,g,h,q)
   new=mask(lambda m:(((f>>m)&1)+((g>>m)&1)-((h>>m)&1))//2,q)
   assert new==target and all((((f>>m)&1)+((g>>m)&1)-((h>>m)&1)) in (0,2) for m in range(q))
   known.add(new);known.add(universe^new);steps_aff+=1
  assert all(f in known for f in subsets[s]);stage_aff.append(len(known))
 assert all((1<<i) in known for i in range(q))
 assert all(((1<<i)|(1<<j)) in known for i in range(q) for j in range(i+1,q))
 steps_union=0;stage_union=[]
 for size in range(3,q):
  for ids in itertools.combinations(range(q),size):
   target=sum(1<<i for i in ids)
   if target in known:continue
   a=1<<ids[0];b=1<<ids[1];c=target^a^b
   f=a|b;g=a|c;h=b|c
   assert f in known and g in known and h in known
   check_triple(f,g,h,q)
   new=mask(lambda m:(((f>>m)&1)+((g>>m)&1)+((h>>m)&1))//2,q)
   assert new==target and all((((f>>m)&1)+((g>>m)&1)+((h>>m)&1)) in (0,2) for m in range(q))
   known.add(new);known.add(universe^new);steps_union+=1
  stage_union.append([size,len(known)])
 assert len(known)==1<<q
 valid=exact_boolean_points(q)
 return {'q':q,'dimension':q-1,'original_readouts_incl_complements_constants':initial,'final_readouts':len(known),'true_boolean_points':valid,'affine_subspace_counts_codim_order':[len(subsets[s]) for s in range(r+1)],'affine_generation_steps':steps_aff,'union_generation_steps':steps_union,'bank_after_affine_stages':stage_aff,'bank_after_union_sizes':stage_union}

def main():
 result=[run(q) for q in (4,8,16)]
 print(json.dumps(result,indent=2))
 if len(sys.argv)>1:Path(sys.argv[1]).write_text(json.dumps(result,separators=(',',':')))
if __name__=='__main__':main()
