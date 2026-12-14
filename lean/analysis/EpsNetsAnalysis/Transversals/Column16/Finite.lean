module

public import EpsNetsAnalysis.Transversals.Column16.Matrix
public import EpsNetsAnalysis.Transversals.Sphere16.Transfer

@[expose] public section

namespace EpsNets3D.Transversals.Column16
noncomputable section
open scoped Classical
open Finset

open Nav BinaryGrid Grid Dyadic16 Embedding16 Fusion16
variable {h k l d : ℕ}

abbrev Site (h : ℕ) {k : ℕ} (p : 1 ≤ k) :=
  Transfer16.Item (Rows h k) (Fin (Fintype.card (Rows h k))) (Queries h p)

/-- 共享横坐标与严格球面码的有限组合。分子和分母均为实际欧氏覆盖最优值。 -/
theorem finite (m : 1 ≤ h) (p : 1 ≤ k) (a : 0 < l)
    (b : (h:ℝ)*(k+1)*2^k/4 ≤ (Real.sqrt ((4:ℝ)/3))^l) (u : 2*h+4+l ≤ d) :
    ∃ X : Site h p → Space d, Function.Injective X ∧ Valid X ∧
      (∀ i j,∃ z : ℤ,X i j=z) ∧ lp (Eucl X) ≤ 2^k ∧ (h:ℝ)*(k+1)/8 ≤ gap (Eucl X) := by
  let _ := exists_query m p
  have t := positive m p
  have s : Solvable (relation h p) := possible t
  have e : (4:ℝ)*Fintype.card (Rows h k) = h*(k+1)*2^k := by exact_mod_cast rows h p
  have c : (Fintype.card (Rows h k):ℝ) ≤ (Real.sqrt ((4:ℝ)/3))^l := by linarith only [e,b]
  have j : Fintype.card (Axis h)+1+l ≤ d := by rw [dimension];omega
  obtain ⟨X,i,v,r,_,q,z⟩ := Sphere16.capacity (matrix m p) s s.cap a c j
  have o : lp (relation h p) ≤ 2^k := by
    simpa using Dyadic16.budget (R:=tested (h:=h) p) (N:=2^k) t
  refine ⟨X,i,v,r,by rw [z];exact o,?_⟩
  rw [gap,q,z,le_div_iff₀ (zero_lt_one.trans_le s.one)]
  apply (mul_le_mul_of_nonneg_left o (by positivity : 0 ≤ (h:ℝ)*(k+1)/8)).trans
  have y : (Fintype.card (Rows h k):ℝ) ≤ 2*opt (relation h p) := by exact_mod_cast lower m p
  linarith only [y,e]

end
end EpsNets3D.Transversals.Column16
