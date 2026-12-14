from math import ceil,sqrt
count=checks=0
for D in range(1,17):
 for A in range(1<<D):
  shifts=[i for i in range(D) if A>>i&1]
  L=[min([D]+[b-a+ceil(D/(b-a)) for b in shifts if b>a]) for a in shifts]
  assert sum(L)<=4*D**1.5
  count+=1
for d in range(1,46):
 for a in range(d):
  for b in range(a+1,d+1):
   g=b-a
   for f in range(g,d+1,g):
    e=min(d,f+g-1)
    def ell(i,shift):return max(0,d-i-shift)
    assert ell(f-g,b)>=ell(f,a)
    assert ell(f,b)<=ell(e,a)
    checks+=1
print('exhaustive menus',count,'two-shift separator checks',checks)
