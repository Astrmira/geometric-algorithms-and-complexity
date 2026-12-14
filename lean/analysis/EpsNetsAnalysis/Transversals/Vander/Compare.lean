module

public import EpsNetsAnalysis.Transversals.Vander.Line

@[expose] public section

namespace EpsNets3D.Transversals.Vander
noncomputable section
open scoped Classical
open Finset

open Real Polynomial
variable {b k n i j : ℕ} {P Q : ℝ[X]} {x y z t u v a d s : ℝ}

structure Pair (b : ℕ) (P Q : ℝ[X]) (i j : ℕ) (x : ℝ) : Prop where
  first : Active b P i
  second : Active b Q j
  top : P.eval x ≤ bound b*term P i x
  best : Best b P Q i j (log x)

theorem pair (p : Growth b P a) (q : Growth b Q d) (u : 0 < x) (v : x ≤ a)
    (e : 0 < d) : ∃ i j,Pair b P Q i j x := by
  obtain ⟨i,h,k⟩ := p.leading u v
  let Z := (range (b+1)).filter (Active b Q)
  have z : Z.Nonempty := by
    obtain ⟨j,c,_⟩ := q.leading e le_rfl
    exact ⟨j,mem_filter.mpr ⟨mem_range.mpr (Nat.lt_succ_of_le c.2.1),c⟩⟩
  obtain ⟨j,r,t⟩ := exists_min_image Z (fun j => line P Q i j (log x)) z
  refine ⟨i,j,h,(mem_filter.mp r).2,k,fun l m => ?_⟩
  have w : l ∈ Z := mem_filter.mpr ⟨mem_range.mpr (Nat.lt_succ_of_le m.2.1),m⟩
  exact (weight_mono Q l (t l w)).trans_eq (m.on_line ..)

theorem compare (p : Active b P i) (q : Active b Q j) (u : 0 < x) (v : 0 < y)
    (s : term Q j y ≤ bound b*(bound b*term P i x)) :
    weight Q j (log y) ≤ 2*log (bound b)+weight P i (log x) := by
  have t := log_le_log (q.has v) s
  rw [log_mul (pos b).ne' (mul_pos (pos b) (p.has u)).ne',
    log_mul (pos b).ne' (p.has u).ne',p.log_term u,q.log_term v] at t
  linarith only [t]

theorem outside (q : Growth b Q d) (p : Pair b P Q i j x) (u : 0 < x)
    (v : 0 < y) (e : y ≤ d) (w : Q.eval y ≤ P.eval x) :
    log y ≤ 2*log (bound b)+line P Q i j (log x) := by
  apply p.second.close
  rw [p.second.on_line]
  exact compare p.first p.second u v ((q.control v.le e p.second.2.1).trans
    (mul_le_mul_of_nonneg_left (w.trans p.top) (pos b).le))

theorem inside (p : Growth b P a) (q : Growth b Q d) (h : Active b P i)
    (r : Best b P Q i j (log x)) (u : 0 < x) (t : x ≤ a)
    (v : 0 < y) (e : y ≤ d) (w : P.eval x ≤ Q.eval y) :
    line P Q i j (log x) ≤ 2*log (bound b)+log y := by
  obtain ⟨k,l,m⟩ := q.leading v e
  apply l.close
  exact (r k l).trans (compare l h v u ((p.control u.le t h.2.1).trans
    (mul_le_mul_of_nonneg_left (w.trans m) (pos b).le)))

end
end EpsNets3D.Transversals.Vander
