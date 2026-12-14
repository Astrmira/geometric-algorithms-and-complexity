from random import Random
r=Random(225)
c=0
for roots in (8,32):
  for D in range(3,10):
    q=1<<D
    for _ in range(400):
      P=2**r.randrange(5)
      parent=r.randrange(roots*P)
      L=roots*P
      m=r.randrange(2,max(3,int(q**.5)))
      groups=[list(range(j*m,(j+1)*m)) for j in range(q//m)]
      for e in range(q%m):groups[e%len(groups)].append(q//m*m+e)
      groups=sorted([len(g) for g in groups],reverse=True)
      assert sum(groups)==q and max(groups)<=2*m and min(groups)>=m
      chain=[j for j,n in enumerate(groups) for a in range(n)]
      N=r.randrange(1,L*q+1); start=r.randrange(10**7)
      terms=range((start-parent+L-1)//L,(start+N-parent+L-1)//L)
      vis=[chain[z%q] for z in terms]
      assert len(vis) in (N//L,(N+L-1)//L) and len(vis)<=q
      kept=sum(vis.count(j) for j in set(vis) if vis.count(j)==groups[j])
      assert kept>=len(vis)-4*m
      c+=1
last=None
n=0
for i in range(5,52):
  for j in range(8):
    D=(8+j)*2**i
    p=D-(8+j)
    if last is not None: assert 5*p+2*D<=last
    last=5*p+4*D
    n+=1
print(c,'exact consecutive-root and whole-group controls;',n,'overlapping calendar intervals')
