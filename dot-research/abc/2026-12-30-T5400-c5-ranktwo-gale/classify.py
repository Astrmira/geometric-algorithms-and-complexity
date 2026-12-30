import itertools,functools,collections,json
def x(a,b):return a[0]*b[1]-a[1]*b[0]
def d(a,b):return a[0]*b[0]+a[1]*b[1]
def sgn(a):return (a>0)-(a<0)
def cmp(a,b):
 q=lambda a:0 if a[1]>0 or(a[1]==0 and a[0]>0)else 1
 if q(a)!=q(b):return -1 if q(a)<q(b)else 1
 return -sgn(x(a,b))
def rep(q,g):
 R=[]
 for i,a in enumerate(g):
  if x(a,q)==0 and d(a,q)>0:R.append(1<<i)
 for i,j in itertools.combinations(range(len(g)),2):
  a,b=g[i],g[j];z=x(a,b)
  if x(q,b)*z>0 and x(a,q)*z>0:R.append((1<<i)|(1<<j))
 return R
def hit(q,g):
 R=rep(q,g)
 return any(a&b==0 for a,b in itertools.combinations(R,2))
def cone2(q,R):
 if any(x(a,q)==0 and d(a,q)>0 for a in R):return True
 for a,b in itertools.combinations(R,2):
  z=x(a,b)
  if z and x(q,b)*z>=0 and x(a,q)*z>=0:return True
 return False
out=[];H=collections.Counter()
for s in itertools.product((-1,1),repeat=6):
 G=[(e,e*(i+1))for i,e in enumerate(s)]
 R=[a for g in G for a in (g,(-g[0],-g[1]))];R.sort(key=functools.cmp_to_key(cmp))
 Y=[(a[0]+b[0],a[1]+b[1])for a,b in zip(R,R[1:]+R[:1])]
 assert all(x(g,y)for g in G for y in Y)
 # Rank-one profile boundary and sector availability; generated cone from all available boundary rays and sector samples.
 Z=[a for a in R+Y if hit(a,G)]
 available=[hit(y,G)for y in Y];inside=[cone2(y,Z)for y in Y]
 assert all(not a or b for a,b in zip(available,inside))
 miss=sum(b and not a for a,b in zip(available,inside))
 H[(sum(inside),miss)]+=1
 out.append(dict(signs=''.join('+' if e>0 else '-'for e in s),Zsectors=sum(inside),rank1sectors=sum(available),missing=miss,rank1pattern=''.join('1'if t else '0'for t in available),conePattern=''.join('1'if t else '0'for t in inside)))
print(json.dumps(dict(MATCH=True,types=len(out),distribution={str(k):v for k,v in H.items()},typesData=out)))
