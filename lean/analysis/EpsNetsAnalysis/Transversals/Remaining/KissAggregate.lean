module

public import EpsNetsAnalysis.Transversals.Remaining.KissMoments
public import EpsNetsAnalysis.Transversals.Remaining.KissPolynomial

@[expose] public section
namespace EpsNets3D.Transversals.Kissing
open Finset Nav
open scoped Classical
noncomputable section

variable {E : Type*} [NormedAddCommGroup E] [InnerProductSpace ℝ E]
variable {ι : Type*} {s : Finset ι} {v : ι → E} {u : E}

theorem Code.second (c : Code s v) (hu : inner ℝ u u = 1)
    (ht : ∀ i ∈ s, 0 ≤ shift u (v i)) (n : 2 ≤ s.card) :
    (∑ i ∈ s, shift u (v i)^2) ≤ 1/2-(71/100)^2 +
      ((∑ i ∈ s, shift u (v i))-71/100)^2/3 := by
  let T := ∑ i ∈ s, shift u (v i)
  have ht3 : T ≤ 1/3 := c.total hu
  have h : 2 ≤ (s.card:ℝ) := by exact_mod_cast n
  let r := (71/100 - T)/(s.card+1:ℝ)
  have hr : 0 ≤ r := div_nonneg (by linarith) (by positivity)
  refine (c.moment hu ht r hr).trans ?_
  have e : ((s.card:ℝ)+1)*r = 71/100-T := by unfold r;field_simp
  have q := mul_nonneg (sub_nonneg.mpr h) (show 0 ≤ ((s.card:ℝ)+1)*r^2 by positivity)
  change 1/2 - 2*(71/100)*T + T^2 + 2*s.card*r*(T-71/100)+s.card*(s.card+1:ℝ)*r^2 ≤
    1/2-(71/100)^2+(T-71/100)^2/3
  rw [show T = 71/100-((s.card:ℝ)+1)*r by linarith]
  linarith

theorem aggregate {P T : ℝ} (a : T ≤ 1/3) (b : P ≤ T^2)
    (c : P ≤ 1/2-(71/100)^2+(T-71/100)^2/3) (p : 0 ≤ T) :
    8431*P + 2338*T ≤ 1147 := by
  rcases le_total T (51/200) with h|h
  · nlinarith [mul_nonneg p (sub_nonneg.mpr h)]
  · linarith [mul_nonneg (sub_nonneg.mpr h) (sub_nonneg.mpr a)]

theorem sum_squares_le {w : ι → ℝ} (p : ∀ i ∈ s, 0 ≤ w i) :
    (∑ i ∈ s, w i^2) ≤ (∑ i ∈ s, w i)^2 := by
  rw [pow_two,sum_mul]
  refine sum_le_sum fun i hi => ?_
  rw [sq]
  exact mul_le_mul_of_nonneg_left (single_le_sum p hi) (p i hi)

end
end EpsNets3D.Transversals.Kissing
