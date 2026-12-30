import sympy as s,itertools,json,collections
x=s.symbols('x');f=s.Poly(x**3-x/10,x,domain=s.QQ);g=s.Poly(x*x-1,x,domain=s.QQ);k=s.Rational(1,1000)
assert s.gcd(f,g).degree()==0
for h in range(3,13):
 P=[(-1+s.Rational(2*i,h-2),k*(-1+s.Rational(2*i,h-2))**2) for i in range(h-1)]+[(0,10+k)]
 Q=[a*f+b*g for a,b in P];groups={}
 for i,j in itertools.combinations(range(h),2):
  q=(Q[i]-Q[j]).monic();groups.setdefault(tuple(q.all_coeffs()),[]).append((i,j))
 roots=[]
 for co,pairs in groups.items():
  p=s.Poly.from_list(list(co),x,domain=s.QQ)
  rr=p.intervals(eps=s.Rational(1,10**45));assert all(k==1 for z,k in rr)
  roots.extend((a,b,pairs) for (a,b),k in rr)
 roots.sort(key=lambda r:(r[0],r[1]));assert all(a[1]<b[0] for a,b in zip(roots,roots[1:]))
 T=[roots[0][0]-1]+[(a[1]+b[0])/2 for a,b in zip(roots,roots[1:])]+[roots[-1][1]+1]
 W=[];switch=collections.Counter()
 for k0,t in enumerate(T):
  v=[q.eval(t) for q in Q];j=max(range(h),key=v.__getitem__);assert all(v[j]>z for i,z in enumerate(v) if i!=j)
  if not W:W.append(j)
  elif W[-1]!=j:
   a,b=sorted((W[-1],j));assert (a,b) in roots[k0-1][2];switch[a,b]+=1;W.append(j)
 assert len(W)==3*h-1 and len(switch)==h
 for i in range(h-2):assert switch[i,i+1]==3
 assert switch[0,h-1]==2 and switch[h-2,h-1]==2
 assert sum(switch.values())==3*h-2
 print(json.dumps(dict(h=h,distinct_pair_polynomials=len(groups),roots=len(roots),cells=len(T),length=len(W),bottom_edges=h-2,bottom_switches=3*(h-2),top_switches=4,word=''.join(chr(65+i) for i in W))))
