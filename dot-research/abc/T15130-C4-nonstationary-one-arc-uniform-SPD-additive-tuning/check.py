from fractions import Fraction as F
from itertools import combinations
import json
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def pair(P,Q,i,j):
 p,q=P[i],P[j];m=tuple((x+y)/2 for x,y in zip(p,q));u=tuple((x-y)/2 for x,y in zip(p,q));L=[];U=[]
 def g(x):return Q[0]*x[0]**2+2*Q[1]*x[0]*x[1]+Q[2]*x[1]**2
 for k,x in enumerate(P):
  if k in(i,j):continue
  X=sub(x,m);y=det(u,X);assert y
  z=(g(u)-g(X))/y;(L if y>0 else U).append(z)
 return not L or not U or max(L)<min(U)
def coeff(P,I):
 a,b,c,d=[P[i]for i in I];U=sub(c,a);W=sub(d,b);D=sub(b,a);den=det(U,W);t=det(D,W)/den;s=det(D,U)/den;assert 0<t<1 and 0<s<1
 x=t*(1-t);y=s*(1-s)
 a=x*U[0]**2-y*W[0]**2;c=x*U[1]**2-y*W[1]**2;b=2*(x*U[0]*U[1]-y*W[0]*W[1])
 assert b<0
 return a,b,c
def check_case(D):
 kap=F(D['kappa']);d=F(D['d']);h=F(D['scale'])
 if D.get('corner'):
  eta=h**4;A=[F(0),eta,F(1)+F(269,2)*h**3,F(2)+F(4225,16)*h**3-eta,F(2)+F(4225,16)*h**3];B=[F(3),F(3)+eta,F(7,2),F(4)-eta,F(4)]
 else:A=[F(x)for x in D['A']];B=[F(x)for x in D['B']]
 m,n=len(A)-2,len(B)-2;off=m+2;T=[h*x for x in A+B]+[F(x)for x in D['outsiders']];P=[(t,t*t+kap*t**4+d*t**5)for t in T]
 assert T[:off+n+2]==sorted(set(T[:off+n+2]))
 C={(i,j):coeff(P,(i,i+1,off+j,off+j+1))for i in range(m+1)for j in range(n+1)}
 A0=F(D['A0']);A1=F(D['A1'])
 for itr in range(257):
  a=A0+(A1-A0)*itr/256;D0=1-kap*a;assert a>0 and D0>0;gamma=-d*a/(2*D0)
  Z={p:2*(a*X+W)/Y for p,(X,Y,W)in C.items()}
  def trans(t):return t/D0-gamma*(t/D0)**2
  def phi(t):return t+gamma*t*t
  S={(i,j):sum(phi(T[e])for e in (i,i+1,off+j,off+j+1))for i,j in C}
  if len(set(S.values()))<len(S):continue
  order=sorted(S,key=S.get);Z1={p:trans(z)for p,z in Z.items()}
  if all(Z[u]<Z[v] and Z1[u]<Z1[v]for u,v in zip(order,order[1:])):break
 else:raise AssertionError('no one-arc order')
 W=[((i-1,j-1),(i,j),i,j)for i in range(1,m+1)for j in range(1,n+1)];todo=W[:];bank=[];guards=0
 while todo:
  _,up,i,j=min(todo,key=lambda w:Z[w[1]]);E=[w for w in todo if Z[w[0]]<Z[up]];z=(max(Z[w[0]]for w in E)+Z[up])/2;b=-z/2;assert a>b*b
  for _,__,i,j in E:assert pair(P,(a,b,F(1)),i,off+j),(D,i,j);guards+=len(P)-2
  bank.append(len(E));todo=[w for w in todo if w not in E]
 if D.get('corner'):assert len(bank)<=3
 return {'kappa':str(kap),'d':str(d),'core_sizes':[m,n],'actual_stock':len(P),'chosen_A':str(a),'rejected_A':itr,'endpoint_order_comparisons':len(C)*(len(C)-1)//2,'actual_SPD_outsiders':guards,'bank_size':len(bank),'two_5site_rank1_obstruction_repair':bool(D.get('corner'))}
def check(d):return {'cases':[check_case(D)for D in d]}
if __name__=='__main__':
 from pathlib import Path
 print(json.dumps(check(json.loads(Path(__file__).with_name('stocks.json').read_text())),sort_keys=True))
