import itertools,json,os
from fractions import Fraction as F
from ballutil import det,dot
assert __debug__
D=os.path.dirname(os.path.abspath(__file__))
def circuit(V,J):
 r=[0]*16
 for k,i in enumerate(J):r[i]=(-1)**k*det([V[j]for j in J if j!=i])
 return r
def null3(V):return [(-1)**k*det([[x[j]for j in range(4)if j!=k]for x in V])for k in range(4)]
def dual(V,C,src):
 z=[0]*16
 for a,(J,m) in zip(C,src):
  r=circuit(V,J);r=[m*x for x in r]
  assert all(r[i] and (r[i]>0)==(a['row'][i]>0)for i in J)
  assert all(sum(r[i]*V[i][k]for i in range(16))==0 for k in range(4))
  z=[x+a['weight']*y for x,y in zip(z,r)]
 return z
def verify_caps(V,z):
 s=list(map(F,z['s']));T=z['requests']+[1<<i for i in range(16)];m=None;L=0;nn=0
 for t in T:
  a=list(map(F,z['normals'][str(t)]));L=max(L,sum(map(abs,a)))
  for i,v in enumerate(V):
   q=(dot(a,v)-s[i])*(1 if t>>i&1 else -1);assert q>0;m=q if m is None else min(m,q);nn+=1
   if z.get('symmetricNorm')and t.bit_count()==1:
    q=dot(a,v)+s[i];assert q>0;m=min(m,q);nn+=1
 return m,L,nn
def rows(z,V):
 C=z['dual'];src=[]
 for a in C:
  J=tuple(i for i,x in enumerate(a['row'])if x);r=circuit(V,J);m=F(a['row'][J[0]],r[J[0]])
  assert all(m*x==y for x,y in zip(r,a['row']))and 0<abs(m)<=1
  src.append((J,m))
 return src
def gen_margins(V,c):
 m=None;nn=0
 for J in itertools.combinations(range(16),3):
  a=null3([V[i]for i in J]);assert any(a)
  g=[abs(dot(a,v))for v in V];r=-dot(c,g);assert r>0
  m=r if m is None else min(m,r);nn+=1
 return m,nn
def one(z):
 V=z['U'];C=z['dual'];B=1+max(abs(x)for v in V for x in v);W=sum(a['weight']for a in C)
 src=rows(z,V);c=dual(V,C,src);m,n=gen_margins(V,c);m0,L,nn=verify_caps(V,z)
 L3=18*B**2;L4=96*B**3;Lg=96*B**3;Gmax=24*B**4;Lc=W*L4;Cmax=W*24*B**4
 Ldual=16*(Cmax*Lg+Gmax*Lc)
 delta=min(F(1,4),F(1,4*L3),F(1,4*L4),F(m,4*Ldual),m0/(4*L))
 assert delta>0
 count=0;score=0;rank=0;gaps=[]
 for block,coord in [(z['blocks'][0],0),(z['blocks'][2],1)]:
  U=[[F(x)for x in v]for v in V];U[block[0]][coord]+=delta/2;U[block[-1]][coord]-=delta/2
  for J in z['blocks']:assert all(sum(U[i][k]for i in J)==0 for k in range(4))
  G=[set(J)for J in z['blocks']if len(J)<5]
  for J in itertools.combinations(range(16),4):
   a=det([V[i]for i in J]);b=det([U[i]for i in J]);assert (a>0)-(a<0)==(b>0)-(b<0);rank+=1
  c=dual(U,C,src);m1,n=gen_margins(U,c);count+=n
  _,_,k=verify_caps(U,z);score+=k
  gaps.append(str(m1))
 return dict(MATCH=True,symmetric=z.get('symmetricNorm',False),perturbationSupBound=str(delta),baseMinimumUnnormalizedDualMargin=str(m),perturbedGeneratorComparisons=count,perturbedRank4Comparisons=rank,perturbedStrictScores=score,perturbedMargins=gaps)
if __name__=='__main__':
 for f in ('input.json','symmetric.json'):print(json.dumps(one(json.load(open(os.path.join(D,f))))),flush=True)
