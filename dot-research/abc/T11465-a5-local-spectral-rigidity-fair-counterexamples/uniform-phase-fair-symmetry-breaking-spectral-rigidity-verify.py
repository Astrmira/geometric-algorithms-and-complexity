import json
from fractions import Fraction as F
from collections import Counter
import sympy as S
checks=0
def eq(a,b):
 global checks
 assert a==b,(a,b)
 checks+=1
def gt(a,b):
 global checks
 assert a>b,(a,b)
 checks+=1
# Formal symbolic coefficients for every n,m and all deviations.
a,b,d,V,t,x,m,n,L,D,W,K,P=S.symbols('a b d V t x m n L D W K P')
S0=a*(a-b);E=a*a-b*S0
Delta=S0+2*(a-b)*d*x+(d*d-V)*x*x
w=(a*a+2*a*d*x+d*d*x*x-E-t*x*x)/Delta
eq(S.factor(S.diff(w,x).subs(x,0)-2*(a-b*(a-b))*d/S0),0)
eq(S.factor(S.diff(w,x,2).subs(x,0)/2-((1-b)*d*d+b*V-t-4*(a-b)*(a-b*(a-b))*d*d/S0)/S0),0)
eq(S.factor((1-b-4*(a-b*(a-b))/a+3-3*b+4*b/m).subs(a,m*b)),0)
# Variance after using E[LD]=-E[D^2]/m and a/m=b.
eq(S.factor((a*a*L+2*a*b*(-D/m)+b*b*D - (a*a*L-b*b*D)).subs(a,m*b)),0)
eq(S.factor(-3+3*b-4*b/m+((n*a*a+b*b)+b*b)/a +2*(1-b+b/m)).subs(n,(1-b)/a).subs(a,m*b).simplify(),0)
p=n/(2*n+1);bb=1/(2*n+1)
c=(1-p)/p;j=lambda k:k/p-n
Vbar=S.factor(p*(j(0)**2+j(n-1)**2)+(1-p)*(j(0)**2+j(n)**2))
eq(S.factor(Vbar-(2*n**3+n+1)/n),0)
coef=S.factor((-3+bb)*c+bb*Vbar)
eq(S.factor(coef-(2*n**3-6*n**2-7*n-1)/(n*(2*n+1))),0)
s=S.symbols('s')
eq(S.expand((2*n**3-6*n*n-7*n-1).subs(n,s+4)),2*s**3+18*s*s+41*s+3)

def family(n,x):
 b=F(1,2*n+1);a=2*b;p=n*b;c=(1-p)/p
 pi=[p,1-p];d=[-c,F(1)];r=[a+x*v for v in d]
 ks=[[0,n-1],[0,n]];js=[[F(k,p)-n for k in K] for K in ks]
 for i in range(2):eq(sum(js[i]),d[i])
 vs=[sum(j*j for j in J) for J in js]
 bpieces=[[b+x*j for j in J] for J in js]
 for i in range(2):
  eq(sum(bpieces[i]),r[i])
  for f in bpieces[i]:gt(f,F(0))
 deltas=[r[i]**2-sum(f*f for f in bpieces[i]) for i in range(2)]
 for delta in deltas:gt(delta,F(0))
 e=(sum(pi[i]*r[i]**2/deltas[i] for i in range(2))-b)/sum(pi[i]/deltas[i] for i in range(2))
 X=[pi[i]*(r[i]**2-e)/deltas[i] for i in range(2)]
 for i in range(2):
  gt(X[i],F(0));gt(pi[i],X[i])
  eq((r[i]**2*(pi[i]-X[i])+X[i]*sum(f*f for f in bpieces[i]))/pi[i],e)
 eq(sum(X),b);eq((n-1)*X[0]+n*X[1],pi[0]-X[0])
 eq((n+1)*X[0]+n*X[1],pi[1]-X[1])
 e0=a*(n*a*a+b*b);gt(e,e0)
 cross=F(0)
 for i in range(2):
  for k,f in zip(ks[i],bpieces[i]):
   lo=k*r[0]+(f if i==0 else 0)
   hi=(n-k)*r[1]+(f if i==1 else 0)
   eq(lo+hi,F(1));cross+=X[i]*lo*hi
 need0=pi[0]*pi[1]*(r[0]*r[1]/a-e);gt(need0,cross)
 for q in [1,2,10,100]:
  need=pi[0]*pi[1]*((q+r[0])*(q+r[1])/(q+a)-q-e)
  gt(need,need0)
 return dict(n=n,x=x,b=b,a=a,pi=pi,c=c,d=d,r=r,ks=ks,js=js,vs=vs,bpieces=bpieces,e=e,e0=e0,X=X,cross=cross,need0=need0)
banks=0
for n in range(4,101):
 for sign in [1,-1]:
  for scale in [1000,10000]:
   z=family(n,F(sign,scale*n*n));banks+=1

# Literal finite sparse table at x=1/360, no virtual or duplicated columns.
R=family(4,F(1,360));T=2520
eq(R['e'],F(653,14000));eq(R['e']-R['e0'],F(37,10206000))
eq(R['cross'],F(1973,126000));eq(R['need0'],F(78329,1814400))
eq(R['need0']-R['cross'],F(249589,9072000))
pi,X=R['pi'],R['X']; r=R['r']
sizes=[int(T*p) for p in pi]; counts=[int(T*y) for y in X]
eq(sizes,[1120,1400]);eq(counts,[57,223])
for i in range(2):eq(F(sizes[i],T),pi[i]);eq(F(counts[i],T),X[i])
columns=[[] for _ in range(T)];labels=[0]*sizes[0]+[1]*sizes[1]
split_ids=[list(range(counts[0])),list(range(sizes[0],sizes[0]+counts[1]))]
unsplit_ids=[iter(range(counts[0],sizes[0])),iter(range(sizes[0]+counts[1],T))]
rows=[]
for ty in range(2):
 for c in split_ids[ty]:
  for k,f in zip(R['ks'][ty],R['bpieces'][ty]):
   row={c:f}
   for label,number in [(0,k),(1,4-k)]:
    for _ in range(number):
     col=next(unsplit_ids[label])
     assert col not in row
     row[col]=r[label]
   eq(len(row),5);eq(sum(row.values()),F(1))
   for col,v in row.items():columns[col].append(v)
   rows.append(row)
for it in unsplit_ids: eq(list(it),[])
eq(len(rows),560)
for i,col in enumerate(columns):
 eq(sum(col),r[labels[i]])
 eq(len(col),2 if i in split_ids[labels[i]] else 1)
for label in range(2):
 eq(sum(sum(v*v for v in col) for i,col in enumerate(columns) if labels[i]==label)/sizes[label],R['e'])
cross=sum(sum(v for c,v in row.items() if labels[c]==0)*sum(v for c,v in row.items() if labels[c]==1) for row in rows)/T
eq(cross,R['cross'])
# q pure-core translation of a literal array.
for q in [1,2,3]:
 allrows=rows+[{i:F(1)} for i in range(T) for _ in range(q)]
 eq(F(len(allrows),T),q+R['a'])
 C=[F(0)]*T;energy=[F(0)]*T
 for row in allrows:
  eq(sum(row.values()),F(1))
  for col,v in row.items(): C[col]+=v;energy[col]+=v*v
 for i in range(T):eq(C[i],q+r[labels[i]])
 for label in range(2):eq(sum(e for i,e in enumerate(energy) if labels[i]==label)/sizes[label],q+R['e'])
print(json.dumps(dict(symbolic_identities=8,families_checked=banks,T=T,residual_rows=len(rows),column_counts=sizes,split_counts=counts,residual_entries=sum(len(row) for row in rows),fair_energy=str(R['e']),euclid=str(R['e0']),gap=str(R['e']-R['e0']),raw_cross=str(R['cross']),min_required_cross=str(R['need0']),cross_deficit=str(R['need0']-R['cross']),checks=checks),separators=(',',':')))
