module

public import EpsNetsAnalysis.Transversals.Proof17.Tables

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Prob Terminal MeasureTheory
variable {I J : Type} [Fintype I]
  {R : I → J → Prop} {p : Law I} {v : I → Space 3} {V : Finset I} {μ : Measure ℝ}
  {q : ℝ} {f : ℝ → ℝ} {t m n : ℕ}
  {a b l s : ℝ}
open Real
variable [IsProbabilityMeasure μ]

theorem extreme_step (d : Setup R p q μ) (h : ∀ t, 3 ≤ t → vertices μ t = t) (m : ℕ) :
    paid R p m ≤ (3/4:ℝ)*m + (1/4:ℝ)*(m*usefulMass R p (m-1)) := by
  by_cases l : 3 ≤ m
  · have e : vertices μ (m-1) = m-1 := by
      by_cases g : m = 3
      · rw [g];norm_num [low_hull μ 2 (by decide)]
      rw [h _ (by omega),Nat.cast_sub (by omega),Nat.cast_one]
    have b := d.start m
    rw [init,e,h m l] at b
    linarith
  interval_cases m
  · simp [paid_zero]
  · have e := paid_step R p 0
    rw [paid_zero] at e
    norm_num
    linarith [useful_one R p 0]
  have u := paid_step R p 1
  have w := paid_budget R p 1
  norm_num at u w ⊢
  linarith [useful_one R p 1]

theorem convex_init (d : Setup R p q μ) (h : ∀ t, 3 ≤ t → vertices μ t = t)
    (n : ℕ) (w : 0 ≤ l) : cost R p q n l ≤ 3/4*l + l/4 * use R p q n l := by
  have z := d.pos
  have a := div_nonneg w z.le
  have g := mix_le n a (extreme_step d h)
  rw [mix_add,mix_scale,mix_scale,mix_shift] at g
  have b : mix n (l/q) Nat.cast ≤ (l/q) := by
    have r := mix_jet n 1 a (show (0:ℝ) ≤ 1 by norm_num)
    rw [show jet 1 0 = Nat.cast by ext t;simp [jet]] at r
    simpa using r
  have u := mix_longer a (useful_nn R p) (show n-1 ≤ n by omega)
  unfold cost use
  refine (mul_le_mul_of_nonneg_left (g.trans (add_le_add
    (mul_le_mul_of_nonneg_left b (by norm_num)) (mul_le_mul_of_nonneg_left
    (mul_le_mul_of_nonneg_left u a) (by norm_num)))) z.le).trans_eq ?_
  field_simp

end
end EpsNets3D.Transversals.Records.Large
