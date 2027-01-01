import itertools,json
P=[(294,918),(1256,1097),(1786,1165),(1906,1119),(1994,3567),(2549,1443),(2840,1938),(3518,2647)]
n=len(P)
def o(i,j,k):
 a,b,c=P[i],P[j],P[k];return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
assert all(o(*t) for t in itertools.combinations(range(n),3))
assert len({x for x,y in P})==n==len({y for x,y in P})
assert not any(P[i][1]>P[j][1]>P[k][1] for i,j,k in itertools.combinations(range(n),3))
def rank(O,s):
 D={};r=0
 for j in range(1,len(O)):
  for i in range(j):
   D[i,j]=max([1]+[D[k,i]+1 for k in range(i) if s*o(O[k],O[i],O[j])>0]);r=max(r,D[i,j])
 return r
X=list(range(n));Y=sorted(X,key=lambda i:P[i][1]);assert rank(X,1)==3 and rank(Y,-1)==2
def hull(S):
 Q=sorted(S,key=lambda i:P[i])
 def half(Q):
  H=[]
  for i in Q:
   while len(H)>1 and o(H[-2],H[-1],i)<0:H.pop()
   H.append(i)
  return H
 return half(Q)[:-1]+half(Q[::-1])[:-1]
assert all(len(hull(S))<6 for S in itertools.combinations(X,6));assert any(len(hull(S))==5 for S in itertools.combinations(X,5))
W=[];S=[];V=[]
for i in X:
 a=any(P[j][1]>P[i][1] for j in range(i));b=any(P[j][1]<P[i][1] for j in range(i+1,n))
 assert not(a and b)
 (V if a else S if b else W).append(i)
res=[]
for m in range(1<<len(W)):
 A=sorted(S+[w for j,w in enumerate(W) if m>>j&1]);B=sorted(V+[w for j,w in enumerate(W) if not(m>>j&1)]);v=[rank(A,-1),rank(B,1)]
 assert v[0]>1 or v[1]>2
 res.append([m,*v])
print(json.dumps(dict(P=P,a=3,b=2,chi=5,W=W,S=S,V=V,all_partitions=res)))
