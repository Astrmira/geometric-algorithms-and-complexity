"""Independent exact integer orientation control for explicitly replicated topology stocks."""
from pathlib import Path
from fractions import Fraction as F
from itertools import combinations,product
from math import lcm
import json
P=Path(__file__).resolve().parent
S=json.loads((P/'stock.json').read_text());old=[tuple(map(F,x))for x in S['old']];W=[[tuple(map(F,x))for x in L]for L in S['witnesses']]
A=[old+Y for Y in W];Q=json.loads((P/'results.json').read_text());e=tuple(Q['replication_safe_direction']);f=(-e[1],e[0])
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def mul(a,t):return tuple(t*x for x in a)
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def sgn(x):return (x>0)-(x<0)
def code(X):
 return bytes(sgn((X[j][0]-X[i][0])*(X[k][1]-X[i][1])-(X[j][1]-X[i][1])*(X[k][0]-X[i][0]))+1 for i,j,k in combinations(range(len(X)),3))
R=[]
for n in (2,3):
 M=2
 while True:
  C=[add(mul(e,j),mul(f,F(j*j,M)))for j in range(n)]
  if all(sgn(cross(sub(T[j],T[i]),sub(C[q],C[p])))==sgn(cross(sub(T[j],T[i]),e))!=0
      for T in A for i,j in combinations(range(30),2)for p,q in combinations(range(n),2)):break
  M*=2
 # Sufficient explicit small scale: first make every copy much smaller than
 # center spacing; then test all actual combinations. For these fixed stocks
 # the following rational choices are independently checked.
 D=10**35
 comb=list(product((0,1),repeat=n));X=[]
 for mask in comb:
  X.append([add(C[j],mul(q,F(1,D)))for j,v in enumerate(mask)for q in A[v]])
 d=lcm(*(c.denominator for T in X for p in T for c in p));X=[[tuple(int(c*d)for c in p)for p in T]for T in X]
 Z=code(X[0]);assert 1 not in Z
 for T in X[1:]:assert code(T)==Z
 R.append({'copies':n,'fixed_old':27*n,'new':3*n,'witnesses':2**n,'distinct_witnesses':len(set(tuple(T)for T in X)),'triples_per_state':len(Z),'center_modulus':M,'scale_denominator':D,'coordinate_common_denominator':d})
print(json.dumps(R,indent=2))
if(P/'replication-results.json').exists():assert json.loads((P/'replication-results.json').read_text())==R
else:(P/'replication-results.json').write_text(json.dumps(R,indent=2)+'\n')
print('MATCH exact 2 and 3 copy stocks')
