import random,json
from pathlib import Path
D=Path(__file__).resolve().parent
R=random.Random(173525);banks=[]
def B(name,e,s):
 banks.append({'name':name,'exponents':e,'signs':s,'epsilon_power':48,'t':list(range(1,17))})
B('same-monotone',list(range(1,17)),[1]*16)
B('same-reverse',list(range(16,0,-1)),[-1]*16)
B('alternating-sign',list(range(1,17)),[(-1)**i for i in range(16)])
for j in range(4):
 e=list(range(1,17));R.shuffle(e);s=[R.choice([-1,1])for _ in range(16)]
 if j==0:s=[1]*15+[-1]
 if j==1:s=[-1]*15+[1]
 B('random-'+str(j),e,s)
h=(D/'best.txt').read_text().splitlines();B('optimized-priority', [int(x)+1 for x in h[1].split()],list(map(int,h[2].split())));banks[-1]['discovery_min_safe']=int(h[0].split()[0])
(D/'input.json').write_text(json.dumps(banks,indent=2)+'\n')
