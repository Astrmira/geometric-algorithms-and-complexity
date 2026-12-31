
from array import array
D5=tuple(P[5]);DI={x:i for i,x in enumerate(D5)};GP=[];GPA=array('H')
def make_gp():
 if GPA:return
 for S in P[3]:
  b=bits(S);out=bits(U^S)
  def f(a,c):
   return 2*DI[S|1<<a|1<<c]+(sum((v>a)+(v>c)for v in b)&1)
  for a,c,d,e in C(out,4):
   GPA.extend((f(a,c),f(d,e),f(a,d)^1,f(c,e),f(a,e),f(c,d)))
 assert len(GPA)==6*400400
class GF:
 def __init__(self):self.B={}
 def reduce(self,r,c=0):
  o=0
  while r:
   j=r.bit_length()-1;b=self.B.get(j)
   if b is None:
    x=1<<j;o|=x;r^=x
   else:
    r^=b[0];c^=b[1]
  return o,c
 def put(self,r,c):
  r,c=self.reduce(r,c)
  if not r:
   if c:raise Contradiction(['inconsistent GF2 equality'])
   return False
  self.B[r.bit_length()-1]=(r,c);return True
def gp_closure(F):
 make_gp()
 # Every physical true facet has exterior determinant signs constant after
 # the prescribed ordering parity adjustment.
 for q,y in F.val['Q'].items():
  if y!=1:continue
  b=bits(q);zz=bits(U^q);a=zz[0];p0=sum(v<a for v in b)&1
  for x in zz[1:]:F.parity(q|1<<a,q|1<<x,p0^(sum(v<x for v in b)&1),['actual facet determinant sign',q])
 s=[F.rel.root(j)for j in D5];roots=sorted(set(x for x,c in s));R={x:1<<i for i,x in enumerate(roots)}
 rr=[R[x]for x,c in s];ss=[c for x,c in s]
 # Signed oriented determinant entries (precomputed insertion parity).
 dr=[rr[i//2]for i in range(2*len(rr))];dc=[ss[i//2]^(i&1)for i in range(2*len(ss))]
 G=GF();pending=array('I',range(0,len(GPA),6));hist=[];proof=[]
 while pending:
  left=array('I');added=0;sat=0
  for j in pending:
   a,b,c,d,e,f=GPA[j:j+6]
   pa=dr[a]^dr[b];ca=dc[a]^dc[b]
   A,u=G.reduce(pa^dr[c]^dr[d],ca^dc[c]^dc[d]);B,v=G.reduce(pa^dr[e]^dr[f],ca^dc[e]^dc[f])
   # Requirement (A+u=1) OR (B+v=1).
   if not A and u or not B and v or A==B and u!=v:
    sat+=1;continue
   r=None
   if not A:r,k=B,1^v
   elif not B:r,k=A,1^u
   elif A==B:r,k=A,1^u
   if r is None:left.append(j);continue
   if not r and k:
    raise Contradiction(['Grassmann-Pluecker XOR contradiction',j//6,len(proof),len(hist),A,u,B,v])
   if G.put(r,k):
    proof.append((j//6,hex(r),k));added+=1
  hist.append([len(pending),sat,added,len(left)])
  if not added:break
  pending=left
 # Equality of residual free-variable forms proves pair relationships.
 forms={};reps={};new=0
 for j,mask0,c0 in zip(D5,rr,ss):
  r,c=G.reduce(mask0,c0);forms[j]=(r,c)
  if r in reps:
   a,b=reps[r]
   if F.rel.relative(a,j) is None:F.parity(a,j,b^c,['Grassmann-Pluecker affine closure',len(proof)]);new+=1
  else:reps[r]=(j,c)
 return forms,dict(initial_components=len(roots),rank=len(G.B),forced_pairs=new,rounds=hist,linear_proof_sha=hashlib.sha256((json.dumps(proof,separators=(',',':'))+'\n').encode()).hexdigest())
def local_relations(forms,basis):
 a,c=forms[basis[0]];G={};dep=[];const=0
 for i,j in enumerate(basis[1:]):
  b,d=forms[j];r=a^b;t=1<<i;const|=(c^d)<<i
  while r:
   x=r.bit_length()-1
   if x not in G:G[x]=(r,t);break
   u,v=G[x];r^=u;t^=v
  if not r:dep.append(t)
 return const,dep
def gp_allowed(sign,code):
 c,dep=code;t=sum((sign[0]^s)<<i for i,s in enumerate(sign[1:]))^c
 return all((t&r).bit_count()%2==0 for r in dep)
