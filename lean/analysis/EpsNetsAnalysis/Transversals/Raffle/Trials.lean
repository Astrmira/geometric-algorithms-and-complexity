module

public import EpsNetsAnalysis.Transversals.Probability.Detect

public import EpsNetsAnalysis.Transversals.LocalSample.Net

@[expose] public section

namespace EpsNets3D.Transversals.Raffle
noncomputable section
open scoped Classical
open Finset

open Prob Shallow LocalSample Real
variable {I J C κ : Type} [Fintype I] [DecidableEq I]
  {d m p k s n : ℕ} {P : I → Test d} {X T : Finset I} {H : Finset (Finset I)}
  {w t u K : ℝ} {B A : Finset J} {F G : J → Finset I} {l : J → ℕ}


def onSet (X : Finset I) (h : X.Nonempty) : Law I where
  mass x := if x ∈ X then (X.card:ℝ)⁻¹ else 0
  nonneg _ := by split <;> positivity
  total := by
    have p := card_pos.mpr h
    rw [←sum_filter]
    simp [ne_of_gt p]

theorem uniform_on (h : X.Nonempty) (v : T ⊆ X) :
    mass (onSet X h) T = (T.card:ℝ)/X.card := by
  unfold mass
  have a : ∀ i ∈ T,(onSet X h).mass i=(X.card:ℝ)⁻¹ := fun i m => ite_eq_left (v m)
  rw [sum_congr rfl a,sum_const,nsmul_eq_mul,div_eq_mul_inv]

omit [DecidableEq I] in
theorem expectation {Ω : Type} [Fintype Ω] (μ : Law Ω) (B : Finset J) (fail : J → Ω → Prop)
    (fee : J → ℝ) (t : ∀ j ∈ B,μ.pr (fail j) ≤ fee j) :
    ∃ x : Ω,((B.filter fun j => fail j x).card:ℝ) ≤ ∑ j ∈ B,fee j := by
  apply μ.avg_exists
  have e (x) : ((B.filter fun j => fail j x).card:ℝ) =
      ∑ j ∈ B,if fail j x then (1:ℝ) else 0 := by
    rw [←sum_filter,sum_const,nsmul_eq_mul,mul_one]
  simp_rw [e]
  rw [Law.avg_sum _ B (fun j x => if fail j x then 1 else 0)]
  exact sum_le_sum t

def weight (w : ℝ) (n : ℕ) := exp (-(n:ℝ)/w)

theorem trial (D : 0 < d) (h : X.Nonempty) (hi : ∀ S ∈ H,Strict P S)
    (a : 0 < n) (b : 0 < k) (c : T.card=k*n) (v : T ⊆ X) (e : 0 < w)
    (len : 128*X.card/w ≤ m) :
    (iid m (onSet X h)).pr (Miss (onSet X h) (H.image fun S => S ∩ T)
      ((n:ℝ)/X.card)) ≤ scale d k * weight w n := by
  have p := card_pos.mpr h
  have m0 : (0:ℝ) < m := lt_of_lt_of_le (by positivity) len
  have r := tail (onSet X h) D hi (Nat.cast_pos.mp m0) (by positivity : 0 < (n:ℝ)/X.card)
    (show (1:ℝ) ≤ k by exact_mod_cast b) (U:=T)
    (by rw [uniform_on h v,c,Nat.cast_mul,mul_div_assoc])
  have t : (n:ℝ)/w ≤ m*((n:ℝ)/X.card)/128 := by
    rw [div_le_div_iff₀ e (by norm_num),←mul_div_assoc,div_mul_eq_mul_div,le_div_iff₀ (by positivity)]
    linarith only [mul_le_mul_of_nonneg_right ((div_le_iff₀ e).mp len) (Nat.cast_nonneg (α:=ℝ) n)]
  unfold weight
  rw [neg_div,exp_neg,←div_eq_mul_inv,le_div_iff₀ (by positivity)]
  exact le_trans (mul_le_mul_of_nonneg_left (exp_le_exp.mpr t) (Law.pr_nonneg ..)) r

end
end EpsNets3D.Transversals.Raffle
