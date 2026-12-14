module

public import EpsNetsAnalysis.Transversals.Slice.Curve

@[expose] public section

namespace EpsNets3D.Transversals.Slice
noncomputable section
open scoped Classical
open Finset

open Polynomial Real Precision
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {b d m n : ℕ} {x y z u v w a r l t : ℝ} {P Q : ℝ[X]}


variable {A B : Curve}

def gap (A B : Curve) := A.poly - B.poly - C ((B.a-A.a)^2)

def cross (A B : Curve) := (gap A B)^2 - C (4*(B.a-A.a)^2)*B.poly

theorem gap_degree (A B : Curve) : (gap A B).natDegree ≤ 4 := by
  apply (natDegree_sub_le ..).trans
  exact max_le ((natDegree_sub_le ..).trans (max_le A.degree B.degree)) (by simp)

theorem cross_degree (A B : Curve) : (cross A B).natDegree ≤ 8 := by
  apply (natDegree_sub_le ..).trans
  exact max_le (natDegree_pow_le.trans (Nat.mul_le_mul_left 2 (gap_degree _ _)))
    ((natDegree_C_mul_le ..).trans (B.degree.trans (by decide)))

theorem edge_compare (h : A.a ≤ B.a) (a : 0 ≤ A.rad y) (b : 0 ≤ B.rad y) :
    B.edge y < A.edge y ↔ 0 < eval y (gap A B) ∧ 0 < eval y (cross A B) := by
  let D := B.a-A.a
  have d : 0 ≤ D := sub_nonneg.mpr h
  have e : eval y (gap A B) = A.rad y - B.rad y - D^2 := by
    simp [gap,Curve.eval_poly,D]
  have f : eval y (cross A B) = (eval y (gap A B))^2 - (2*D*√(B.rad y))^2 := by
    simp only [cross,eval_sub,eval_mul,eval_pow,eval_C,Curve.eval_poly]
    rw [mul_pow (2*D),sq_sqrt b]
    unfold D; ring
  have p : 0 ≤ 2*D*√(B.rad y) := by positivity
  have q : B.edge y < A.edge y ↔ D+√(B.rad y) < √(A.rad y) := by
    unfold Curve.edge D; constructor <;> intro u <;> linarith
  rw [q,←sq_lt_sq₀ (by positivity) (sqrt_nonneg _),sq_sqrt a,f,sub_pos]
  have u : (D+√(B.rad y))^2 < A.rad y ↔ 2*D*√(B.rad y) < eval y (gap A B) := by
    rw [e]
    constructor <;> intro t <;> nlinarith [sq_sqrt b]
  rw [u]
  constructor
  · intro v
    exact ⟨p.trans_lt v,pow_lt_pow_left₀ v p (by norm_num)⟩
  rintro ⟨i,j⟩
  exact (sq_lt_sq₀ p i.le).mp j

def compareIndex (A B : Curve) (y : ℝ) := index (gap A B) y + index (cross A B) y

theorem compare_mono (A B : Curve) : Monotone (compareIndex A B) :=
  fun _ _ e => Nat.add_le_add (index_mono _ e) (index_mono _ e)

theorem compare_bound (A B : Curve) (y : ℝ) : compareIndex A B y ≤ 24 := by
  have l := index_le (gap A B) y
  have r := index_le (cross A B) y
  unfold compareIndex
  have := gap_degree A B
  have := cross_degree A B
  omega

theorem compare_same (h : A.a ≤ B.a) (v : x ≤ y) (e : compareIndex A B x=compareIndex A B y)
    (j : 0 ≤ A.rad x) (k : 0 ≤ B.rad x) (m : 0 ≤ A.rad y) (n : 0 ≤ B.rad y) :
    B.edge x < A.edge x ↔ B.edge y < A.edge y := by
  have p := index_mono (gap A B) v
  have q := index_mono (cross A B) v
  unfold compareIndex at e
  rw [edge_compare h j k,edge_compare h m n,sign_same (show index (gap A B) x=index (gap A B) y by omega),
    sign_same (show index (cross A B) x=index (cross A B) y by omega)]


end
end EpsNets3D.Transversals.Slice
