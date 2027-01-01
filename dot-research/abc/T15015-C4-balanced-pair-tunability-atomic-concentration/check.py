from fractions import Fraction as F
from itertools import combinations
import json
def dm(a,b):return a[0]*b[0],a[1]*b[0]+a[0]*b[1],a[2]*b[0]+2*a[1]*b[1]+a[0]*b[2]
def da(a,b):return tuple(x+y for x,y in zip(a,b))
def dn(a):return tuple(-x for x in a)
def ds(a,b):return da(a,dn(b))
def di(a):
 x,y,z=a;return 1/x,-y/(x*x),2*y*y/x**3-z/x**2
def dd(a,b):return dm(a,di(b))
def dc(x):return F(x),F(0),F(0)
def jet(t):
 t=(F(t),F(1),F(0));x=dd(ds(dc(1),dm(t,t)),da(dc(1),dm(t,t)));y=dd(dm(dc(2),t),da(dc(1),dm(t,t)));r=da(dc(1),dm(dc(F(1,100)),ds(dm(dc(4),dm(x,dm(x,x))),dm(dc(3),x))))
 return dm(r,x),dm(r,y)
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def geometry(t,u):
 P,Q=jet(t),jet(u);p=tuple(x[0]for x in P);q=tuple(x[0]for x in Q);V=sub(q,p);L=dot(V,V)
 def deriv(J,sg):
  x1=(V[0]*J[0][1]+V[1]*J[1][1])/L;x2=(V[0]*J[0][2]+V[1]*J[1][2])/L
  y1=sg*(V[0]*J[1][1]-V[1]*J[0][1])/L;y2=sg*(V[0]*J[1][2]-V[1]*J[0][2])/L
  assert y1>0
  return x1/y1,(x2*y1-x1*y2)/y1**3
 p1,p2=deriv(P,-1);q1,q2=deriv(Q,1)
 def transform(t):
  J=jet(t);X=sub(tuple(x[0]for x in J),p);return dot(X,V)/L,det(V,X)/L
 return p1,p2,q1,q2,transform
def pair(P,Q,i,j):
 p,q=P[i],P[j];m=tuple((x+y)/2 for x,y in zip(p,q));u=tuple((x-y)/2 for x,y in zip(p,q));L=[];U=[]
 def g(x):return Q[0]*x[0]**2+2*Q[1]*x[0]*x[1]+Q[2]*x[1]**2
 for k,x in enumerate(P):
  if k in(i,j):continue
  X=sub(x,m);y=det(u,X);assert y
  z=(g(u)-g(X))/y;(L if y>0 else U).append(z)
 return not L or not U or max(L)<min(U)
def coefficients(P,I):
 a,b,c,d=[P[i]for i in I];U=sub(c,a);W=sub(d,b);D=sub(b,a);v=det(U,W);t=det(D,W)/v;s=det(D,U)/v;assert 0<t<1 and 0<s<1
 x=t*(1-t);y=s*(1-s);J=x*U[0]**2-y*W[0]**2;K=2*(x*U[0]*U[1]-y*W[0]*W[1]);L=x*U[1]**2-y*W[1]**2
 assert K<0
 return J,K,L
def check_case(D):
 p1,p2,q1,q2,trans=geometry(F(D['p']),F(D['q']));assert p2+q2 and p2>0 and q2<0
 raw=D['A']+D['B']+D['outsiders'];P=[trans(F(t))for t in raw];m=len(D['A'])-2;n=len(D['B'])-2;off=m+2
 a=[-P[i][1]for i in range(off)];b=[P[i][1]for i in range(off,off+n+2)];assert a==sorted(set(a))and b==sorted(set(b))
 C={(i,j):coefficients(P,(i,i+1,off+j,off+j+1))for i in range(m+1)for j in range(n+1)}
 def weights(A):return (2+A*(2*p1*q1-p2))/4,(2+A*(2*p1*q1+q2))/4
 A0=F(D['A0']);A1=F(D['A1']);w0=weights(A0);w1=weights(A1);assert min(w0+w1)>0 and w0[0]/w0[1]!=w1[0]/w1[1]
 for itr in range(257):
  A=A0+(A1-A0)*itr/256;hp,hq=weights(A);B0=A*(p1-q1)/2
  S={p:hp*(a[p[0]]+a[p[0]+1])+hq*(b[p[1]]+b[p[1]+1])for p in C}
  if len(set(S.values()))<len(S):continue
  Z={p:B0+(A*x+l)/y for p,(x,y,l)in C.items()}
  order=sorted(S,key=S.get)
  if all(Z[u]<Z[v]for u,v in zip(order,order[1:])):break
 else:raise AssertionError('no tuned order')
 if D.get('resonant'):assert itr>0
 W=[((i-1,j-1),(i,j),i,j)for i in range(1,m+1)for j in range(1,n+1)];todo=W[:];bank=[];guard=0
 while todo:
  _,up,i,j=min(todo,key=lambda w:Z[w[1]])
  E=[w for w in todo if Z[w[0]]<Z[up]];z=(max(Z[w[0]]for w in E)+Z[up])/2;assert all(Z[w[0]]<z<Z[w[1]]for w in E)
  B=B0-z;assert A>B*B;Q=(A,B,F(1))
  for _,__,i,j in E:assert pair(P,Q,i,off+j),(D,i,j,z);guard+=len(P)-2
  bank.append(len(E));todo=[w for w in todo if w not in E]
 assert 100*len(bank)<=25*(m+1)*(n+1)-(m-1)*(n-1)
 return {'centers':[D['p'],D['q']],'core_sizes':[m,n],'unbalanced_sign':1 if p2+q2>0 else -1,'chosen_A':str(A),'rejected_A_candidates':itr,'different_weight_ratios':True,'exact_grid_order_comparisons':len(C)*(len(C)-1)//2,'full_stock':len(P),'bank_loads':bank,'bank_size':len(bank),'true_SPD_outsiders':guard}
def balanced():
 cases=[]
 for kind in ['circle','parabola','hyperbola']:
  if kind=='circle':
   ts=[F(x)for x in [-3,-2,-1,0,1,2,3]];P=[((1-t*t)/(1+t*t),2*t/(1+t*t))for t in ts];T=[(-y,x)for x,y in P];M=[[-1,0,0],[0,1,0],[0,0,1]]
  elif kind=='parabola':
   ts=list(range(-3,4));P=[(t,t*t)for t in ts];T=[(1,2*t)for t in ts];M=[[0,0,-1],[0,2,0],[-1,0,0]]
  else:
   ts=list(map(F,[1,2,3,4,5,6,7]));P=[(t,1/t)for t in ts];T=[(t,-1/t)for t in ts];M=[[2,0,0],[0,0,-1],[0,-1,0]]
  for p,t in zip(P,T):
   V=(1,p[0],p[1]);W=(-det(p,t),t[1],-t[0]);assert W==tuple(dot(row,V)for row in M)and dot(V,W)==0
  for i,j in combinations(range(len(P)),2):assert det(sub(P[j],P[i]),(T[i][0]+T[j][0],T[i][1]+T[j][1]))==0
  cases.append({'conic':kind,'sites':len(P),'balanced_pairs':len(P)*(len(P)-1)//2})
 return cases
def check(d):return {'tuned_blocks':[check_case(D)for D in d],'balanced_cliques':balanced()}
if __name__=='__main__':
 from pathlib import Path
 print(json.dumps(check(json.loads(Path(__file__).with_name('stocks.json').read_text())),sort_keys=True))
