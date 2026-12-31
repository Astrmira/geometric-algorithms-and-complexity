import json,base64,gzip,hashlib
from collections import Counter
from itertools import permutations
raw=gzip.decompress(base64.b64decode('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'));assert hashlib.sha256(raw).hexdigest()=='6d66fa462e217b9656debac13c924c082ec2962ffdb4d5db6915c0c3dd932257';BANK=json.loads(raw)
def canon(st):
 out=[]
 used={v for k in ('F','Q','H','N','badT')for q in st[k]for v in q};assert {v for v in used if 11<=v<=14}<=set(st['link'])
 for swA,swB in ((0,0),(0,1),(1,0),(1,1)):
  if st['kind']==2 and swA:continue
  mp={i:i for i in range(16)}
  if swA:mp[0],mp[1]=1,0;mp[8],mp[10]=10,8
  if swB:mp[7],mp[9]=9,7
  L1=[mp[v]for v in st['link']]
  for Dr in (L1,L1[::-1]):
   for j in range(4):
    L=Dr[j:]+Dr[:j];ext={};n=11
    for v in L:
     if 11<=v<=14 and v not in ext:ext[v]=n;n+=1
    def f(v):return ext.get(mp[v],mp[v])
    assert len({f(v)for v in used})==len(used)
    assert all((v<7)==(f(v)<7) and (v==15)==(f(v)==15)for v in used)
    def q(t):return tuple(sorted(f(v)for v in t))
    key=(st['kind'],q(st['virtual']),tuple(ext.get(v,v)for v in L),tuple(sorted((q(ff),q(e))for ff,e in st['FA'])),*(tuple(sorted(q(t)for t in st[k]))for k in ('Q','H','N','badT')))
    out.append(key)
 return min(out)
G={}
for i,st in enumerate(BANK):G.setdefault(canon(st),[]).append(i)
groups=sorted(G.values(),key=lambda x:x[0]);assert groups==[[0],[1,6],[2,5,13,15],[3,12],[4,7,14,20],[8,10,17,21],[9],[11,22],[16],[18],[19,23],[24],[25],[26,35],[27,29],[28,36],[30],[31,38],[32],[33,41],[34,42],[37],[39],[40],[43],[44],[45,47,50,53],[46],[48,54],[49],[51],[52,55],[56]]
print('D10_ORBITS',len(groups),Counter(map(len,groups)),groups)
