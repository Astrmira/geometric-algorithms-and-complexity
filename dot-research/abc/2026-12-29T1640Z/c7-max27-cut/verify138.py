#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product
from collections import Counter
import json
C=Counter()

def trim(p):
 p=list(map(F,p))
 while len(p)>1 and p[-1]==0:p.pop()
 return p or [F(0)]
def add(p,q):
 return trim([(p[i] if i<len(p) else 0)+(q[i] if i<len(q) else 0) for i in range(max(len(p),len(q)))])
def sc(p,a):return trim([a*x for x in p])
def mul(p,q):
 r=[F(0)]*(len(p)+len(q)-1)
 for i,x in enumerate(p):
    for j,y in enumerate(q):r[i+j]+=x*y
 return trim(r)
def power(p,n):
 r=[F(1)]
 for _ in range(n):r=mul(r,p)
 return r
def evalp(p,x):
 a=F(0)
 for z in reversed(p):a=a*x+z
 return a
def divrem(p,q):
 p=trim(p);q=trim(q);assert any(q)
 r=[F(0)]*max(1,len(p)-len(q)+1)
 while any(p) and len(p)>=len(q):
    k=len(p)-len(q);a=p[-1]/q[-1];r[k]+=a
    p=add(p,sc([0]*k+q,-a))
 return trim(r),trim(p)
def der(p):return trim([i*p[i] for i in range(1,len(p))])
def comp(p,q):
 r=[F(0)]
 for z in reversed(p):r=add(mul(r,q),[z])
 return r
def sturm(p):
 p=trim(p)
 if len(p)==1:return [p]
 s=[p,der(p)]
 while True:
    _,r=divrem(s[-2],s[-1])
    if not any(r):break
    s.append(sc(r,-1))
 return s
def var(s,x):
 v=[p[-1] if x is None else evalp(p,x) for p in s]
 sign=[(a>0)-(a<0) for a in v if a]
 return sum(a!=b for a,b in zip(sign,sign[1:]))
def strict(p,l,r):
 assert evalp(p,l)>0
 if r is not None:assert evalp(p,r)>0
 s=sturm(p)
 assert var(s,l)==var(s,r)
 if r is None:assert p[-1]>0
 C['exact_sturm_quotient_checks']+=1


from itertools import combinations
from collections import Counter

def isolate(p):
 assert len(p)==4 and p[-1]!=0
 s=sturm(p);assert len(s[-1])==1
 R=F(2)+max(abs(a)/abs(p[-1]) for a in p[:-1])
 assert evalp(p,-R) and evalp(p,R)
 N=var(s,-R)-var(s,R)
 todo=[(-R,R,var(s,-R),var(s,R))];out=[]
 while todo:
    a,b,va,vb=todo.pop()
    if va==vb:continue
    assert va>vb
    if va-vb==1 and b-a<F(1,2**64):
        out.append((a,b));continue
    mid=(a+b)/2
    while not evalp(p,mid):mid=(a+mid)/2
    z=var(s,mid);assert va>=z>=vb
    todo.append((a,mid,va,z));todo.append((mid,b,z,vb))
 assert len(out)==N
 C['squarefree_pair_polynomials']+=1
 return out

def verify(W):
 n=W['n'];P=[list(map(int,p[::-1])) for p in W['coefficients']];T=W['time_den'];Ts=W['times'];word=W['word']
 assert len(P)==n and len(Ts)==len(word) and len(set(word))==n
 assert all(a<b for a,b in zip(Ts,Ts[1:]))
 mg=None
 for t,c in zip(Ts,word):
    vals=[sum(a*t**i*T**(3-i) for i,a in enumerate(p)) for p in P]
    k=ord(c)-65;g=vals[k]-max(vals[:k]+vals[k+1:]);assert g>0
    mg=g if mg is None else min(mg,g)
 assert mg==int(W['mingap'])
 rr=[]
 for i,j in combinations(range(n),2):
    q=add(P[i],sc(P[j],-1))
    rr.extend((a,b,i,j) for a,b in isolate(q))
 rr.sort()
 assert all(a[1]<b[0] for a,b in zip(rr,rr[1:]))
 pts=[rr[0][0]-1]+[(a[1]+b[0])/2 for a,b in zip(rr,rr[1:])]+[rr[-1][1]+1]
 win=[]
 for t in pts:
    V=[evalp(p,t) for p in P];h=max(V);assert V.count(h)==1;win.append(V.index(h))
 # At a root, only the isolated pair can tie. If one is maximal, a simple crossing must switch them.
 for k,(_,_,i,j) in enumerate(rr):
    if win[k]!=win[k+1]:assert {win[k],win[k+1]}=={i,j}
    else:assert win[k] not in (i,j)
 actual=''.join(chr(65+x) for i,x in enumerate(win) if not i or x!=win[i-1])
 assert actual==word
 assert all(sum(a!=b for a,b in zip([x for x in word if x in (i,j)],[x for x in word if x in (i,j)][1:]))<4 for i,j in combinations(set(word),2))
 C['real_pair_roots']+=len(rr);C['strict_probe_comparisons']+=len(Ts)*(n-1);C['strict_root_sector_comparisons']+=len(pts)*(n-1)
 C['word_length']=len(actual);C['labels']=n
 return {'counts':dict(C),'minimum_integer_probe_gap':mg,'word':actual}

if __name__=='__main__':
 print(json.dumps(verify(json.loads("{\"n\":27,\"time_den\":1073741824,\"times\":[-19377684,-7772084,6743383,20380964,43505648,61874773,79183226,94506468,102203768,109765286,113669913,117511574,127730798,137767958,144982737,151964454,158890896,166522510,174911073,179933906,183530072,184752094,185259727,186824124,188371673,188918207,189836806,192667733,199613952,208071906,217837359,225817658,230430281,234565413,242903298,258715197,261274292,262273742,263953046,265290520,265353254,265597733,265972406,266146059,266912466,267362696,268675867,275813410,285101757,299384981,312498259,323736940,336693766,339607552,343728496,347766183,349225817,352532556,360824907,369015244,383621820,397825950,415376817,422661630,424363197,430919463,434325956,436401045,442739678,460442681,480959443,485729855,503513672,507123991,510596125,517420249,526243548,537510225,567247026,600051891,634228269,653689102,660515813,661636255,663752628,665793403,672604002,684445018,710366348,738609684,744744219,757303976,773996198,788887021,796543771,797881299,799529799,800393375,802255074,804111693,812807108,820070698,835504066,852309923,859526294,862968448,871223855,879620471,887979683,896594661,900154888,901103314,902069284,903522081,904491481,905068868,905305826,911513465,913243415,920530145,932984798,942065692,951164155,952341333,952791755,956540963,960459445,966407648,972432176,978104396,984004786,987838945,991758850,1003619034,1016108101,1042852213,1077154939,1088138772],\"coefficients\":[[0,0,0,0],[219627823075,-32695820294,-938447090,-4996445],[399621717851,-113740073066,8939128567,-213895686],[516051172440,-179999560113,19703110433,-691631730],[568777659957,-215314034354,26272292295,-1043258781],[593356207822,-233881607634,30008032756,-1260609349],[645179409855,-279292451266,39955744421,-1891299278],[675476436460,-310265321624,47347113887,-2401077584],[702212315861,-340967042354,55158824097,-2972841439],[648483345921,-299102173207,53732786039,-3716867486],[685187424108,-337483520561,65335783585,-4793262853],[705767919053,-361875142560,73235773500,-5567562981],[728859397588,-391897154630,83481809076,-6615575869],[697231599034,-356246686863,74402827874,-6073313320],[717260338634,-382478069803,84500768241,-7276761200],[741689648428,-417414826640,98793223232,-9075252419],[719304380214,-392786305374,93658296965,-9228780070],[735150217430,-416119008498,104344293941,-10785768383],[760481105470,-456362459455,123840308660,-13769430380],[755398067652,-456079472372,129606000651,-15799255860],[780804552650,-500265299039,153920646958,-20103344502],[795877612700,-534025827336,178276321022,-25673884504],[853938712593,-672578077006,286912374728,-53578604236],[1002415860869,-1053004042938,609772944803,-144357449250],[1236804793494,-1723031400202,1246056684171,-345001185853],[270411524378,-54104554807,1264159391,-5872263],[730824840273,-395778042908,85782939003,-6974923930]],\"word\":\"ABAZACADAEAFAGAHAIAIHGFEDCZBJBKBLBMBMLKZ[Z[KJCNCOCPCPONJDQDRDSDSRQJETEUEUTJFVFVJVTQNKGWGWKWNWQWTROLHXHXLXOXRXTXWVUSP[MIYIYMY[YPYSYUYVYWYXY\",\"mingap\":\"269096488131624668615409664\"}")),indent=2))
