from random import Random
r=Random(93)
word=[(j+1).bit_count()%2-j.bit_count()%2 for j in range(420)]
pairs=marks=rankchecks=0
for p in range(1,211):
 for j in range(421-2*p):
  assert word[j:j+p]!=word[j+p:j+2*p]
for n in range(6,61,6):
 def coords(m,u,v):
  return set(range(3*u))|{3*(m-1-j)+c for j in range(v) for c in range(2)}|{3*m+j for j in range(v)}
 for a in range(n//3,n//2+1):
  m=n-a
  for b in range(a+1,n//2+1):
   q=n-b
   assert len(coords(m,q,q))-len(coords(q,q,q))==2*(b-a)
   for k in range(1,n//2+1):
    for i in range(k):
     if k-i>=b-a:
      assert word[m-k:m-i]!=word[q-k:q-i]
     else:assert q-i<m-k
     pairs+=1
  for _ in range(90):
   f,i,e=sorted(r.choices(range(m+1),k=3))
   assert len(coords(m,m-f,e))-len(coords(m,m-i,i))==e-f
   joint=coords(m,m-f,e)
   outer=coords(m,m-e,f)
   H=coords(m,m-f,f)-outer
   V=coords(m,m-e,e)-outer
   assert len(H&V)==2*(e-f) and H|V==joint-outer
   rankchecks+=1
  for j in range(n//2+1):
   s=word[:m-j]+r.choices([-1,0,1,2],k=j)
   t=s[::-1]
   for i in range(j+1,n//2+1):
    assert s[:m-i]==word[:m-i]
    for h in range(1,i-j+1):
     assert word[m-i:m-i+h]==t[i-h:i][::-1]
     marks+=1
print('PASS squarefree length, fixed-level pairs, marked suffixes, prefix ranks:',len(word),pairs,marks,rankchecks)
