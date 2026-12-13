module

public import EpsNetsAnalysis.Transversals.RankUpper.Bound
public import EpsNetsAnalysis.Transversals.RankUpper.Power
public import EpsNetsAnalysis.Transversals.RankUpper.Binomial
public import EpsNetsAnalysis.Transversals.RankUpper.Damped

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset


open Polynomial
variable {P Q : Polynomial ℝ} {x y z u M : ℝ}
  {a d j k l h n m t w D K : ℕ}

theorem wave_damped (p : 0 < D) (b : n ≤ D^2*4^t) (l : k ≤ 4^t) :
    Damped n k (wave n D t) := by
  intro j g z s v
  have h : (1:ℝ) ≤ ((k-j:ℕ):ℝ) := by exact_mod_cast show 1 ≤ k-j by omega
  obtain ⟨w,r,m,e⟩ := select_scale t (h.trans s)
  let a := span4 t w
  have f : 0 < a := by unfold a span4;positivity
  have i : 1 ≤ (a:ℝ) := by exact_mod_cast f
  have A : (0:ℝ) < a := by positivity
  let u := z/a
  have u1 : 1 ≤ u := (one_le_div A).mpr m
  have u2 : (a:ℝ)*u=z := mul_div_cancel₀ _ A.ne'
  have u3 : z ≤ 4*(a:ℝ)*u := by nlinarith
  have o : 0 < z := by linarith
  have q : (k:ℝ) ≤ a*(4:ℝ)^w := by
    exact_mod_cast (l.trans_eq (four_mul r).symm)
  have y : (j:ℝ) ≤ k := by exact_mod_cast g.le
  have c : z ≤ 4*(a:ℝ) ∨ (k:ℝ) ≤ a := e.imp_right (fun d => by
    exact_mod_cast (l.trans_eq d.symm))
  have t1 : k-j ≤ 4*a := by
    rcases c with c|c
    · exact_mod_cast s.trans c
    have : k ≤ a := by exact_mod_cast c
    omega
  have x1 := choose_major s t1 u1 (by push_cast;exact u3)
  have y1 := choose_pair u1 i (y.trans q) o.le u3 (c.imp_right (fun d => y.trans d))
  have x2 : (choosePoly (k-j)).eval z ≤ (16*u*4^w)^(4*a) := by
    apply x1.trans
    apply pow_le_pow_left₀ (by positivity)
    nlinarith [one_le_pow₀ (by norm_num : (1:ℝ) ≤ 4) (n:=w)]
  have q1 := scale_product u1 f q (choose_pos s).le x2
    (choose_pos (le_add_of_nonneg_right o.le)).le y1
  apply (mul_le_mul_of_nonneg_right q1 (sq_nonneg _)).trans
  rw [mul_comm]
  exact wave_bound p o (by linarith) r b u2.le u1

end
end EpsNets3D.Transversals.Rank
