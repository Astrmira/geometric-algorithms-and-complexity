
import itertools,collections,json,hashlib
def bits(x):return tuple(i for i in range(16)if x>>i&1)
H=collections.Counter();bad=[];ex=[]
def check(F):
 chord=sum((F[i]&F[i+3]).bit_count()==3 for i in range(3))
 if chord>1:return
 co=F[0];U=0
 for f in F:co&=f;U|=f
 H[(co.bit_count(),U.bit_count(),chord)]+=1
 if co:return
 # In each bad facet, intersection of its two bad triangle ridges equals
 # the complementary non-tight edge; the remaining 2 labels are real tight.
 t=[F[i]^(F[i-1]&F[i]&F[(i+1)%6])for i in range(6)]
 assert all(x.bit_count()==2 for x in t)
 pairs=[(i,j)for i,j in itertools.combinations(range(6),2)if t[i]==t[j] and ((F[i]|F[j])^t[i]).bit_count()>3]
 if not pairs:bad.append(F)
 else:ex.append([F,pairs])
def rec(F,n):
 if len(F)==6:
  if (F[-1]&F[0]).bit_count()!=3:return
  # all distance-two edges forbidden; all opposite allowed at this stage
  if any((F[i]&F[(i+2)%6]).bit_count()==3 for i in range(6)):return
  check(F);return
 for a in bits(F[-1]):
  for b in range(n+1):
   if F[-1]>>b&1:continue
   z=F[-1]^(1<<a)^(1<<b)
   if z in F:continue
   # Distance two along already chosen path cannot be a full dual chord.
   if len(F)>=2 and (F[-2]&z).bit_count()==3:continue
   rec(F+[z],max(n,b+1))
rec([15],4)
assert not bad,bad[:3]
assert H=={(0,6,0):24,(1,7,0):360,(1,7,1):72,(2,8,0):12}
assert len(ex)==24
raw=(json.dumps(ex,separators=(',',':'))+'\n').encode()
assert len(raw)==1010 and hashlib.sha256(raw).hexdigest()=='0d67c3722ce1bd5ceb7d90b16ec1a7c3671be8ad354031c63fba4f9de52f6276'
print(dict(sorted(H.items())),len(ex),len(raw),hashlib.sha256(raw).hexdigest(),flush=True)
