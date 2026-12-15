module

public import EpsNetsAnalysis.Transversals.Proof17.Poisson

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {s x : ℝ} {f g : ℝ → ℝ} {m n : ℕ}

def twins (μ : Measure ℝ) (f : ℝ → ℝ) := avg μ (fun x => f x + f (1-x))

theorem twins_ct (c : Continuous f) : Continuous (fun x => f x + f (1-x)) :=
  c.add (c.comp (continuous_const.sub continuous_id))

theorem twins_le (h : Supported μ) (c : Continuous f) (d : Continuous g)
    (e : ∀ x ∈ Set.Icc (0:ℝ) 1, f x ≤ g x) : twins μ f ≤ twins μ g := by
  apply integral_mono_ae (h.finite (twins_ct c)) (h.finite (twins_ct d))
  filter_upwards [h] with x t
  exact add_le_add (e x ⟨t.1,by linarith [t.2]⟩) (e (1-x) ⟨by linarith [t.2],by linarith [t.1]⟩)

theorem twins_add (h : Supported μ) (c : Continuous f) (d : Continuous g) :
    twins μ (fun x => f x + g x) = twins μ f + twins μ g := by
  unfold twins
  rw [← h.add (twins_ct c) (twins_ct d)]
  congr 1
  ext x
  ring

omit [IsProbabilityMeasure μ] in
theorem twins_scale (μ : Measure ℝ) (c : ℝ) (f : ℝ → ℝ) :
    twins μ (fun x => c*f x) = c * twins μ f := by
  simp only [twins,← mul_add,avg_scale]

theorem twins_const (μ : Measure ℝ) [IsProbabilityMeasure μ] (c : ℝ) :
    twins μ (fun _ => c) = 2*c := by rw [twins,avg_const,two_mul]

theorem mix_twins_le (h : Supported μ) (n : ℕ) (s : ℝ) {F : ℕ → ℝ → ℝ}
    (c : ∀ t, Continuous (F t)) (d : Continuous g)
    (e : ∀ x ∈ Set.Icc (0:ℝ) 1, mix n s (fun t => F t x) ≤ g x) :
    mix n s (fun t => twins μ (F t)) ≤ twins μ g := by
  have k : Continuous (fun x => mix n s (fun t => F t x)) :=
    continuous_finsetSum _ fun i _ => continuous_const.mul (c i)
  refine le_trans (le_of_eq ?_) (twins_le h k d e)
  simp only [twins,mix,← sum_add_distrib,← mul_add]
  rw [h.sum _ (fun i x => wt s i * (F i x + F i (1-x))) (fun i => continuous_const.mul
    (twins_ct (c i)))]
  simp only [avg_scale]

def chargeAt (t : ℕ) (x : ℝ) := (1/48:ℝ)*(jet 3 x t + x*jet 4 x t)
def fund (s x : ℝ) := s^3/48*(1+s*x)*exp (-s*x)

theorem hull_eq (t : ℕ) (x : ℝ) :
    hull t x = 2 + (jet 3 x t + jet 3 (1-x) t)/12 := by
  simp only [jet,Nat.descFactorial_eq_factorial_mul_choose,show Nat.factorial 3 = 6 by decide]
  simp [hull,facet,IntervalCheck.basis]
  ring

theorem step_charge (t : ℕ) (x : ℝ) :
    (4-(t:ℝ))*jet 3 x t + t*jet 3 x (t-1) = jet 3 x t + x*jet 4 x t := by
  by_cases l : 4 ≤ t
  · obtain ⟨m,rfl⟩ := Nat.exists_eq_add_of_le' l
    simp only [jet,show m+4-3=m+1 by omega,show m+4-1=m+3 by omega,
      Nat.add_sub_cancel,pow_succ,Nat.succ_descFactorial_succ,Nat.descFactorial_zero]
    push_cast
    ring
  interval_cases t <;> norm_num [jet,Nat.descFactorial]

theorem init_eq (h : Supported μ) (t : ℕ) (U : ℕ → ℝ) :
    init t (vertices μ) U = (2 + twins μ (chargeAt t)) + (1/4) * (t * U (t-1)) := by
  have u (t : ℕ) : Continuous (chargeAt t) := by unfold chargeAt jet;fun_prop
  have r (x : ℝ) :
      (4-(t:ℝ))*hull t x + t*hull (t-1) x =
      8 + 4*(chargeAt t x + chargeAt t (1-x)) := by
    rw [hull_eq,hull_eq]
    unfold chargeAt
    linarith only [step_charge t x,step_charge t (1-x)]
  unfold init vertices twins
  have a := congrArg (avg μ) (funext r)
  rw [h.add (f:=fun x => (4-(t:ℝ))*hull t x) (g:=fun x => (t:ℝ)*hull (t-1) x)
      (continuous_const.mul (ct_hull t)) (continuous_const.mul (ct_hull _)),
    h.add (f:=fun _ => 8) (g:=fun x => 4*(chargeAt t x+chargeAt t (1-x)))
      continuous_const (continuous_const.mul (twins_ct (u t))),avg_scale,avg_scale,
    avg_scale,avg_const] at a
  linarith

theorem mix_charge (h : Supported μ) (n : ℕ) (p : 0 ≤ s) :
    mix n s (fun t => twins μ (chargeAt t)) ≤ twins μ (fund s) := by
  refine mix_twins_le h n s (fun t => by unfold chargeAt jet;fun_prop)
    (by unfold fund;fun_prop) ?_
  intro x u
  unfold chargeAt fund
  rw [mix_scale,mix_add,mix_scale]
  have k := add_le_add (mix_jet n 3 p u.2) (mul_le_mul_of_nonneg_left (mix_jet n 4 p u.2) u.1)
  linarith only [k]

end
end EpsNets3D.Transversals.Records.Large
