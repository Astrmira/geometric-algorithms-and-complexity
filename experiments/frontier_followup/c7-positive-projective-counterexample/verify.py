from pathlib import Path
from fractions import Fraction as F
from hashlib import sha256
import sys,json
D=json.load(open(sys.argv[1]));P=[tuple(map(int,p))for p in D['P']];den0=int(D['D'])
R=json.load(open(sys.argv[2]));text=Path(sys.argv[3]).read_bytes()
assert sha256(text).hexdigest()==R['reference_fast_sha256']
U={tuple(r['targets'])for r in json.loads(text.decode().splitlines()[-1])['negative']}
T=(53,80,107);assert T in U and len(U)==71 and len(P)==135
w=json.load(open('WITNESS.json'));B=tuple(map(F,w['b']));C=tuple(map(F,w['center']));r2=F(w['radius2'])
assert all(c.denominator==1 and c.numerator%(1<<52)==0 for c in C)
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(v):
 (a,b,c),(d,e,f),(g,h,i)=v;return a*e*i+b*f*g+c*d*h-a*f*h-b*d*i-c*e*g
A0=(0,26,108,134);E=[sub(P[j],P[A0[0]])for j in A0[1:]];W=det(E);assert W!=0
O4=tuple(sum(P[i][j]for i in A0)for j in range(3))
S=[];den=[]
for p in P:
 y=sub(p,P[A0[0]])
 q=[F(det(E[:j]+[y]+E[j+1:]),W)for j in range(3)];z=[1-sum(q)]+q
 assert all(sum(v*P[j][i]for v,j in zip(z,A0))==p[i]for i in range(3))
 d=1+dot(B,[z[i]-z[3]for i in range(3)]);assert d>0;den.append(d)
 S.append(tuple(F(4*x-o,4*den0)/d for x,o in zip(p,O4)))
assert min(den)==F(1,2**56)
assert len(set(S))==135
score=[dot(sub(p,C),sub(p,C))for p in S];assert min(score)>0
ii=max((score[i],i)for i in range(135)if i not in T);oo=min((score[i],i)for i in T)
assert ii[0]<r2<oo[0]
assert F(3,10**39)<(oo[0]-ii[0])/ii[0]<F(4,10**39)
I=[tuple(x/a for x in sub(p,C))for p,a in zip(S,score)]
assert len(set(I))==135 and all(dot(p,p)==1/a for p,a in zip(I,score))
assert tuple(i for i,p in enumerate(I)if dot(p,p)<1/r2)==T
assert all(dot(p,p)!=1/r2 for p in I)
print('all 135 exact rational sites with positive projective denominators; min d=2^-56')
print('outer target (53,80,107); bisector labels',ii[1],oo[1],'relative squared gap between 3e-39 and 4e-39')
print('post-inversion center zero gives exactly the three requested strict inside points')
