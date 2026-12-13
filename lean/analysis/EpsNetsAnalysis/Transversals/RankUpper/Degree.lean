module

public import EpsNetsAnalysis.Transversals.RankUpper.Factor
public import EpsNetsAnalysis.Transversals.RankUpper.Correct

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I J U : Type} {d k l t m B n : ℕ} {a b : ℝ}
  {S T V : Finset I} {i : I} {j : J}

variable {f g : Act I} {E : Exp I}

variable [Fintype I] {R : I → J → Prop} {c : Bool}

open Polynomial
variable {P Q : Polynomial ℝ} {x y : ℝ}

theorem correct_deg (P : Polynomial ℝ) (k j : ℕ) :
    (correct P k j).natDegree ≤ P.natDegree+k := by
  unfold correct
  apply (natDegree_mul_le ..).trans
  apply Nat.add_le_add
  · apply (natDegree_C_mul_le ..).trans
    rw [natDegree_comp,natDegree_X_sub_C,mul_one]
  rw [natDegree_comp,natDegree_X_sub_C,mul_one]
  exact (choose_deg _).trans (Nat.sub_le ..)

theorem residual_deg (P : Polynomial ℝ) (k : ℕ) :
    (residual P k).natDegree ≤ 2*P.natDegree+3*k+1 := by
  apply (natDegree_sub_le ..).trans
  apply max_le
  · rw [natDegree_X_sub_C];omega
  apply natDegree_sum_le_of_forall_le
  intro j e
  have v := mem_range.mp e
  apply (natDegree_mul_le ..).trans
  apply (Nat.add_le_add (natDegree_mul_le ..) natDegree_pow_le).trans
  unfold deficit
  rw [natDegree_X_sub_C]
  have := choose_deg j
  have := correct_deg P k j
  omega

theorem certificate (P : Polynomial ℝ) (u : P.eval 0=1)
    (g : Nonneg (k:ℝ) (Fintype.card I:ℝ) (residual P k))
    (e : opt R=k) (h : k < Fintype.card I) (v : 2*P.natDegree+4*k+1 ≤ t) :
    Exact R t c := by
  intro E z
  have q := z.toState.remainder (fun _ l => residual_zero l u) g h (by
    have := residual_deg P k
    omega)
  have r : 0 ≤ E (val I (∑ j ∈ range k,boost j (correct P k j))) := by
    rw [val_sum,map_sum]
    refine sum_nonneg fun j w => ?_
    have := mem_range.mp w
    exact z.boost_slice (by omega) (by have := correct_deg P k j;omega)
  rw [residual,val_sub,map_sub,val_sub,val_X,
    show val I (C (k:ℝ))=(k:ℝ) • (1:Act I) by ext;simp [val],map_sub,map_smul,smul_eq_mul,
    z.unit] at q
  rw [e]
  linarith

end
end EpsNets3D.Transversals.Rank
