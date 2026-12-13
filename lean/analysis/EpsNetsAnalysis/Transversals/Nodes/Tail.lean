module

public import EpsNetsAnalysis.Transversals.Nodes.Square
public import EpsNetsAnalysis.Transversals.Nodes.Factor

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

variable {n m k l b j i t d : ℕ} {A : Finset ℕ} {a r : ℝ} {s : ℕ → ℕ}

theorem truncate_quad (v : 0 < m) (e : j ∈ Icc m b) :
    (∏ i ∈ (Icc m b).erase j,quadFactor j i) ≤ 2*(3*j/(m:ℝ))^(2*m) := by
  have u : j ∈ Icc 1 b := mem_Icc.mpr ⟨LE.le.trans v (mem_Icc.mp e).1,(mem_Icc.mp e).2⟩
  have p (i) (h : i ∈ Ico 1 m) : 0 < quadFactor j i ∧
      (quadFactor j i)⁻¹ ≤ ((j:ℝ)/i)^2 := by
    have a : 0 < (i:ℝ) := Nat.cast_pos.mpr (mem_Ico.mp h).1
    have k : (i:ℝ) < j := by exact_mod_cast (mem_Ico.mp h).2.trans_le (mem_Icc.mp e).1
    unfold quadFactor
    rw [abs_of_neg (by nlinarith : (i:ℝ)^2-(j:ℝ)^2 < 0),inv_div,div_pow]
    exact ⟨div_pos (by positivity) (by nlinarith),div_le_div_of_nonneg_right (by nlinarith)
      (by positivity)⟩
  have q := prod_pos (fun i h => (p i h).1)
  have g : (∏ i ∈ Ico 1 m,quadFactor j i)⁻¹ ≤ (3*j/(m:ℝ))^(2*m) := by
    rw [←prod_inv_distrib]
    refine (prod_le_prod₀ (fun i t => (inv_pos.mpr (p i t).1).le) (fun i t => (p i t).2)).trans ?_
    refine (prod_le_prod_of_subset_of_one_le₀ Ico_subset_Icc_self (fun i _ => sq_nonneg _) ?_).trans
      (powers v j)
    intro i t _
    have a : (0:ℝ) < i := Nat.cast_pos.mpr (mem_Icc.mp t).1
    exact one_le_pow₀ ((one_le_div a).mpr (by
      exact_mod_cast (mem_Icc.mp t).2.trans (mem_Icc.mp e).1))
  have t := full_product u
  rw [show (Icc 1 b).erase j = Ico 1 m ∪ (Icc m b).erase j from by
    ext i;simp only [mem_Icc,mem_erase,mem_union,mem_Ico] at *;omega,prod_union
      (disjoint_left.mpr fun _ a b => (mem_Ico.mp a).2.not_ge
        (mem_Icc.mp (mem_erase.mp b).2).1)] at t
  apply le_trans _ (mul_le_mul_of_nonneg_left g (by norm_num : (0:ℝ) ≤ 2))
  rwa [←div_eq_mul_inv,le_div_iff₀ q,mul_comm]

end
end EpsNets3D.Transversals.Rank
