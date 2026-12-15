module

public import EpsNetsAnalysis.Transversals.Proof19.CoinGram

@[expose] public section
namespace EpsNets3D.Transversals.Hard.ProductLaw
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I J : Type} [Fintype I] {S T : Finset I}
  {R : I → J → Prop} {k : ℕ} {p : ℝ} {f g : Act I}

omit [Fintype I] in
theorem variance (S : Finset I) (f : Act I) :
    weight S f ^ 2 ≤ S.card * energy S f f := by
  have u := sum_mul_sq_le_sq_mul_sq S (fun _ => (1:ℝ)) (delta f)
  simpa [weight,energy,sq] using u

theorem positive (b : S.card*p=2) (a : 0 ≤ p) (c : p ≤ 1) (f : Act I) :
    0 ≤ form p S f f := by
  have s : energy S f f ≤ energy univ f f :=
    sum_le_sum_of_subset_of_nonneg (subset_univ S) (fun i _ _ => mul_self_nonneg _)
  have e : 0 ≤ p*(1-p) := mul_nonneg a (sub_nonneg.mpr c)
  have y := mul_le_mul_of_nonneg_left s e
  have z := mul_le_mul_of_nonneg_left (variance S f) (sq_nonneg (p*(1-p)))
  have u : (p*(1-p))^2 * (S.card * energy S f f) =
      2*p*(1-p)^2*energy S f f := by
    linear_combination (p*(1-p)^2*energy S f f)*b
  rw [u] at z
  unfold form
  linarith [sq_nonneg (span p S f)]

theorem local_test (b : S.card*p=2) (a : 0 ≤ p) (c : p ≤ 1) :
    Local (coin p) 2 (demand S) := by
  intro f d h u
  have t := h.raise (show d ≤ 1 by omega)
  rw [sq]
  change 0 ≤ span p S (f*f)
  rw [gram b t t]
  exact positive b a c f

/-- 四次松弛中，边大小至少五时所有子句等式超出截断次数。 -/
theorem fourth (h : 5 ≤ k) (u : ∀ j, (req R j).card = k) :
    Relax R 2 true (coin (2/k)) ∧ (coin (2/k) : Exp I) cost = Fintype.card I * (2/k:ℝ) := by
  have l : (2:ℝ) ≤ k := by exact_mod_cast (by omega : 2 ≤ k)
  have m := (div_le_one (show 0 < (k:ℝ) by linarith)).mpr l
  have a := as_state (I:=I) (by positivity) m 2
  refine ⟨⟨a,fun j => local_test ?_ (by positivity) m,a.bounds,?_⟩,price _ _⟩
  · rw [u,mul_div_cancel₀ _ (by linarith : (k:ℝ) ≠ 0)]
  intro _ j f d _ e
  rw [u] at e
  omega

end
end EpsNets3D.Transversals.Hard.ProductLaw
