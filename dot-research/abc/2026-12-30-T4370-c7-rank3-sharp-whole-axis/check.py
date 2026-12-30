import json,sys,itertools
from fractions import Fraction as F
from pathlib import Path
import sympy as s
D=json.loads(sys.argv[1]) if len(sys.argv)>1 else {'banks':[b for n in (13,30) for b in json.loads(Path(__file__).with_name(f'data{n}.json').read_text())['banks']]}
x=s.symbols('x')
for B in D['banks']:
 n=B['n'];C=[list(map(F,q)) for q in B['coeff']];T=list(map(F,B['times']));w=B['sample_word']
 assert len(C)==n and len(w)==len(T)==5*n-8 and all(a<b for a,b in zip(T,T[1:])) and all(q[2]==5*q[0] for q in C)
 assert s.Matrix([[s.Rational(v-u) for v,u in zip(q,C[0])] for q in C[1:]]).rank()==3
 def ev(q,t):return sum(c*t**k for k,c in enumerate(q))
 gap=min(ev(C[ord(c)-65],t)-ev(q,t) for c,t in zip(w,T) for j,q in enumerate(C) if j!=ord(c)-65)
 assert gap>0 and gap==F(B['sample_gap'])
 roots=[];Q=[s.Poly(sum(s.Rational(v)*x**k for k,v in enumerate(q)),x,domain=s.QQ) for q in C]
 for i,j in itertools.combinations(range(n),2):
  q=Q[i]-Q[j]
  for (a,b),m in q.intervals(eps=s.Rational(1,10**85)):
   assert m==1;roots.append((a,b,i,j))
 roots.sort();assert all(a[1]<b[0] for a,b in zip(roots,roots[1:]))
 tt=[roots[0][0]-1]+[(a[1]+b[0])/2 for a,b in zip(roots,roots[1:])]+[roots[-1][1]+1];W=[];wins=[]
 for t in tt:
  v=[q.eval(t) for q in Q];i=max(range(n),key=v.__getitem__);assert all(v[i]>u for j,u in enumerate(v) if j!=i);wins.append(i)
  if not W or W[-1]!=i:W.append(i)
 for z,a,b in zip(roots,wins,wins[1:]):
  if a!=b:assert {a,b}=={z[2],z[3]}
 word=''.join(chr(65+i) for i in W);assert word==B['word']==w
 E={tuple(sorted((a,b))) for a,b in zip(W,W[1:])};assert len(E)==3*n-7
 print(json.dumps(dict(n=n,affine_rank=3,literal_length=len(W),roots=len(roots),cells=len(tt),strict_comparisons=len(T)*(n-1),edges=len(E),sample_gap_sign=1)))
