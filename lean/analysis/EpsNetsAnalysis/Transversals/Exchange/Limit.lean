module

public import EpsNetsAnalysis.Transversals.Exchange.Tilt

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}


variable {A B Ω Ψ : Type} [Fintype A] [Fintype B] [Fintype Ω] [Fintype Ψ]
    [DecidableEq A] [DecidableEq B]


theorem temp_floor (g : Scale H t) (a : 0 < d) (h : Keys H k) :
    16/(H:ℝ)^4 ≤ temp H k t * d := by
  have u := g.nz
  have v := h.1
  apply le_trans _ (le_mul_of_one_le_right (temp_pos u v t).le
    (show 1 ≤ (d:ℝ) by exact_mod_cast a))
  have a : 1 ≤ (H:ℝ) := by exact_mod_cast u
  have l : (k:ℝ) ≤ H := by exact_mod_cast h.2.1
  have b := g.margin
  unfold temp
  field_simp
  linarith only [mul_le_mul l b (by positivity) (by positivity),
    pow_le_pow_right₀ a (by norm_num : 2 ≤ 3),sq_nonneg (H:ℝ)]

theorem tax_floor (g : Scale H t) (h : Keys H k)
    (a : 2*t*exp t*log H ≤ d) :
    4*log H ≤ temp H k t * d * (2*tax H k t) := by
  have u := g.nz
  have v := h.1
  have l := g.pos
  unfold temp tax
  field_simp
  linarith only [a]

theorem enough_volume (g : Scale H t) (a : 0 < d) (v : n=(4*H^8)^d) :
    (H:ℝ) ≤ n/(H:ℝ)^4 := by
  have u : 1 ≤ (H:ℝ) := by exact_mod_cast g.nz
  have h : 4*H^8 ≤ n := by rw [v];exact Nat.le_self_pow (by omega) _
  rw [le_div_iff₀ (by positivity)]
  have b : 4*(H:ℝ)^8 ≤ n := by exact_mod_cast h
  linarith only [b,pow_le_pow_right₀ u (by norm_num : 5 ≤ 8),pow_nonneg (Nat.cast_nonneg (α:=ℝ) H) 8]

def excess (H k d : ℕ) (t n r : ℝ) := d*(n/4 + 4*tax H k t*r)

theorem below_limit (g : Scale H t) (h : Keys H k) (a : 0 < d) (v : n=(4*H^8)^d)
    (r : 2*t*exp t*log H ≤ d) (w : 0 ≤ p) (e :
      temp H k t * (u-d*allowance H k t n p) ≤
        4*log H*p + n*exp (-(4*log H)) + H) : u ≤ excess H k d t n p := by
  have z : exp (-(4*log H)) = 1/(H:ℝ)^4 := by
    rw [exp_neg,inv_eq_one_div,show (4:ℝ) = ((4:ℕ):ℝ) by norm_num,exp_nat_mul,
      exp_log (show (0:ℝ)<H by exact_mod_cast g.nz)]
  rw [z,mul_one_div] at e
  have b := mul_le_mul_of_nonneg_right (temp_floor g a h) (Nat.cast_nonneg (α:=ℝ) n)
  rw [div_mul_eq_mul_div,mul_div_assoc] at b
  apply le_of_mul_le_mul_left _ (temp_pos g.nz h.1 t)
  unfold allowance at e
  unfold excess
  linarith only [b,e,enough_volume g a v,mul_le_mul_of_nonneg_right (tax_floor g h r) w]

theorem choose_turns (g : Scale H t) (a : 0 < d) (r : 2*t*exp t*log H ≤ d)
    {G : Round A Ω} (v : G.Valid H d t g.basic) :
    ∃ x,∀ k,Keys H k → ∀ z,G.loss k x z ≤ excess H k d t (Fintype.card A) (count z) := by
  obtain ⟨x,l⟩ := all_keys G.stage.law (fun k => G.bound H k d t) (4*log H) v.2.2.2.1
  exact ⟨x,fun k h z => below_limit g h a v.1 r (count_pos _) (l k h z)⟩

end
end EpsNets3D.Transversals.Exchange
