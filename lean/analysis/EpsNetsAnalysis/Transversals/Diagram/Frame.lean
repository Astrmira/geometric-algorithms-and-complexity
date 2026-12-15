module

public import EpsNetsAnalysis.Transversals.Planar.Chosen

@[expose] public section

namespace EpsNets3D.Transversals.Diagram
noncomputable section
open scoped Classical
open Finset

variable {I : Type} {i j k r : I} {x y z t : ℝ}

/-- 横向斜率两两不同的平面仿射函数族。 -/
structure Frame (I : Type) where
  p : I → ℝ
  q : I → ℝ
  c : I → ℝ
  inj : Function.Injective p

namespace Frame
variable {D : Frame I}

def score (D : Frame I) (i : I) (x y : ℝ) := D.p i * x + D.q i * y + D.c i

def Top (D : Frame I) (i : I) (x y : ℝ) : Prop :=
  ∀ k, D.score k x y ≤ D.score i x y

def Solo (D : Frame I) (i : I) (x y : ℝ) : Prop :=
  ∀ k, k ≠ i → D.score k x y < D.score i x y

def edge (D : Frame I) (i j : I) : Prop :=
  i ≠ j ∧ ∃ x y, D.score i x y = D.score j x y ∧
    ∀ k, k ≠ i → k ≠ j → D.score k x y < D.score i x y

theorem edge.symm (h : D.edge i j) : D.edge j i := by
  obtain ⟨a,x,y,e,g⟩ := h
  exact ⟨a.symm,x,y,e.symm,fun k u v => (g k v u).trans_eq e⟩

def slope (D : Frame I) (i j : I) := (D.q i-D.q j)/(D.p j-D.p i)

def intercept (D : Frame I) (i j : I) := (D.c i-D.c j)/(D.p j-D.p i)

def wall (D : Frame I) (i j : I) (y : ℝ) := D.slope i j*y + D.intercept i j

theorem balance (h : i ≠ j) :
    (D.p j-D.p i)*(x-D.wall i j y) = D.score j x y-D.score i x y := by
  have hn := sub_ne_zero.mpr (D.inj.ne h.symm)
  unfold wall slope intercept score
  field_simp
  ring

theorem at_wall (h : i ≠ j) : D.score i x y = D.score j x y ↔ x = D.wall i j y := by
  rw [← sub_eq_zero,← neg_eq_zero,neg_sub,← balance h,mul_eq_zero]
  exact ⟨fun e => sub_eq_zero.mp (e.resolve_left (sub_ne_zero.mpr (D.inj.ne h.symm))),
    fun e => Or.inr (sub_eq_zero.mpr e)⟩

theorem wall_flip (h : i ≠ j) : D.wall i j y = D.wall j i y :=
  (at_wall h.symm).mp ((at_wall h).mpr rfl).symm

theorem below (h : D.p i < D.p j) :
    D.score j x y < D.score i x y ↔ x < D.wall i j y := by
  rw [← sub_neg,← balance (show i ≠ j from fun e => h.ne (congrArg D.p e))]
  have g := sub_pos.mpr h
  simp only [mul_neg_iff,g,g.not_gt,sub_neg,true_and,false_and,or_false]

theorem above (h : D.p j < D.p i) :
    D.score j x y < D.score i x y ↔ D.wall i j y < x := by
  rw [← sub_neg,← balance (show i ≠ j from fun e => h.ne (congrArg D.p e.symm))]
  have g := sub_neg.mpr h
  simp only [mul_neg_iff,g,g.not_gt,sub_pos,true_and,false_and,false_or]

theorem between (h : D.p i < D.p j) (top : D.Top i x y) :
    x ≤ D.wall i j y := by
  by_contra! g
  rw [wall_flip (fun e => h.ne (congrArg D.p e))] at g
  exact (not_lt.mpr (top j)) ((above h).mpr g)

theorem reverse (h : D.p j < D.p i) (top : D.Top i x y) :
    D.wall i j y ≤ x := by
  by_contra! g
  rw [wall_flip (fun e => h.ne (congrArg D.p e.symm))] at g
  exact (not_lt.mpr (top j)) ((below h).mpr g)

def wins (D : Frame I) (i j : I) (y : ℝ) : Prop :=
  D.p i < D.p j ∧ (∀ k, D.p i < D.p k → k ≠ j → D.wall i j y < D.wall i k y) ∧
  ∀ k, D.p k < D.p i → D.wall i k y < D.wall i j y

theorem wins_iff :
    D.p i < D.p j ∧ D.edge i j ↔ ∃ y, D.wins i j y := by
  constructor
  · rintro ⟨h,a,x,y,e,b⟩
    rw [at_wall a] at e
    subst x
    refine ⟨y,h,?_,?_⟩
    · intro k t n
      exact (below t).mp (b k (fun e => t.ne (congrArg D.p e.symm)) n)
    intro k t
    exact (above t).mp (b k (fun e => t.ne (congrArg D.p e))
      (fun e => (t.trans h).ne (congrArg D.p e)))
  rintro ⟨y,h,g,l⟩
  have a : i ≠ j := fun e => h.ne (congrArg D.p e)
  refine ⟨h,a,D.wall i j y,y,(at_wall a).mpr rfl,?_⟩
  intro k t n
  rcases (D.inj.ne t).lt_or_gt with w|w
  · exact (above w).mpr (l k w)
  · exact (below w).mpr (g k w n)

theorem one_win (a : D.wins i j y) (b : D.wins i k y) : j = k := by
  by_contra h
  exact (a.2.1 k b.1 (Ne.symm h)).not_ge (b.2.1 j a.1 h).le

end Frame

end
end EpsNets3D.Transversals.Diagram
