module

public import EpsNetsAnalysis.Transversals.Remaining.PolyForms

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

variable {n k : ℕ} {H M : ℤ}

def priceCap (n k : ℕ) := ((n:ℤ)^4+1+1)*(6*rail n k^4)

theorem price_room (n k : ℕ) : 6*rail n k^4 ≤ priceCap n k := by
  unfold priceCap
  exact le_mul_of_one_le_left (by positivity) (by linarith [show 0 ≤ (n:ℤ)^4 by positivity])

theorem scaled_price {z : ℤ} (a : 0 ≤ M) (p : |z| ≤ H) : |(-M)*z| ≤ (M+1)*H := by
  rw [abs_mul,abs_neg,abs_of_nonneg a]
  exact mul_le_mul (by omega) p (abs_nonneg _) (a.trans (by omega))

theorem sub_price {x y : ℤ} (a : 0 ≤ M) (p : |x| ≤ H) (q : |y| ≤ H) :
    |x-M*y| ≤ (M+1)*H := by
  apply (abs_sub _ _).trans
  rw [abs_mul,abs_of_nonneg a,add_mul,one_mul,add_comm (M*H)]
  exact add_le_add p (mul_le_mul_of_nonneg_left q a)

theorem forbid_bound (g : Input n k) (x y : Fin n) (i : Fin 9) :
    |forbid ((n:ℤ)^4+1) (num (g.color x)) (num (g.color y)) (num x) (num y) i| ≤
      priceCap n k := by
  have a := rail_pos n k
  have s : (n:ℤ) ≤ rail n k := by unfold rail;omega
  have t : (k:ℤ) ≤ rail n k := by unfold rail;omega
  obtain ⟨b,c,d,e⟩ := quartet_bound a (digit_box (g.color x) t) (digit_box (g.color y) t)
  obtain ⟨u,v,w,z⟩ := quartet_bound a (digit_box x s) (digit_box y s)
  have j := price_room n k
  have p : 0 ≤ (n:ℤ)^4+1 := by positivity
  have q : 1 ≤ rail n k ^ 4 := one_le_pow₀ a
  have r : |(1:ℤ)| ≤ 6*rail n k^4 := by rw [abs_one];omega
  have y0 := scaled_price p r
  rw [mul_one] at y0
  fin_cases i
  · exact sub_price p u b
  · exact scaled_price p c
  · exact scaled_price p d
  · exact scaled_price p e
  · exact y0
  · exact v.trans j
  · exact w.trans j
  · exact z.trans j
  exact r.trans j

theorem test_price (g : Input n k) (t : Check n k) (i : Fin 9) :
    |g.coeff t i| ≤ priceCap n k := by
  have a := rail_pos n k
  have j := price_room n k
  have q : 1 ≤ rail n k ^ 4 := one_le_pow₀ a
  have r : |(1:ℤ)| ≤ priceCap n k := by rw [abs_one];omega
  have z : |(0:ℤ)| ≤ priceCap n k := by rw [abs_zero];omega
  rcases t with c|⟨x,y⟩
  · have b := digit_box c (show (k:ℤ) ≤ rail n k by unfold rail;omega)
    have p := power_box a b (show 2 ≤ 4 by decide)
    have v := power_box a b (show 1 ≤ 4 by decide)
    rw [pow_one] at v
    rw [Input.coeff]
    fin_cases i
    · change |1-num c ^2| ≤ _
      linarith [abs_sub (1:ℤ) (num c^2),abs_one (α:=ℤ)]
    · change |2*num c| ≤ _
      rw [abs_mul,abs_of_pos (by decide : (0:ℤ) < 2)]
      linarith
    · change |-(1:ℤ)| ≤ _
      rwa [abs_neg]
    all_goals exact z
  rw [Input.coeff]
  split
  · exact forbid_bound _ _ _ _
  fin_cases i
  · exact r
  all_goals exact z

end
end EpsNets3D.Transversals.Parametric
