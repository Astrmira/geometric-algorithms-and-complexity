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
 d=F(D['d']);r=D['r'];k=r-3;h=F(D['scale']);u=F(D.get('u','0'));g=F(D.get('gap','0'))
 A=[F(x) for x in D['A']];B=[F(x) for x in D['B']]
 if D.get('perturb'):A[2]+=u*h**(k-1)
 if D.get('resonance'):B[2]+=F(12636)*h**3
 if D.get('tiny'):
  A[1]=A[0]+g;B[1]=B[0]+g*g
 m,n=len(A)-2,len(B)-2;off=m+2
 T=[h*x for x in A+B]+[F(x)for x in D['outsiders']];P=[(t,t*t+d*t**r)for t in T]
 assert T[:off+n+2]==sorted(set(T[:off+n+2]))
 assert k%2==0 or all(x>=0 for x in T[:off+n+2]) or all(x<=0 for x in T[:off+n+2])
 C={(i,j):coeff(P,(i,i+1,off+j,off+j+1))for i in range(m+1)for j in range(n+1)}
 # Sample actual fixed SPD slices through powers of 2. All checks rational.
 lo=max(abs(x)for x in T[:off+n+2]);hi=F(1,20);a=lo
 cand=[]
 while a<=hi:cand.append(a);a*=2
 for itr,a in enumerate(cand):
  gamma=-d*a
  Z={p:2*(a*X+W)/Y for p,(X,Y,W) in C.items()}
  def phi(t):return t+gamma*t**k
  assert all(phi(x)<phi(y)for x,y in zip(T[:off+n+1],T[1:off+n+2]))
  S={(i,j):sum(phi(T[e])for e in (i,i+1,off+j,off+j+1))for i,j in C}
  if len(set(S.values()))<len(S):continue
  order=sorted(S,key=S.get)
  if all(Z[u]<Z[v]for u,v in zip(order,order[1:])):break
 else:raise AssertionError('no order')
 if D.get('resonance'):assert itr>=1
 W=[((i-1,j-1),(i,j),i,j)for i in range(1,m+1)for j in range(1,n+1)]
 todo=W[:];bank=[];outs=0
 while todo:
  _,up,i,j=min(todo,key=lambda w:Z[w[1]]);E=[w for w in todo if Z[w[0]]<Z[up]]
  z=(max(Z[w[0]]for w in E)+Z[up])/2;b=-z/2;assert a>b*b
  for _,__,i,j in E:assert pair(P,(a,b,F(1)),i,off+j),(D,i,j);outs+=len(P)-2
  bank.append(len(E));todo=[w for w in todo if w not in E]
 return {'r':r,'node_scale':str(h),'actual_stock':len(P),'chosen_A':str(a),'rejected_A':itr,'endpoint_comparisons':len(C)*(len(C)-1)//2,'actual_SPD_outsiders':outs,'bank_size':len(bank),'two_sided':min(T[:off+n+2])<0<max(T[:off+n+2]),'extreme_gap':bool(D.get('tiny'))}
def check(d):return {'cases':[check_case(D)for D in d]}
if __name__=='__main__':
 from pathlib import Path
 print(json.dumps(check(json.loads(Path(__file__).with_name('stocks.json').read_text())),sort_keys=True))
