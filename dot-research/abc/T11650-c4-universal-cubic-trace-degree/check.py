from fractions import Fraction as F
import random
rng=random.Random(88321)
banks,triangle_cells,degree_checks,spacing_checks=0,0,0,0
# Exact degree−1 graph cancellation with nonuniform density and genuinely
# non-affine circle reparameterization. Piecewise-linear g inverse maps
# equal u-grid intervals to varying rational angular lengths L_i.
# r=g^-1(H/M-g(a)-g(b)) modulo 1.
for M in [4,7,11,19,31]:
  for H in [0,M//2,M-1]:
    L=[F(rng.randint(1,20)) for i in range(M)]
    Z=sum(L);L=[x/Z for x in L]
    f=[F(rng.randint(1,30)) for i in range(M)]
    Z=sum(a*b for a,b in zip(L,f));f=[x/Z for x in f]
    assert sum(a*b for a,b in zip(L,f))==1
    I=[F(0),F(0),F(0)]
    for i in range(M):
      for j in range(M):
        # In square u∈[i,i+1]/M,v∈[j,j+1]/M, w index
        # H-i-j-1 or H-i-j-2, each triangle exact area 1/(2M²).
        for k in [(H-i-j-1)%M,(H-i-j-2)%M]:
          area=F(1,2*M*M)
          da_du=M*L[i];db_dv=M*L[j]
          dra=L[k]/L[i];drb=L[k]/L[j]
          jac=da_du*db_dv
          I[0]+=area*f[j]*f[k]*dra*jac
          I[1]+=area*f[i]*f[k]*drb*jac
          I[2]+=area*f[i]*f[j]*jac
          triangle_cells+=1
    assert I==[1,1,1]
    degree_checks+=3
    banks+=1

# Exact acceptance interval length cancellation for arbitrary positive
# derivative magnitudes A_i and inside-run spans S_i (no distribution assumed).
for _ in range(5000):
    A=[F(rng.randint(1,99),rng.randint(1,20)) for _ in range(3)]
    L=[F(rng.randint(1,100),rng.randint(1,70)) for _ in range(3)]
    R=[F(rng.randint(1,100),rng.randint(1,70)) for _ in range(3)]
    S=[F(rng.randint(0,100),rng.randint(1,70)) for _ in range(3)]
    lo=-sum(a*(s+r) for a,s,r in zip(A,S,R))/(2*A[2])
    hi=sum(a*(l-s) for a,l,s in zip(A,L,S))/(2*A[2])
    expected=sum(a*(l+r) for a,l,r in zip(A,L,R))/(2*A[2])
    assert hi-lo==expected>0
    S2=[s+F(rng.randint(0,100),11) for s in S]
    lo2=-sum(a*(s+r) for a,s,r in zip(A,S2,R))/(2*A[2])
    hi2=sum(a*(l-s) for a,l,s in zip(A,L,S2))/(2*A[2])
    assert hi2-lo2==expected
    spacing_checks+=2
print("MATCH",banks,triangle_cells,degree_checks,spacing_checks)
