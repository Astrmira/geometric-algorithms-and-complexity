from fractions import Fraction as F
import random,json,math
from itertools import product
import sympy as S
checks=0
def eq(a,b):
 global checks
 assert a==b,(a,b)
 checks+=1
def ge(a,b):
 global checks
 assert a>=b,(a,b)
 checks+=1
def gt(a,b):
 global checks
 assert a>b,(a,b)
 checks+=1
a,b,K,s,n,m=S.symbols('a b K s n m')
g=a-a*s+s*s-(1-K)*(s-a)/(1-a)
eq(S.factor(g.subs(s,1)-K),0)
eq(S.factor((g.subs(s,a+b)-K-b*(2*a-(1-K)/(1-a))).subs(K,a*(1-b)+b*b)),0)
eq(S.factor(((-3+2*b/a)*(1-b)+(a*(n*a*a+b*b)-a*b*b)/(a*a)-2*b/a+2*(1-b+b/m)).subs(n,(1-b)/a).subs(a,m*b)),0)
rng=random.Random(85216)
stats=dict(banks=0,column_partitions=0,arbitrary_rows=0,vertex_paths=0,pure_vertices=0,good_vertices=0,bad_vertices=0,max_support=0,multi_vertex_rows=0,charge_deficit_columns=0,jensen_nonzero_rows=0,score_increment_nonzero=0)
for n in [2,3,4,5,6,7,9]:
 for m in [2,3,7,12]:
  stats['banks']+=1
  b=F(1,n*m+1);a=m*b;K=n*a*a+b*b
  ug=lambda s:a-a*s+s*s-(1-K)*(s-a)/(1-a)
  gap=min(K-ug(1-k*a) for k in range(1,n))
  gt(gap,0)
  # Small exact perturbation with ample room from every branch degeneracy.
  eps=min(b,a-b,gap,1-(n*a),((n+1)*a-1))/(1000*(n+1))
  ds=[-eps,-eps/2,F(0),eps/2,eps];rs=[a+d for d in ds]
  c=[1-2*d/a for d in ds];la=[-K+2*b*d/a for d in ds];eta=[x+y for x,y in zip(c,la)]
  def phi(s,i):return max(F(0),s-rs[i])/(1-rs[i])
  def price(s,i):return c[i]*s*s+la[i]*s-eta[i]*phi(s,i)
  for i in range(5):
   gt(c[i],0);gt(eta[i],0);eq(price(F(1),i),0)
   # Check arbitrary full columns with q=0 through q=6 and nonpure fragments.
   for q in range(7):
    r=rs[i];den=r.denominator;total=int((q+r)*den)
    for it in range(10):
     rem=total;col=[]
     while rem:
      j=rng.randrange(1,min(den,rem)+1);col.append(F(j,den));rem-=j
     eq(sum(col),q+r)
     z=sum(phi(x,i) for x in col);ge(q,z)
     stats['column_partitions']+=1
     if z<q:stats['charge_deficit_columns']+=1
  def check_vertex(v,labels):
   stats['vertex_paths']+=1
   eq(sum(v),F(1));supp=sum(x>0 for x in v);ge(n+1,supp);stats['max_support']=max(stats['max_support'],supp)
   k=sum(s==rs[i] for s,i in zip(v,labels));x=[(s,i) for s,i in zip(v,labels) if s>0 and s!=rs[i]]
   eq(len(x),1)
   f=sum(price(s,i) for s,i in zip(v,labels));ph=sum(phi(s,i) for s,i in zip(v,labels));ge(1,ph)
   if x[0][0]==1:
    eq(k,0);eq(f,0);eq(ph,1);stats['pure_vertices']+=1
   elif k==n:
    s,i=x[0];ge(rs[i],s);eq(ph,0);stats['good_vertices']+=1
    d=sum(ds[i] for z,i in zip(v,labels) if z==rs[i]);D=ds[i]
    big=[ds[i] for z,i in zip(v,labels) if z==rs[i]]
    qd=(-3+2*b/a)*sum(t*t for t in big)+((a*d+b*D)**2-b*b*D*D)/(a*a)
    eq(f-qd,-2/a*(sum(t**3 for t in big)+D*d*d))
   else:
    ge(n-1,k);ge(k,1);gt(x[0][0],rs[x[0][1]]);ge(-gap/2,f);stats['bad_vertices']+=1
  # Independently create threshold/remainder vertices of every allowed type.
  for k in range(n+1):
   for it in range(15):
    labels=[rng.randrange(5) for _ in range(k+1)]
    v=[rs[i] for i in labels[:-1]];v.append(1-sum(v))
    check_vertex(v,labels)
  # Recursive endpoint decomposition of actual chosen branch boxes.
  def decomp(row,bounds):
   non=[i for i,(s,(lo,hi)) in enumerate(zip(row,bounds)) if lo<s<hi]
   if len(non)<=1:return [(F(1),row)]
   i,j=non[:2];ss,tt=row[i],row[j];li,hi=bounds[i];lj,hj=bounds[j]
   plus=min(hi-ss,tt-lj);minus=min(ss-li,hj-tt);gt(plus,0);gt(minus,0)
   r1=list(row);r2=list(row)
   r1[i]+=plus;r1[j]-=plus;r2[i]-=minus;r2[j]+=minus
   alpha=minus/(plus+minus)
   return [(alpha*w,v) for w,v in decomp(r1,bounds)]+[((1-alpha)*w,v) for w,v in decomp(r2,bounds)]
  def actual(row,labels):
   stats['arbitrary_rows']+=1
   eq(sum(row),F(1))
   bounds=[(F(0),rs[i]) if s<=rs[i] else (rs[i],F(1)) for s,i in zip(row,labels)]
   parts=decomp(row,bounds);eq(sum(w for w,v in parts),1)
   if len(parts)>1:stats['multi_vertex_rows']+=1
   for w,v in parts:
    gt(w,0)
    for s,(lo,hi) in zip(v,bounds):ge(s,lo);ge(hi,s)
    check_vertex(v,labels)
   for j,i in enumerate(labels):
    eq(sum(w*v[j] for w,v in parts),row[j])
    eq(sum(w*phi(v[j],i) for w,v in parts),phi(row[j],i))
   p=sum(price(s,i) for s,i in zip(row,labels))
   pp=sum(w*sum(price(s,i) for s,i in zip(v,labels)) for w,v in parts)
   J=pp-p
   V=sum(w*sum(c[i]*(v[j]-row[j])**2 for j,i in enumerate(labels)) for w,v in parts)
   eq(J,V);ge(J,0)
   y=sum(s*ds[i] for s,i in zip(row,labels))
   Y=lambda v:sum(s*ds[i] for s,i in zip(v,labels))
   diff=sum(w*Y(v)**2 for w,v in parts)-y*y
   eq(diff,sum(w*(Y(v)-y)**2 for w,v in parts));ge(diff,0)
   ge(4*(n+1)*eps*eps*J/min(c),diff)
   for w,v in parts:
    ge(4*(n+1)*sum((s-t)**2 for s,t in zip(v,row)),sum(abs(s-t) for s,t in zip(v,row))**2)
   if J>0:stats['jensen_nonzero_rows']+=1
   if diff>0:stats['score_increment_nonzero']+=1
  for it in range(30):
   # At most seven actual entries; the decomposition nevertheless covers
   # arbitrary branch assignments and highly nonpure rows.
   l=rng.randrange(1,8)
   z=[rng.randrange(1,200) for _ in range(l)]
   row=[F(t,sum(z)) for t in z];labels=[rng.randrange(5) for t in z]
   actual(row,labels)
  for it in range(10):
   # Many threshold entries and a small number of fractional boxes.
   k=max(0,n-2)
   labels=[rng.randrange(5) for q in range(k+3)]
   row=[rs[i] for i in labels[:k]];remainder=F(1)-sum(row)
   row.extend([remainder/3]*3);actual(row,labels)
print(json.dumps(dict(stats,checks=checks,symbolic_identities=3),separators=(',',':')))
