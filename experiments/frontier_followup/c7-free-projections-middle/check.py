from fractions import Fraction as F
from itertools import product
def code(v):a,b,c=v;return a+3*b+9*c
def mpos(a,b,c):return 3*b+9*c+(F(3,2),F(-1,2),F(1,2))[a]
labels=list(product(range(3),repeat=3))
p={}
for l in range(5):
 for a,b,c in labels:
    n=code((a,b,c))
    if l==0:p[l,(a,b,c)]=(n,0,0)
    elif l==4:p[l,(a,b,c)]=(0,n,1)
    elif l==2:p[l,(a,b,c)]=(mpos(a,b,c),0,0)
    else:p[l,(a,b,c)]=(0,0,10**6+27*l+n)
assert len(p)==len(set(p.values()))==135
def sd(c,q):return sum((a-b)**2 for a,b in zip(c,q))
used=set(); margin=None
for a,b,c,x,d in product(range(3),repeat=5):
 if a==x or c==d or (a==1 and x!=0):continue
 A=(0,a,b,d,0);B=(0,x,b,c,0)
 t=tuple((k,tuple(A[i] if i<=k else B[i] for i in (1,2,3))) for k in range(5) if A[k]==B[k])
 assert t==((0,(x,b,c)),(2,(a,b,c)),(4,(a,b,d))) and t not in used
 used.add(t)
 X0=code(t[0][1]); Y=code(t[2][1]); mm=mpos(a,b,c)
 assert abs(mm-X0)==F(1,2)
 X=X0+F(2,5)*(1 if mm>X0 else -1); Z=(1+2*X0*X-X0*X0-Y*Y)/2
 f=(X,Y,Z); r=sd(f,p[t[0]])+F(1,20)
 assert sd(f,p[t[2]])==r-F(1,20)
 for l,q in p.items():
    ds=(r-sd(f,q))*(1 if l in t else -1)
    assert ds>0
    margin=ds if margin is None else min(margin,ds)
assert len(used)==90 and margin==F(1,20)
print('135 distinct sites; 90 actual triples; 12150 exact signs; minimum squared slack',margin)
