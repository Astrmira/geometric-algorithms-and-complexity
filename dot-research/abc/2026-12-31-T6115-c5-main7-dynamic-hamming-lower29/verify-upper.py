# Independent test of the sharp 29-flip abstract necessary relaxation witness.
# Does not claim a realizable physical configuration.
import itertools,json
from pathlib import Path
from core import build,det,dot,mask,lab
D=Path(__file__).resolve().parent;R=build();W=json.loads((D/'upper-relaxation29.json').read_text());Q=W['targets'];flip=set(W['D']);assert len(flip)==29
P=R['P'];Y=[[*p,1,dot(p,p)]for p in P]+[[0,0,0,0,1]];J5=R['J5'];sg={I:(1 if det([Y[i]for i in I])>0 else -1)*(-1 if k in flip else 1)for k,I in enumerate(J5)}
def os(I):return sg[tuple(sorted(I))]*(-1)**sum(a>b for a,b in itertools.combinations(I,2))
ngp=0
for B in itertools.combinations(range(17),3):
 for a,b,c,d in itertools.combinations([j for j in range(17)if j not in B],4):
  g=[os((*B,a,b))*os((*B,c,d)),-os((*B,a,c))*os((*B,b,d)),os((*B,a,d))*os((*B,b,c))]
  assert len(set(g))==2;ngp+=1
Tbad=set();nc=0
for J in R['J6']:
 c=[(-1)**i*sg[J[:i]+J[i+1:]]for i in range(6)];assert min(sum(x>0 for x in c),sum(x<0 for x in c))>=2;nc+=1
 for dr in (-1,1):
  p={j for j,x in zip(J,c)if dr*x>0};n={j for j,x in zip(J,c)if dr*x<0}
  if 16 in p or len(p)>3:continue
  for U in itertools.combinations(sorted(set(range(16))-p-n),3-len(p)):Tbad.add(mask(p|set(U)))
T={mask(I)for I in itertools.combinations(range(16),3)}-Tbad;assert set(Q)<=T
# Independent whole abstract four-contact catalogue from the flipped signs.
C=set()
for I in itertools.combinations(range(17),4):
 pos={j for j in range(17)if j not in I and os((*I,j))>0};neg=set(range(17))-set(I)-pos
 for J in (pos,neg):
  if 16 in J:continue
  K=[i for i in I if i<16]
  for r in range(len(K)+1):
   for K0 in itertools.combinations(K,r):C.add(mask(J|set(K0)))
assert len(C)==2517 and {m for m in C if m.bit_count()==3}==T
H=[mask(I)for I in itertools.combinations(range(16),5)if all(mask(J)not in T for J in itertools.combinations(I,3))]
assert len(T)==202 and len(H)==43 and not(set(H)&set(R['H']))
print(json.dumps(dict(changed_minors=len(flip),GP_checked=ngp,inscribed_circuit_sign_partition_checks=nc,abstract_ordinary_masks=len(C),abstract_triples=len(T),abstract_safe_fives=len(H),new_triples=len(T-R['T']),lost_old_triples=len(R['T']-T),all_seven_old_holes_covered=True,targets=[lab(t)for t in Q],new_safe_fives=[lab(f)for f in H],flipped_minors=[list(J5[i])for i in sorted(flip)],realization_not_established=True),indent=2,sort_keys=True))
