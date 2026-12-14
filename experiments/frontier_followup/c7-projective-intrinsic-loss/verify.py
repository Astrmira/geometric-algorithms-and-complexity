from fractions import Fraction as F
import json,sys
X0=json.load(open(sys.argv[1]));P=[tuple(map(int,p))for p in X0['P']];D=int(X0['D'])
Y=json.load(open(sys.argv[2]));B=tuple(map(F,Y['b']));C=tuple(map(F,Y['center']));r2=F(Y['radius2'])
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def d2(a,b):return dot(sub(a,b),sub(a,b))
def det(v):
 (a,b,c),(d,e,f),(g,h,i)=v;return a*e*i+b*f*g+c*d*h-a*f*h-b*d*i-c*e*g
S=(0,26,108,134);E=[sub(P[i],P[S[0]])for i in S[1:]];V=det(E);assert V
O4=tuple(sum(P[i][j]for i in S)for j in range(3))
d=[];cap=[];X0=[]
for p in P:
 x=sub(p,P[S[0]]);q=[F(det(E[:j]+[x]+E[j+1:]),V)for j in range(3)];k=[1-sum(q)]+q
 assert sum(k)==1 and all(sum(c*P[i][h]for c,i in zip(k,S))==p[h]for h in range(3))
 a=tuple(k[j]-k[3]for j in range(3))
 d.append(1+dot(B,a));cap.append(sum(map(abs,a)));X0.append(tuple(F(4*x-o,4*D)for x,o in zip(p,O4)))
assert min(d)==F(1,2**56);X=[tuple(t/z for t in p)for p,z in zip(X0,d)]
old=(12,81,108);new=(53,80,107)
oldC=tuple(F(x,D)for x in (74276402357122816493947453440,37138201178561408246973726720,173311605499953238485877391360))
scores=[d2(tuple(F(x,D)for x in p),oldC)for p in P]
assert max(scores[i]for i in old)<min(scores[i]for i in range(135)if i not in old)
cert=[]
for sg,S in [(1,(12,54,79,81,107)),(-1,(0,12,56,81,107))]:
 U=[P[i]for i in S];c=[]
 for j in range(5):
  R=U[:j]+U[j+1:]
  c.append((-1)**j*det([sub(p,R[0])for p in R[1:]]))
 if ((c[0]>0)!=(S[0]in old))==(sg>0):c=[-x for x in c]
 assert all(a and (a>0)==((i in old)==(sg>0))for a,i in zip(c,S))
 assert sum(c)==0 and all(sum(z*P[i][j]for z,i in zip(c,S))==0 for j in range(3))
 f=[q*dot(X0[i],X0[i])for i,q in zip(S,c)]
 gap=sum(w/d[i]for w,i in zip(f,S));assert gap>0
 assert all(sum(q*d[i]*X[i][j]for i,q in zip(S,c))==0 for j in range(3))
 assert sum(q*d[i]for i,q in zip(S,c))==0
 cert.append((gap,2*sum(abs(w)*cap[i]/d[i]**2 for w,i in zip(f,S))))
 print('exact signed side',sg,'old target',old,'positive squared-gap circuit',S)
dist=[d2(x,C)for x in X];assert min(dist)>0
margin=[abs(q-r2)for q in dist]
assert tuple(i for i,p in enumerate(dist)if p>r2)==new and min(margin)>0
assert len(set(X))==135
def robust(e):
 if any(2*m*e>=q for m,q in zip(cap,d)):return False
 if any(g<=f*e for g,f in cert):return False
 for p,o,m,q,err in zip(X,X0,cap,d,margin):
  U=2*max(map(abs,o))*m*e/q**2
  if 2*sum(map(abs,sub(p,C)))*U+3*U**2>=err:return False
  if d2(p,C)<=3*U*U:return False
 return True
k=next(i for i in range(56,384)if robust(F(1,2**i)))
print('fixed exterior-gain sphere and both intrinsic-loss sides robust on closed parameter cube',f'2^-{k}')
