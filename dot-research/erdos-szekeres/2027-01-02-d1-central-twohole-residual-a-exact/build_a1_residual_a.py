import json,pathlib
for s in (1,2):
 d=json.load(open(f'selected-a1-twohole-s{s}-full.json'))
 for L in d['labels']:
  i=L['id']
  if i=='W0':L.update(id='W21',shape=[3,2,1])
  if i=='A2':L.update(id='A1',shape=[3,1,0])
  if s==2:
   if i in ('ps','qs'):L['shape']=[2,2,0]
   if i=='D7':L.update(id='D5',shape=[2,1,0])
 rename={'W0':'W21','A2':'A1'}
 if s==2:rename['D7']='D5'
 for r in d['relations']:
  for i in (0,1):r[i]=rename.get(r[i],r[i])
 d['x_starts']=[rename.get(i,i) for i in d['x_starts']]
 # Exact vertical mandatory pair facts confirmed by A1: ps,qs before R/empty.
 # Do NOT assume its q_s->p_R,p0 B until independently justified in this residual.
 d['relations']=[r for r in d['relations'] if r not in [['qs','pR','B'],['qs','p0','B']]]
 pathlib.Path(f'selected-a1-residual-a-s{s}-full.json').write_text(json.dumps(d,indent=2)+'\n')
