module

public import EpsNetsAnalysis.Transversals.Proof17.Damping

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {s x l q : ℝ} {f g : ℝ → ℝ} {m n t : ℕ}

def arm (f : ℝ → ℝ) (x : ℝ) := x*f x + 2*zeroth f x
def bend (f : ℝ → ℝ) (x : ℝ) := 2*x*zeroth f x - first f x
def profileAt (s : ℝ) (f : ℝ → ℝ) (x : ℝ) :=
  exp (-s*x) * (s*arm f x + s^2*bend f x)

def terms (t : ℕ) (f : ℝ → ℝ) (x : ℝ) :=
  (1/12:ℝ)*(arm f x * jet 1 x t + bend f x * jet 2 x t)

theorem terms_eq (h : 2 ≤ t) (f : ℝ → ℝ) (x : ℝ) : terms t f x = pairTerm t f x := by
  obtain ⟨k,rfl⟩ := Nat.exists_eq_add_of_le' h
  simp only [terms,arm,bend,jet,pairTerm,show k+2-1=k+1 by omega,Nat.add_sub_cancel,
    Nat.succ_descFactorial_succ,Nat.descFactorial_zero,pow_succ]
  push_cast
  ring

theorem terms_ct (t : ℕ) (c : Continuous f) : Continuous (terms t f) := by
  have a := zeroth_ct c
  have d := first_ct c
  unfold terms arm bend jet
  fun_prop

theorem profile_ct (s : ℝ) (c : Continuous f) : Continuous (profileAt s f) := by
  have a := zeroth_ct c
  have d := first_ct c
  unfold profileAt arm bend
  fun_prop

theorem limbs (c : Continuous f) (p : ∀ x ∈ Set.Icc (0:ℝ) 1, 0 ≤ f x)
    (r : x ∈ Set.Icc (0:ℝ) 1) : 0 ≤ arm f x ∧ 0 ≤ bend f x := by
  have a := zeroth_nn p r
  have b := wedge_nn c p r
  have m := mul_nonneg r.1 a
  have w := mul_nonneg r.1 (p x r)
  unfold arm bend
  unfold wedge at b
  constructor <;> linarith

theorem terms_nn (t : ℕ) (c : Continuous f) (p : ∀ x ∈ Set.Icc (0:ℝ) 1, 0 ≤ f x)
    (r : x ∈ Set.Icc (0:ℝ) 1) : 0 ≤ terms t f x := by
  obtain ⟨a,b⟩ := limbs c p r
  exact mul_nonneg (by norm_num) (add_nonneg (mul_nonneg a (jet_nn r.2 ..))
    (mul_nonneg b (jet_nn r.2 ..)))

theorem mix_terms (h : Supported μ) (n : ℕ) (a : 0 < s) (c : Continuous f)
    (p : ∀ x ∈ Set.Icc (0:ℝ) 1, 0 ≤ f x) :
    mix n s (fun t => twins μ (terms t f)) ≤ (1/12:ℝ) * twins μ (profileAt s f) := by
  rw [← twins_scale]
  apply mix_twins_le h _ _ (fun t => terms_ct t c) (continuous_const.mul (profile_ct s c))
  intro x u
  obtain ⟨d,b⟩ := limbs c p u
  unfold terms profileAt
  rw [mix_scale,mix_add,mix_scale,mix_scale]
  apply mul_le_mul_of_nonneg_left _ (by norm_num)
  exact (add_le_add (mul_le_mul_of_nonneg_left (mix_jet n 1 a.le u.2) d)
    (mul_le_mul_of_nonneg_left (mix_jet n 2 a.le u.2) b)).trans_eq (by ring)

def tiny (t : ℕ) : ℝ := if t < 2 then 1 else 0

theorem tiny_mix (n : ℕ) (p : 0 < s) : mix n s tiny ≤ exp (-s)*(1+s) := by
  have w : mix n s tiny ≤ mix (2+n) s tiny :=
    mix_longer p.le (fun i => by unfold tiny;split <;> norm_num) (by omega)
  refine w.trans_eq ?_
  unfold mix
  rw [sum_range_add,sum_eq_zero (s:=range n) (f:=fun i => wt s (2+i)*tiny (2+i))
    (by intro i _;simp [tiny,show ¬2+i < 2 by omega]),add_zero]
  norm_num [sum_range_succ,wt,factR,tiny]
  ring

end
end EpsNets3D.Transversals.Records.Large
