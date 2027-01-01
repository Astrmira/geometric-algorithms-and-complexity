from fractions import Fraction as F
from itertools import product
# Analytic affine-compatible-line surrogate, symmetric in two endpoint labels.
# Its line map has local determinant p-q. This is deliberately not asserted
# to be an actual conic-support family. It shows why four cycles need control.
def M(u,v):return ((u,-v),(F(1),-u))
def mm(A,B):return tuple(tuple(sum(A[i][k]*B[k][j] for k in range(2)) for j in range(2)) for i in range(2))
def phi(B,p):
    u,v=B
    if p==u:return None
    return (u*p-v)/(p-u)
def L(p,q):return (p+q,p*q)
def compatible(B,p,q):
    u,v=B;return p*q-u*(p+q)+v==0
def trace(A):return A[0][0]+A[1][1]
def cycle(B,C,p):
    z=[p]
    for A in [B,C,B,C]:
      x=phi(A,z[-1])
      if x is None:return None
      z.append(x)
    return z
resonant=perturbed=rows=scaled=cycles=0
for a in range(-5,6):
  for b in range(-5,6):
    # trace M_C M_B = 2ab-v_B-v_C. Select both orientation reversing
    # involutions using v_B<a², v_C<b² and trace0.
    aa,bb=F(a),F(b)
    for v in range(-8,9):
      v=F(v);w=2*aa*bb-v
      if aa*aa<=v or bb*bb<=w:continue
      B=(aa,v);C=(bb,w)
      assert trace(mm(M(*C),M(*B)))==0
      for p in [F(3,7),F(9,5),F(11),F(-8,3)]:
        z=cycle(B,C,p)
        if z is None or len(set(z[:4]))<4:continue
        assert z[-1]==p
        for i,X in enumerate([B,C,B,C]):
          x,y=z[i:i+2]
          assert compatible(X,x,y) and L(x,y)[0]==x+y and x-y!=0
          # Jacobian of (p+q,pq) det=p-q.
          assert 1*x-1*y==x-y
          rows+=1
        resonant+=1
        for eps in [F(1,113),F(-1,127)]:
          D=(bb,w+eps)
          if bb*bb<=D[1]:continue
          zz=cycle(B,D,p)
          if zz is None:continue
          assert trace(mm(M(*D),M(*B)))==-eps
          # A nonzero trace nonscalar Möbius map squared fixes only its
          # fixed points; p originally had distinct 4-cycle. Most perturbed
          # controls therefore fail closure; allow accidental new fixed p.
          if zz[-1]==p:
             assert zz[2]==p
          else:perturbed+=1
# Explicit physical-dimension line surrogate example with both decreasing roots.
assert cycle((F(0),F(-1)),(F(2),F(1)),F(3))==[F(3),F(1,3),F(1,5),F(5),F(3)]
# Exact overlap-cycle scales. General pattern cycle incurs S^{-length}H^{-1}.
for r in range(3,15):
  for a in [2,3,5]:
    n=F(a)**(5*r-6);H=F(a)**(-6*(r-1));S=n**3*H**2;D=S*S;mu=D*H;lam=mu**(r-1)/H
    assert lam==1 and S**4*H==lam*mu**(3-r)
    for t in range(r):
      for L in range(4,2*(r-t)+1,2):
        base=S**(4*r-2*t)*H**(2*r-t)
        cyc=S**(4*r-2*t-L)*H**(2*r-t-1)
        assert cyc/base==S**(-L)/H
        if r>=4 or L>=6:assert cyc<base
        elif r==3 and L==4:assert cyc==base
        cycles+=1
    scaled+=1
print("MATCH",resonant,perturbed,rows,scaled,cycles)
