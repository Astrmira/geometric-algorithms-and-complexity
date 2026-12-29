import sympy as s,itertools
r,t,q=s.symbols('r t q')
A=r*(q+t)-1
w=r*t-1;k=r*r+w*w;M=A+k;Z=1+k+2*w
p=r/A;d0=1+t*t
U=2*t-r*d0;V=1-t*t+r*t*d0
kap=(M*M-A*(Z-M))/(A*M*(1-M))
B=-t+kap*U/2;C=t*t+kap*V
P=[(r,0),(p,0),(q/(1+q*q),1/(1+q*q)),(0,0),(t/d0,1/d0),(t/d0,1/d0),(0,0)]
def det(qs,BB,CC):
 rows=[]
 for i in qs:
  X,Y=P[i]
  if i==3 and 6 in qs:rows.append([-1,0,0,0])
  elif i==5 and 4 in qs:rows.append([V,-U,2*(V*(X+BB*Y)-U*(BB*X+CC*Y)),0])
  else: rows.append([X,Y,X*X+2*BB*Y+CC*Y*Y,1])
 # corrected quadratic cross term
 for j,i in enumerate(qs):
  if not ((i==3 and 6 in qs) or (i==5 and 4 in qs)):
   X,Y=P[i];rows[j][2]=X*X+2*BB*X*Y+CC*Y*Y
 val=0
 for pp in itertools.permutations(range(4)):
  sign=(-1)**sum(pp[i]>pp[j] for i in range(4) for j in range(i+1,4))
  val+=sign*s.prod(rows[i][pp[i]] for i in range(4))
 return s.factor(s.together(val))
for i,qs in enumerate([(0,1,2,4),(0,3,4,5),(2,3,4,6),(1,2,4,5),(3,4,5,6)]):
 val=det(qs,0,1) if i<3 else det(qs,B,C)
 assert val==0,(qs,val)
 print(qs,val,flush=True)
print('done')
