module

public import EpsNetsAnalysis.Transversals.Proof17.Flow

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

theorem partial_falls (a0 : 0 ≤ a) (u : a ≤ b) (c0 : 0 ≤ l) (n : ℕ) :
    mix n b (fun _ => l) ≤ mix n a (fun _ => l) := by
  let f := fun _ : ℕ => l
  have d : AntitoneOn (fun s => mix n s f) (Set.Ici (0:ℝ)) := by
    refine antitoneOn_of_hasDerivWithinAt_nonpos (f':=changeAt f n) (convex_Ici _)
      (mix_ct n f).continuousOn (fun s _ => (cost_deriv f s n).hasDerivWithinAt) ?_
    intro s h
    exact sub_nonpos.mpr (mix_longer (show 0 ≤ s from interior_subset h)
      (fun _ => c0) (Nat.sub_le n 1))
  exact d a0 (a0.trans u) u

theorem lower (z : 0 < q) (r : Rich R p q) (u : 0 ≤ l) (n : ℕ) :
    mix n (l/q) (fun _ => q * (opt R:ℝ)) ≤ cost R p q n l + opt R * use R p q n l := by
  have h (t : ℕ) : q * (opt R:ℝ) ≤ q * paid R p t + opt R * usefulMass R p t := by
    have d := mul_le_mul_of_nonneg_left ((preliminary z r).recover t) z.le
    rwa [mul_add,← mul_assoc q (_ / q),mul_div_cancel₀ _ z.ne'] at d
  have k := mix_le n (div_nonneg u z.le) h
  rw [mix_add,mix_scale _ _ q (paid R p),mix_scale _ _ _ (usefulMass R p)] at k
  exact k

theorem partial_bound (z : 0 < q) (r : Rich R p q) (a0 : 0 ≤ a) {B : ℝ}
    (n : ℕ) (e : cost R p q n a + (∫ l in a..b, use R p q n l) ≤ B)
    (u : a ≤ l) (w : l ≤ b) :
    mix n (b/q) (fun _ => q * (opt R:ℝ)) ≤ B + opt R * use R p q n l := by
  have c := use_ct R p q n
  have i := intervalIntegral.integral_add_adjacent_intervals (μ:=volume)
    (c.intervalIntegrable a l) (c.intervalIntegrable l b)
  have y : 0 ≤ ∫ x in l..b, use R p q n x :=
    intervalIntegral.integral_nonneg w fun x d => use_nn R p z n ((a0.trans u).trans d.1)
  refine (partial_falls (div_nonneg (a0.trans u) z.le)
    (div_le_div_of_nonneg_right w z.le) (by positivity) n).trans ?_
  refine (lower z r (a0.trans u) n).trans (add_le_add_left ?_ _)
  linarith only [e,i,y,increase z a0 u R p n]

theorem close (z : 0 < q) (r : Rich R p q) (a0 : 0 ≤ a) {B : ℝ}
    (e : ∀ n b, a ≤ b → cost R p q n a + (∫ l in a..b, use R p q n l) ≤ B) :
    q * (opt R:ℝ) ≤ B := by
  have h (b : ℝ) (b0 : a ≤ b) : (b-a)*(q*(opt R:ℝ)) ≤ (b-a)*B + opt R * B := by
    refine le_of_tendsto ((mix_const (b/q) (q * (opt R:ℝ))).const_mul (b-a))
      (Eventually.of_forall fun n => ?_)
    have c := use_ct R p q n
    have k := intervalIntegral.integral_mono_on (μ:=volume) b0
      (intervalIntegrable_const (c:=mix n (b/q) (fun _ => q * (opt R:ℝ))))
      ((continuous_const.add (continuous_const.mul c)).intervalIntegrable a b)
      (fun l g => partial_bound z r a0 n (e n b b0) g.1 g.2)
    simp only [Pi.add_apply,Pi.mul_apply] at k
    rw [intervalIntegral.integral_add (f:=fun _ => B) (g:=fun x => (opt R:ℝ) * use R p q n x)
      intervalIntegrable_const
      ((continuous_const.mul c).intervalIntegrable a b),intervalIntegral.integral_const,
      intervalIntegral.integral_const,smul_eq_mul,smul_eq_mul,intervalIntegral.integral_const_mul] at k
    have v : 0 ≤ cost R p q n a := mul_nonneg z.le
      (sum_nonneg fun i _ => mul_nonneg (wt_nn (div_nonneg a0 z.le) i) (paid_nn R p i))
    exact k.trans (add_le_add_right (mul_le_mul_of_nonneg_left
      (le_of_add_le_of_nonneg_right (e n b b0) v) (by positivity)) _)
  by_contra! d
  have p0 := sub_pos.mpr d
  have g := h (a+(|opt R * B|+1)/(q*(opt R:ℝ)-B)) (le_add_of_nonneg_right (by positivity))
  have m := div_mul_cancel₀ (|opt R * B|+1) p0.ne'
  linarith only [m,g,le_abs_self (opt R * B)]

end
end EpsNets3D.Transversals.Records.Large
