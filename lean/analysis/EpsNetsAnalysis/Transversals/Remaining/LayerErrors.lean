module

public import EpsNetsAnalysis.Transversals.Remaining.LayerLoss

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal FreeSites Filter Topology
variable {A B C I J : Type} [Fintype A] [Fintype B] [Fintype C] [Fintype I]
  {R : I → J → Prop} {p : Law I}
open MeasureTheory
variable {μ : Measure ℝ} {v : Cloud I} {b : Frame v} {q : ℝ} {t : ℕ} {f g : ℝ → ℝ}

variable {m r : ℕ}

def lossMax (m r : ℕ) := ∑ _i ∈ range (r+1), 2*(m.choose 3:ℝ)

def chargeMax (m r : ℕ) :=
  (cap m r:ℝ) + ∑ j ∈ range (r+1), factor2 j * lossMax m j

theorem factor2_nn (j : ℕ) : 0 ≤ factor2 j := by unfold factor2;positivity
theorem lossMax_nn (m r : ℕ) : 0 ≤ lossMax m r := by unfold lossMax;positivity
theorem chargeMax_nn (m r : ℕ) : 0 ≤ chargeMax m r :=
  add_nonneg (Nat.cast_nonneg _) (sum_nonneg fun j _ => mul_nonneg (factor2_nn j) (lossMax_nn m j))

omit [Fintype I] in
theorem loss_bound {w : I → Space 3} (b : Selector w) (x : Fin m → I) (r : ℕ) :
    0-loss m (facets b x) r ≤ lossMax m r := by
  rw [zero_sub,loss,← sum_neg_distrib]
  refine sum_le_sum fun i _ => ?_
  have t := (facets_bounds b x i).2
  rw [Fintype.card_fin] at t
  linarith [Nat.cast_nonneg (α:=ℝ) (cap m i)]

omit [Fintype I] in
theorem charge_bound {w : I → Space 3} (b : Selector w) (x : Fin m → I) (r : ℕ) :
    0-charge2 m (facets b x) r ≤ chargeMax m r := by
  have e := sum_le_sum (s:=range (r+1)) fun i _ =>
    mul_le_mul_of_nonneg_left (loss_bound b x i) (factor2_nn i)
  simp only [zero_sub,mul_neg,sum_neg_distrib] at e
  rw [charge2,chargeMax]
  linarith [(facets_bounds b x r).1]

theorem good_nonnegative (p : Law I) (m : ℕ) {G : ∀ n : ℕ, (Fin m → Copies I n) → ℝ}
    {M : ℝ} (e : 0 ≤ M) (ok : ∀ n x, Function.Injective x → 0 ≤ G n x)
    (bad : ∀ n x, 0-G n x ≤ M) {a : ℝ}
    (l : Tendsto (fun n => (iid (divided p n) (Fin m)).avg (G n)) rising (𝓝 a)) :
    0 ≤ a := by
  have t := (goes_down (Fin m)).const_mul M
  rw [mul_zero] at t
  have z := l.add t
  rw [add_zero] at z
  apply ge_of_tendsto z
  exact Eventually.of_forall fun n =>
    ((iid (divided p n) (Fin m)).avg_const 0).symm.le.trans (under_good p n M
      (ok n) (bad n) e)

end
end EpsNets3D.Transversals.Records
