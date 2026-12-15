module

public import EpsNetsAnalysis.Transversals.Remaining.VertexTests

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

variable {n k h : ℕ} {g : Input n k}

theorem sign_norm (x : Word h) : sq (sign x) = 8*(h:ℤ) := by
  simp [sq,sign_square]

theorem demand_pos (g : Input n k) (r : Copies k h) (t : Check n k) (j : Fin (k+1)) :
    0 < sq (demand g r t j) := by
  simp only [demand,times_sq,join_sq,sq_nil,zero_add,sign_norm]
  have s := g.mult_pos
  have u : 3 ≤ g.multiplier := limit_ge _
  have c : 0 < (h:ℤ) := by exact_mod_cast r.pos
  have b := sq_nonneg (g.coeff t)
  have a : 0 < g.multiplier := by omega
  positivity

theorem copy_gap (r : Copies k h) (i j : Fin (k+1)) (n : i ≠ j) :
    2*innerZ (sign (r.w i)) (sign (r.w j)) + 4 ≤ sq (sign (r.w i)) := by
  rw [sign_norm,innerZ,sign_sum]
  have l := r.code i j n
  omega

theorem pair_gap (g : Input n k) (r : Copies k h) (t u : Check n k)
    {i j : Fin (k+1)} (n : i ≠ j) :
    gain (demand g r t i) (demand g r u j) < 0 := by
  let X := join (0 : Vec Unit) (join (g.coeff t) (times g.multiplier (sign (r.w i))))
  let Y := join (0 : Vec Unit) (join (g.coeff u) (times g.multiplier (sign (r.w j))))
  have a : 2*innerZ X Y < sq X := by
    have p : 3 ≤ g.multiplier := limit_ge _
    have q : sq (g.coeff t) < g.multiplier := limit_above _ _
    have s : sq (g.coeff u) < g.multiplier := limit_above _ _
    have g' := mul_le_mul_of_nonneg_left (copy_gap r i j n)
      (_root_.sq_nonneg g.multiplier)
    simp only [X,Y,join_inner,zero_inner,zero_add,times_inner,join_sq,sq_nil,times_sq]
    nlinarith only [g',_root_.sq_nonneg (g.multiplier-1),p,q,s,twice_bound (g.coeff t) (g.coeff u),sq_nonneg (g.coeff t)]
  change gain (times g.mult X) (times g.mult Y) < 0
  rw [gain,times_inner,times_sq]
  linarith only [mul_lt_mul_of_pos_left a (sq_pos_of_pos g.mult_pos)]

end
end EpsNets3D.Transversals.Parametric
