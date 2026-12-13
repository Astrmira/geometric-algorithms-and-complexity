from itertools import product
U=list(product(range(3),repeat=3))
def trace(A,B):return tuple((k,tuple(A[j] if j<=k else B[j] for j in range(1,4))) for k in range(5) if A[k]==B[k])
end=set()
for a,b,c in U:
 u=(a,b,c)
 for x,d in product([i for i in range(3) if i!=a],[i for i in range(3) if i!=c]):
  z=trace((0,a,b,d,0),(0,x,b,c,0))
  assert z==((0,(x,b,c)),(2,u),(4,(a,b,d)))
  end.add(z)
 left=trace((0,a,b,(c+1)%3,1),(0,a,b,c,0))
 right=trace((0,a,b,c,0),(1,(a+1)%3,b,c,0))
 assert left==((0,u),(1,u),(2,u))
 assert right==((2,u),(3,u),(4,u))
 assert left not in end and right not in end
assert len(end)==108
all_end={trace((0,*r,0),(0,*l,0)) for l,r in product(U,repeat=2) if sum(x==y for x,y in zip(l,r))==1}
assert len(all_end)==324 and end<=all_end
print('324 endpoint partners; 27 possible distinct layer-2 loss charges')
