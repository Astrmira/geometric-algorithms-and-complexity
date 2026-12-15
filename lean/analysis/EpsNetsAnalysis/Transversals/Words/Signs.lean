module

public import EpsNetsAnalysis.Transversals.Words.Base

@[expose] public section

namespace EpsNets3D.Transversals.Words
noncomputable section
open Finset

theorem dot_pos {p : Cubic ℤ} (h : good p)
    {a b c d : ℝ} (ha : 0 < a) (hb : 0 < b) (hc : 0 < c) (hd : 0 < d) :
    0 < p.a*a + p.b*b + p.c*c + p.d*d := by
  obtain ⟨i,j,k,l,v⟩ := h
  have z : 0 < (p.a:ℝ) + p.b + p.c + p.d := by exact_mod_cast v
  have I : 0 ≤ (p.a:ℝ) := by exact_mod_cast i
  have J : 0 ≤ (p.b:ℝ) := by exact_mod_cast j
  have K : 0 ≤ (p.c:ℝ) := by exact_mod_cast k
  have L : 0 ≤ (p.d:ℝ) := by exact_mod_cast l
  rcases I.eq_or_lt with r|r; swap; · positivity
  rcases J.eq_or_lt with s|s; swap; · positivity
  rcases K.eq_or_lt with t|t; swap; · positivity
  have e : 0 < (p.d:ℝ) := by linarith only [r,s,t,z]
  positivity

theorem ray {p : Cubic ℤ} (h : good p) {x : ℝ} (hx : 0 < x) :
    0 < val (real p) x := by
  simpa only [val, real, mul_one] using
    dot_pos h zero_lt_one hx (pow_pos hx 2) (pow_pos hx 3)

theorem left_ray {p : Cubic ℤ}
    (h : good p ∨ (0 ≤ p.a ∧ 0 < p.d ∧ p.c^2 < 4*p.b*p.d))
    {x : ℝ} (hx : 0 < x) : 0 < val (real p) x := by
  rcases h with g|⟨a,d,b⟩
  · exact ray g hx
  have A : 0 ≤ (p.a:ℝ) := by exact_mod_cast a
  have D : 0 < (p.d:ℝ) := by exact_mod_cast d
  have B : (p.c:ℝ)^2 < 4*p.b*p.d := by exact_mod_cast b
  have q : 0 < (p.b:ℝ) + p.c*x + p.d*x^2 := by
    apply pos_of_mul_pos_right _ (show 0 ≤ 4 * (p.d:ℝ) by positivity)
    linarith only [B,sq_nonneg ((p.c:ℝ) + 2*p.d*x)]
  simp only [val,real]
  linarith only [A,mul_pos hx q]

/-- 开区间端点可以有平局。正系数给出每个内部横坐标的严格不等式。 -/
theorem positive {n i : ℕ} (p : Cubic ℤ) (v : certified n i p)
    (gt : 1 < n) {x : ℝ} (hx : window n i x) :
    0 < val (real p) x := by
  by_cases h : i = 0
  · subst i
    have e : x < 1 := by
      simpa using hx.2.resolve_left (show ¬ 0+1 = n by omega)
    have z := left_ray (p := control n 0 p) (v.imp_right fun t => t.2) (sub_pos.mpr e)
    refine z.trans_eq ?_
    simp [control,real,slope,val]
    ring
  have v := v.resolve_right (fun u => h u.1)
  have a := hx.1.resolve_left h
  by_cases j : i+1 = n
  · have z := ray v (sub_pos.mpr a)
    refine z.trans_eq ?_
    simp [control,real,slope,val,h,j]
    ring
  have b := hx.2.resolve_left j
  have e := sub_pos.mpr a
  have f := sub_pos.mpr b
  have r := dot_pos v (pow_pos f 3) (mul_pos e (pow_pos f 2))
    (mul_pos (pow_pos e 2) f) (pow_pos e 3)
  refine r.trans_eq ?_
  simp [control,real,slope,val,h,j]
  ring

theorem compare {n i : ℕ} (p q : Cubic ℤ) (v : certified n i (diff p q))
    (gt : 1 < n) {x : ℝ} (hx : window n i x) :
    val (real q) x < val (real p) x := by
  apply sub_pos.mp
  refine (positive _ v gt hx).trans_eq ?_
  simp [val,real,diff]
  ring

end
end EpsNets3D.Transversals.Words
