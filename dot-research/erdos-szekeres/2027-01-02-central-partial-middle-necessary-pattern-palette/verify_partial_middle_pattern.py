import itertools,json,collections
D=json.load(open('central-full-middle-physical-controls.json'))+[dict(P=z['stock']) for z in json.load(open('central-full-middle-realization20.json'))];B={(tuple(z['order']),z['mask']) for z in json.load(open('partial-middle-pattern-catalogue.json'))}
def det(P,i,j,k):a,b,c=P[i],P[j],P[k];return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def roles(P):
 n=len(P);C={(i,j) for i,j in itertools.combinations(range(n),2) if P[i][1]>P[j][1]};M=[i for i in range(n) if any(j==i for k,j in C) and any(k==i for k,j in C)];U={};H={};O=[0]*n
 for j in reversed(range(n)):
  for i in range(j):
   if (i,j) in C:continue
   U[i,j]=max([1]+[1+U[j,k] for k in range(j+1,n) if (j,k) in U and det(P,i,j,k)>0]);H[i,j]=max([1]+[1+H[j,k] for k in range(j+1,n) if (j,k) in H and det(P,i,j,k)<0]);O[i]|=sum(1<<(3*u+c) for u in range(U[i,j]) for c in range(H[i,j]))
 T={i:sum(1<<(2*u+c) for u in range(2) for c in range(2) if O[i]>>(3*u+c)&1) for i in M};assert all(sum(1<<(3*u+c) for u in range(2) for c in range(2) if T[i]>>(u*2+c)&1)==O[i] for i in M);return M,T
def sig(P,M,T):return tuple(T[i] for i in M),sum((det(P,*z)>0)<<j for j,z in enumerate(itertools.combinations(M,3)))
seen=set();seen_induced=set();actual=collections.Counter();induced=0
for q in D:
 P=sorted(map(tuple,q['P']));M,T=roles(P);assert len(M)==6
 for b in range(1,64):
  S=[i for j,i in enumerate(M) if b>>j&1];z=sig(P,S,T);assert z in B;induced+=1;seen_induced.add(z)
  Q=[p for i,p in enumerate(P) if i not in M or i in S];N,U=roles(Q);assert N;z=sig(Q,N,U);assert z in B;seen.add(z);actual[len(N)]+=1
print('PARTIAL M CONTROL PASS',induced,'induced and',sum(actual.values()),'actual reclassified',dict(actual),'unique actual signatures',len(seen),'unique induced',len(seen_induced))
