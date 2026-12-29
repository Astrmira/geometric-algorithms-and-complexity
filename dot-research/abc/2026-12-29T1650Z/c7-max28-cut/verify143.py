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
 print(json.dumps(verify(json.loads("{\"n\":28,\"time_den\":1073741824,\"times\":[-24746393,-13574884,984610,10152779,16971570,25088445,42544841,62663918,80164300,95765170,103549458,111000087,115122010,119394283,130055148,140511343,147905987,155201259,162706703,169877196,177422489,181574462,182899309,184662054,185735397,186824124,187833964,188644940,189377507,191379235,197729195,205472701,216111800,225817658,229896168,234565413,242957519,259837109,261774017,263098464,263953046,264621783,265461092,265785069,266059232,266146059,266617629,267137581,268019068,268675689,268727395,272296166,279599813,289388843,303013552,316873443,326577621,337601769,341668024,345747339,348390113,349426156,354300632,363582643,373400207,387828970,402025339,419019223,423512413,427253032,430919463,432672091,435375987,446220476,463842684,483017767,489145909,504408263,507123991,512059247,517420249,525598269,545480470,570602460,599493278,636277980,653689102,657102458,661636255,663048603,664773016,672046417,684553704,709050210,735701372,744482074,753848986,769030980,785404832,796469598,798393993,799935576,801126564,802255074,803183384,809604981,820627910,833768303,851031476,859653113,861700391,870121882,878736185,887439033,896407591,900629101,901479032,902069284,902915163,904264546,905068868,905187347,910977333,912378440,917799671,934679176,944170690,950970933,952341333,952567155,956790501,961017476,967258615,973645417,979649556,985921865,989798897,994422745,1001979345,1021632810,1050476608,1082646855,1093507481],\"coefficients\":[[0,0,0,0],[240097296615,-33164050575,-1419466663,-12159766],[470962717135,-137127960559,11272819325,-284451229],[604787980614,-213720063585,23838220613,-855111478],[664302826484,-253751199101,31339671042,-1261913438],[692305390610,-274925232052,35613918104,-1512640861],[756759154652,-331472535632,48065629989,-2309435153],[793482453850,-369142499631,57116419390,-2939632923],[826474818783,-407080593947,66810710916,-3653620877],[754884780760,-348750453822,62391312800,-4275714038],[802776714630,-398387414020,77219896189,-5630952317],[828805474598,-429256753308,87228765674,-6612962715],[857930991909,-467087572274,100117443025,-7928205340],[819080914030,-423768225205,89472636693,-7358673156],[844352387588,-457134210330,102481606485,-8931760909],[875028688702,-501115790003,120559040212,-11221181356],[847446819979,-470765153861,114252561412,-11420062970],[867074271732,-499898274210,127741592565,-13409998266],[898919933057,-550706419088,152514487601,-17230854180],[891734455632,-548581386536,158530666585,-19524344182],[923437473585,-603730120467,188889415666,-24902212714],[940699007608,-642400288784,216784009218,-31278503113],[1015403739081,-820475427684,356230669923,-67041487251],[1191218319169,-1272260445093,740643693097,-175375968325],[1465881011575,-2060199846434,1491417966843,-412866910070],[305385591007,-60415651761,1293517231,-1135597],[860413493228,-471990714715,103026337411,-8383198326],[354832188048,-73951945933,1611307290,-2972053]],\"word\":\"ABAZ\\\\ZACADAEAFAGAHAIAIHGFEDCZBJBKBLBMBMLKZ[Z[KJC\\\\N\\\\NCOCPCPONJDQDRDSDSRQJETEUEUTJFVFVJVTQNKGWGWKWNWQWTROLHXHXLXOXRXTXWVUSP[MIYIYMY[YPYSYUYVYWYXY\",\"mingap\":\"25085758450811134178463286314\"}")),indent=2))
