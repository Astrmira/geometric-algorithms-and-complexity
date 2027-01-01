from fractions import Fraction as Q
from math import factorial,prod
import json

def exp_bounds(x,n=40):
 assert 0<=x<n+2
 t=Q(1);s=t
 for j in range(1,n+1):t=t*x/j;s+=t
 first=t*x/(n+1)
 return s,s+first/(1-x/(n+2))

def slack(L,rates):
 A=[Q(1)]+[Q(0)]*(L-1);H=Q(1);c=0
 for m,w in sorted(rates):
  B=[]
  for s in range(L):
   B.append(sum(A[s-j*m]*w**j/factorial(j)for j in range(s//m+1)));c+=s//m+1
  H+=sum(Q(L-s-m,L)*(B[s]-A[s])for s in range(L-m))
  A=B
 return H,c

def witness():
 z=Q(1146192,1000000);lo,hi=exp_bounds(z)
 assert hi<z+2
 pure_lower=z/3+(1+z/3)/(z+2)
 assert pure_lower>Q(821345,1000000)
 cases=[]
 for L,rates,upper in [(6,[(1,Q(3,20)),(2,Q(107,100))],Q(821334,1000000)),(12,[(1,Q(1,10)),(2,Q(1,20)),(3,Q(1,10)),(4,Q(51,50))],Q(821327,1000000))]:
  H,c=slack(L,rates)
  if L==6:
   mu,lam=rates[0][1],rates[1][1]
   assert H==1+sum(Q(5-j,6)*mu**j/factorial(j)for j in range(1,5))+lam*(Q(1,3)+mu/6)
  else:
   assert H==Q(227244596610921067,145152000000000000)
  lam=sum(w for m,w in rates);mean=sum(Q(m,L)*w for m,w in rates)
  lo,hi=exp_bounds(lam)
  lower=mean+H/hi;bound=mean+H/lo
  assert lower<bound<upper<pure_lower
  cases.append(dict(grid=L,total_rate=str(lam),mean_sum=str(mean),H=str(H),certified_upper=str(upper),polynomial_terms=c,decimal_interval=[format(float(lower),'.12f'),format(float(bound),'.12f')]))
 # Exact old 1/2 comparison: 2*atanh(1/3)>2/3; e>8/3 via Taylor terms.
 elo,ehi=exp_bounds(Q(1));assert elo>Q(8,3)
 return dict(one_third_lower=str(Q(821345,1000000)),witnesses=cases)

def finite_residual():
 a,b=Q(801,1000),Q(802,1000)
 lo,hi=exp_bounds(2*a-a*a/2);assert hi<2+2*a
 lo,hi=exp_bounds(2*b-b*b/2);assert lo>2+2*b
 lo,hi=exp_bounds(Q(2));assert lo>6
 lower=5*a/8-3*a*a/16+(1+3*b/4)/(2+2*b)
 assert lower>Q(824,1000)>Q(822,1000)
 S=[]
 A=Q(1,4);B=Q(3,8)
 for n in range(6):
  for m in range(6):
   if n+m==0:continue
   sm=n*A+m*B;ma=B if m else A;L=1-sm-ma
   if L>0:S.append((n,m,L,max(sm+B,1-max(ma,B))-max(sm,1-ma)))
 assert S==[(0,1,Q(1,4),Q(1,8)),(1,0,Q(1,2),-Q(1,8)),(2,0,Q(1,4),Q(1,8))]
 return dict(x_bracket=[str(a),str(b)],loss_lower=str(lower),unsaturated_inventory=[[n,m,str(L),str(ch)]for n,m,L,ch in S])

def hessian():
 n=0;kink=0
 for k in range(2,121):
  a=Q(1,k+1);assert factorial(k-1)<=Q(k,2)**(k-1)
  assert (Q(1,2))/(1-Q(k,2*(k+1)))==Q(k+1,k+2)<1
  eta=[(a/2,Q(1)),(a,-Q(1,2))]
  s=sum(w*v*min(x,y)for x,w in eta for y,v in eta)
  t=sum(w*v*max(x+y-a,0)for x,w in eta for y,v in eta)
  assert s==a/4 and t==-a/4
  for j in range(k+3):
   def f(extra):
    total=j*a+sum(extra);M=max([a]*int(j>0)+list(extra)+[0])
    return max(total,1-M)
   for u in [a/4,a/2,a]:
    for v in [a/4,a/2,a]:
     first=f([u])-f([])
     assert first==(-u if j==0 else u if j>=k else 0)
     second=f([u,v])-f([u])-f([v])+f([])
     assert second==(min(u,v)if j==0 else max(0,u+v-a)if j==k-1 else 0)
     n+=1
 for N in range(5,201):
  a=Q(1,N)
  allowed=[j*a/2 for j in range(3,N+1)if j*a/2>Q(1,3)or j%2==0]
  assert all(b>3*a/2 for b in allowed)
  S=(N-3)*a;M=a
  for b in allowed:
   u=3*a/2
   F=lambda z:max(S+z,1-max(M,z))
   chord=((b-u)*F(a)+(u-a)*F(b))/(b-a)
   assert F(u)<chord;kink+=1
 return dict(reciprocal_arities=119,literal_insertion_differences=n,finite_support_gap_kinks=kink)
if __name__=='__main__':print(json.dumps(dict(witness=witness(),finite_residual=finite_residual(),hessian=hessian()),sort_keys=True))
