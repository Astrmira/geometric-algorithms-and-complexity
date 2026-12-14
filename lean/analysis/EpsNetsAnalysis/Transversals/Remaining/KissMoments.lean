module

public import EpsNetsAnalysis.Transversals.Remaining.KissWeights

@[expose] public section
namespace EpsNets3D.Transversals.Kissing
open Finset Nav
open scoped Classical
noncomputable section

variable {E : Type*} [NormedAddCommGroup E] [InnerProductSpace ℝ E]
variable {ι : Type*} {s : Finset ι} {v : ι → E} {u : E}

def shift (u y : E) := inner ℝ u y - 71/100

theorem Code.total (c : Code s v) (hu : inner ℝ u u = 1) :
    ∑ i ∈ s, shift u (v i) ≤ 1/3 := by
  let n : ℝ := s.card
  have hn : 0 ≤ n := by unfold n;positivity
  let a : ℝ := 71/100*n+1/3
  have ha : 0 < a := by unfold a;positivity
  let w : ℝ := 1/(2*a)
  have hw : 0 < w := by unfold w;positivity
  have e := c.test hu (fun _ => w) (fun _ _ => hw.le)
  simp only [← mul_sum,sum_const,nsmul_eq_mul] at e
  have b : 1/2+(n*w)^2+n*w^2 ≤ 1 := by
    unfold w
    field_simp
    unfold a
    nlinarith [sq_nonneg (123*n-400)]
  have d : 2 * (w * ∑ i ∈ s, inner ℝ u (v i)) ≤ 2 * (w*a) := by
    rw [show 2 * (w*a) = 1 by unfold w;field_simp]
    exact e.trans b
  have g := le_of_mul_le_mul_left (le_of_mul_le_mul_left d (by norm_num)) hw
  simp only [shift,sum_sub_distrib,sum_const,nsmul_eq_mul]
  change (∑ i ∈ s, inner ℝ u (v i)) - n*(71/100) ≤ _
  unfold a at g
  linarith

theorem Code.moment (c : Code s v) (hu : inner ℝ u u = 1)
    (ht : ∀ i ∈ s, 0 ≤ shift u (v i)) (r : ℝ) (hr : 0 ≤ r) :
    let T := ∑ i ∈ s, shift u (v i)
    (∑ i ∈ s, shift u (v i)^2) ≤
      1/2 - 2*(71/100)*T + T^2 + 2*s.card*r*(T-71/100)+s.card*(s.card+1:ℝ)*r^2 := by
  let t := fun i => shift u (v i)
  have e := c.test hu (fun i => t i+r) (fun i a => add_nonneg (ht i a) hr)
  have x (i : ι) : (t i+r) * inner ℝ u (v i) =
      t i^2+(71/100+r)*t i+71/100*r := by unfold t shift;ring
  have y (i : ι) : (t i+r)^2 = t i^2+2*r*t i+r^2 := by ring
  simp only [x,y,sum_add_distrib,← mul_sum,sum_const,nsmul_eq_mul] at e
  intro T
  unfold T
  unfold t at e
  linarith

end
end EpsNets3D.Transversals.Kissing
