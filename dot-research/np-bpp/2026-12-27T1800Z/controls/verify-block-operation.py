"""Independent exhaustive finite algebra check of mixed-block operation synthesis control."""
import itertools,json
A=list(itertools.product((0,1),repeat=2))
phase=[t for t in itertools.product(A,repeat=3) if sum(x[1] for x in t)%2==0]
order=[t for t in itertools.product(A,repeat=2) if t[0][0]<=t[1][0]]
def f(a,b):return max(a[0],b[0]),a[1]
def m(a,b,c):return max(a[0],b[0],c[0]),a[1]^b[1]^c[1]
def firsttop(a,b):return a if a[0]>=b[0] else b
counts=[]
for rel in [phase,order]:
 R=set(rel)
 for a,b in itertools.product(rel,repeat=2):
  assert tuple(f(x,y) for x,y in zip(a,b)) in R
 for a,b,c in itertools.product(rel,repeat=3):
  assert tuple(m(x,y,z) for x,y,z in zip(a,b,c)) in R
 counts.append(dict(relation_size=len(rel),pairs=len(rel)**2,triples=len(rel)**3))
for a,b in itertools.product(A,repeat=2):
 if a[0]==b[0]:
  assert f(a,b)==a and m(a,a,b)==b and m(a,b,b)==a
for a in A:assert f(a,a)==a and m(a,a,a)==a
bad=next((a,b) for a,b in itertools.product(phase,repeat=2) if tuple(firsttop(x,y) for x,y in zip(a,b)) not in set(phase))
print(json.dumps(dict(relations=counts,common_operations_verified=True,canonical_first_top_fails=[bad[0],bad[1],tuple(firsttop(x,y) for x,y in zip(*bad))])))
