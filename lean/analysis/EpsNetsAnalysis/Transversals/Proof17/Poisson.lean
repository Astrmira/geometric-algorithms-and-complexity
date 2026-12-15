module

public import EpsNetsAnalysis.Transversals.Proof17.Launch

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {s y x q l : ℝ} {k t n : ℕ} {f g : ℕ → ℝ}

def wt (s : ℝ) (t : ℕ) := exp (-s) * s^t / factR t

/-- 只用泊松分布的有限前缀，每次与实积分交换的都是有限和。 -/
def mix (n : ℕ) (s : ℝ) (f : ℕ → ℝ) := ∑ t ∈ range n, wt s t * f t

def jet (k : ℕ) (x : ℝ) (t : ℕ) : ℝ := (t.descFactorial k:ℝ) * (1-x)^(t-k)

theorem wt_nn (a : 0 ≤ s) (t : ℕ) : 0 ≤ wt s t :=
  div_nonneg (mul_nonneg (exp_pos _).le (pow_nonneg a _)) (factR_pos _).le

theorem mix_le (n : ℕ) (a : 0 ≤ s) (b : ∀ t, f t ≤ g t) : mix n s f ≤ mix n s g :=
  sum_le_sum fun t _ => mul_le_mul_of_nonneg_left (b t) (wt_nn a _)

theorem mix_add (n : ℕ) (s : ℝ) (f g : ℕ → ℝ) :
    mix n s (fun t => f t + g t) = mix n s f + mix n s g := by
  simp only [mix,mul_add,sum_add_distrib]

theorem mix_scale (n : ℕ) (s a : ℝ) (f : ℕ → ℝ) :
    mix n s (fun t => a * f t) = a * mix n s f := by
  simp only [mix,mul_left_comm (wt _ _) a,mul_sum]

theorem mix_const (s a : ℝ) :
    Tendsto (fun n => mix n s (fun _ => a)) atTop (𝓝 a) := by
  have e := ((NormedSpace.expSeries_div_hasSum_exp s).mul_left (exp (-s))).mul_right a
  rw [← Real.exp_eq_exp_ℝ,← exp_add,neg_add_cancel,exp_zero,one_mul] at e
  simpa only [mix,wt,factR,mul_div_assoc] using e.tendsto_sum_nat

theorem wt_step (s : ℝ) (t : ℕ) : wt s (t+1) * (t+1:ℝ) = s * wt s t := by
  unfold wt
  rw [factR_step,pow_succ]
  have := factR_pos t
  field_simp

theorem mix_shift (n : ℕ) (s : ℝ) (f : ℕ → ℝ) :
    mix n s (fun t => (t:ℝ) * f (t-1)) = s * mix (n-1) s f := by
  cases n with
  | zero => simp [mix]
  | succ n =>
    unfold mix
    rw [sum_range_succ',Nat.add_sub_cancel,mul_sum]
    simp only [Nat.cast_succ,Nat.add_sub_cancel,Nat.cast_zero,zero_mul,mul_zero,add_zero,
      ← mul_assoc,wt_step]

theorem mix_longer (a : 0 ≤ s) (b : ∀ t, 0 ≤ f t) (e : k ≤ n) : mix k s f ≤ mix n s f :=
  sum_le_sum_of_subset_of_nonneg (range_mono e) fun i _ _ => mul_nonneg (wt_nn a _) (b i)

theorem mix_budget (n : ℕ) (a : 0 ≤ s) (b : 0 ≤ x) :
    mix n s (fun _ => x) ≤ x :=
  ge_of_tendsto (mix_const s x) ((eventually_ge_atTop n).mono fun _ v =>
    mix_longer a (fun _ => b) v)

theorem jet_zero (x : ℝ) (h : t < k) : jet k x t = 0 := by
  simp [jet,Nat.descFactorial_eq_zero_iff_lt.mpr h]

theorem jet_eq (k t : ℕ) (x s : ℝ) :
    wt s (k+t) * jet k x (k+t) = s^k * exp (-s) * ((s*(1-x))^t / factR t) := by
  have e := Nat.factorial_mul_descFactorial (show k ≤ k+t by omega)
  rw [Nat.add_sub_cancel_left] at e
  have y : (0 : ℝ) < (k+t).descFactorial k := Nat.cast_pos.mpr
    (Nat.pos_of_ne_zero (mt Nat.descFactorial_eq_zero_iff_lt.mp (by omega)))
  unfold jet wt factR
  rw [← e,Nat.cast_mul,Nat.add_sub_cancel_left,pow_add,mul_pow]
  have u : (0 : ℝ) < t.factorial := Nat.cast_pos.mpr (Nat.factorial_pos _)
  field_simp

theorem mix_jet (n k : ℕ) (a : 0 ≤ s) (h : x ≤ 1) :
    mix n s (jet k x) ≤ s^k * exp (-s*x) := by
  have y (t) : 0 ≤ jet k x t :=
    mul_nonneg (Nat.cast_nonneg _) (pow_nonneg (sub_nonneg.mpr h) _)
  refine (mix_longer a y (show n ≤ k+n by omega)).trans ?_
  rw [mix,sum_range_add,sum_eq_zero (s:=range k) (fun t h => by rw [jet_zero x (mem_range.mp h),mul_zero]),zero_add]
  simp_rw [jet_eq]
  rw [← mul_sum,show -s*x = -s+s*(1-x) by ring,exp_add,← mul_assoc]
  refine mul_le_mul_of_nonneg_left ?_ (by positivity)
  rw [Real.exp_eq_exp_ℝ]
  exact sum_le_hasSum _ (fun t _ =>
    div_nonneg (pow_nonneg (mul_nonneg a (sub_nonneg.mpr h)) _) (factR_pos _).le)
    (NormedSpace.expSeries_div_hasSum_exp _)

end
end EpsNets3D.Transversals.Records.Large
