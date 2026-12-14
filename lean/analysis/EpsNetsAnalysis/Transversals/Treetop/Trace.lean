module

public import EpsNetsAnalysis.Transversals.Treetop.Unit

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open Gauge

variable {H G : Gauge} {a b c d : ℕ} {u v w x y z p q : ℝ}

namespace Bend


structure Trace (H : Gauge) (u v x y : ℝ) : Prop where
  left : Digit H u
  right : Digit H v
  sep : H.Low (v-u) 40
  fst : H.Ap x (A u v) 300
  snd : H.Ap y (C u v) 300

variable {s t r : ℝ}

theorem Trace.approx (h : Trace H u v x y) (hd : 4000 ≤ H.depth) :
    |x-2| ≤ H.lo 11 ∧ |y-1| ≤ H.lo 11 :=
  ⟨h.fst.to_const (by omega) (a_near h.left h.right),
    h.snd.to_const (by omega) (c_near h.left h.right)⟩

theorem Trace.det_near (h : Trace H u v x y) (g : Trace H v u z w) :
    H.Ap (wedge x y z w) (wedge (A u v) (C u v) (A v u) (C v u)) 602 :=
  (h.fst.mul g.snd).sub (g.fst.mul h.snd)

theorem Trace.det_low (h : Trace H u v x y) (g : Trace H v u z w) (hd : 4000 ≤ H.depth) :
    H.Low (wedge x y z w) 42 :=
  (h.det_near g).stay (wedge_low h.left h.right h.sep) (by omega)

theorem Trace.solve_near (h : Trace H u v x y) (g : Trace H v u z w) (hd : 4000 ≤ H.depth) :
    H.Ap (solP x y z w) (P u v) 1000 ∧ H.Ap (solQ x y z w) (Q u v) 1000 := by
  have e := h.det_near g
  have f := wedge_low h.left h.right h.sep
  obtain ⟨i,j⟩ := sol_eq h.left h.right h.sep
  exact ⟨(((g.snd.sub h.snd).div e f (by omega)).more (by decide : _ ≤ 1000)).eq rfl i,
    (((g.fst.sub h.fst).div e f (by omega)).more (by decide : _ ≤ 1000)).eq rfl j⟩

theorem Trace.normal (h : Trace H u v x y) (g : Trace H v u z w) (hd : 4000 ≤ H.depth) :
    |solP x y z w-1| ≤ H.lo 11 ∧ |solQ x y z w-1| ≤ H.lo 11 := by
  obtain ⟨l,b⟩ := h.solve_near g hd
  exact ⟨l.to_const (by omega) (p_near h.left h.right),
    b.to_const (by omega) (q_near h.left h.right)⟩

/-- 同一层第三个分支的严格损失。 -/
theorem Trace.third (h : Trace H u v x y) (g : Trace H v u z w) (hd : 4000 ≤ H.depth)
    (l : Trace H u r s t) (m : H.Low (r-v) 40) :
    H.lo 84 ≤ 1-solP x y z w*s+solQ x y z w*t := by
  obtain ⟨a,b⟩ := h.solve_near g hd
  have e := (H.unit.ap.sub (a.mul l.fst)).add (b.mul l.snd)
  exact e.pos (third_low h.left h.right m) (by omega)

theorem pulled (h : |p-1| ≤ H.lo 11) (t : |x-2| ≤ H.lo 11) :
    |p*x-2| ≤ H.lo 10 := by
  have a : p*x-2 = p*(x-2)+2*(p-1) := by ring
  have b := sub_bound (a:=10) h
  rw [a]
  refine (abs_add_le _ _).trans ?_
  rw [abs_mul,abs_mul,abs_of_nonneg (by linarith only [b.1] : 0 ≤ p),abs_of_pos (by norm_num : (0:ℝ)<2)]
  linarith only [mul_le_mul b.2 t (abs_nonneg _) (by norm_num),h,H.l_add 10]

theorem pulled' (h : |q-1| ≤ H.lo 11) (t : |y-1| ≤ H.lo 11) :
    |q*y-1| ≤ H.lo 10 := by
  have a : q*y-1 = q*(y-1)+(q-1) := by ring
  have b := sub_bound (a:=10) h
  rw [a]
  refine (abs_add_le _ _).trans ?_
  rw [abs_mul,abs_of_nonneg (by linarith only [b.1] : 0 ≤ q)]
  linarith only [mul_le_mul b.2 t (abs_nonneg _) (by norm_num),h,H.l_add 10,H.lp 11]

/-- 不同层时，即使比例本身很大，误差也只消耗二次间隔的一部分。 -/
theorem Trace.away (h : Trace H u v x y) (hd : 4000 ≤ H.depth)
    (a : |p-1| ≤ H.lo 11) (b : |q-1| ≤ H.lo 11)
    (e : 0 ≤ r) (s : 1+r ≤ |1-r| * H.r) :
    H.lo 3 ≤ 1-p*r*x+q*r^2*y := by
  obtain ⟨l,f⟩ := h.approx hd
  have m := (abs_le.mp (pulled a l)).2
  have n := (abs_le.mp (pulled' b f)).1
  have c := mul_le_mul_of_nonneg_left s (H.lp 1).le
  rw [← mul_assoc, mul_right_comm,show H.lo 1 * H.r = 1 by simpa using H.spread 0,one_mul] at c
  have d := pow_le_pow_left₀ (mul_nonneg (H.lp 1).le (by linarith)) c 2
  rw [sq_abs,mul_pow,pow_two (H.lo 1),← H.la] at d
  have t := H.lm (by decide : 3 ≤ 10)
  have w : H.lo 3 ≤ H.lo 2 := H.lm (by decide)
  have z := mul_le_mul_of_nonneg_left (show 1+r+r^2 ≤ (1+r)^2 by nlinarith) (H.lp 3).le
  have g := mul_le_mul_of_nonneg_right w (sq_nonneg (1+r))
  linarith only [d,z,g,mul_le_mul_of_nonneg_right (m.trans t) e,
    mul_le_mul_of_nonneg_right ((neg_le_neg t).trans n) (sq_nonneg r)]

end Bend

end
end EpsNets3D.Transversals.Treetop
