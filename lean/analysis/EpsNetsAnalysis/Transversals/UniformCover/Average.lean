module

public import EpsNetsAnalysis.Transversals.Moments.Order

@[expose] public section

namespace EpsNets3D.Transversals.Uniform
noncomputable section
open scoped Classical
open Finset


open Nav Moment
variable {I : Type} {S T : Finset I} {k v r : ℕ} {g w : I → ℝ} {Y : I → I → ℝ}

/-- 总和受下界约束的每个定长子集，控制全体元素的均值。 -/
theorem average (w : I → ℝ) (e : k ≤ S.card) {a : ℝ}
    (f : ∀ T ⊆ S, T.card = k → a ≤ ∑ i ∈ T,w i) :
    S.card*a ≤ k * ∑ i ∈ S,w i := by
  induction S using Finset.strongInductionOn with
  | _ S ih =>
    rcases e.eq_or_lt with b|b
    · rw [b];exact mul_le_mul_of_nonneg_left (f _ (Subset.refl _) b.symm) (by positivity)
    by_cases h : S.card=1
    · have z : k=0 := by omega
      have a0 := f ∅ (empty_subset _) (by simp [z])
      simp [h,z] at a0 ⊢
      exact a0
    obtain ⟨i,m,r⟩ := exists_max_image S w (card_pos.mp (by omega))
    have q := ih (S.erase i) (erase_ssubset m) (by rw [card_erase_of_mem m];omega)
      (fun T t => f T (t.trans (erase_subset ..)))
    rw [card_erase_of_mem m,Nat.cast_sub (card_pos.mpr ⟨_,m⟩),Nat.cast_one,sum_erase_eq_sub m] at q
    have z := sum_le_sum r
    rw [sum_const,nsmul_eq_mul] at z
    have t : (1:ℝ) < S.card := by exact_mod_cast (show 1 < S.card by omega)
    apply le_of_mul_le_mul_left _ (sub_pos.mpr t)
    linarith only [mul_le_mul_of_nonneg_left q (Nat.cast_nonneg (α:=ℝ) S.card),
      mul_le_mul_of_nonneg_left z (Nat.cast_nonneg (α:=ℝ) k)]

end
end EpsNets3D.Transversals.Uniform
