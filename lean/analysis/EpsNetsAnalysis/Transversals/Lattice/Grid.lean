module

public import EpsNetsAnalysis.Transversals.NetGraph.Decision
public import EpsNetsAnalysis.Transversals.NetGraph.Forced

@[expose] public section

namespace EpsNets3D.Transversals.Lattice
noncomputable section
open scoped Classical
open Finset

open NetGraph

variable {I V E : Type} {s t : I} {P : I → ℤ × ℤ}

def point (p : ℤ × ℤ) : ℂ := ⟨p.1,p.2⟩

def sq (p q : ℤ × ℤ) : ℤ := (p.1-q.1)^2+(p.2-q.2)^2

theorem point_inj : Function.Injective point := by
  intro p q h
  have e := congrArg Complex.re h
  have f := congrArg Complex.im h
  exact Prod.ext (by simpa [point] using e) (by simpa [point] using f)

theorem nonneg_sq (p q : ℤ × ℤ) : 0 ≤ sq p q :=
  add_nonneg (sq_nonneg _) (sq_nonneg _)

theorem sq_cast (p q : ℤ × ℤ) : (sq p q:ℝ) = dist (point p) (point q) ^ 2 := by
  rw [dist_eq_norm,← Complex.normSq_eq_norm_sq,Complex.normSq_apply]
  unfold sq
  push_cast
  simp only [point,Complex.sub_re,Complex.sub_im,pow_two]

theorem closer (p q r : ℤ × ℤ) :
    sq p r < sq q r ↔ dist (point p) (point r) < dist (point q) (point r) := by
  rw [← Int.cast_lt (R:=ℝ),sq_cast,sq_cast]
  constructor
  · intro e
    by_contra! a
    exact e.not_ge (pow_le_pow_left₀ dist_nonneg a 2)
  intro e
  exact pow_lt_pow_left₀ e dist_nonneg (by decide : 2 ≠ 0)

def cmp (P : I → ℤ × ℤ) : Table I :=
  fun i j t => decide (sq (P j) (P t) < sq (P i) (P t))

def distP (P : I → ℤ × ℤ) := metric (point ∘ P)

theorem exact_table (P : I → ℤ × ℤ) : Exact (distP P) (cmp P) := by
  intro i j t
  rw [cmp,decide_eq_true_eq,closer]
  rfl

theorem bounded_sq {p q : ℤ × ℤ} {b : ℤ}
    (h₁ : |p.1| ≤ b) (h₂ : |p.2| ≤ b) (h₃ : |q.1| ≤ b) (h₄ : |q.2| ≤ b) :
    sq p q ≤ 8*b^2 := by
  have e : |p.1-q.1| ≤ 2*b :=
    (abs_sub _ _).trans ((add_le_add h₁ h₃).trans_eq (two_mul b).symm)
  have f : |p.2-q.2| ≤ 2*b :=
    (abs_sub _ _).trans ((add_le_add h₂ h₄).trans_eq (two_mul b).symm)
  have a := pow_le_pow_left₀ (abs_nonneg _) e 2
  have c := pow_le_pow_left₀ (abs_nonneg _) f 2
  rw [sq_abs] at a c
  unfold sq
  linarith only [a,c]

variable [Fintype I]

theorem verified {k : ℕ} :
    UndirectedYes (distP P) k ↔ ∃ b, verifyUndir (cmp P) k b :=
  check_undir (exact_table _)

theorem forced_test (i j : I) :
    j ∈ (forced (distP P)).adj i ↔
      (i ≠ j ∧ ∀ k, k ≠ j → sq (P i) (P j) ≤ sq (P k) (P j)) ∨
      (j ≠ i ∧ ∀ k, k ≠ i → sq (P j) (P i) ≤ sq (P k) (P i)) := by
  simp only [forced_iff,close,distP,metric,Function.comp_apply,← not_lt,closer]

end
end EpsNets3D.Transversals.Lattice
