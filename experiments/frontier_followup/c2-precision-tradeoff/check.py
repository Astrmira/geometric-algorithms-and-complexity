from itertools import product,combinations
def read(digits,B):
 x=0
 for a in digits:x=x*B+a
 return x
exact=coarse=samples=0
for Q,d in [(2,0),(2,3),(3,2),(4,2),(7,1)]:
 A=4*Q;D=A**d;B=4096*Q*D**2
 words=list(product(range(Q),repeat=d))
 for j in range(d+1):
  U=B**j;V=A**(d-j)
  for a in product(range(Q),repeat=d-j):
   for b in product(range(Q),repeat=j):
    X=16*read(a,B)*U+U
    W=D+read(b,A)*V
    for s,t in product(words,repeat=2):
     Y=16*read(s,B);T=D+read(t,A)
     score=4*U**2*(2*W*T-T*T)-(X-Y)**2*(4*W*W-V*V)
     assert score!=0 and (score>0)==(s[:d-j]==a and t[:j]==b)
     exact+=1
for q,L in [(2,6),(3,4)]:
 words=list(product(range(q),repeat=L))
 for g in range(1,L+1):
  n=(L+g-1)//g;p=n*g-L
  for v in range(L+1):
   j=min(n-1,(v+p)//g)
   def image(x,y):return x[:(n-1-j)*g],((0,)*p+y)[:j*g]
   for s,t in product(words,repeat=2):
    target=image(s,t)
    assert target==image(s[:L-v],t[:v])
    # Exactly this many rows agree with the target's tested digits.
    count=q**(L-(n-1-j)*g-max(0,j*g-p))
    assert 1<=count<=q**g
    coarse+=1
for k in range(2,10):
 for r in range(1,k+1):
  sets=list(combinations(range(k),r))
  for a,b in product(range(k),repeat=2):
   if a==b:continue
   cond=[S for S in sets if a in S]
   assert sum(b in S for S in cond)*(k-1)==len(cond)*(r-1)
   samples+=1
print('strict score signs',exact,'coarse true-hit and spill bounds',coarse,'conditional inclusion checks',samples)
