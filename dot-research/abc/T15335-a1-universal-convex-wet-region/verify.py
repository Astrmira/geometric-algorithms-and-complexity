import json,random,itertools,bisect
from fractions import Fraction as F
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def n2(a):return dot(a,a)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(t,a):return tuple(t*x for x in a)
def stereo(t):
 r=n2(t);return ((1-r)/(1+r),)+tuple(2*x/(1+r) for x in t)
def xi(v,e):
 x,n,d=v;return n2(sub(e,x))+2*d*dot(n,sub(x,e))
def run():
 rng=random.Random(60412);stats={k:0 for k in ('banks','queries','residuals','support_checks','normal_bundle_checks','containment_checks','homothety_checks','wet_explicit','wet_default','score_checks','exact_scans','exact_reads')}
 for b in (2,3):
  normals=[tuple(F(s) if i==j else F(0) for i in range(b)) for j in range(b) for s in (-1,1)]
  normals += [stereo(tuple(F(rng.randrange(-4,5),rng.randrange(1,5)) for _ in range(b-1))) for j in range(14)]
  normals=list(dict.fromkeys(normals));assert all(n2(n)==1 for n in normals)
  for typ in ('ball','cube'):
   inK=lambda e:n2(e)<=1 if typ=='ball' else max(map(abs,e))<=1
   queries=[]
   for n in normals:
     if typ=='ball': x=n
     else:x=tuple(F(1) if z>0 else F(-1) if z<0 else F(rng.randrange(-2,3),4) for z in n)
     d=F(rng.randrange(2,9),4);queries.append((x,n,d))
   # In cube also include nontrivial adjacent facet-interior contact pairs.
   if typ=='cube':
    for j in range(b):
      for s in (-1,1):
       n=tuple(F(s) if i==j else F(0) for i in range(b))
       for off in (F(1,16),F(1,4),F(3,4)):
        x=tuple(F(s) if i==j else 1-off for i in range(b));queries.append((x,n,F(1)))
   E=[tuple(F(0) for _ in range(b))]
   for x,n,d in queries:
    for t in (F(0),F(1,128),F(1,32),F(1,8),F(1,2)):
       E.append(mul(1-t,x))
   for _ in range(30):
      e=tuple(F(rng.randrange(-8,9),8) for _ in range(b))
      if inK(e):E.append(e)
   E=list(dict.fromkeys(E))
   assert all(inK(e) for e in E)
   stats['banks']+=1;stats['queries']+=len(queries);stats['residuals']+=len(E)
   S=[F(rng.randrange(1,9),64) for _ in queries]
   scores=[]
   for v,s in zip(queries,S):
      x,n,d=v;assert inK(x)
      row=[]
      for e in E:
        assert dot(n,sub(x,e))>=0;val=xi(v,e);assert val>=0 and val==n2(sub(e,add(x,mul(d,n))))-d*d
        stats['support_checks']+=1;row.append(val)
        for L in (2,3,5):
          if val<=L*s:
             y=add(x,mul(F(1,L),sub(e,x)));assert inK(y) and xi(v,y)<=s;stats['homothety_checks']+=1
      scores.append(row)
   for i,v in enumerate(queries):
     x,n,d=v
     for j,vp in enumerate(queries):
       if i==j:continue
       xp,np,dp=vp
       z=n2(sub(x,xp))+n2(sub(n,np))
       assert z<=n2(sub(add(x,n),add(xp,np)))
       g=dot(np,sub(xp,x));assert g>=0 and g*g<=n2(sub(x,xp))*n2(sub(n,np))
       stats['normal_bundle_checks']+=1
       for s in (F(1,64),F(1,16),F(1,4),F(1),max(z,F(1,64))):
         if z>s:continue
         for val,vap in zip(scores[i],scores[j]):
           if val<=s:
             assert vap<=16*s;stats['containment_checks']+=1
   # finite wet membership at independently prescribed thresholds
   wet=[any(row[j]<=s for row,s in zip(scores,S)) for j,e in enumerate(E)]
   B=F(1,64);centers=[tuple(B*round(x/B) for x in e) if w else None for e,w in zip(E,wet)]
   for e,u,w in zip(E,centers,wet):
       if w:assert n2(sub(e,u))<=b*B*B/4;stats['wet_explicit']+=1
       else:stats['wet_default']+=1
   proj=[F(rng.randrange(0,9),128)**2 for e in E]
   for v,s,row in zip(queries,S,scores):
     x,n,d=v;query=add(x,mul(d,n));score=[];lower=[]
     for p,e,u,w,val in zip(proj,E,centers,wet,row):
       if w:
          L=max(0,n2(sub(u,query))-d*d-20*B)
          assert val<=L+40*B
       else:
          L=s;assert val>s
       assert 0<=L<=val;stats['score_checks']+=1
       score.append(p+val);lower.append(p+L)
     order=sorted(range(len(E)),key=lambda i:(lower[i],i))
     for k in (1,3):
        actual=sorted((s,i) for i,s in enumerate(score))[:k];found=[];reads=0
        for i in order:
           if len(found)==k and lower[i]>found[-1][0]:break
           bisect.insort(found,(score[i],i));found=found[:k];reads+=1
        assert found==actual and reads==sum(L<=actual[-1][0] for L in lower)
        stats['exact_scans']+=1;stats['exact_reads']+=reads
 print(json.dumps(stats,indent=2,sort_keys=True))
if __name__=='__main__':run()
