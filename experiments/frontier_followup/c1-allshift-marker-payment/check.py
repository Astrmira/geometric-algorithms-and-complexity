from fractions import Fraction as F
from itertools import combinations

count = tris = 0
for d in (4, 8, 11, 20, 34):
  for b in (1,2,d//2,d-2):
    rho=F(1,100*d)
    eta=rho**4/100
    data=[]
    centers=[]
    def bits(x,length):
      return tuple((x >> i) & 1 for i in reversed(range(length)))
    def fn(c,r,p):
      return r*r-sum((a-b)**2 for a,b in zip(c,p))
    for i in range(d-b+1):
      s=F(i,10*d)
      u=((1-s*s)/(1+s*s),2*s/(1+s*s),0)
      centers.append(u)
      data += [(i,j,bits(j*(2**(b-1)),d-i),tuple((1+delta)*x for x in u))
               for j,delta in [(0,-rho/2),(1,eta)]]
    for j,c in enumerate(centers):
      sx=bits(2**(j+b-1),d)
      ty=bits(2**(d-j-1),d)
      g=lambda x:fn(c,rho,x)
      for i,m,xb,p in data:
        a=(sx[:d-i-b]==xb[:d-i-b] and not any(ty[:i]))
        assert a == (i==j) == (g(p)>0) and g(p)!=0
        assert (fn((0,0,0),1,p)>0)==(m==0)
        count+=1
      lam=9/rho
      for x,y in combinations(data[::2],2):
        if x[0]<j<y[0]:
          assert all(g(p)+lam*fn((0,0,0),1,p)>0
                     for p in (x[3],y[3],data[2*j+1][3]))
          tris+=1
print(count,'exact trace predicates;',tris,'strict virtual-marker payments on unsupported triples')
