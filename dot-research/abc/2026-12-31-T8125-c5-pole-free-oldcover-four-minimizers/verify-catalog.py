import sys,json,itertools,hashlib
from pathlib import Path
C=itertools.combinations
sys.path.insert(0,sys.argv[1]);from core import det,dot,mask
P=json.load(open(Path(sys.argv[1])/'banks.json'))[0]['P'];n=len(P);A=[[1,*p,dot(p,p)]for p in P];J5=list(C(range(n),5));ID={J:i for i,J in enumerate(J5)};base=[det([A[i]for i in J])for J in J5];assert all(base)
J6=list(C(range(n),6));U=(1<<n)-1;allT={mask(T)for T in C(range(n),3)}
def cat(D):
 ds=[x*(-1 if i in D else 1)for i,x in enumerate(base)];absent=set()
 for J in J6:
  v=[(-1)**i*ds[ID[J[:i]+J[i+1:]]]for i in range(6)];H=mask(j for j,x in zip(J,v)if x>0);B=mask(J)^H;assert min(H.bit_count(),B.bit_count())>=2
  for h,b in ((H,B),(B,H)):
   if h.bit_count()>3:continue
   for E in C([j for j in range(n)if j not in J],3-h.bit_count()):absent.add(h|mask(E))
 T=allT-absent;F=[mask(J)for J in C(range(n),5)if not any(mask(t)in T for t in C(J,3))]
 return T,F
T0,F0=cat(set());assert len(F0)==7
out=[]
B=json.loads(sys.argv[2])if sys.argv[2].startswith('[')else [[x['node'],x['D']]for x in json.load(open(sys.argv[2]))['details']]
for node,D in B:
 T,F=cat(set(D));assert not set(F)&set(F0)
 R=dict(node=node,D=D,triples=len(T),gains=sorted(T-T0),losses=sorted(T0-T),safe_five_masks=F,safe_fives=len(F));out.append(R);print('STATE',node,len(D),len(T),len(F),len(T-T0),len(T0-T),flush=True)
raw=json.dumps(out,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),flush=True);print('RAW',raw,end='')
