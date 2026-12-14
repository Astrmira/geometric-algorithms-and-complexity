module

public import EpsNetsAnalysis.Transversals.Vander.Scale

@[expose] public section

namespace EpsNets3D.Transversals.Vander
noncomputable section
open scoped Classical
open Finset

open Real Polynomial
variable {b k n i j : ℕ} {P Q : ℝ[X]} {x y z t u v a d s : ℝ}

theorem ceiling (f : Thick b n) (q : Growth b Q d) (p : Pair b P Q i j x)
    (u : 0 < x) (v : 0 < y) (e : y ≤ d) (w : Q.eval y ≤ P.eval x) :
    y ≤ Rim.mass n (cut P Q i j) (warp n i j x) := by
  apply (log_le_log_iff v (Ladder.positive _)).mp
  rw [scale_log,Int.cast_add,Int.cast_natCast]
  have r := (brackets f.pos P Q i j x).1
  linarith only [r,f.slack,outside q p u v e w]

theorem strict (f : Thick b n) (p : Growth b P a) (q : Growth b Q d)
    (h : Active b P i) (r : Best b P Q i j (log x)) (u : 0 < x) (t : x ≤ a)
    (v : 0 < y) (e : y ≤ d)
    (w : y ≤ Shell.size n (cut P Q i j) (warp n i j x)) :
    Q.eval y < P.eval x := by
  by_contra! s
  have l := log_le_log v w
  rw [Shell.size,scale_log,Int.cast_sub,Int.cast_natCast] at l
  have g := (brackets f.pos P Q i j x).2
  linarith only [g,f.slack,inside p q h r u t v e s,l]

/-- 若阈值已被右端值封顶，内侧充分条件本身也保证纵坐标处于定义域。 -/
theorem safe (f : Thick b n) (p : Growth b P a) (q : Growth b Q d)
    (h : Active b P i) (r : Best b P Q i j (log x)) (u : 0 < x) (t : x ≤ a)
    (v : 0 < y) (e : 0 < d) (l : P.eval x ≤ Q.eval d)
    (w : y ≤ Shell.size n (cut P Q i j) (warp n i j x)) :
    y < d ∧ Q.eval y < P.eval x := by
  have z : y < d := lt_of_not_ge fun m =>
    (strict f p q h r u t e le_rfl (m.trans w)).not_ge l
  exact ⟨z,strict f p q h r u t v z.le w⟩

end
end EpsNets3D.Transversals.Vander
