from itertools import combinations as C,product
from collections import Counter,defaultdict
from fractions import Fraction
import json,base64,gzip,hashlib
raw=gzip.decompress(base64.b64decode('H4sIAAAAAAACA5WbS7LdKgxF+28sbmCMsRnLrTP/aTyEjS0waO80Ukkqq2ShH5K4+fv7W/fFb8u+LmFbVrcvZ1rWfVuCO5ctxWUN6y//5bd8ydWtyxrz74dfNucWHxNCg3dFKkLTsYTdYwXO8vEiNettSj0X70KReJxu2f2O0KKAWEMU8ACNy+ZNBXw+FqlAQdcsMWR881BqRi9vbRe6EqhpV0FFGqmroCkfLWaDkahILbr6KVpsmk9PKFDQrCuhgKBnyBLPk0WP46DR0yFvCVqMFdIldcVoPhbwVkWRsbz8Opk0fFDJgvzn47DIkL8rpCSukB6S6PPZ86WupDsKDoZEx5dkcoEKK0FVDhqHusmaV1ZYC1ptCg8VfGij2psoEykKJc6vc8U+v45/QmhTLAypd6iIy+T7Xabsh9xVyeXrSgwljOT09hF5gVcBFsO7lwxz0i7VL3kVSjmQA19HJbUlLSN9SXyiq56KNyNFekLPq/DSXzdKdEtaFfpLSoH2cRYgw1LuMcmcyKr5LXl50xEyrTz+ktfZEzhRJe34fMnzsif+OoiQtIQYzHJ/k7l+Shb706MszmTJYhx1hQxMJKsGCkTIQwZCz3ojgJi/ySP5aasxIO2ou8mm0cCkHZ8NacanIp/4JEgz6jSJvXlXMFBDKolr8k1edWmnyYjs2d2wECTMqQpYMaeHJHX0GkrA7f3tDkki5FVZAgmnyhKwUnznuwk5mkVN9IRtqEL1gDmp383UaBex0Xg1qWL9eGWkSD9eEQoQMTWabkj0iZUVo/MQ+Ew3tmOfocWYmSpaRxHnoAvqKELYVc0ChFQ9CxBSGWN1swCS2jdG3kSteE1pOd4ksPZMLWlZVZH9NmT69U9HbJPGnd+SzV26ItL4eikrMcEKpFBxvk/Zm7nvKmV1NdEmpm2pVm/2QefzbYeeTnSNjAKCkgoUdBKoHWq1SAN01s+MUNuufawaujLlukOtct2h1kg6QIELhuV6IDXt+ZaUm/vIqLsViBitdp2iIbczdb9w1TUKNVJbo9blOkAfXQH6JAyFWo5V6JEji5R6bpE1lqDHEVipJQYOx6LEsd5woVDRlVAgPZUQHCuqcAHGshcuPWrfLz1K6lqLPLSAmi9IlFMg8cZ6qwsllYqsCEvxjZ7b1oa2xyhWoKCcXR8U27UWTRpVdvUYxcdK0amMNaUWtPaNhFRwbykU3AXS4cuUJ88cQNcHLZtn8zLqUSNc6jSyScZm9GpzKNSwQIPal1GPGuGi0VMuznlL1qOsVH3DzNEyj9mh3T93GVdcjxJ2FfS1gOmtih7HNmtzvmhgdD3tNByhxLFKaIfIKADu2B4VC9BoYI5Vy9tkKhyh6FhN90ahjF2b7o1CSV3fhNkZlHGB6t6QC3T3BlzQdG/wWE19xSiTW6rRY6USudX0hHO7di/KRao30frUQKPRdEFGt8gVzYrqLPAQJSwg6DueRwoFLuhQRgFjkTVAjeF0hIJjfdYeGCWlXnY9GKnVBcCuxIZkhBK6Ns0+RolwaZaZ+FiJuA3vDSXTEVU0cbo2UxyFkrq+oW1mbPvMHRmpjF3xOkmj70IN6prsvUuPMlmgH7vxscCSaoQadg3rURqSeMTSZ63BZxSS9rBR0aZ7JFDbrz1qmLWiRPfYoGUB7pGuRKOp0ad1wVIpZ3U102OUk0oUQo2ChG3Q6lhPocCuxCahRaljfZYOczTlViuejskCQU8uCy/0tLYeGiVm/heFS4fvSnOu62elSaEouT8rzd1Gs56r5xToLhiPUUZX6oJpN4qO0fV9ifNIV+Iu6veUxLGYW6PbKCI0SX6dxQLgWBUlvPV5hgkQJRz7lgzHSVXewijhgs+T0RyVjSJ4MNEo2P+OUBBZiRs23u2nY4ylUUIB5i5Q61ciCF/Us1KJeNX7X8IFzG2Y/7mdeOcK3CjTD6gfMTHeWHuUlHoSl9GNMsmtUMJY7cQLFAjMtFPRZj3gKZSQyhR4hTIu6J9jvYkyaahQSoHuLdCbaFNdbJTJWIUy3sJPcQ8qP8ZXN18idZ2itXv7BxT1Ax0KdK0oYdfaPl4/mOSxVMoFuim1KmGHomPdRZOxqyrwyK7NXUApMLPruhr/TWodsLmw9T+XPLLskJ3Yq2FBs/ewn0XVmB2t9WZ2GC/rdsjSOoAX/55F9h2vVeb6Dl+cA2CNjdmIRfb99lIMa8fv+HYCLJjAepbVQdexUcJ/WVJu39UCtillIx2yrHF9+P3++x/9nLWR+DwAAA=='));assert hashlib.sha256(raw).hexdigest()=='c21fe3308d155c6483d0ac734e7e1f247ad6294e38226fb3b8a6c1fde135981d';BANK=json.loads(raw)
def bits(x):return tuple(i for i in range(16)if x>>i&1)
def mask(t):return sum(1<<v for v in t)
def colorings(U,E,b):
 G=defaultdict(list)
 for e in E:
  x,y=bits(e);G[x].append((y,b(e)));G[y].append((x,b(e)))
 base={};comps=[]
 for v in U:
  if v in base:continue
  S={v};base[v]=0;st=[v]
  while st:
   q=st.pop()
   for w,h in G[q]:
    if w in base:
     if base[w]!=base[q]^h:return []
    else:base[w]=base[q]^h;S.add(w);st.append(w)
  comps.append(S)
 out=[]
 for flip in product((0,1),repeat=len(comps)-1):
  c=dict(base)
  for z,vs in zip(flip,comps[1:]):
   for v in vs:c[v]^=z
  out.append(c)
 return out
def connected(G):
 seen=set();n=0
 for v in G:
  if v in seen:continue
  n+=1;seen.add(v);st=[v]
  while st:
   for w in G[st.pop()]:
    if w not in seen:seen.add(w);st.append(w)
 return n
def tryflip(F,H,E,T,bad,Z,vals):
 U=set(v for f in F for v in bits(f));b=lambda e:int((e not in H)^(e in Z));R={t for t in T if (t in bad)^(sum((e&t)==e for e in Z)%2==1)}
 if not R:
  cases=[]
  for c in colorings(U,E,b):
   h=[sum((vals[e]-3) for e in Z if e not in H and c[bits(e)[0]]==j)for j in (0,1)]
   de=Fraction(sum(3*(sum(c[v]==0 for v in bits(f))-2)for f in F)-h[0]+h[1],3)
   Tm=[sum(all(c[v]==j for v in bits(t))for t in T)for j in (0,1)];Qm=[sum(all(c[v]==j for v in bits(f))for f in F)for j in (0,1)]
   dn=de-Tm[0]+Tm[1]+Qm[0]-Qm[1]
   nA=(16+dn)/2;nB=(16-dn)/2
   ok=de.denominator==dn.denominator==nA.denominator==nB.denominator==1 and nA>=sum(v==0 for v in c.values()) and nB>=sum(v==1 for v in c.values())
   cases.append(dict(de=str(de),dn=str(dn),ok=ok))
  return dict(type='full',Z=list(Z),cases=cases,excludes=not any(r['ok']for r in cases))
 co=(1<<16)-1
 for t in R:co&=t
 if not co:return None
 rows=[]
 for a in bits(co):
  G={i:set(j for j,g in enumerate(F)if j!=i and f&g in R)for i,f in enumerate(F)};G={i:w for i,w in G.items()if w}
  if len(G)!=len(R) or any(len(w)!=2 for w in G.values()):
   rows.append(dict(a=a,invalid='not_jordan_cycles',cases=[],excludes=True));continue
  ell=connected(G);cases=[];A0=U-{a};E0={e for e in E if not(e>>a&1)}
  for c in colorings(A0,E0,b):
   alpha=[0,0];B=[0,0];dc=[0,0];beta=0;AF=0;M=0
   for f in F:
    vs=bits(f)
    if a in vs:
     vs=tuple(x for x in vs if x!=a);r={x:b(mask((a,x)))^c[x] for x in vs};rr=list(r.values());u=(len(set(rr))==1)
     if u:alpha[rr[0]]+=1
     else:B[int(sum(rr)>=2)]+=1
     for x in vs:
      if mask((a,x)) in H:alpha[r[x]]-=1
     count0=sum(c[x]==0 for x in vs);count1=3-count0;dc[0]+=count0*(count0-1)//2;dc[1]+=count1*(count1-1)//2
     if u:dc[1-rr[0]]-=1
     if count0==3:M+=1
    else:AF+=3*(sum(c[x]==0 for x in vs)-2)
   for e in Z:
    if not(e>>a&1):continue
    x=next(v for v in bits(e)if v!=a);r=b(e)^c[x];baseline=int((e in H and r==0)or(e not in H and r==1));beta+=int(c[x]==0)-baseline
   w=[sum(vals[e]-3 for e in Z if e not in H and not(e>>a&1) and c[bits(e)[0]]==j)for j in (0,1)]
   Tm=[sum(not(t>>a&1) and all(c[v]==j for v in bits(t))for t in T)for j in (0,1)]
   Qm=[sum(not(f>>a&1) and all(c[v]==j for v in bits(f))for f in F)for j in (0,1)]
   de0=Fraction(alpha[1]-alpha[0]+dc[0]-dc[1]+AF-w[0]+w[1],3)
   dn0=de0-1+Fraction(B[1]-dc[0],2)+beta+M-Tm[0]+Tm[1]+Qm[0]-Qm[1]
   # t0,t1 integer so de0 must integer, then each possible chi1 in 2c1-ell
   for c1 in range(1,ell+1):
    chi1=2*c1-ell;dn=dn0+chi1;nA=(15+dn)/2;nB=(15-dn)/2
    ok=de0.denominator==dn.denominator==nA.denominator==nB.denominator==1 and nA>=sum(v==0 for v in c.values()) and nB>=sum(v==1 for v in c.values())
    cases.append(dict(B=B,alpha=alpha,dc=dc,beta=beta,AF=AF,M=M,Tm=Tm,Qm=Qm,w=w,chi1=chi1,dn=str(dn),de0=str(de0),ok=ok))
  rows.append(dict(a=a,ell=ell,cases=cases,excludes=not any(r['ok']for r in cases)))
 return dict(type='partial',Z=list(Z),rows=rows,excludes=any(r['excludes']for r in rows))
R=[];cnt=Counter()
for ci,(F,multiplicity) in enumerate(BANK):
 H={f^(F[i-1]&f&F[(i+1)%10])for i,f in enumerate(F)};E={mask(e)for f in F for e in C(bits(f),2)};T={mask(t)for f in F for t in C(bits(f),3)};bad={f&F[(i+1)%10]for i,f in enumerate(F)}
 vals={}
 for e in E:
  L=[bits(f^e)for f in F if f&e==e];G=defaultdict(set)
  for u,v in L:G[u].add(v);G[v].add(u)
  if len(L)>=3 and len(L)==len(G) and all(len(z)==2 for z in G.values()) and connected(G)==1:vals[e]=len(L)
 if not vals:cnt['no_closed_edges']+=1;continue
 hits=[]
 for k in range(1,len(vals)+1):
  for z in C(sorted(vals),k):
   ans=tryflip(F,H,E,T,bad,set(z),vals)
   if ans and ans['excludes']:hits.append(ans)
 if hits:R.append(dict(case=ci,exclusion=hits[0]));cnt[hits[0]['type']]+=1
 else:cnt['unexcluded_with_closed']+=1
print('D10_GENERAL_COCHAIN',cnt,len(R),flush=True)
for r in R:print('EXCLUDE',r['case'],r['exclusion']['type'],r['exclusion']['Z'],flush=True)
raw1=(json.dumps(R,separators=(',',':'),sort_keys=True)+'\n').encode();print('SHA',len(raw1),hashlib.sha256(raw1).hexdigest(),flush=True);print('RESULT_B64',base64.b64encode(gzip.compress(raw1,mtime=0)).decode(),flush=True)
