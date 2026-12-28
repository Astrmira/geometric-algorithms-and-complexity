import itertools,json
from collections import defaultdict
from graph_AB_dirty_block_legal_fixed_20261228 import raw,types,LR,P,clean
# no new stocks; physical local proper menus reused
M={};counts={};dominance={};losses={}
for t,(E,_,_,_) in types.items():
 S={};X=[]
 for x in range(1<<len(E)):
  l=sum(((x&p).bit_count()%2)<<j for j,p in enumerate(P[t]));w=x.bit_count();d=sum((x&r).bit_count()%2==0 for r in LR[t]);q=(l,w,d)
  S[q]=min(x,S.get(q,x));X.append(q)
 def dom(a,b):
  l,w,d=a;v,z,e=b
  return b!=a and z<=w and e+(v^l).bit_count()<=d and (z<w or e<d or b<a)
 ND={a:S[a] for a in S if not any(dom(a,b) for b in S)}
 cert=[]
 for x,a in enumerate(X):
  b=min((b for b in ND if b==a or dom(a,b)),default=None);assert b is not None
  l,w,d=a;v,z,e=b
  assert all(e+(v^r).bit_count()<=d+(l^r).bit_count() for r in range(8))
  cert.append([x,ND[b]])
  n=3-l.bit_count() if t=='A' else l.bit_count()
 for b,x in ND.items():
  l,w,d=b;n=3-l.bit_count() if t=='A' else l.bit_count()
  if t=='A':L=n-1;wc=2
  elif t=='Bg':L=max(0,n-1);wc=3
  else:L={0:0,1:0,2:1,4:1,6:1,7:2}[l];wc=3
  assert 2*L<=d+n-1+w-wc and L>=0
  losses[t,l,w,d]=L
 M[t]=ND;counts[t]=len(S);dominance[t]=cert
res=[]
for st in raw['controls']:
 B=st['types'];spec=['A']*3+B;off=[];j=0
 for t in spec:off.append(j);j+=len(types[t][0])
 rows=st['row_masks'];s=st['s'];best=100;legal=0;checks=0
 for a in itertools.product(*[list(M[t]) for t in spec]):
  W=sum(w for l,w,d in a)
  if W>15:continue
  legal+=1
  desires=[7^l for l,w,d in a[:3]];requests=[l for l,w,d in a[3:]]
  mut=[(i,j) for i,j in itertools.product(range(3),repeat=2) if desires[i]>>j&1 and requests[j]>>i&1]
  D=sum(d for l,w,d in a)+sum((desires[i]>>j&1)!=(requests[j]>>i&1) for i,j in itertools.product(range(3),repeat=2))
  assert 2*len(mut)-sum(d+(3-l.bit_count() if i<3 else l.bit_count())-1 for i,(l,w,d) in enumerate(a))==30//5-D
  # cap each A; choose first mutual deterministically
  survive=[]
  for i in range(3):
   E=[e for e in mut if e[0]==i]
   if E:survive.append(E[0])
  out=[]
  for j,t in enumerate(B):
   m=sum(1<<i for i,jj in survive if jj==j)
   if t=='Bg':z=m&-m
   elif m&1:z=1
   elif m&6==6:z=6
   else:z=0
   out.append(z)
  score=sum(bool(z) for z in out)
  assert score<=s and 2*score>=6-D
  assert len({i for j,z in enumerate(out) for i in range(3) if z>>i&1})==sum(z.bit_count() for z in out)
  best=min(best,D);checks+=1
 ls=st['opt_requests'];masks=[]
 for i in range(3):
  # chosen B masks first, then independently best A desire
  pass
 bm=[]
 for t,l in zip(B,ls):
  if not l:l=1<<min(clean[t])
  if t=='Bf' and l==6:bm.append(M[t][6,3,1])
  else:bm.append(clean[t][l.bit_length()-1])
 am=[]
 for i in range(3):
  rq=[j for j,t in enumerate(B) if (bm[j]&P[t][i]).bit_count()%2]
  am.append(clean['A'][rq[0] if rq else 0])
 word=sum(m<<q for m,q in zip(am+bm,off));cs=[(word&r).bit_count() for r in rows]
 D=sum(c%2==0 for c in cs)
 assert D==best==2*(3-s) and word.bit_count()==15
 res.append(dict(types=B,s=s,legal_nondominated_profiles=legal,round_checks=checks,exact_D=D,W=word.bit_count(),word=word,physical_row_counts=cs))
out=dict(local_profile_counts=counts,nondominated={t:[(l,w,d,x,losses[t,l,w,d]) for (l,w,d),x in sorted(M[t].items())] for t in M},dominance_witnesses=dominance,controls=res)
json.dump(out,open('graph_AB_legal_request_exact_fixed_20261228_result.json','w'),sort_keys=True,separators=(',',':'));print(res)
