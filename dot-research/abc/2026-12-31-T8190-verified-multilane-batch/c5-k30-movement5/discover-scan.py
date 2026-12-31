import sys,json,itertools,gzip,base64,collections,hashlib
C=itertools.combinations;n=16;J4=list(C(range(n),4));J5=list(C(range(n),5));I5={J:i for i,J in enumerate(J5)}
def mask(J):return sum(1<<i for i in set(J))
def run(R):
 # Raw order: K30 global detail, K29 new-prunes, prior 5 groups, extra14, other 8 groups.
 detail,oldmin,raw4,raw5,qbelow,above,pair,extra,*other=R;Ds={x['node']:set(x['D'])for x in oldmin['details']}
 D0=Ds[14945];Pat={}
 def basis(w,J):return I5[tuple(sorted((*J,w)))]
 def add(D,req,forbid,used,M):
  req,forbid,m=mask(req),mask(forbid),mask(M);assert req&m==req and not forbid&m and not req&forbid
  u=mask(used);d=mask(set(D)&set(used));Pat[(req,forbid,u,d)]=True
 def basic(D,R):
  for M,w,J,_ in R['certificates']:add(D,[w],set(i for j in J for i in J4[j]),[basis(w,J4[j])for j in J],M)
 def joint(D,R,multi=False):
  for x in R['certificates']:
   M,u,v,Pu,Pv=x[:5];J0=[J for J,w in x[5]]if multi else [x[5]]
   F=set(j for J in J0 for j in J)|set(i for j in Pu+Pv if j!=-1 for i in J4[j])
   used=[basis(u,J4[j])for j in Pu if j!=-1]+[basis(v,J4[j])for j in Pv if j!=-1]+[I5[tuple(sorted((*J,u,v)))]for J in J0]
   add(D,[u,v],F,used,M)
 for R0 in (raw4,raw5,qbelow):basic(D0,R0)
 for M,w,J,*_ in above['certificates']:add(D0,[w],set(i for j in J for i in J4[j]),[basis(w,J4[j])for j in J],M)
 joint(D0,pair);basic(Ds[41216],extra)
 for node,arr in zip([15305,41216,41639],[other[:2],other[2:5],other[5:8]]):
  basic(Ds[node],arr[0]);joint(Ds[node],arr[1])
  if len(arr)==3:joint(Ds[node],arr[2],True)
 ALL=(1<<(1<<n))-1
 inc=[0]*n;card=[0]*(n+1)
 for m in range(1<<n):
  card[m.bit_count()]|=1<<m
  for i in range(n):
   if m>>i&1:inc[i]|=1<<m
 def include(A):
  t=ALL
  for i in range(n):
   if A>>i&1:t&=inc[i]
  return t
 def exclude(A):return ALL^include(0) if False else ALL^(0) # unused
 P=[]
 for (r,f,u,d)in Pat:
  v=include(r)
  for i in range(n):
   if f>>i&1:v&=ALL^inc[i]
  P.append((u,d,v))
 Hit=[0]*len(J5)
 for j,J in enumerate(J5):
  u=0
  for i in J:u|=inc[i]
  Hit[j]=u
 L=[];hist=collections.Counter();mind=collections.Counter();unres=[]
 for D in detail['oldcover_endpoints']:
  h=ALL
  for i in D:h&=Hit[i]
  md=mask(D);u=0;valid=0
  for p,d,b in P:
   if md&p==d:u|=b;valid+=1
  c=[[(h&card[k]).bit_count(),(h&card[k]&u).bit_count(),(h&card[k]&~u).bit_count()]for k in range(7)]
  mn=next((k for k,x in enumerate(c)if x[2]),7)
  hist[len(D),mn]+=1;mind[mn]+=1
  L.append([D,valid,c,mn])
  if mn<6:
   r=h&~u
   for k in range(mn,6):
    z=r&card[k]
    while z:
     b=z&-z;m=b.bit_length()-1;z^=b;unres.append([len(L)-1,k,[i for i in range(n)if m>>i&1]])
 print('PATTERNS',len(P),'HIST',sorted((k,v)for k,v in hist.items()),'LOWER',dict(mind),'RESIDUAL_COORDINATE_SETS_LT6',len(unres),flush=True)
 raw=json.dumps(dict(patterns=len(P),hist=[[list(k),v]for k,v in sorted(hist.items())],tables=L,unresolved_movement_sets_lt6=unres),sort_keys=True,separators=(',',':'))+'\n'
 b64=base64.b64encode(gzip.compress(raw.encode(),mtime=0)).decode();print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),'GZSIZE',len(b64),flush=True)
 print('SUMMARY',json.dumps(dict(patterns=len(P),hist=[[list(k),v]for k,v in sorted(hist.items())],unres_lt5=sum(r[1]<5 for r in unres),unres5=sum(r[1]==5 for r in unres)),separators=(',',':')),flush=True)
 for rr in sys.stdin:
  rr=rr.strip()
  if rr=='END':break
  i=int(rr.split()[1]);print('PART',i,b64[45000*i:45000*(i+1)],flush=True)
if __name__=='__main__':
 L=[[]]
 for rr in sys.stdin:
  rr=rr.strip()
  if rr=='END':break
  if rr=='NEXT':L.append([]);continue
  L[-1].append(rr)
 R=[]
 for i,l in enumerate(L):
  b=base64.b64decode(''.join(l));R.append(json.loads(gzip.decompress(b)if b[:2]==b'\x1f\x8b'else b))
 run(R)
