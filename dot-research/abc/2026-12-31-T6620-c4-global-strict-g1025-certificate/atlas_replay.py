
from itertools import combinations as C,permutations
from collections import Counter
import json,sys,hashlib
W=[215983604105390,247415886053887,247965641867775,1653244581380607,9081999628173343,9081999632367647,9082137067126815]
def enumerate_atlas(n):
    inds=range(n); edges=list(C(inds,2)); en={e:i for i,e in enumerate(edges)}
    tris=sorted(C(inds,3),key=lambda t:(t[2],t[0])); tn={t:i for i,t in enumerate(tris)}
    close=[[] for t in tris];prefix=[[] for t in tris]
    for Q in C(inds,4):
       a,b,c,d=Q;st=tuple(tn[t] for t in C(Q,3))
       assert st==tuple(sorted(st))
       for j,i in enumerate(st):prefix[i].append(st[:j+1])
       close[st[-1]].append((st,(en[a,c],en[b,d]),(en[a,d],en[b,c])))
    B=[0]*len(tris);depth=[0]*(len(B)+1);codes=[]
    par=list(range(len(edges)));sz=[1]*len(edges);sg=[0]*len(edges);hist=[]
    def find(a):
       p=0
       while par[a]!=a:p^=sg[a];a=par[a]
       return a,p
    def link(a,b):
       a,u=find(a);b,v=find(b)
       if a==b:return u^v==1
       if sz[a]<sz[b]:a,b=b,a;u,v=v,u
       hist.append((a,b,sz[a]));par[b]=a;sg[b]=u^v^1;sz[a]+=sz[b];return True
    def rollback(k):
       while len(hist)>k:
          a,b,z=hist.pop();sz[a]=z;par[b]=b;sg[b]=0
    def visit(i,w):
       depth[i]+=1
       if i==len(B):
          codes.append(w);return
       for bit in (0,1):
          B[i]=bit
          if any(sum(B[a]!=B[b] for a,b in zip(S,S[1:]))>1 for S in prefix[i]):continue
          old=len(hist)
          for S,e,f in close[i]:
             z=[B[j] for j in S]
             if z[0]==z[3]:a,b=e
             elif z[1]!=z[2]:a,b=f
             else:continue
             if not link(a,b):break
          else:visit(i+1,w|(bit<<i))
          rollback(old)
    visit(0,0);assert len(set(codes))==len(codes)
    print('n',n,'signatures',len(codes),'visited',sum(depth),'depths',depth,flush=True)
    # Direct independent validation on all leaves: explicit crossing orientation and BFS coloring.
    for w in codes:
       def parity(t):return sum(a>b for a,b in C(t,2))%2
       def ori(t):return 1-2*((w>>tn[tuple(sorted(t))]&1)^parity(t)) # common reversal irrelevant
       G={e:[] for e in edges}
       for a,b,c,d in C(inds,4):
          z=[(w>>tn[t])&1 for t in C((a,b,c,d),3)]
          assert sum(i!=j for i,j in zip(z,z[1:]))<=1
          actual=[]
          for e,f in [((a,b),(c,d)),((a,c),(b,d)),((a,d),(b,c))]:
             if ori(e+(f[0],))*ori(e+(f[1],))<0 and ori(f+(e[0],))*ori(f+(e[1],))<0:
                actual.append((e,f));G[e].append(f);G[f].append(e)
          expected=[((a,c),(b,d))] if z[0]==z[3] else [((a,d),(b,c))] if z[1]!=z[2] else []
          assert actual==expected
       col={}
       for e in G:
          if e in col:continue
          col[e]=0;queue=[e]
          while queue:
             a=queue.pop()
             for b in G[a]:
                if b in col:assert col[b]!=col[a]
                else:col[b]=1-col[a];queue.append(b)
    return sorted(codes),tris,tn
old,_,_=enumerate_atlas(7);assert len(old)==2268
INV,tris,tn=enumerate_atlas(8);bank=set(INV);mask=(1<<56)-1
print('representative itself x-sorted', [w in bank for w in W],flush=True)
found={};counts=[set() for w in W]
for p in permutations(range(8)):
   maps=[]
   for t in tris:
      v=tuple(p[i] for i in t);maps.append((tn[tuple(sorted(v))],sum(a>b for a,b in C(v,2))%2))
   for cl,w in enumerate(W):
      z=sum((((w>>j)&1)^s)<<i for i,(j,s) in enumerate(maps))
      for m,x in ((0,z),(1,z^mask)):
         if x not in bank:continue
         if x in found:assert found[x][0]==cl,(x,cl,found[x])
         else:found[x]=[cl,list(p),m]
         counts[cl].add(x)
rest=sorted(bank-set(found))
print('orbit counts',list(map(len,counts)),'uncovered',len(rest),flush=True)
print('uncovered inventory',rest[:100],flush=True)
assert not rest
# For the chosen representatives, independently reconstruct all x-valid swaps of
# the selected edge that define the necessary projection charts.
def trcode(w,p):
 z=0
 for i,t in enumerate(tris):
    v=tuple(p[a] for a in t);q=tn[tuple(sorted(v))]
    z|=(((w>>q)&1)^(sum(a>b for a,b in C(v,2))%2))<<i
 return z
edges=list(C(range(8),2));en={e:i for i,e in enumerate(edges)}
EXPECTED=[(11259033427116627,25,1),(28099140433384273,13,0),(562937067976513,18,1),(3588788773021710,22,1),(30328992650626643,7,1),(27021617719842801,22,0),(30394929302078209,7,1)]
for cl,w in enumerate(W):
    valid={p:trcode(w,p) for p in permutations(range(8))}
    valid={p:v for p,v in valid.items() if v in bank}
    pairs={}
    def entry(p):
       i=p.index(a);k=min(i,5);return (valid[p],en[i,i+1],((valid[p]>>tn[k,k+1,k+2])&1)^int(i<6))
    for a,b in edges:
       T=set();R=set()
       for p in valid:
          i=p.index(a)
          if i==7 or p[i+1]!=b:continue
          q=p[:i]+(b,a)+p[i+2:]
          if q not in valid:continue
          r=q[::-1];assert r in valid
          u,v=entry(p),entry(r);assert u!=v
          T.update((u,v));R.add((u,v))
       if T:pairs[a,b]=(T,R)
    a,b=min(pairs,key=lambda ab:(len(pairs[ab][0]),ab))
    T,R=pairs[a,b];assert len(T)==2 and len(R)==2
    assert R=={(x,y) for x in T for y in T if x!=y}
    print('class',cl,'x-sorted projection codes',len(set(valid.values())),'permutations',len(valid),'pair',(a,b),'two charts',sorted(T),flush=True)
    assert min(T)==EXPECTED[cl]
    cw,ce,cb=min(T);G={}
    for a0,b0,c0,d0 in C(range(8),4):
       z=[(cw>>tn[t])&1 for t in C((a0,b0,c0,d0),3)]
       if z[0]==z[3]:u,v0=(a0,c0),(b0,d0)
       elif z[1]!=z[2]:u,v0=(a0,d0),(b0,c0)
       else:continue
       G.setdefault(u,[]).append(v0);G.setdefault(v0,[]).append(u)
    q=[next(iter(G))];col={q[0]:0}
    while q:
       u=q.pop()
       for v0 in G[u]:
          if v0 in col:assert col[v0]!=col[u]
          else:col[v0]=1-col[u];q.append(v0)
    assert set(col)==set(G)
    print('class',cl,'one productive crossing component',len(G),'vertices',sum(map(len,G.values()))//2,'crossings',flush=True)
raw=json.dumps({"n":8,"representatives":W,"signatures":[[w,*found[w]] for w in INV]},separators=(",",":"))
print('ATLAS',raw,flush=True)
