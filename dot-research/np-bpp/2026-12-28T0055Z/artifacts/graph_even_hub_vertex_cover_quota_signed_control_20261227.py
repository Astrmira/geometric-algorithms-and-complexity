from itertools import product
import json
H={0,1};even=[(0,2),(2,1),(1,3),(3,0),(0,1)];ec=[1]*5
def div(es,fs):
 d=[0]*4
 for (u,v),f in zip(es,fs):d[u]+=f;d[v]-=f
 return d
def test(ordinary,oc,target):
 inc=[0]*4;out=[0]*4
 for (u,v),S in zip(ordinary,oc):out[u]+=S;inc[v]+=S
 edges=[];caps=[];labels=[];deg=[None]*4;N=4
 def fresh(d):
  nonlocal N
  j=N;N+=1;deg.append(d);return j
 def add(u,v,S,l=(0,0)):
  edges.append((u,v));caps.append(S);labels.append(l);return len(edges)-1
 def tri(i,S,label=(0,0)):
  a,b=fresh(S),fresh(S)
  return (add(i,a,S,label),add(i,b,S),add(a,b,S))
 def cyc(S,u,v):
  a,b,c,d=[fresh(S) for _ in range(4)]
  l=[0,0];l[u]=2;l[v]=-2
  return (add(a,b,S,tuple(l)),add(b,c,S),add(c,d,S),add(d,a,S))
 token=[]
 for (u,v),S in zip(ordinary,oc):
  a=fresh(S);l=[0,0];r=[0,0]
  if u in H:l[u]=1
  if v in H:r[v]=1
  token.append((add(a,u,S,tuple(l)),add(a,v,S,tuple(r))))
 cminus=[0]*4;cplus=[0]*4;eg=[]
 for (u,v),S in zip(even,ec):
  if u in H and v in H:eg.append(('both',cyc(S,u,v)))
  else:
   i=v if u in H else u;h=u if u in H else v;neg=(v==i)
   if neg:cminus[i]+=S;cplus[h]+=S
   lab=[0,0];lab[h]=-2
   eg.append((neg,tri(i,S,tuple(lab))))
 for i in (2,3):deg[i]=target[i]+inc[i]+2*cminus[i]
 absorbers={}
 valid_bounds=all(deg[i]>=0 for i in (2,3))
 for h in H:
  p=(target[h]+inc[h])%2;lo=p;hi=inc[h]+out[h];hi-=(hi-p)%2
  if lo>hi:valid_bounds=False
  else:
   deg[h]=hi;C=(hi-lo)//2
   absorbers[h]=(hi,C,tri(h,C) if C else None)
 rhs=[target[h]+inc[h]-2*cplus[h] for h in (0,1)]
 orig=[];model=[];expanded_checks=0
 def pm_verify(x):
  slots={i:[('s',i,k) for k in range(deg[i])] for i in range(N)}
  matched=[];score=[0,0];used=set()
  for j,((u,v),S,m) in enumerate(zip(edges,caps,x)):
   assert 0<=m<=S
   for k in range(S):
    a=('a',j,k);b=('b',j,k)
    if k<m:
     s=slots[u].pop();t=slots[v].pop()
     matched.extend([(a,s),(b,t)])
     score=[score[h]+labels[j][h] for h in (0,1)]
    else:matched.append((a,b))
  for a,b in matched:
   assert a not in used and b not in used;used.update((a,b))
  assert all(not z for z in slots.values()) and score==rhs
  return len(matched),score
 for q in product(*[range(S+1) for S in ec]):
  for f in product(*[range(S+1) for S in oc]):
   d=[a+b for a,b in zip(div(even,[2*v for v in q]),div(ordinary,f))]
   ok=d==target
   if ok:orig.append((q,f))
   if not valid_bounds:continue
   x=[0]*len(edges);D=[0]*4
   for (u,v),S,j,y in zip(ordinary,oc,token,f):
    x[j[0]]=y;x[j[1]]=S-y;D[u]+=y;D[v]+=S-y
   for S,y,(typ,g) in zip(ec,q,eg):
    if typ=='both':
     for a,z in zip(g,(y,S-y,y,S-y)):x[a]=z
    else:
     l=S-y if typ else y
     for a,z in zip(g,(l,l,S-l)):x[a]=z
   admitted=True
   for h,(hi,C,g) in absorbers.items():
    if D[h]>hi or (hi-D[h])%2 or (hi-D[h])//2>C:admitted=False;break
    l=(hi-D[h])//2
    if g:
     for a,z in zip(g,(l,l,C-l)):x[a]=z
    elif l:admitted=False;break
   if not admitted:continue
   if any(sum(x[j] for j,e in enumerate(edges) if i in e)!=deg[i] for i in range(N)):continue
   score=[sum(x[j]*labels[j][h] for j in range(len(edges))) for h in (0,1)]
   if score!=rhs:continue
   model.append((q,f));n,sc=pm_verify(x);expanded_checks+=1
  # end f
 assert orig==model
 return dict(target=target,original_count=len(orig),model_count=len(model),expanded_witness_checks=expanded_checks,compact_vertices=N,compact_edges=len(edges),hub_rhs=rhs,solutions=[(list(q),list(f)) for q,f in orig])
out=[test([(2,3),(0,2),(3,1)],[2,1,1],[3,0,-2,-1]),test([(2,3),(0,2)],[2,1],[3,1,-2,-2])]
print(json.dumps(out,indent=2))
