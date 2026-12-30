from fractions import Fraction as Q
import json

def add(a,b):
    return [x+y for x,y in zip(a+[Q(0)]*(max(len(a),len(b))-len(a)),b+[Q(0)]*(max(len(a),len(b))-len(b)))]
def scale(a,b): return [x*b for x in a]
def mul(a,b):
    c=[Q(0)]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b): c[i+j]+=x*y
    return c
def sub(a,b): return add(a,scale(b,-1))
def val(a,t):
    r=Q(0)
    for x in reversed(a): r=r*t+x
    return r
def der(a): return [i*a[i] for i in range(1,len(a))]
def cubic(a): return mul(mul(a,a),a)
F1=sub(mul([Q(1),Q(1)],[Q(1),Q(1)]),scale(cubic([Q(1),Q(1)]),Q(3,4)))
F2=add(mul([Q(-1),Q(1)],[Q(-1),Q(1)]),scale(cubic([Q(-1),Q(1)]),Q(3,4)))
assert sub(F1,F2)==[0,Q(-1,2),0,Q(-3,2)]

def hermite(a,b):
    L=b-a; u=[-a/L,1/L]; u2=mul(u,u); u3=mul(u2,u)
    h00=add(add(scale(u3,2),scale(u2,-3)),[Q(1)])
    h10=add(add(u3,scale(u2,-2)),u)
    h01=add(scale(u3,-2),scale(u2,3))
    h11=sub(u3,u2)
    return add(add(scale(h00,val(F1,a)),scale(h10,L*val(der(F1),a))),
               add(scale(h01,val(F2,b)),scale(h11,L*val(der(F2),b))))
def factor_double(p,t):
    A=p[3]; B=p[2]+2*t*A
    assert mul(mul([-t,Q(1)],[-t,Q(1)]),[B,A])==p
    return A,B


from itertools import permutations
# Use upper-envelope tie stock, equivalently negate for the lower convention.
for n in range(1,6):
 step=Q(1,10000*(n+1));tang=[];bank=[F1,F2]
 for j in range(1,n+1):
  a=-1+j*step;b=1+j*step;g=hermite(a,b);bank.append(g);tang.append((a,b))
  A,B=factor_double(sub(g,F1),a);C,D=factor_double(sub(g,F2),b)
  assert A>0 and -B/A>0 and C<0 and -D/C<0
 seq=[];margins=[];ties=[]
 for i in (0,1):
  X=[z[i] for z in tang];seq.append((X[0]-step/2,i,None))
  for j,t in enumerate(X):
   seq.append((t,i,j+2));seq.append((t+step/2,i,None))
 for t,i,j in seq:
  values=[val(p,t) for p in bank]
  assert all(v<values[i] for k,v in enumerate(values) if k not in (i,j))
  if j is not None:assert values[j]==values[i];ties.append((i,j))
  margins.extend(values[i]-v for k,v in enumerate(values) if k not in (i,j))
 eps=min(margins)/(2*(n+2))
 cnt=lengthsum=best=0;tests=0
 values=[([val(p,t) for p in bank],i,j) for t,i,j in seq]
 for order in permutations(range(n+2)):
  rank={j:k for k,j in enumerate(order)}
  out=[]
  for V,i,j in values:
   W=[v+eps*rank[k] for k,v in enumerate(V)]
   k=max(range(len(W)),key=lambda k:W[k])
   assert all(W[k]>v for k2,v in enumerate(W) if k2!=k);tests+=len(W)-1
   if j is None:assert k==i
   else:assert k==(j if rank[j]>rank[i] else i)
   if not out or out[-1]!=k:out.append(k)
  lengthsum+=len(out);best=max(best,len(out));cnt+=1
 assert lengthsum==cnt*(2+2*n)
 print(json.dumps(dict(donors=n,original_strict_runs=2+2*n,permutations=cnt,
   expected_compressed_length=str(Q(lengthsum,cnt)),max_compressed_length=best,exact_comparisons=tests),sort_keys=True))
