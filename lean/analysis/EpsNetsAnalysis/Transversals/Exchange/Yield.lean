module

public import EpsNetsAnalysis.Transversals.Exchange.Limit
public import EpsNetsAnalysis.Transversals.Exchange.Retain

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}


theorem key_height (g : Scale H t) (h : Keys H k) : t ≤ k := by
  have u : exp t ≤ H := by linarith only [g.margin,exp_pos t]
  exact ((le_log_iff_exp_le (Nat.cast_pos.mpr g.nz)).mpr u).trans h.2.2.2

theorem small_excess (g : Scale H t) (h : Keys H k) (a : 0 ≤ p)
    (b : 32768*k*H*p ≤ t*u) : 4*tax H k t*p + 64*H*p ≤ u/8 := by
  have e := key_height g h
  have r : 4*tax H k t*p ≤ u/16 := by
    have l := g.pos
    unfold tax
    field_simp
    linarith only [b]
  have l : 64*H*p ≤ u/16 := by
    apply le_of_mul_le_mul_left _ g.pos
    linarith only [b,mul_le_mul_of_nonneg_right e (mul_nonneg (Nat.cast_nonneg (α:=ℝ) H) a),
      mul_nonneg (Nat.cast_nonneg (α:=ℝ) k) (mul_nonneg (Nat.cast_nonneg (α:=ℝ) H) a)]
  linarith only [r,l]

theorem received (g : Scale H t) (h : Keys H k) (a : 0 < d) (b : 0 < u)
    {z y : ℝ} (r : 0 ≤ p) (w : 32768*k*H*p ≤ t*u)
    (j : z ≤ d*u/16) (l : y ≤ excess H k d t u p)
    (e : (k:ℝ)*d*u ≤ k*(z+y)+64*H*((k:ℝ)*d*p+v)) :
    (k:ℝ)*d*u < 128*H*v := by
  unfold excess at l
  have x := small_excess g h r w
  have m : 0 < (k:ℝ) := by exact_mod_cast h.1
  have f : 0 < (d:ℝ) := by positivity
  linarith only [e,mul_le_mul_of_nonneg_left (add_le_add j l) m.le,
    mul_le_mul_of_nonneg_left x (mul_pos m f).le,mul_pos (mul_pos m f) b]

theorem score_yield {A : Type} [Fintype A] (G : Chip A) (c : A → Mark)
    (r : ℝ) (a : 0 ≤ r) (b : ∀ i,(G.best c i:ℝ) ≤ r) :
    G.earned c (fun _ => 0) ≤ r*count (active c) := by
  rw [count,mul_sum]
  apply sum_le_sum
  intro i _
  obtain ⟨x,e,u⟩ := G.route c (fun _ => 0) (G.move i)
  simp only [zero_add] at u
  have j : gain c (G.hit x (G.move i)) ≤ G.best c x := by
    unfold Chip.best
    apply le_trans _ (le_sup (f:=G.score c x) (mem_univ (G.move i)))
    simp only [Chip.score,e,↓reduceIte,le_refl]
  have l : (G.flow c (fun _ => 0) (G.move i):ℝ) ≤ r :=
    (Nat.cast_le.mpr (u.trans j)).trans (b x)
  cases h : c i <;> simp [h,Chip.plus,obs,active,l,a]

end
end EpsNets3D.Transversals.Exchange
