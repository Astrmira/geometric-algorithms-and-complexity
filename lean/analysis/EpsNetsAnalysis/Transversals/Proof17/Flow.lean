module

public import EpsNetsAnalysis.Transversals.Proof17.Balance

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

def cost (R : I → J → Prop) (p : Law I) (q : ℝ) (n : ℕ) (l : ℝ) :=
  q * mix n (l/q) (paid R p)

def use (R : I → J → Prop) (p : Law I) (q : ℝ) (n : ℕ) (l : ℝ) :=
  mix n (l/q) (usefulMass R p)

theorem mix_init [IsProbabilityMeasure μ] (h : Supported μ) (a : 0 ≤ s)
    (e : ∀ t, paid R p t ≤ init t (vertices μ) (usefulMass R p)) (n : ℕ) :
    mix n s (paid R p) ≤ 2 + twins μ (fund s) + s/4 * mix n s (usefulMass R p) := by
  have y := mix_le n a e
  simp_rw [init_eq h,mix_add,mix_scale,mix_shift] at y
  refine y.trans (add_le_add (add_le_add (mix_budget n a (by norm_num)) (mix_charge h n a)) ?_)
  rw [← mul_assoc,show 1/(4:ℝ)*s=s/4 by ring]
  exact mul_le_mul_of_nonneg_left (mix_longer a (useful_nn R p) (by omega)) (by positivity)

theorem launch [IsProbabilityMeasure μ] (h : Supported μ) (z : 0 < q) (a : 0 ≤ l)
    (e : ∀ t, paid R p t ≤ init t (vertices μ) (usefulMass R p)) (n : ℕ) :
    cost R p q n l ≤ 2*q + twins μ (fun x => q*fund (l/q) x) + l/4 * use R p q n l := by
  unfold cost use
  rw [twins_scale]
  refine (mul_le_mul_of_nonneg_left (mix_init h (div_nonneg a z.le) e n) z.le).trans_eq ?_
  field_simp

theorem mix_ct (n : ℕ) (f : ℕ → ℝ) : Continuous (fun s => mix n s f) := by
  unfold mix wt
  fun_prop

theorem use_ct (R : I → J → Prop) (p : Law I) (q : ℝ) (n : ℕ) : Continuous (use R p q n) :=
  (mix_ct _ _).comp (continuous_id.div_const _)

theorem use_nn (R : I → J → Prop) (p : Law I) (q0 : 0 < q) (n : ℕ) (h : 0 ≤ l) :
    0 ≤ use R p q n l :=
  sum_nonneg (s:=range n) fun i _ => mul_nonneg (wt_nn (div_nonneg h q0.le) i) (useful_nn R p i)

def changeAt (f : ℕ → ℝ) (n : ℕ) (s : ℝ) :=
  mix (n-1) s (fun t => f (t+1)) - mix n s f

theorem wt_deriv (s : ℝ) (n : ℕ) :
    HasDerivAt (fun x => wt x (n+1)) (wt s n - wt s (n+1)) s := by
  have d := (((hasDerivAt_id' s).neg.exp).mul ((hasDerivAt_id' s).pow (n+1))).div_const
    (factR (n+1))
  convert d using 1
  · rfl
  simp only [wt,Pi.neg_apply,Pi.pow_apply,Nat.cast_add,Nat.cast_one,Nat.add_sub_cancel,
    factR_step]
  have := factR_pos n
  field_simp
  ring

theorem cost_deriv (f : ℕ → ℝ) (s : ℝ) (n : ℕ) :
    HasDerivAt (fun x => mix n x f) (changeAt f n s) s := by
  induction n with
  | zero => simpa [mix,changeAt] using hasDerivAt_const s (0:ℝ)
  | succ n ih =>
    cases n with
    | zero =>
      simpa [changeAt,mix,wt,factR] using (((hasDerivAt_id' s).neg.exp).mul_const (f 0))
    | succ k =>
      have r := ih.add ((wt_deriv s k).mul_const (f (k+1)))
      convert r using 1
      · ext x;unfold mix;rw [sum_range_succ];rfl
      unfold changeAt mix
      rw [Nat.succ_sub_one,Nat.succ_sub_one,sum_range_succ (n:=k+1),sum_range_succ (n:=k)
        (f:=fun t => wt s t * f (t+1))]
      ring

theorem growth (z : 0 < q) (a : 0 ≤ l) (R : I → J → Prop) (p : Law I) (n : ℕ) :
    changeAt (paid R p) n (l/q) ≤ use R p q n l := by
  have d := div_nonneg a z.le
  unfold changeAt use
  have t := mix_le (n-1) d (paid_step R p)
  rw [mix_add] at t
  exact sub_le_iff_le_add'.mpr (t.trans (add_le_add
    (mix_longer d (paid_nn R p) (by omega)) (mix_longer d (useful_nn R p) (by omega))))

theorem increase (z : 0 < q) (a0 : 0 ≤ a) (u : a ≤ b) (R : I → J → Prop)
    (p : Law I) (n : ℕ) :
    cost R p q n b ≤ cost R p q n a + ∫ l in a..b, use R p q n l := by
  have c : Continuous (fun x => changeAt (paid R p) n (x/q)) :=
    ((mix_ct _ _).sub (mix_ct _ _)).comp (continuous_id.div_const _)
  have k (x : ℝ) : HasDerivAt (cost R p q n) (changeAt (paid R p) n (x/q)) x := by
    convert ((cost_deriv (paid R p) (x/q) n).comp x
      ((hasDerivAt_id' x).div_const q)).const_mul q using 1
    · rfl
    field_simp
  rw [← sub_le_iff_le_add',← intervalIntegral.integral_eq_sub_of_hasDerivAt
    (fun x _ => k x) (c.intervalIntegrable _ _)]
  exact intervalIntegral.integral_mono_on u (c.intervalIntegrable _ _)
    ((use_ct ..).intervalIntegrable _ _) (fun x h => growth z (a0.trans h.1) R p n)

end
end EpsNets3D.Transversals.Records.Large
