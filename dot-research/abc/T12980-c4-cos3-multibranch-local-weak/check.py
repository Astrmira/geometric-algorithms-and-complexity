from itertools import combinations,product
from fractions import Fraction as F
# Exhaust all matching patterns of six endpoints involving at least one
# of latest generation's two leaves ((0,1),(2,3)); six older endpoints.
def matchings(S):
    if not S:yield [];return
    p=S[0]
    for j in range(1,len(S)):
      for rest in matchings(S[1:j]+S[j+1:]):
        yield [(p,S[j])]+rest
cases=[0]*5
for T in combinations(range(10),6):
  if not any(x<4 for x in T):continue
  for E in matchings(list(T)):
    use=[sum(x in T for x in leaf) for leaf in [(0,1),(2,3)]]
    if 1 in use:cases[0]+=1;continue
    if any(set(e) in [{0,1},{2,3}] for e in E):cases[1]+=1;continue
    if sorted(use)==[0,2]:
      assert sum(x<4 for e in E for x in e)==2;cases[2]+=1;continue
    assert use==[2,2]
    cross=sum(x<4 and y<4 for x,y in E)
    assert cross in [1,2]
    if cross==2:cases[3]+=1
    else:cases[4]+=1
# Rational affine compatibility-line surrogate (not physical oval) checks
# the local inverse maps used in conditional zero-set Jacobians.
def phi(B,p):
    u,v=B
    if p==u:return None
    return (u*p-v)/(p-u)
def line(p,q):return (p+q,p*q)
def intersect(d,e):
    a,b=line(*d);c,d0=line(*e)
    if a==c:return None
    u=(b-d0)/(a-c)
    return (u,a*u-b)
inverse=reroot=0
for u,v,s,t,a in product([F(1,3),F(-2,5),F(4,7)],repeat=5):
    B=(u,v);C=(s,t)
    if u*u==v or s*s==t:continue
    q=phi(C,a)
    if q is None:continue
    p=phi(B,q)
    if p is None:continue
    r=phi(C,p)
    if r is None or len({p,q,r,a})<4:continue
    Z=intersect((p,r),(q,a))
    if Z is None:continue
    assert Z==C
    s0=phi(B,r)
    if s0 is None:continue
    b=phi(C,s0)
    if b is None:continue
    # reverse path predicts a; all inverse strict maps algebraically involutive.
    s1=phi(C,b);r1=phi(B,s1);p1=phi(C,r1);q1=phi(B,p1);a1=phi(C,q1)
    assert (s1,r1,p1,q1,a1)==(s0,r,p,q,a)
    inverse+=1
    # Reroot an edge with fixed common shape: new coordinate t plus root pair
    # reconstructs v, and shape line transverse implies nonzero dq/dt.
    assert intersect((p,q),(r,s0)) in [None,B]
    # dq/dt along parent line V=Aparent*t−Bparent:
    ap,bp=line(p,q)
    if r!=u:
      deriv=((r-ap)*(r-u)+(u*r-v))/(r-u)**2
      if line(r,s0)[0]!=ap:assert deriv!=0
      reroot+=1
print("MATCH",*cases,inverse,reroot)
