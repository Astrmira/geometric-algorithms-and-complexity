from fractions import Fraction as F

def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def muls(a,c):return tuple(c*x for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def cmul(a,b):return (a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0])
def conj(a):return (a[0],-a[1])
def J(a):return (-a[1],a[0])
def circle(t):
    t=F(t)
    return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def det(a,b,c):
    return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def solve(A,b):
    rows=[list(r)+[s] for r,s in zip(A,b)]
    for j in range(len(b)):
        i=next(k for k in range(j,len(b)) if rows[k][j])
        rows[j],rows[i]=rows[i],rows[j]
        a=rows[j][j]
        rows[j]=[x/a for x in rows[j]]
        for i in range(len(b)):
            if i!=j:
                c=rows[i][j]
                rows[i]=[x-c*y for x,y in zip(rows[i],rows[j])]
    return tuple(r[-1] for r in rows)
def x_data(z,e):
    z2=cmul(z,z);z3=cmul(z2,z)
    g,g1=z3[0],-3*z3[1]
    r,r1=1+e*g,e*g1
    return (muls(z,r),add(muls(z,r1),muls(J(z),r)),g,g1,r,r1,z2)
def G_data(z,e,A,B):
    x,x1,g,g1,r,r1,z2=x_data(z,e)
    w=dot(B,z2);w1=2*dot(B,J(z2))
    return (A*(2*g+e*g*g)+r*r*w,A*(2+2*e*g)*g1+2*r*r1*w+r*r*w1)
def fit(p,q,e,A,B):
    xp,xp1,*_=x_data(p,e)
    xq,xq1,*_=x_data(q,e)
    gp,gp1=G_data(p,e,A,B)
    gq,gq1=G_data(q,e,A,B)
    a=solve([(*xp,F(1)),(*xq,F(1)),(*xp1,F(0))],[-gp,-gq,-gp1])
    return a,gq1+dot(a[:2],xq1)
def evaluate(z,e,A,B,a):
    x,x1,*_=x_data(z,e)
    g,g1=G_data(z,e,A,B)
    return g+dot(a[:2],x)+a[2],g1+dot(a[:2],x1)
def B_limit(p,q,A,C):
    b=sub(muls(conj(cmul(p,q)),C),muls(add(p,q),2*A))
    return (2*b[0],-2*b[1])
def scaled_shape(B,e):
    # normalized trace 2 matrix I+eps Bhat, positive definite iff eps²||B||²<1.
    assert e*e*dot(B,B)<1
def original(z,e,B,a):
    x,*_=x_data(z,e);x1,x2=x;B1,B2=B
    return (1+e*B1)*x1*x1+2*e*B2*x1*x2+(1-e*B1)*x2*x2+e*dot(a[:2],x)-1+e*a[2]
def limits(p,q):
    S=cmul(p,q);P=cmul(p,S);Q=cmul(q,S)
    h=4*(P[1]+Q[1])
    L=(S[1],-S[0],h)
    Lp=(S[0],S[1],4*(2*P[0]+Q[0]))
    Lq=(S[0],S[1],4*(P[0]+2*Q[0]))
    Lpp=(-S[1],S[0],-4*(4*P[1]+Q[1]))
    Lqq=(-S[1],S[0],-4*(P[1]+4*Q[1]))
    assert det(L,Lp,Lq)==4*(Q[0]-P[0])!=0
    assert det(L,Lp,Lpp)==-12*P[1]!=0
    assert det(L,Lq,Lqq)==-12*Q[1]!=0
    return L,Lp,Lq
def near(z,t):
    return cmul(z,circle(t))
def projection(p,q,e,B0,target):
    _,f0=fit(p,q,e,F(1),(F(0),F(0)))
    _,f1=fit(p,q,e,F(0),(F(1),F(0)))
    _,f2=fit(p,q,e,F(0),(F(0),F(1)))
    assert f1 or f2
    if abs(f1)>abs(f2):
        B=((target-f0-f2*B0[1])/f1,B0[1])
    else:
        B=(B0[0],(target-f0-f1*B0[0])/f2)
    a,f=fit(p,q,e,F(1),B)
    assert f==target
    return B,a



# Exact dual-curve transversality at true common contact pairs.
gcounts=0
for pt,qt in [(F(0),F(2,5)),(F(-1,7),F(7,13)),(F(1,4),F(-3,5)),(F(-2,9),F(3,7))]:
  p=circle(pt);q=circle(qt);r=muls(conj(cmul(p,q)),-1)
  E=add(add(p,q),r);Bs=(-4*E[0],4*E[1]);D=muls(cmul(p,q),2)
  L,Lp,Lq=limits(p,q)
  assert det(L,Lp,Lq)
  for t in [F(1,7),F(2),F(5)]:
    v=(*add(Bs,muls(D,t)),F(1))
    assert dot(L,v)==0 and dot(Lq,v)
    T=sub(Lp,muls(Lq,dot(Lp,v)/dot(Lq,v)))
    assert dot(T,v)==0
    for s in [F(1,3),F(3),F(17,19),t+F(1,1000)]:
      if s==t:continue
      w=(*add(Bs,muls(D,s)),F(1));assert dot(L,w)==0
      # L is orthogonal to both distinct shape rays, but the derivative
      # along either root curve crosses the other line transversely.
      assert dot(T,w)!=0
      assert dot(T,w)*dot(Lq,v)==dot(Lp,w)*dot(Lq,v)-dot(Lp,v)*dot(Lq,w)
      gcounts+=3

# Exact complex-rational finite polymer and independent-edge algebra.
# A Gaussian-rational is represented as pair (real,imag).
ZR=(F(0),F(0));ON=(F(1),F(0))
def ga_add(a,b):return add(a,b)
def ga_neg(a):return muls(a,-1)
def ga_mul(a,b):return cmul(a,b)
def ga_div(a,b):
    d=dot(b,b);assert d
    return muls(cmul(a,conj(b)),1/d)
def ga_prod(seq):
    r=ON
    for a in seq:r=ga_mul(r,a)
    return r
def ga_sum(seq):
    r=ZR
    for a in seq:r=ga_add(r,a)
    return r

from itertools import combinations,product
def subsets(seq):
    seq=list(seq)
    for k in range(len(seq)+1):yield from combinations(seq,k)
def comps(S,edges):
    S=set(S);out=[]
    while S:
      todo=[min(S)];S.remove(todo[0]);C=set(todo)
      for v in todo:
        for x in list(S):
          if tuple(sorted((v,x))) in edges:
            S.remove(x);C.add(x);todo.append(x)
      out.append(tuple(sorted(C)))
    return out
pc,ic,identity=0,0,0
for support in [
    [{0,1,2,3},{2,3,4,5},{5,6,7},{0,7,8},{9,10}],
    [{0,1,2},{2,3,4},{4,5,6},{6,7,8},{8,9,10},{10,0,1}],
    [{0,1},{2,3},{1,3,4},{5,6},{4,6,7},{7,8,9}]
]:
  m=len(support);V=list(range(m));edges={(i,j) for i,j in combinations(V,2) if support[i]&support[j]}
  K=max(set.union(*support))+1
  states=[]
  for bits in product([0,1],repeat=K):
    bb=sum(bits);prob=F(1,5)**bb*F(4,5)**(K-bb)
    vals=[(F(i+1,7),F((-1)**i,11)) if all(bits[b] for b in support[i]) else ZR for i in V]
    states.append((prob,vals))
  W={}
  for S in subsets(V):
    W[S]=ga_sum(muls(ga_prod(vals[i] for i in S),prob) for prob,vals in states)
  total=ga_sum(muls(ga_prod(ga_add(ON,v) for v in vals),prob) for prob,vals in states)
  # Connected-component product is exact for every subset, and sums to MGF.
  for S in subsets(V):
    assert W[S]==ga_prod(W[C] for C in comps(S,edges))
    pc+=1
  assert total==ga_sum(ga_prod(W[C] for C in comps(S,edges)) for S in subsets(V))
  identity+=1
  us={i:W[(i,)] for i in V}
  ps={i:ga_div(us[i],ga_add(ON,us[i])) for i in V}
  for U in subsets(V):
    es=[e for e in edges if set(e)<=set(U)]
    direct=ga_sum(ga_prod(us[i] for i in S) for S in subsets(U) if len(comps(S,edges))==len(S))
    baseP=ga_prod(ga_add(ON,us[i]) for i in U)
    rhs=ga_sum(muls(ga_prod(ps[i] for i in set().union(*[set(e) for e in Fs])),(-1)**len(Fs)) for Fs in subsets(es))
    assert ga_div(direct,baseP)==rhs
    ic+=1
  # Exact sum over non-singleton connected components with independent
  # singleton remainder; enumerate all compatible families by subsets.
  families={tuple(sorted(C for C in comps(S,edges) if len(C)>1)) for S in subsets(V)}
  accum=ZR
  for M in families:
    gone=set().union(*[set(C) for C in M])
    blocked=gone|{j for i,j in edges if i in gone}|{i for i,j in edges if j in gone}
    U=[i for i in V if i not in blocked]
    I=ga_sum(ga_prod(us[i] for i in S) for S in subsets(U) if len(comps(S,edges))==len(S))
    accum=ga_add(accum,ga_mul(ga_prod(W[C] for C in M),I))
    identity+=1
  assert accum==total
print("MATCH",gcounts,pc,ic,identity)
