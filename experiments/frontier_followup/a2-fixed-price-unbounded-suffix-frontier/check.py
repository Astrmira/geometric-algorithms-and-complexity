from fractions import Fraction as F
def paid(s,u,t):
 return sum((t_i-u_i)**2 for t_i,u_i in zip(t,u))<sum((t_i-s_i)**2 for t_i,s_i in zip(t,s))
total=0;opts=0
for m in range(2,41):
 b=4**(4*m)
 D=[4**(3*m+j)for j in range(m)]
 neg=[-b+3]+[-b+F(5,4)*d for d in D[:-1]]
 X=neg+[F(-1,2),0,2]+D
 assert X==sorted(set(X)); exception=[]
 for s in X:
  for signed in (1,-1):
   H=sorted(signed*(x-s)for x in X if signed*(x-s)>0)
   if not H:continue
   a=H[0];ao=min((-signed*(x-s)for x in X if signed*(x-s)<0),default=2*b)
   for B,C in ((b,1),(1,b)):
    if a>C and ao<B and any(0<2*a*d-d*d-C*C<=2*B*C for d in H):exception.append(s)
 assert set(exception)=={0,2}
 src=(0,0);T=[(2,b)]+[(d,b)for d in D]
 for i,d in enumerate(D):
  u=(d,-1); l=(2 if i==0 else D[i-1],-1)
  assert paid(u,src,l)
  assert [j for j,t in enumerate(T) if paid(src,u,t)]==list(range(i+1,m+1))
 for j,x in enumerate(neg):
  f=(x,b);good=[]
  assert [l for l,t in enumerate(T) if paid(src,f,t)]==list(range(j+1))
  for i,d in enumerate(D):
   assert all(paid(src,f,t) or paid(src,(d,-1),t)for t in T)==(i<=j)
   if i<=j:good.append((m-i,i))
   total+=1
  assert min(good)==(m-j,j)
  opts+=1
print('39 exact layouts;',total,'prefix/suffix comparisons;',opts,'unique fixed-price conditional minima')
