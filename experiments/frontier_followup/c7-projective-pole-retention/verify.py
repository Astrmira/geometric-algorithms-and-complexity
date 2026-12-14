from fractions import Fraction as F
from hashlib import sha256
from pathlib import Path
import json,sys
J=json.load(open(sys.argv[1]));P=[tuple(map(int,x))for x in J['P']];D=int(J['D'])
A=json.load(open(sys.argv[2]));new=tuple((53,80,107))
B=tuple(map(F,A['b']));C=tuple(map(F,A['center']))
trace=Path(sys.argv[3]).read_bytes();Q=json.loads(trace.decode().splitlines()[-1]);N={tuple(q['targets'])for q in Q['negative']};assert len(N)==71 and new in N
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def d2(a,b):return dot(sub(a,b),sub(a,b))
def d3(x):
 (a,b,c),(d,e,f),(g,h,i)=x;return a*e*i+b*f*g+c*d*h-a*f*h-b*d*i-c*e*g
def d4(X):
 return sum((-1)**i*X[i][3]*d3([r[:3]for j,r in enumerate(X)if i!=j])for i in range(4))
S=(0,26,108,134);E=[sub(P[i],P[S[0]])for i in S[1:]];V=d3(E);assert V
O4=tuple(sum(P[i][j]for i in S)for j in range(3))
Y=[]
for p in P:
 x=sub(p,P[S[0]]);q=[F(d3(E[:j]+[x]+E[j+1:]),V)for j in range(3)];k=[1-sum(q)]+q
 d=1+dot(B,[k[j]-k[3]for j in range(3)]);assert d>0
 u=sub(tuple(F(4*a-o,4*D)/d for a,o in zip(p,O4)),C);s=dot(u,u);assert s>0
 Y.append(tuple(v/s for v in u))
Z=[sub(p,Y[0])for p in Y]
# Verify an original strict ball without importing any preexisting ball search.
old=(0,27,113);baseP=[tuple(F(x,D)for x in p)for p in P]
oldC=tuple(F(x,D)for x in (24758800785707605497982484480,86655802749976619242938695680,-272346808642783660477807329280))
s=[d2(oldC,p)for p in baseP]
assert max(s[i]for i in old)<min(s[i]for i in range(len(P))if i not in old)
# Exact circuit proves the same old trace impossible after inversion.
S=(0,3,27,86,113)
H=[(*Y[i],F(1))for i in S]
c=[(-1)**i*d4(H[:i]+H[i+1:])for i in range(5)]
if c[0]<0:c=[-x for x in c]
assert all(q!=0 and (q>0)==(i in old)for i,q in zip(S,c))
assert all(sum(q*a[j]for q,a in zip(c,H))==0 for j in range(4))
assert sum(q*dot(Y[i],Y[i])for i,q in zip(S,c))>0
print('lost old strict trace',old,'certified by signed circuit',S)
J=json.load(open('POSITIVE-CENTERS.json'))
assert len({tuple(v)for v,k,c in J})==len(J)==22
t=[]
for v,k,c in J:
 C0=[F(x,2**k)for x in c];s=[d2(p,C0)for p in Z];assert max(s[i]for i in v)<min(s[i]for i in range(len(P))if i not in v)
 if tuple(v) in N:t.append(tuple(v))
assert t==[new]
print('22 exact feasible centers: 21 previously seen traces and the one new near-pole trace')
