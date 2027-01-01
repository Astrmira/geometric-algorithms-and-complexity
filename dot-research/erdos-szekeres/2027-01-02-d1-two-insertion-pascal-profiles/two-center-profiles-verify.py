import random,itertools,functools,json
rng=random.Random(817219)
def data(P):
    n=len(P)
    def ori(i,j,k):
        a,b,c=P[i],P[j],P[k]
        return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
    if any(ori(*T)==0 for T in itertools.combinations(range(n),3)):return
    if any(P[i][1]>P[j][1]>P[k][1] and ori(i,j,k)>0 for i,j,k in itertools.combinations(range(n),3)):return
    H=[[0]*n for _ in P];u=[0]*n;v=[0]*n;d=[0]*n
    for s in range(n):
        U=[[0]*n for _ in P];C=[[0]*n for _ in P]
        for j in range(s+1,n):
            U[s][j]=C[s][j]=1
            for i in range(s+1,j):
                U[i][j]=max([0]+[U[k][i]+1 for k in range(s,i) if U[k][i] and ori(k,i,j)>0])
                C[i][j]=max([0]+[C[k][i]+1 for k in range(s,i) if C[k][i] and ori(k,i,j)<0])
            a=max(U[i][j] for i in range(s,j));b=max(C[i][j] for i in range(s,j))
            H[s][j]=a+b;u[j]=max(u[j],a)
    B=[[0]*n for _ in P];D=[[0]*n for _ in P]
    for i in range(n-2,-1,-1):
        for j in range(i+1,n):
            if P[i][1]<P[j][1]:
                B[i][j]=max([1]+[B[j][k]+1 for k in range(j+1,n) if B[j][k] and ori(i,j,k)<0]);v[i]=max(v[i],B[i][j])
            else:
                D[i][j]=max([1]+[D[j][k]+1 for k in range(j+1,n) if D[j][k] and ori(i,j,k)>0]);d[i]=max(d[i],D[i][j])
    return u,[a+b for a,b in zip(v,d)],H


from pathlib import Path
import sys,math,collections
I=json.loads(Path(sys.argv[1]).read_text());hist=collections.Counter();heights=collections.Counter();n=0
for r in I['records']:
 P=[tuple(map(int,p)) for p in I['bases'][r['base']]];x=int(r['x']);y,w=map(int,r['y']);assert w>0
 P=sorted([(a*w,b*w) for a,b in P]+[(x*w,y)]);assert len(P)==22==len({x for x,y in P})==len({y for x,y in P})
 D=data(P);assert D is not None;u,v,H=D;E,F=r['E'],r['F']
 assert all(E[i]>=u[i] and F[i]>=v[i] for i in range(22))
 assert all(F[i]+E[j]>=H[i][j] for i in range(22) for j in range(i+1,22))
 N=max(e+f for e,f in zip(E,F));assert N==r['degree']
 assert [sum(math.comb(N-e-f,a-e) for e,f in zip(E,F) if 0<=a-e<=N-e-f) for a in range(N+1)]==[math.comb(N,a) for a in range(N+1)]
 h=[1]*22
 for i in range(22):
  h[i]=max([1]+[h[j]+1 for j in range(i) if P[j][1]>P[i][1]])
 heights[max(h)]+=1;hist[N]+=1;n+=1
assert n==100 and len({tuple(zip(r['E'],r['F'])) for r in I['records']})==100
print(json.dumps(dict(profiles=n,degrees=hist,heights=heights,bases=len(I['bases']))))
