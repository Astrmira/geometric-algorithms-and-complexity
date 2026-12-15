module

public import EpsNetsAnalysis.Transversals.NetGraph.Core

@[expose] public section

namespace EpsNets3D.Transversals.NetGraph
noncomputable section
open scoped Classical
open Finset

variable {I : Type} {u v t : I} {d : I → I → ℝ}

/-- 以不动点表示未匹配点，其他轨道均为可用图中的边。 -/
structure Matching {I : Type} (A : Graph I) where
  p : I → I
  inv : Function.Involutive p
  ok : ∀ i, p i ≠ i → p i ∈ A.adj i

namespace Matching
variable {A : Graph I} {M : Matching A} {a b c i j k s t x y z : I}

@[simp] theorem back (M : Matching A) (i : I) : M.p (M.p i) = i := M.inv i

theorem swap_eq (M : Matching A) : M.p i = j ↔ M.p j = i := by
  constructor <;> rintro rfl <;> simp

def start (A : Graph I) : Matching A :=
  ⟨id,fun _ => rfl,fun _ h => (h rfl).elim⟩

def separate (M : Matching A) (x y : I) := x ≠ y ∧ M.p x ≠ y

theorem separate.symm (h : M.separate x y) : M.separate y x :=
  ⟨h.1.symm,fun e => h.2 (M.swap_eq.mpr e)⟩

theorem separate.flip (h : M.separate x y) : M.separate (M.p x) y :=
  ⟨h.2,by simpa using h.1⟩

theorem separate.right (h : M.separate x y) : M.separate x (M.p y) := h.symm.flip.symm

theorem fixed_diff (hu : M.p u = u) (hn : M.p v ≠ v) : u ≠ v := by
  rintro rfl
  exact hn hu

theorem opposite (hn : M.p v ≠ v) : M.p (M.p v) ≠ M.p v := by
  rw [back]
  exact hn.symm

def rewired (M : Matching A) (s x i : I) :=
  if i=s then x else if i=x then s else if i=M.p x then i else M.p i

/-- 将自由端点接到下一点，若下一点已有配对，则释放其原伙伴。 -/
def join (M : Matching A) (h : M.p s = s) (e : x ∈ A.adj s) : Matching A where
  p := M.rewired s x
  inv := by
    have a : x ≠ s := fun g => A.free s (g ▸ e)
    have b : M.p x ≠ s := fun g => a (M.inv.injective (g.trans h.symm))
    intro i
    by_cases d : i=s
    · subst i; simp [rewired,a]
    by_cases f : i=x
    · subst i; simp [rewired,a]
    by_cases l : i=M.p x
    · subst i; simp [rewired,b,f]
    have u : M.p i ≠ s := fun g => d (M.inv.injective (g.trans h.symm))
    have v : M.p i ≠ x := fun g => l (M.swap_eq.mp g).symm
    simp [rewired,d,f,l,u,v,M.inv.injective.ne f]
  ok := by
    intro i
    unfold rewired
    split
    · subst i; exact fun _ => e
    split
    · subst i; exact fun _ => (A.symm _ _).mp e
    split
    · exact fun ne => (ne rfl).elim
    exact M.ok i

theorem join_else (h : M.p s = s) (e : x ∈ A.adj s)
    (a : i ≠ s) (b : i ≠ x) (c : i ≠ M.p x) :
    (M.join h e).p i = M.p i := by simp [join,rewired,a,b,c]

theorem join_start (h : M.p s = s) (e : x ∈ A.adj s) :
    (M.join h e).p s = x := by simp [join,rewired]

theorem join_end (h : M.p s = s) (e : x ∈ A.adj s) :
    (M.join h e).p x = s := by simp [join,rewired,show x ≠ s from fun g => A.free s (g ▸ e)]

theorem released (h : M.p s = s) (e : x ∈ A.adj s) (a : M.p x ≠ x) :
    (M.join h e).p (M.p x) = M.p x := by
  have b := (fixed_diff h (opposite a)).symm
  simp [join,rewired,a,b]

/-- 参数列表记录交替路中沿途被拆开的匹配边的前端，长为五对应十一条边。 -/
def link (M : Matching A) (s t : I) : List I → Prop
  | [] => t ∈ A.adj s
  | x :: l => x ∈ A.adj s ∧ M.link (M.p x) t l

structure Route (M : Matching A) (s t : I) (l : List I) : Prop where
  free : M.p s = s
  last : M.p t = t
  diff : s ≠ t
  used : ∀ i ∈ l, M.p i ≠ i
  dis : l.Pairwise M.separate
  chain : M.link s t l

def Local (M : Matching A) : Prop :=
  ∀ s t (l : List I), l.length ≤ 5 → ¬M.Route s t l

end Matching

end
end EpsNets3D.Transversals.NetGraph
