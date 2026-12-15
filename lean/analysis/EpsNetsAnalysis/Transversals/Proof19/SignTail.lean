module

public import EpsNetsAnalysis.Transversals.Proof19.SignMGF

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Signs
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code Real
variable {A I J P : Type} [Fintype A] [Fintype I] [Fintype J] [Fintype P] {L k h : ℕ}

def total (s : Finset A) (w : A → Bool) := ∑ i ∈ s, sgn (w i)

theorem exponential [DecidableEq A] (s : Finset A) {x : ℝ} (v : |x| ≤ 1) :
    avg (fun w : A → Bool => exp (x*total s w)) ≤ exp (s.card*x^2) := by
  let f (i : A) (b : Bool) := if i ∈ s then exp (x*sgn b) else (1:ℝ)
  have e (w : A → Bool) : exp (x*total s w) = ∏ a, f a (w a) := by
    rw [total,Int.cast_sum,mul_sum,exp_sum]
    simp [f]
  simp_rw [e]
  rw [average_prod f]
  have y : (∏ i, avg (f i)) = ∏ i ∈ s, avg (f i) := by
    symm
    apply prod_subset (subset_univ _)
    intro i _ a
    simp [f,a]
  rw [y,exp_nat_mul,← prod_const]
  refine Finset.prod_le_prod₀ (fun i a => ?_) (fun i a => ?_)
  · simp only [f,ite_eq_left a,avg]
    exact div_nonneg (sum_nonneg fun _ _ => (exp_pos _).le) (by positivity)
  simp only [f,ite_eq_left a]
  exact sign_mgf v

end
end EpsNets3D.Transversals.Hard.Signs
