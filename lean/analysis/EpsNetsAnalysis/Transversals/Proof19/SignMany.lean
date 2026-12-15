module

public import EpsNetsAnalysis.Transversals.Proof19.SignChance

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Signs
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code Real
variable {A I J P : Type} [Fintype A] [Fintype I] [Fintype J] [Fintype P] {L k h : ℕ}

theorem many (x : P → I) (s : P → Finset I) (z : ∀ j, x j ∉ s j) (b : P → Bool)
    (p : 0 < k) (r : ∀ j, (s j).card ≤ k) (u : 400*k*h ≤ L) (c : Fintype.card P < 2^h) :
    ∃ w : Matrix I L, ∀ j : P, 10*(sgn (b j) * ∑ i ∈ s j, corr w (x j) i) < (L:ℤ) := by
  let bad (j : P) (w : Matrix I L) :=
    (L:ℤ) ≤ 10*(sgn (b j) * ∑ i ∈ s j, corr w (x j) i)
  have a : Sample.chance (fun w => ∃ j ∈ univ, bad j w) < 1 := by
    apply lt_of_le_of_lt (Sample.union univ bad)
    refine lt_of_le_of_lt (sum_le_sum (fun j _ => one_test (z j) (b j) p (r j) u)) ?_
    rw [sum_const,card_univ,nsmul_eq_mul,mul_one_div,div_lt_one (by positivity)]
    exact_mod_cast c
  obtain ⟨w,y⟩ := Sample.avoid a
  exact ⟨w,fun j => lt_of_not_ge fun g => y ⟨j,mem_univ _,g⟩⟩

omit [Fintype I] in
theorem diag (w : Matrix I L) (i : I) : corr w i i = (L:ℤ) := by
  simp [corr,entry,← sq,sq_one]

end
end EpsNets3D.Transversals.Hard.Signs
