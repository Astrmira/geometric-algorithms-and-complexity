import json,random,itertools,bisect
from fractions import Fraction as F
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def n2(a):return dot(a,a)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(t,a):return tuple(t*x for x in a)
def stereo(t):
 r=n2(t);return tuple(2*x/(1+r) for x in t)+((1-r)/(1+r),)
def run():
 rng=random.Random(60490)
 stats={k:0 for k in ('chart_banks','depth_bins','economical_cells','expanded_vertices','graph_points','strong_convex_checks','queries','affine_checks','cross_support_checks','pair_score_comparability','far_checks','exact_scans','score_lowers','exact_reads','wet_default','wet_explicit')}
 B=F(1,4096);r=F(1);R=F(10);kappa=r/(4*R);S=F(3,2);dmin=F(1,2);M=F(2000)
 for b in (2,3,4):
   fdim=b-1
   # Actual K={|z_i|≤S, -2≤u≤2−c max|z_i|}; positive inball and diameter bound.
   for slope in (F(1,2),F(3,4)):
    def f(z):return 2-slope*max(map(abs,z))
    def g(z):return -f(z)+n2(z)
    def K(e):return max(map(abs,e[:-1]))<=S and -2<=e[-1]<=f(e[:-1])
    def physical(z,t):return z+(f(z)-t,)
    normals=[tuple(F(1) if i==j else F(0) for i in range(b)) for j in range(b)]+[tuple(F(-1) if i==j else F(0) for i in range(b)) for j in range(b)]
    normals += [stereo(tuple(F(rng.randrange(-3,4),rng.randrange(2,9)) for _ in range(fdim))) for _ in range(12)]
    normals=list(dict.fromkeys(normals));assert all(n2(n)==1 for n in normals)
    Q=[]
    for n in normals:
      nt=n[:-1];na=n[-1]
      if na>=0:
         z=tuple(F(0) for _ in nt) if sum(map(abs,nt))<=slope*na else tuple(S if x>=0 else -S for x in nt)
         x=z+(f(z),);sup=2*na+S*max(0,sum(map(abs,nt))-slope*na)
      else:
         z=tuple(S if x>=0 else -S for x in nt);x=z+(F(-2),);sup=-2*na+S*sum(map(abs,nt))
      assert K(x) and dot(n,x)==sup and sup>=r
      Q.append((x,n,F(rng.randrange(2,9),4)))
    def xi(v,e):
      x,n,d=v
      assert dot(n,sub(x,e))>=0
      z=n2(sub(e,x))+2*d*dot(n,sub(x,e))
      assert z==n2(sub(e,add(x,mul(d,n))))-d*d
      return z
    stats['chart_banks']+=1;stats['queries']+=len(Q)
    points=[];groups=[]
    for j in range(5):
      eps=B*2**j;stats['depth_bins']+=1
      centers=[tuple(F(0) for _ in range(fdim))]
      centers += [tuple(F(rng.randrange(-3,4),32) for _ in range(fdim)) for _ in range(7)]
      for zc in centers:
        assert n2(zc)<=F(1,16)
        k=max(range(fdim),key=lambda i:abs(zc[i]))
        a=tuple(2*x+(slope*(1 if x>=0 else -1) if i==k else 0) for i,x in enumerate(zc))
        w=F(1,16)*2**(j//2)
        yc=g(zc);delta=8*eps
        def vertices(w):
          for sg in itertools.product((-1,1),repeat=b):
             dz=tuple(2*w*s for s in sg[:-1]);z=add(zc,dz);y=yc+dot(a,dz)+2*eps*sg[-1]
             yield z,y
        def good(z,y):return n2(z)<=F(1,4) and g(z)-delta<=y<=4
        while not all(good(z,y) for z,y in vertices(w)):w/=2
        for z,y in vertices(w):
           assert good(z,y);stats['expanded_vertices']+=1
        # By convexity, 2C lies in L+delta e_y interval (vertical correction).
        stats['economical_cells']+=1
        Z=[zc]
        for sg in itertools.product((-1,0,1),repeat=fdim):
          z=add(zc,mul(w,tuple(map(F,sg))))
          if abs(g(z)-yc-dot(a,sub(z,zc)))<=eps:Z.append(z)
        Z=list(dict.fromkeys(Z));G=[]
        for z in Z:
          U=z+(g(z),)
          assert n2(z)<=F(1,4) and all(abs(x-y)<=w for x,y in zip(z,zc)) and abs(g(z)-yc-dot(a,sub(z,zc)))<=eps
          assert n2(sub(z,zc))<=100*eps;stats['strong_convex_checks']+=1
          for t in ([F(0),B/2,B] if j==0 else [3*eps/4,eps]):
            e=physical(z,t);assert K(e) and n2(z)<=F(1,16) and e[-1]>=0
            G.append(e);stats['graph_points']+=1
        groups.append(G)
        for v in Q:
          x,n,d=v;na=n[-1]
          vals=[xi(v,e) for e in G]
          if na<kappa:
            assert all(val>=dmin*r for val in vals);stats['far_checks']+=len(vals);continue
          l=[]
          for e in G:
            z=e[:-1]
            slack=dot(n,sub(x,physical(z,F(0))))
            ell=dot(n,x)-dot(n[:-1],z)+na*g(z)-na*(2*dot(zc,z)-n2(zc))
            assert ell==slack+na*n2(sub(z,zc)) and ell>=0
            l.append(ell);stats['affine_checks']+=1;stats['cross_support_checks']+=slack>0
          for i,(u,el) in enumerate(zip(G,l)):
            for v0,ellp,sp,s0 in zip(G,l,vals,[vals[i]]*len(G)):
              assert ellp<=4*el+100*eps
              assert sp<=M*s0+M*B
              stats['pair_score_comparability']+=1
    # Finite all-query wet control on corpus (not continuum threshold calculation).
    ss=[F(rng.randrange(1,4),32) for v in Q]
    def wet(e):return any(xi(v,e)<=s for v,s in zip(Q,ss))
    for G in groups:
       G=[e for e in G if wet(e)]
       if not G:continue
       rep=G[0]
       for e in G:points.append((e,rep));stats['wet_explicit']+=1
    for _ in range(12):
       e=tuple(F(rng.randrange(-2,3),8) for _ in range(b))
       assert K(e) and not wet(e);points.append((e,None));stats['wet_default']+=1
    proj=[F(rng.randrange(0,12),128)**2 for e,rep in points]
    for v,s in zip(Q,ss):
       x,n,d=v;score=[];lower=[]
       for p,(e,rep) in zip(proj,points):
         val=xi(v,e)
         if rep is None: L=s;assert val>s
         elif n[-1]<kappa:L=dmin*r
         else:
           L=max(0,xi(v,rep)/M-B)
           assert val<=M*M*L+(M*M+M)*B
         assert 0<=L<=val;stats['score_lowers']+=1
         score.append(p+val);lower.append(p+L)
       order=sorted(range(len(points)),key=lambda i:(lower[i],i))
       for k in (1,3):
          actual=sorted((s,i) for i,s in enumerate(score))[:k];found=[];reads=0
          for i in order:
             if len(found)==k and lower[i]>found[-1][0]:break
             bisect.insort(found,(score[i],i));found=found[:k];reads+=1
          assert found==actual and reads==sum(L<=actual[-1][0] for L in lower)
          stats['exact_scans']+=1;stats['exact_reads']+=reads
 print(json.dumps(stats,sort_keys=True,indent=2))
if __name__=='__main__':run()
