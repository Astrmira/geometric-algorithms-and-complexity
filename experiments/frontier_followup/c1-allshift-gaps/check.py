from math import log2
n=cnt=0
for D in range(1,16):
 for mask in range(1<<D):
  A=[x for x in range(D) if mask>>x&1]
  gaps={c:b-c for c,b in zip(A,A[1:]+[2*D])}
  cost=0
  for a in A:
   for u in range(D.bit_length()):
    h=2**u;c=max(x for x in A if a<=x<=a+h)
    g=c-a
    if 2*g<h:assert 2*gaps[c]>h
    cost+=h/max(1,g)
    if not g:continue
    # Translate first position to h, witness to 0.
    for f in range(h,2*h,g):
     e=min(2*h-1,f+g-1)
     assert f-g>=0 and e-f<g
     cnt+=1
  assert cost<=8*D*(1+log2(D))
  n+=1
print('all menus',n,'subblock checks',cnt)
