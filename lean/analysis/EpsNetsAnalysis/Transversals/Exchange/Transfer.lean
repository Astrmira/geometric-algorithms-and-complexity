module

public import EpsNetsAnalysis.Transversals.Exchange.Orbit

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}


variable {A : Type} [Fintype A] [DecidableEq A]

theorem transfer (a : 0 < q) {p : A → ℝ} (w : ∀ i,0 ≤ p i ∧ p i ≤ 1)
    (x : Rows A q) (e : ∀ i,(q:ℝ)*p i=2*count (x i))
    {f : Rows A q → ℝ} (h : Rising f) (r : ∀ z, 0 ≤ f z) :
    orbit f x ≤ (q:ℝ)^Fintype.card A * (trial (fun i => bern _ (w i)) q).avg f := by
  let Q := trial (fun i => bern _ (w i)) q
  let G := fun y : Rows A q => ∀ i ∈ (univ : Finset A),count (x i) ≤ count (y i)
  have u : (1/(q:ℝ))^Fintype.card A ≤ Q.pr G := by
    unfold Q trial G
    rw [all_part _ univ (fun i y => count (x i) ≤ count y)]
    rw [show (1/(q:ℝ))^Fintype.card A = ∏ _ : A, 1/(q:ℝ) by rw [prod_const,card_univ]]
    exact prod_le_prod₀ (fun _ _ => by positivity) (fun i _ => enough_mask a (w i) (x i) (e i))
  have g (z) : 0 ≤ orbit f z :=
    sum_nonneg fun _ _ => mul_nonneg (Law.nonneg ..) (r _)
  have d : Q.pr G * orbit f x ≤ Q.avg f := by
    rw [Law.pr,←Law.avg_right,←orbit_avg f]
    apply Law.avg_le
    intro y
    split
    next s => rw [one_mul];exact orbit_le h x y (fun i => s i (mem_univ _))
    rw [zero_mul]
    exact g y
  have k := (mul_le_mul_of_nonneg_right u (g x)).trans d
  rwa [div_pow,one_pow,one_div,inv_mul_le_iff₀ (by positivity)] at k

end
end EpsNets3D.Transversals.Exchange
