import sympy as s,itertools,json,math
x=s.symbols('x')
def bank(n):
 if n==2:return [s.Poly(0,x),s.Poly(x*x-1,x)],None
 if n==3:return [s.Poly(0,x),s.Poly(-(x-3)**2+s.Rational(1,100),x),s.Poly(-2*(x-1)**2+s.Rational(1,100),x)],None
 m=n-2;e=s.Rational(1,1000*(m+1)**6)
 Q=[s.Poly(x*x+s.Rational(1,4),x),s.Poly(-x*x-s.Rational(1,4),x)]
 for i in range(1,m+1):
  a=s.Rational(1-i*i,1+i*i);b=s.Rational(2*i,1+i*i)
  Q.append(s.Poly(a*x*x+(b+e)*x-a/4,x))
 return Q,e
for n in range(2,17):
 Q,e=bank(n);P=[s.Poly(x*q.as_expr(),x,domain=s.QQ) for q in Q];R=[];diff={}
 for i,j in itertools.combinations(range(n),2):
  p=P[i]-P[j];diff[i,j]=p
  for (a,b),mu in p.intervals(eps=s.Rational(1,10**40)):
   assert mu==1
   R.append((a,b,[(i,j)]))
 R.sort(key=lambda r:(r[0],r[1]));groups=[]
 for a,b,r in R:
  if groups and a<=groups[-1][1]:
   c,d,q=groups[-1];A=max(a,c);B=min(b,d)
   g=s.gcd(diff[r[0]],diff[q[0]])
   assert (g.eval(A)==0 if A==B else g.count_roots(A,B)==1)
   groups[-1]=(A,B,q+r)
  else:groups.append((a,b,r))
 assert (0,0) in [(a,b) for a,b,g in groups]
 T=[groups[0][0]-1]+[(a[1]+b[0])/2 for a,b in zip(groups,groups[1:])]+[groups[-1][1]+1];W=[];neg=[];pos=[]
 for t in T:
  v=[p.eval(t) for p in P];k=max(range(n),key=v.__getitem__);assert all(v[k]>w for i,w in enumerate(v) if i!=k)
  if not W or k!=W[-1]:W.append(k)
  A=neg if t<0 else pos
  if not A or A[-1]!=k:A.append(k)
 expected=4 if n==2 else 7 if n==3 else 4*n-6
 assert len(W)==expected,(n,W,expected)
 if n>=4:
  assert len(neg)==len(pos)==2*n-3 and all(P[i].eval(0)==0 for i in range(n))
  assert neg[0]==neg[-1]==1 and pos[0]==pos[-1]==0
 print(json.dumps(dict(n=n,epsilon=str(e),pair_root_instances=len(R),root_groups=len(groups),cells=len(T),negative=len(neg),positive=len(pos),length=len(W),word=''.join(chr(65+i) for i in W))))
