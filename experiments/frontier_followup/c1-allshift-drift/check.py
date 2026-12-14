from math import ceil,log,sqrt
from random import Random
rnd=Random(1054)
perms=discs=corners=bands=menus=0
for n in range(9):
 d=1<<n
 seen=set()
 for a in range(d):
  perm=[int(format(j,'0%db'%max(1,n))[::-1],2)^a for j in range(d)]
  seen.update(enumerate(perm))
  assert len(set(perm))==d
  for q in {0,d,*[rnd.randrange(d+1) for _ in range(10)]}:
   P=sorted(perm[:q])
   for j,v in enumerate(P):
    assert abs(j*d-q*v)<=(n+1)*d and abs((j+1)*d-q*(v+1))<=(n+1)*d
    discs+=1
  perms+=1
 assert len(seen)==d*d
for d in range(2,19):
 D=d+1
 def rank():
  vec=[rnd.randrange(1<<d) for _ in range(2*d)]
  r={}
  for p in range(D):
   for q in range(D):
    basis={}
    for x in vec[:p]+vec[d:d+q]:
     while x:
      k=x.bit_length()
      if k not in basis:
       basis[k]=x
       break
      x^=basis[k]
    r[p,q]=len(basis)
  c={(i,j):r[i,j-1]+r[i-1,j]-r[i-1,j-1]-r[i,j] for i in range(1,D) for j in range(1,D)}
  assert min(c.values())>=0 and sum(c.values())<=d
  return r,c
 A,C=rank()
 for a in range(D):
  F,G=rank()
  r=max(abs(A[v]-F[v]) for v in A)
  for L in range(1,D+1):
   T=rnd.randint(L,D)
   bad=0
   for f in range(0,D,L):
    e=min(d,f+L-1)
    block=lambda i,j:d-e-a<i<=d-f-a and f<j<=e
    bad+=any(v and block(i,j) for (i,j),v in G.items())
    if e<=d-a:
     assert sum(block(d-a+1-j,j) for j in range(1,d-a+1))==e-f
   total=0
   for u in range(1,D,T):
    v=min(d,u+T-1)
    inds=[(i,j) for (i,j) in C if u<=j<=v and d-a-v-L<=i<=d-a-u+L]
    x,y=sum(C[z] for z in inds),sum(G[z] for z in inds)
    assert abs(x-y)<=4*r
    total+=y
    corners+=1
   assert total>=bad
   menus+=1
for _ in range(10000):
 D=rnd.randint(1,10**8);g=rnd.randint(1,D)
 w=2**rnd.uniform(-60,60)
 ks=[2**i for i in range(-100,101) if 2**i/(8*D)<=w<2**i*g/(256*D)]
 assert len(ks)<=1+log(g,2)
 bands+=1
print('PASS permutations, discrepancy extrema, rectangle corners, strip tests, active bands:',perms,discs,corners,menus,bands)
