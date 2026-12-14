from pathlib import Path
for E in (14,15,16):
 p=Path(f'6-{E}.txt').read_text().splitlines()
 assert len(p)==1
 row=p[0].split();assert len(row)%2==0
 d=dict(zip(row[::2],map(int,row[1::2])))
 assert d['e']==6 and d['E']==E
 assert d['final-safe']==d['paired']==d['four-delete']==0
 print(E,d['charts'],d['pairs'],d['worlds'])
