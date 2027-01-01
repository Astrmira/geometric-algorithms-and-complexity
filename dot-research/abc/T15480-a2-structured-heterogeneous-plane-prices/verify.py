import itertools,json,random
from fractions import Fraction as F
def gauss(A,b):
 n=len(b);M=[list(map(F,row))+[F(t)] for row,t in zip(A,b)]
 for j in range(n):
   k=next((i for i in range(j,n) if M[i][j]),None)
   if k is None:return None
   M[j],M[k]=M[k],M[j];x=M[j][j];M[j]=[y/x for y in M[j]]
   for i in range(n):
      if i!=j:
        x=M[i][j];M[i]=[a-x*b for a,b in zip(M[i],M[j])]
 return tuple(r[-1] for r in M)
def objective(z,V,W,edges):return sum(v*x for v,x in zip(V,z))-sum(w*max(F(0),z[u]+z[v]-1) for w,(u,v) in zip(W,edges))
def coupling(a,b):
 p=max(F(0),a+b-1);P=(1-a-b+p,b-p,a-p,p)
 assert min(P)>=0 and sum(P)==1 and P[2]+P[3]==a and P[1]+P[3]==b
 return P
def run():
 rng=random.Random(61004);stats={k:0 for k in ('graphs','price_banks','binary_vectors','half_vectors','arrangement_systems','arrangement_vertices','half_repair_steps','binary_repair_steps','independent_reductions','coupling_checks','wire_path_states','wire_subset_tests','price_identities','charge_checks')}
 path={}
 for m in range(3,12,2):
   k=(m-1)//2
   for a,b in itertools.product((0,1),repeat=2):
      best=m+2
      for z in itertools.product((0,1),repeat=m-1):
         stats['wire_subset_tests']+=1;bits=(a,)+z+(b,)
         if all(bits[i]+bits[i+1]>=1 for i in range(m)):best=min(best,sum(bits))
      assert best==k+1+max(0,a+b-1);stats['wire_path_states']+=1;path[m,a,b]=best
 for a,b in itertools.product((F(0),F(1,2),F(1)),repeat=2):
   P=coupling(a,b);assert all(2*x==int(2*x) for x in P);stats['coupling_checks']+=1
 G=[(4,list(itertools.combinations(range(4),2))),
    (6,[(0,1),(1,2),(0,2),(3,4),(4,5),(3,5),(0,3),(1,4),(2,5)]),
    (8,[(i,i^(1<<j)) for i in range(8) for j in range(3) if i<(i^(1<<j))])]
 for n,edges in G:
    assert all(sum(i in e for e in edges)==3 for i in range(n));stats['graphs']+=1
    half=list(itertools.product((F(0),F(1,2),F(1)),repeat=n));binary=[z for z in half if all(x!=F(1,2) for x in z)]
    feas=lambda z:all(z[u]+z[v]<=1 for u,v in edges)
    ib=[z for z in binary if feas(z)];ifrac=[z for z in half if feas(z)]
    vertices=[]
    if n==4:
      eq=[]
      for i in range(n):
         a=[int(j==i) for j in range(n)]
         for b in (0,1):eq.append((a,b))
      for u,v in edges:eq.append(([int(i in (u,v)) for i in range(n)],1))
      polys=set()
      for S in itertools.combinations(eq,n):
         stats['arrangement_systems']+=1
         z=gauss([a for a,b in S],[b for a,b in S])
         if z is not None and all(0<=x<=1 for x in z):
           assert all(x in (0,F(1,2),1) for x in z);polys.add(z)
      vertices=list(polys);stats['arrangement_vertices']+=len(vertices)
    for trial in range(12):
      V=[F(rng.randrange(0,13),rng.randrange(1,6)) for i in range(n)]
      W=[F(rng.randrange(0,13),rng.randrange(1,6)) for e in edges]
      strong=(trial%2==0)
      if strong:W=[max(w,min(V[u],V[v])) for w,(u,v) in zip(W,edges)]
      stats['price_banks']+=1
      B=max((objective(z,V,W,edges),z) for z in binary);stats['binary_vectors']+=len(binary)
      H=max((objective(z,V,W,edges),z) for z in half);stats['half_vectors']+=len(half)
      assert H[0]>=B[0]
      if vertices:assert H[0]==max(objective(z,V,W,edges) for z in vertices)
      if strong:
        assert B[0]==max(objective(z,V,W,edges) for z in ib)
        assert H[0]==max(objective(z,V,W,edges) for z in ifrac);stats['independent_reductions']+=1
        for mode,zbank in ((0,binary),(1,half)):
          for z0 in rng.sample(zbank,min(8,len(zbank))):
             z=list(z0);before=objective(z,V,W,edges)
             for u,v in edges:
                delta=max(F(0),z[u]+z[v]-1)
                if delta:
                  j=u if V[u]<=V[v] else v;z[j]-=delta if mode else z[j]
                  assert objective(z,V,W,edges)>=before;before=objective(z,V,W,edges)
                  stats['half_repair_steps' if mode else 'binary_repair_steps']+=1
             assert feas(z)
      for z in (B[1],H[1],tuple(F(rng.randrange(0,9),8) for _ in range(n))):
        k=[rng.randrange(1,6) for e in edges];base=F(rng.randrange(0,20),3)+sum(23*v for v in V)+sum(w*(ki+1) for w,ki in zip(W,k))
        physical=base-sum(23*v for v in V)-sum(w*(ki+1) for w,ki in zip(W,k))
        physical+=sum(v*((1-x)*23+x*22) for v,x in zip(V,z))
        for w,(u,v),ki in zip(W,edges,k):
           m=2*ki+1;P=coupling(z[u],z[v]);stats['coupling_checks']+=1
           physical+=w*sum(prob*path[m,a,b] for prob,(a,b) in zip(P,itertools.product((0,1),repeat=2)))
        assert physical==base-objective(z,V,W,edges);stats['price_identities']+=1
      for _ in range(10):
         a,b=[F(rng.randrange(0,20),rng.randrange(1,6)) for j in range(2)];x=F(rng.randrange(0,17),16);excess=F(rng.randrange(0,8),5)
         assert a*x/2+b*x/2<=((a+b)/2+excess)*x;stats['charge_checks']+=1
 print(json.dumps(stats,sort_keys=True,indent=2))
if __name__=='__main__':run()
