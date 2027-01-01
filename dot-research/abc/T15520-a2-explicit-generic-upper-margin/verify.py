import json,random,itertools,math
from fractions import Fraction as F
def add(A,B,sg=1):
 C=A.copy()
 for m,v in B.items():
   C[m]=C.get(m,0)+sg*v
   if not C[m]:del C[m]
 return C
def mul(A,B):
 C={}
 for a,x in A.items():
   for b,y in B.items():
      m=tuple(sorted(a+b));C[m]=C.get(m,0)+x*y
 return {m:v for m,v in C.items() if v}
def prod(L):
 p={():1}
 for x in L:p=mul(p,x)
 return p
def detp(A):
 S={}
 for perm in itertools.permutations(range(len(A))):
    n=sum(perm[i]>perm[j] for i in range(len(A)) for j in range(i+1,len(A)))
    S=add(S,prod([A[i][j] for i,j in enumerate(perm)]),(-1)**n)
 return S
def substitute(p,j,s):
 C={}
 for m,v in p.items():
    k=m.count(j);m=tuple(x for x in m if x!=j);C[m]=C.get(m,0)+v*s**k
 return {m:v for m,v in C.items() if v}
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def n2(a):return dot(a,a)
def d2(a,b):return n2(sub(a,b))
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def segdist2(p,a,b):
 v=sub(b,a);w=sub(p,a);t=dot(v,w)
 if t<=0:return F(d2(p,a))
 if t>=n2(v):return F(d2(p,b))
 return F(det(v,w)**2,n2(v))
def meet(e,f,P):
 i,j=e;k,l=f;a,b=P[i],P[j];c,d=P[k],P[l]
 common=set(e)&set(f)
 if common:
    m=next(iter(common));x=next(v for v in e if v!=m);y=next(v for v in f if v!=m)
    return det(sub(P[x],P[m]),sub(P[y],P[m]))==0 and dot(sub(P[x],P[m]),sub(P[y],P[m]))>0
 if max(a[0],b[0])<min(c[0],d[0]) or max(c[0],d[0])<min(a[0],b[0]) or max(a[1],b[1])<min(c[1],d[1]) or max(c[1],d[1])<min(a[1],b[1]):return False
 return det(sub(b,a),sub(c,a))*det(sub(b,a),sub(d,a))<=0 and det(sub(d,c),sub(a,c))*det(sub(d,c),sub(b,c))<=0
def run():
 rng=random.Random(61107);stocks=[[(0,0),(2,0),(2,2),(0,2),(1,1),(1,0)],list(itertools.product(range(3),repeat=2)),[(-800,-100),(-750,65),(-700,-100),(-650,65),(0,-100),(25,65),(75,-65),(100,100)]]
 for _ in range(5):
    P=list(dict.fromkeys((rng.randrange(-5,6),rng.randrange(-5,6)) for i in range(13)))[:8]
    if len(P)>=6:stocks.append(P)
 stats={k:0 for k in ('stocks','points','polynomial_factors','grid_attempts','variables_specialized','old_strict_orders','new_distinct_pairs','new_noncollinear','new_noncocircular','third_site_separations','segment_separations','compatible_edges','max_new_bits')}
 for P in stocks:
    N=len(P);L=math.isqrt(max(d2(a,b) for a,b in itertools.combinations(P,2)))+1
    pairs=list(itertools.combinations(range(N),2));triples=list(itertools.combinations(range(N),3));quads=list(itertools.combinations(range(N),4))
    M=1+2*math.comb(len(pairs),2)+2*len(triples)+4*len(quads);D=128*L*M
    X=[tuple({():2*D*x-M,(2*i+j,):2} for j,x in enumerate(p)) for i,p in enumerate(P)]
    lengths=[]
    for i,j in pairs:
       a=add(X[i][0],X[j][0],-1);b=add(X[i][1],X[j][1],-1)
       lengths.append(add(mul(a,a),mul(b,b)))
    fs=[add(a,b,-1) for a,b in itertools.combinations(lengths,2)]
    for i,j,k in triples:
       a,b=add(X[j][0],X[i][0],-1),add(X[j][1],X[i][1],-1)
       c,d=add(X[k][0],X[i][0],-1),add(X[k][1],X[i][1],-1)
       fs.append(add(mul(a,d),mul(b,c),-1))
    for I in quads:
       A=[]
       for i in I:
          x,y=X[i];A.append([x,y,add(mul(x,x),mul(y,y)),{():1}])
       fs.append(detp(A))
    assert all(fs);stats['stocks']+=1;stats['points']+=N;stats['polynomial_factors']+=len(fs)
    vals=[]
    for j in range(2*N):
       for s in range(M+1):
          stats['grid_attempts']+=1;new=[]
          for f in fs:
             g=substitute(f,j,s)
             if not g:break
             new.append(g)
          if len(new)==len(fs):vals.append(s);fs=new;break
       else:raise AssertionError('all excluded')
       stats['variables_specialized']+=1
    assert all(len(f)==1 and () in f for f in fs)
    Qint=[tuple(2*D*x-M+2*vals[2*i+j] for j,x in enumerate(p)) for i,p in enumerate(P)]
    Q=[tuple(F(x,2*D) for x in p) for p in Qint]
    assert all(d2(p,q)<=F(1,64*L)**2 for p,q in zip(P,Q))
    stats['max_new_bits']=max(stats['max_new_bits'],max(max(abs(x.numerator).bit_length(),x.denominator.bit_length()) for q in Q for x in q))
    old=[d2(P[i],P[j]) for i,j in pairs];new=[d2(Qint[i],Qint[j]) for i,j in pairs]
    assert len(set(new))==len(pairs);stats['new_distinct_pairs']+=len(new)
    for i,j in itertools.combinations(range(len(pairs)),2):
      if old[i]!=old[j]:assert (old[i]<old[j])==(new[i]<new[j]);stats['old_strict_orders']+=1
    for i,j,k in triples:assert det(sub(Qint[j],Qint[i]),sub(Qint[k],Qint[i]));stats['new_noncollinear']+=1
    for I in quads:
       a=[ [Qint[i][0],Qint[i][1],n2(Qint[i]),1] for i in I]
       v=sum((-1)**sum(perm[i]>perm[j] for i in range(4) for j in range(i+1,4))*math.prod(a[i][perm[i]] for i in range(4)) for perm in itertools.permutations(range(4)))
       assert v;stats['new_noncocircular']+=1
    eligible=[]
    for i,j in pairs:
       ds=[segdist2(p,P[i],P[j]) for k,p in enumerate(P) if k not in (i,j)]
       if min(ds)==0:continue
       assert min(ds)>=F(1,L*L);stats['third_site_separations']+=len(ds);eligible.append((i,j))
       assert all(segdist2(q,Q[i],Q[j])>0 for k,q in enumerate(Q) if k not in (i,j))
    for e,f in itertools.combinations(eligible,2):
       if meet(e,f,P):continue
       stats['compatible_edges']+=1;assert not meet(e,f,Q)
       if len(set(e+f))==4:
          a,b=e;c,d=f;mind=min(segdist2(P[a],P[c],P[d]),segdist2(P[b],P[c],P[d]),segdist2(P[c],P[a],P[b]),segdist2(P[d],P[a],P[b]))
          assert mind>=F(1,L*L);stats['segment_separations']+=1
 print(json.dumps(stats,sort_keys=True,indent=2))
if __name__=='__main__':run()
