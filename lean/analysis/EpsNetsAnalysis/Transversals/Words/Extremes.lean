module

public import EpsNetsAnalysis.Transversals.Words.Base

@[expose] public section

namespace EpsNets3D.Transversals.Words
noncomputable section
open Finset

theorem right_sign (a b c d R : ℝ)
    (high : ∀ x, R < x → 0 < a + b*x + c*x^2 + d*x^3) :
    0 ≤ d := by
  by_contra! h
  have D := neg_pos.mpr h
  obtain ⟨x,hx⟩ := exists_gt (max (max R 1) ((|a| + |b| + |c|)/(-d)))
  have r := lt_of_le_of_lt (le_max_left _ _) hx
  have e : R < x := lt_of_le_of_lt (le_max_left _ _) r
  have f : 1 < x := lt_of_le_of_lt (le_max_right _ _) r
  have p : 0 < x := zero_lt_one.trans f
  have m := (div_lt_iff₀ D).mp (lt_of_le_of_lt (le_max_right _ _) hx)
  have t := mul_lt_mul_of_pos_right m (sq_pos_of_pos p)
  have I : a ≤ |a| * x^2 := (le_abs_self _).trans
    (le_mul_of_one_le_right (abs_nonneg _) (one_le_pow₀ f.le))
  have J : b*x ≤ |b| * x^2 := by
    rw [sq,← mul_assoc]
    exact mul_le_mul_of_nonneg_right
      ((le_abs_self _).trans (le_mul_of_one_le_right (abs_nonneg _) f.le)) p.le
  have K := mul_le_mul_of_nonneg_right (le_abs_self c) (sq_nonneg x)
  linarith only [high x e,t,I,J,K]

/-- 同一标号在左右两条无界射线上胜出时，所有三次项系数都相同。 -/
theorem tails (f g : Cubic ℝ) (R : ℝ)
    (e : ∀ x, R < |x| → val g x < val f x) : f.d = g.d := by
  have plus := right_sign (f.a-g.a) (f.b-g.b) (f.c-g.c) (f.d-g.d) R (by
    intro x hx
    have v := e x (hx.trans_le (le_abs_self _))
    unfold val at v
    linarith only [v])
  have minus := right_sign (f.a-g.a) (g.b-f.b) (f.c-g.c) (g.d-f.d) R (by
    intro x hx
    have v := e (-x) (by rw [abs_neg];exact hx.trans_le (le_abs_self _))
    unfold val at v
    linarith only [v])
  linarith only [plus, minus]

theorem quadratic_sign (p q : Cubic ℝ) (e : p.d = q.d)
    {x y z : ℝ} (a : x < y) (b : y < z)
    (i : val q x < val p x) (j : val p y < val q y) (k : val q z < val p z) :
    q.c < p.c := by
  have h : 0 < (p.c-q.c)*(y-x)*(z-x)*(z-y) := by
    have t := add_pos (add_pos (mul_pos (sub_pos.mpr b) (sub_pos.mpr i))
      (mul_pos (sub_pos.mpr (a.trans b)) (sub_pos.mpr j)))
      (mul_pos (sub_pos.mpr a) (sub_pos.mpr k))
    refine t.trans_eq ?_
    unfold val
    rw [e]
    ring
  by_contra! he
  have t := mul_nonpos_of_nonpos_of_nonneg (sub_nonpos.mpr he) (sub_nonneg.mpr a.le)
  have u := mul_nonpos_of_nonpos_of_nonneg t (sub_nonneg.mpr (a.trans b).le)
  exact h.not_ge (mul_nonpos_of_nonpos_of_nonneg u (sub_nonneg.mpr b.le))

/-- 两条尾部与中间四个严格胜者已经矛盾。中间四点的间距任意。 -/
theorem forbidden (A B C : Cubic ℝ) (R : ℝ)
    (l : ∀ t, R < |t| → val B t < val A t)
    (r : ∀ t, R < |t| → val C t < val A t)
    {w x y z : ℝ} (a : w < x) (b : x < y) (c : y < z)
    (i : val B w < val C w) (j : val C x < val B x)
    (k : val B y < val C y) (u : val C z < val B z) : False := by
  have e := (tails A C R r).symm.trans (tails A B R l)
  exact (quadratic_sign C B e a b i j k).not_ge (quadratic_sign B C e.symm b c j k u).le

end
end EpsNets3D.Transversals.Words
