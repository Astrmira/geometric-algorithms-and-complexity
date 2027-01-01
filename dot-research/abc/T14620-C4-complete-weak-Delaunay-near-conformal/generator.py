from fractions import Fraction as F
from itertools import combinations
import json,sys
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def qval(Q,x):return Q[0][0]*x[0]**2+2*Q[0][1]*x[0]*x[1]+Q[1][1]*x[1]**2
def pair_feasible(P,Q,i,j,strict):
 p,q=P[i],P[j];m=tuple((x+y)/2 for x,y in zip(p,q));u=tuple((x-y)/2 for x,y in zip(p,q));L=[];U=[]
 for k,w in enumerate(P):
  if k in (i,j):continue
  x=sub(w,m);y=det(u,x);assert y!=0
  z=(qval(Q,u)-qval(Q,x))/y
  (L if y>0 else U).append(z)
 if not L or not U:return True
 return max(L)<min(U) if strict else max(L)<=min(U)
def cells(P):
 C=set();cnt=0
 for i,j,k in combinations(range(len(P)),3):
  p,q,r=P[i],P[j],P[k];a=sub(q,p);b=sub(r,p);R=(dot(q,q)-dot(p,p))/2;S=(dot(r,r)-dot(p,p))/2;D=det(a,b);assert D
  c=((R*b[1]-a[1]*S)/D,(a[0]*S-R*b[0])/D);r2=dot(sub(p,c),sub(p,c))
  v=[dot(sub(x,c),sub(x,c))-r2 for x in P];cnt+=len(P)
  if min(v)>=0:C.add(tuple(k for k,x in enumerate(v)if not x))
 return sorted(C),cnt
def hull(P):
 q=sorted(range(len(P)),key=lambda i:P[i]);out=[]
 for seq in [q,q[::-1]]:
  a=[]
  for i in seq:
   while len(a)>=2 and det(sub(P[a[-1]],P[a[-2]]),sub(P[i],P[a[-1]]))<=0:a.pop()
   a.append(i)
  out.extend(a[:-1])
 return out
def check(d):
 P=[tuple(map(F,p))for p in d['points']];n=len(P);assert len(set(P))==n and all(det(sub(q,p),sub(r,p))!=0 for p,q,r in combinations(P,3))
 I=[[F(1),F(0)],[F(0),F(1)]];E0={e for e in combinations(range(n),2)if pair_feasible(P,I,*e,False)}
 C,tests=cells(P);E1={e for t in C for e in combinations(t,2)};assert E0==E1
 h=len(hull(P));T=sum(len(c)-2 for c in C);extra=sum((len(c)-2)*(len(c)-3)//2 for c in C);assert T==2*n-2-h and len(E1)==3*n-3-h+extra
 for a,b in combinations(C,2):assert len(set(a)&set(b))<=2
 complete=len(E0)==n*(n-1)//2
 assert complete==d['complete']
 if complete and (n>=7 or n==5):assert max(map(len,C))>=n-1
 if d.get('expect_largest'):assert max(map(len,C))==d['expect_largest']
 eps=d.get('epsilon',[]);covers=[]
 for e in eps:
  e=F(e);A=[[F(1),F(2)],[F(2),F(-1)]];Q=[[[(I[i][j]+s*e*A[i][j])for j in range(2)]for i in range(2)]for s in (-1,1)]
  assert all(q[0][0]>0 and det(q[0],q[1])>0 for q in Q)
  E=[{a for a in combinations(range(n),2)if pair_feasible(P,q,*a,True)}for q in Q]
  assert len(E[0]|E[1])==n*(n-1)//2,('near conformal fail',d['name'],e,E)
  covers.append([str(e),len(E[0]),len(E[1]),len(E[0]|E[1])])
 return {'name':d['name'],'n':n,'hull':h,'cells':[len(t)for t in C],'weak_edges':len(E0),'largest':max(map(len,C)),'triangle_budget':T,'extra_diagonals':extra,'exact_circle_tests':tests,'near_conformal_two_metric_covers':covers}

def circle(t):t=F(t);return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def arc(s):
 P=[circle(F(2*i+1-s,4*s))for i in range(s)]
 return P+[(F(10+s),F(1,113))]
def data(name,P,complete=True,largest=None,eps=()):
 d={'name':name,'points':[[str(x)for x in p]for p in P],'complete':complete}
 if largest:d['expect_largest']=largest
 if eps:d['epsilon']=list(eps)
 return d
r=F(1,3);outer=[(F(1),F(0)),(F(-3,5),F(4,5)),(F(-3,5),F(-4,5))];P6=outer+[tuple(r*x for x in p)for p in outer]
B=[data('exception-6-three-trapezoids',P6,True,4,['1/100','1/10000','1/1000000'])]
for s in [4,6,7,8,10,12,16]:
 B.append(data('arc-apex-'+str(s+1),arc(s),True,s,['1/1000000','1/100000000']if s==4 else []))
for n in [7,9,13]:
 P=[circle(F(2*i+1-n,n))for i in range(n)];B.append(data('one-circle-'+str(n),P,True,n))
for d in B:
 z=check(d);print('CHECK',json.dumps(z,separators=(',',':')),flush=True);print('STOCK',json.dumps(d,separators=(',',':')),flush=True)
