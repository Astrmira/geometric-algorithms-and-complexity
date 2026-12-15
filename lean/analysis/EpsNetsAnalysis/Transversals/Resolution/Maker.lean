module

public import EpsNetsAnalysis.Transversals.Resolution.Core
public import Lean

@[expose] public section
namespace EpsNets3D.Transversals.Resolution
open Lean Lean.Elab Lean.Elab.Command
meta section

-- 每个声明都在通常的 Lean 内核中检查。外部文件只指引构造项。
def coeff : Nat := 48
def fan : Nat := 64

def rootName (m : Nat) (tag : String) : Name :=
  Name.str `EpsNets3D.Transversals.Resolution ("m" ++ toString m ++ "_" ++ tag)
def grp (m j : Nat) := rootName m s!"set{j}"
def low (m j i : Nat) := rootName m s!"set{j}_leaf{i}"
def mid (m j i : Nat) := rootName m s!"set{j}_mid{i}"
def prior (m j : Nat) := rootName m s!"pre{j}"
def piece (m j i : Nat) := rootName m s!"line{j}_{i}"
def stage (m j : Nat) := rootName m s!"work{j}"

def fileRoot (m : Nat) : System.FilePath :=
  System.FilePath.mk ".lake" / "eleven" / toString m

-- 冷构建时用工具链所带的 CaDiCaL 生成提示，后续可直接读本地缓存。
-- 即使提示、索引或外部求解器出错，也不能代替任何内核证明。
def prepare (m : Nat) : CoreM Unit := do
  if ← (fileRoot m / "parts").pathExists then return
  let some dir := (← IO.appPath).parent | throwError "未找到 Lean 工具链"
  let exe := if System.Platform.isWindows then "cadical.exe" else "cadical"
  let py := if System.Platform.isWindows then "python" else "python3"
  let r ← IO.Process.output {
    cmd := py, args := #["-B", "-X", "utf8", "checks/prepare_eleven.py", toString m,
      "--cadical", toString (dir / exe)] }
  if r.exitCode != 0 then throwError "生成十一点证明提示失败\n{r.stdout}\n{r.stderr}"

def read2 (b : ByteArray) (k : Nat) : Nat := b[k]!.toNat + 256*b[k+1]!.toNat
def read4 (b : ByteArray) (k : Nat) : Nat := read2 b k + 65536 * read2 b (k+2)

def partSizes (m : Nat) : IO (Array Nat) := do
  let b ← IO.FS.readBinFile (fileRoot m / "parts")
  let mut s := #[]
  for i in [:b.size/4] do s := s.push (read4 b (4*i))
  return s

def orients (b : ByteArray) (s : Nat) : Nat × Nat := Id.run do
  let mut k := s+2
  let mut c := 0
  for _ in [:read2 b s] do
    c := Nat.lor c (Nat.shiftLeft 1 (read2 b k))
    k := k+2
  return (c,k)

def applyAt (n : Name) (w : Expr) := mkApp (mkConst n) w
def holds (w : Expr) (c : Nat) := mkApp2 (mkConst ``Holds) w (mkRawNatLit c)
def dom := mkConst ``Assignment
def combine (left right : Expr) := mkApp2 (mkConst ``And) left right

partial def tree (f : Nat → Expr) (i n : Nat) : Expr :=
  if n ≤ 1 then f i else combine (tree f i (n/2)) (tree f (i+n/2) (n-n/2))

partial def branch (p : Expr) (i n : Nat) : Expr :=
  if n ≤ 1 then p else
  if i < n/2 then branch (mkProj ``And 0 p) i (n/2) else
    branch (mkProj ``And 1 p) (i-n/2) (n-n/2)

def defPred (name : Name) (body : Expr) : CoreM Unit := do
  addDecl (.defnDecl {
    name, levelParams := [], type := mkForall `a .default dom (mkSort .zero)
    value := mkLambda `a .default dom body
    hints := .regular 1, safety := .safe }) (forceExpose := true)

def over (n d : Nat) : Nat := (n+d-1)/d

-- 第零块只含原始假设。其余块的每个文字都需要由相应的独立证明核实。
def makeShape (m : Nat) : CoreM Unit := do
  prepare m
  let ns ← partSizes m
  let b ← IO.FS.readBinFile (fileRoot m / "terms")
  let mut pos := 0
  let a := mkBVar 0
  for j in [:ns.size] do
    let n := ns[j]!
    if n = 0 then throwError "空块"
    let d := over n coeff
    for k in [:d] do
      let mut ar := #[]
      for _ in [:min coeff (n-k*coeff)] do
        let (c,t) := orients b pos
        pos := t
        ar := ar.push (holds a c)
      defPred (low m j k) (tree (fun i => ar[i]!) 0 ar.size)
    for k in [:over d fan] do
      defPred (mid m j k) (tree (fun i => applyAt (low m j i) a) (k*fan) (min fan (d-k*fan)))
    defPred (grp m j) (tree (fun i => applyAt (mid m j i) a) 0 (over d fan))
    if j > 0 then
      defPred (prior m j) (tree (fun i => applyAt (grp m i) a) 0 j)
  if pos != b.size then throwError "声明表的长度有误"

def rowProof (v : Expr) (n k : Nat) : Expr :=
  let d := over n coeff
  let b := k / coeff
  let first := branch v (b/fan) (over d fan)
  let second := branch first (b%fan) (min fan (d - (b / fan) * fan))
  branch second (k%coeff) (min coeff (n-b*coeff))

def introAnd (l r : Expr × Expr) : Expr × Expr :=
  (combine l.1 r.1, mkApp4 (mkConst ``And.intro) l.1 r.1 l.2 r.2)

partial def pairTree (f : Nat → Expr × Expr) (i n : Nat) : Expr × Expr :=
  if n ≤ 1 then f i else introAnd (pairTree f i (n/2)) (pairTree f (i+n/2) (n-n/2))

def prove (name input : Name) (concl pf : Expr) : CoreM Unit := do
  let t := applyAt input (mkBVar 0)
  addDecl (.thmDecl {
    name, levelParams := []
    type := mkForall `a .default dom (mkForall `h .default t concl)
    value := mkLambda `a .default dom (mkLambda `h .default t pf) })

end

end EpsNets3D.Transversals.Resolution
