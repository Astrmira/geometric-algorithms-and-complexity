import json,random,itertools,bisect
from fractions import Fraction as F
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def n2(a):return dot(a,a)
def scale(t,a):return tuple(t*x for x in a)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mean(v):return tuple(sum(x)/len(v) for x in zip(*v))
def solve(A,y):
    n=len(y);M=[list(row)+[r] for row,r in zip(A,y)]
    for j in range(n):
        k=next((i for i in range(j,n) if M[i][j]),None)
        if k is None:return None
        M[j],M[k]=M[k],M[j];v=M[j][j];M[j]=[x/v for x in M[j]]
        for i in range(n):
            if i!=j:
                v=M[i][j];M[i]=[a-v*b for a,b in zip(M[i],M[j])]
    return [row[-1] for row in M]
def basis(U):
    B=[]
    for u in U:
        C=B+[u]
        if solve([[dot(x,y) for y in C] for x in C],[F(0)]*len(C)) is not None:B=C
    return B
def normal(e,U):
    if not U:return tuple(F(0) for _ in e)
    coeff=solve([[dot(x,y) for y in U] for x in U],[dot(x,e) for x in U])
    assert coeff is not None
    return tuple(sum(c*x for c,x in zip(coeff,s)) for s in zip(*U))
def tangent(e,U):return sub(e,normal(e,U))
def build():
    V=[(x,y,0) for x in (-1,1) for y in (-1,1)]+[(0,0,1)]
    N=[((0,0,-1),0),((1,0,1),1),((-1,0,1),1),((0,1,1),1),((0,-1,1),1)]
    yield V,N
    yield [tuple(s if i==j else 0 for i in range(3)) for j in range(3) for s in (-1,1)],[(v,1) for v in itertools.product((-1,1),repeat=3)]
    yield [v+(s,) for v in V for s in (-1,1)],[(n+(0,),a) for n,a in N]+[((0,0,0,-1),1),((0,0,0,1),1)]
def run():
 rng=random.Random(60322);stats={k:0 for k in ('polytope_banks','faces','nonsimple_faces','face_configurations','residuals','queries','decomposition_checks','depth_basis_checks','matched','mismatch','interior','exact_scans','exact_reads','global_defaults')}
 R=F(7);cuts=[F(0),F(1),F(3),F(7)]
 for VV,NN in build():
   V=[tuple(map(F,v)) for v in VV];N=[(tuple(map(F,n)),F(a)) for n,a in NN];b=len(V[0]);M=len(N)
   def depth(e):return tuple(a-dot(n,e) for n,a in N)
   subsets={}
   for mask in range(1<<M):
      ids=tuple(i for i,v in enumerate(V) if all(depth(v)[j]==0 for j in range(M) if mask>>j&1))
      if not ids:continue
      x=mean([V[i] for i in ids]);assert min(depth(x))>=0
      J=tuple(j for j,d in enumerate(depth(x)) if d==0)
      if J in subsets:continue
      U=basis([N[j][0] for j in J]);m=len(U)
      dim=len(basis([sub(V[i],x) for i in ids]));assert m+dim==b
      subsets[J]=(m,U,x,ids)
      stats['faces']+=1;stats['nonsimple_faces']+=len(J)>m
   assert () in subsets;inside=subsets[()][2];assert min(depth(inside))>0
   zeta=min(t for J,(m,U,x,ids) in subsets.items() for j,t in enumerate(depth(x)) if j not in J)
   normmax=max(n2(n) for n,a in N)
   B=[F(1,2**(26-2*m)) for m in range(b+1)]
   T=[R*x for x in B];Tmax=max(T[1:]);assert Tmax<zeta/2 and Tmax<zeta*zeta/(4*normmax)
   points=[inside]
   for J,(m,U,x,ids) in subsets.items():
      for i in ids[:3]:
         x1=scale(F(3,4),x);x1=add(x1,scale(F(1,4),V[i]))
         for f in (F(0),F(1),F(4),F(20)):
            ep=min(F(1),f*B[m]/(1+sum(depth(inside)[j] for j in J)))
            e=add(scale(1-ep,x1),scale(ep,inside));assert min(depth(e))>=0
            points.append(e)
   for _ in range(20):
      w=[F(rng.randrange(1,6)) for v in V];points.append(tuple(sum(a*x for a,x in zip(w,u))/sum(w) for u in zip(*V)))
   points=list(dict.fromkeys(points));stats['polytope_banks']+=1;stats['residuals']+=len(points)
   proj=[F(rng.randrange(0,11),1024)**2 for e in points]
   td=[depth(e) for e in points]
   for mode in (0,1,2):
      supported={J for J,(m,U,x,ids) in subsets.items() if (m>=1 if mode==0 else m>=2 if mode==1 else True)}
      if len(supported)==0:continue
      stats['face_configurations']+=1
      codes=[];bucket={}
      for e,t in zip(points,td):
         S=tuple(j for j,d in enumerate(t) if d<=Tmax)
         if S not in supported:
            codes.append(None);stats['global_defaults']+=1;continue
         m,U,x,ids=subsets[S]
         if m and sum(t[j] for j in S)>T[m]:
            codes.append(None);stats['global_defaults']+=1;continue
         a=tuple(cuts[min(len(cuts)-2,bisect.bisect_right(cuts,t[j]/B[m])-1)] for j in S)
         assert all(B[m]*z<=t[j]<=B[m]*(2*z+1) for j,z in zip(S,a))
         eta=B[m]*(1+sum(a));y=tangent(e,U);key=(S,a)
         C=bucket.setdefault(key,[]);u=next((u for u in C if n2(sub(y,u))<=eta),None)
         if u is None:u=y;C.append(u)
         codes.append((S,a,eta,u))
      for J in sorted(supported):
        m,U,x,ids=subsets[J];coeff=[F(rng.randrange(2,9),4) for j in J]
        w=tuple(sum(c*N[j][0][i] for c,j in zip(coeff,J)) for i in range(b))
        v=add(x,w);score=[];lower=[];stats['queries']+=1
        for p,e,t,code in zip(proj,points,td,codes):
           u=normal(sub(e,x),U);z=sub(sub(e,x),u)
           lin=2*sum(c*t[j] for c,j in zip(coeff,J));xi=n2(sub(e,v))-n2(w)
           assert dot(u,z)==0 and xi==n2(u)+n2(z)+lin and xi>=0;stats['decomposition_checks']+=1
           assert all(t[j]==-dot(N[j][0],u) for j in J);stats['depth_basis_checks']+=1
           if code is not None and code[0]==J:
              S,a,eta,center=code
              L=2*sum(c*B[m]*zj for c,zj in zip(coeff,a))+max(0,n2(sub(tangent(x,U),center))/2-eta)
              assert xi<=1000*(L+B[m])
              stats['matched' if m else 'interior']+=1
           elif m:
              L=T[m];stats['mismatch']+=1
           else:
              L=zeta*zeta/(4*normmax);stats['mismatch']+=1
           assert 0<=L<=xi
           score.append(p+xi);lower.append(p+L)
        order=sorted(range(len(points)),key=lambda i:(lower[i],i))
        for k in (1,3):
           actual=sorted((x,i) for i,x in enumerate(score))[:k]
           found=[];reads=0
           for i in order:
              if len(found)==k and lower[i]>found[-1][0]:break
              bisect.insort(found,(score[i],i));found=found[:k];reads+=1
           assert found==actual and reads==sum(L<=actual[-1][0] for L in lower)
           stats['exact_scans']+=1;stats['exact_reads']+=reads
 print(json.dumps(stats,sort_keys=True,indent=2))
if __name__=='__main__':run()
