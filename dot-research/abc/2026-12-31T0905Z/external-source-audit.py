#!/usr/bin/env python3
"""Pinned source audit; lexical and import-closure checks, NOT a Lean kernel run.
Usage: python3 external-source-audit.py external-source-manifest.json
The manifest holds local Lean path and pinned Git blob SHA1 for every source.
"""
import concurrent.futures, hashlib, json, re, sys, time, urllib.request
COMMIT="2c51f7865930377d5b093bb23b9b0e93ec0821da"
BASE="https://raw.githubusercontent.com/laughingbear/topological-degree-n3k3/"+COMMIT+"/"
START=time.monotonic()
rows=json.load(open(sys.argv[1], encoding="utf-8"))
assert len(rows)==191 and len(set(p for p,h in rows))==191

def strip(s):
    # Preserve newline positions for diagnostics; nested block comments and
    # string contents are lexical exclusions, not a full Lean parser.
    out=[]; i=0; n=len(s); depth=0; string=False
    while i<n:
        ch=s[i]; pair=s[i:i+2]
        if depth:
            if pair=="/-":
                out.extend("  "); depth+=1; i+=2
            elif pair=="-/":
                out.extend("  "); depth-=1; i+=2
            else:
                out.append("\n" if ch=="\n" else " "); i+=1
        elif string:
            if ch=="\\" and i+1<n:
                out.extend(" \n" if s[i+1]=="\n" else "  "); i+=2
            elif ch=='"':
                out.append(" "); string=False; i+=1
            else:
                out.append("\n" if ch=="\n" else " "); i+=1
        elif pair=="/-":
            out.extend("  "); depth=1; i+=2
        elif pair=="--":
            j=s.find("\n",i)
            if j<0: j=n
            out.extend(" "*(j-i)); i=j
        elif ch=='"':
            out.append(" "); string=True; i+=1
        else:
            out.append(ch); i+=1
    return "".join(out)

pattern=re.compile(r"\b(sorry|admit|axiom|constant|native_decide|unsafe|run_cmd|run_tac|elab_rules|macro_rules)\b|#eval\b|#compile\b|#print\s+axioms\b|^\s*opaque\b",re.M)

def retrieve(row):
    path,want=row
    for trial in range(3):
        try:
            with urllib.request.urlopen(BASE+path,timeout=30) as r:
                b=r.read()
            have=hashlib.sha1(b"blob "+str(len(b)).encode()+b"\0"+b).hexdigest()
            if have!=want: raise RuntimeError("Git blob mismatch: "+have+" != "+want)
            return path,b,None
        except Exception as exc:
            error=repr(exc)
    return path,None,error

with concurrent.futures.ThreadPoolExecutor(max_workers=10) as pool:
    records=list(pool.map(retrieve,rows))
errors=[(p,e) for p,b,e in records if e]
if errors: raise RuntimeError(json.dumps(errors,ensure_ascii=False))
source={}
imports={}
hits={}
sizes={}
for path,blob,_ in records:
    mod=path.split("/lean/",1)[1][:-5].replace("/",".")
    sizes[mod]=len(blob)
    clean=strip(blob.decode("utf-8"))
    source[mod]=clean
    imports[mod]=[v for line in clean.splitlines() if re.match(r"^\s*import\b",line) for v in line.split()[1:]]
def closure(start):
    todo=[start]; seen=set(); external=set()
    while todo:
        x=todo.pop()
        if x in seen: continue
        if x not in source:
            external.add(x); continue
        seen.add(x); todo.extend(imports[x])
    return seen,sorted(external)
low,ext=closure("Bend.UPFin")
main,mext=closure("Bend.UPMain")
for mod,clean in sorted(source.items()):
    for match in pattern.finditer(clean):
        key=match.group(0).strip()
        if key.startswith("#print"): key="#print axioms"
        hits.setdefault(key,[]).append([mod,clean.count("\n",0,match.start())+1, mod in low])
result={"files":len(source),"expected":len(rows),"errors":errors,"bytes":sum(sizes.values()),"elapsed":round(time.monotonic()-START,1),"lowstarClosure":len(low),"lowstarBytes":sum(sizes[x] for x in low),"externalImports":ext,"allMainClosure":len(main),"externalAllMain":mext,"hits":hits}
print(json.dumps(result,ensure_ascii=False))
assert len(source)==191 and len(low)==179 and len(main)==180
assert all(k=="#print axioms" for k in hits)
