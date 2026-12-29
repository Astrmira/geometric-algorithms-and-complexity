"""Exact symbolic check of finite divided rows and the m=s/e relation."""
import itertools
import sympy as s
p,x,y,z,w,d,B,C,e,a,b,m,sl=s.symbols("p x y z w d B C e a b m sl")
P=[(-1,e),(p,0),(x,y),(-a,-a*m*e),(z,w),(z+b,w+b*d),(0,0)]
qs=[(0,1,2,4),(0,3,4,5),(2,3,4,6),(1,2,4,5),(3,4,5,6),(0,1,2,5),(0,4,5,6),(2,3,5,6)]
def det(rows):
 return s.expand(sum((-1)**sum(pp[i]>pp[j] for i in range(4) for j in range(i+1,4))*s.prod(rows[i][pp[i]] for i in range(4)) for pp in itertools.permutations(range(4))))
def D(q,BB,CC,div=False):
 rows=[]
 for i in q:
  X,Y=P[i]
  if div and i==3 and 6 in q:rows.append([-1,-m*e,a*(1+2*BB*m*e+CC*m*m*e*e),0])
  elif div and i==5 and 4 in q:rows.append([1,d,2*(z+BB*w+(BB*z+CC*w)*d)+b*(1+2*BB*d+CC*d*d),0])
  else:rows.append([X,Y,X*X+2*BB*X*Y+CC*Y*Y,1])
 return det(rows)
n=0
for q in qs:
 ex=a**int(3 in q and 6 in q)*b**int(4 in q and 5 in q)
 for BB,CC in [(0,1),(B,C)]:
  assert s.expand(D(q,BB,CC)-ex*D(q,BB,CC,True))==0
  n+=1
xx=D((0,1,3,6),B,C)
want=-p*((p+1)*sl+e*(a+p)+2*B*(a-1)*e*sl+C*a*e*sl**2+C*e*e*sl)
assert s.cancel(xx.subs(m,sl/e)-a*want)==0
print("divided determinant identities:",n,"and special crossing 0136: exact")
