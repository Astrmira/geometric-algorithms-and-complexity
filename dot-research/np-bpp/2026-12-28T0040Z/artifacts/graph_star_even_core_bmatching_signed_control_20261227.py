from itertools import product
import json
def test(arcs,caps,core_caps,target,scale=1,enumerate_all=True):
  core=[(0,1),(2,0),(0,3)]
  def div(es,fs):
    z=[0]*4
    for (u,v),f in zip(es,fs): z[u]+=f;z[v]-=f
    return z
  def actual(t,f):
    a=div(core,[2*x for x in t]);b=div(arcs,f)
    return [x+y for x,y in zip(a,b)]==target
  inc=[0]*4;out=[0]*4
  for (u,v),c in zip(arcs,caps):out[u]+=c;inc[v]+=c
  parity=[0]*4;lo=[0]*4;hi=[0]*4
  for i,sgn,S in zip((1,2,3),(-1,1,-1),core_caps):
    l=min(target[i],target[i]-2*sgn*S)+inc[i]
    h=max(target[i],target[i]-2*sgn*S)+inc[i]
    lo[i]=max(0,l);hi[i]=min(inc[i]+out[i],h)
    parity[i]=(target[i]+inc[i])%2
  parity[0]=(sum(caps)-sum(parity[1:]))%2;hi[0]=inc[0]+out[0]
  lo=[l+(p-l)%2 for l,p in zip(lo,parity)]
  hi=[h-(h-p)%2 for h,p in zip(hi,parity)]
  feasible_interval=all(l<=h for l,h in zip(lo,hi))
  def reconstruct(f):
    degree=[0]*4
    for (u,v),x,U in zip(arcs,f,caps):degree[u]+=x;degree[v]+=U-x
    if not feasible_interval or not all(l<=d<=h and d%2==p for l,h,d,p in zip(lo,hi,degree,parity)):return None
    t=[(target[i]-(degree[i]-inc[i]))//(2*sgn) for i,sgn in zip((1,2,3),(-1,1,-1))]
    assert actual(t,f)
    C=[(h-l)//2 for l,h in zip(lo,hi)]
    l=[(h-d)//2 for h,d in zip(hi,degree)]
    assert all(0<=x<=c for x,c in zip(l,C))
    # compact gadget: token exact S, leaf exact hi, two auxiliary exact C each.
    for j,((u,v),x,U) in enumerate(zip(arcs,f,caps)): assert 0<=x<=U and x+(U-x)==U
    for i in range(4):
      assert degree[i]+2*l[i]==hi[i] and l[i]+(C[i]-l[i])==C[i]
    return dict(core=t,ordinary=list(f),token_degrees=degree,absorber_C=C,absorber_l=l)
  if enumerate_all:
    flows=list(product(*(range(c+1) for c in caps)))
    orig={(tuple(t),tuple(f)) for t in product(*(range(c+1) for c in core_caps)) for f in flows if actual(t,f)}
    got=[r for f in flows if (r:=reconstruct(f)) is not None]
    assert orig=={(tuple(r['core']),tuple(r['ordinary'])) for r in got}
    return dict(target=target,intervals=list(zip(lo,hi,parity)),actual_solutions=len(orig),gadget_solutions=len(got),witness=got[0] if got else None)
  f=[2*scale,1*scale,1*scale]
  w=reconstruct(f);assert w and w['core']==[scale,scale,0]
  return dict(target=target,intervals=list(zip(lo,hi,parity)),checked_binary_large_witness=w)
arcs=[(1,2),(2,3),(3,1)]
out=[
test(arcs,[3,2,1],[2,1,1],[0,-1,1,0]),
test(arcs+[(0,2)],[3,2,1,1],[2,1,1],[1,-1,0,0]),
test(arcs,[3,2,1],[2,1,1],[-3,1,1,1])]
k=2**40
out.append(test(arcs,[3*k,2*k,k],[2*k,k,k],[0,-k,k,0],scale=k,enumerate_all=False))
print(json.dumps(out,indent=2))
