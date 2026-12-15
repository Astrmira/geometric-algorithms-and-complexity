module

public import EpsNetsAnalysis.Transversals.Treetop.Gauge

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset


namespace Gauge

variable {G : Gauge} {a b c i j l : ℕ} {x y u v : ℝ}


/-- 同时控制精确表达式、近似表达式和两者之差，乘法只多用一层。 -/
structure Ap (G : Gauge) (x u : ℝ) (a : ℕ) : Prop where
  cur : G.Up x a
  ref : G.Up u a
  err : |x-u| ≤ G.δ * G.hi a

theorem Ap.more (h : G.Ap x u a) (e : a ≤ b) : G.Ap x u b :=
  ⟨h.cur.more e,h.ref.more e,h.err.trans (mul_le_mul_of_nonneg_left (G.hm e) G.dp.le)⟩

theorem Ap.eq (h : G.Ap x u a) {x' u' : ℝ} (s : x=x') (t : u=u') :
    G.Ap x' u' a := s ▸ t ▸ h

theorem Up.ap (h : G.Up x a) : G.Ap x x a :=
  ⟨h,h,by rw [sub_self,abs_zero];exact (mul_pos G.dp (G.hp _)).le⟩

theorem error (h : G.Up u a) (t : |x-u| ≤ G.δ * G.hi a) : G.Ap x u (a+1) := by
  have d := h.more (Nat.le_succ a)
  refine ⟨?_,d,t.trans (mul_le_mul_of_nonneg_left (G.hm (Nat.le_succ a)) G.dp.le)⟩
  have l := t.trans (mul_le_of_le_one_left (G.hp a).le G.d1)
  calc
    |x| ≤ |x-u|+|u| := (abs_sub_abs_le_abs_sub x u |> sub_le_iff_le_add.mp)
    _ ≤ G.hi a + G.hi a := add_le_add l h
    _ ≤ _ := by rw [← two_mul];exact G.half_hi _

theorem small (G : Gauge) {v : ℝ} (h : |v| ≤ G.δ) : G.Ap v 0 0 := by
  exact ⟨by rw [Up,hz]; exact h.trans G.d1,by simp [Up],by simpa using h⟩

theorem Ap.neg (h : G.Ap x u a) : G.Ap (-x) (-u) a := by
  refine ⟨h.cur.neg,h.ref.neg,?_⟩
  rw [neg_sub_neg,abs_sub_comm]; exact h.err

theorem Ap.add (h : G.Ap x u a) (f : G.Ap y v b) :
    G.Ap (x+y) (u+v) (max a b+1) := by
  refine ⟨h.cur.add f.cur,h.ref.add f.ref,?_⟩
  rw [show x+y-(u+v)=x-u+(y-v) by ring]
  refine (abs_add_le _ _).trans ((add_le_add (h.more (le_max_left a b)).err
    (f.more (le_max_right a b)).err).trans ?_)
  rw [← mul_add,← two_mul]
  exact mul_le_mul_of_nonneg_left (G.half_hi _) G.dp.le

theorem Ap.sub (h : G.Ap x u a) (f : G.Ap y v b) :
    G.Ap (x-y) (u-v) (max a b+1) := by
  rw [sub_eq_add_neg,sub_eq_add_neg]
  exact h.add f.neg

theorem Ap.mul (h : G.Ap x u a) (f : G.Ap y v b) :
    G.Ap (x*y) (u*v) (a+b+1) := by
  refine ⟨(h.cur.mul f.cur).more (Nat.le_succ _),(h.ref.mul f.ref).more (Nat.le_succ _),?_⟩
  rw [show x*y-u*v=(x-u)*y+(y-v)*u by ring]
  refine (abs_add_le _ _).trans ?_
  rw [abs_mul,abs_mul]
  have l := mul_le_mul h.err f.cur (abs_nonneg _) (mul_pos G.dp (G.hp _)).le
  have r := mul_le_mul f.err h.ref (abs_nonneg _) (mul_pos G.dp (G.hp _)).le
  refine (add_le_add l r).trans ?_
  rw [mul_assoc,mul_assoc,mul_comm (G.hi b),← mul_add,← two_mul,← G.ha]
  exact mul_le_mul_of_nonneg_left (G.half_hi _) G.dp.le

theorem Ap.sq (h : G.Ap x u a) : G.Ap (x^2) (u^2) (a+a+1) := by
  simp only [pow_two]
  exact h.mul h

theorem Ap.pos (h : G.Ap x u a) (p : G.lo b ≤ u) (z : a+b+1 ≤ G.depth) :
    G.lo (b+1) ≤ x := by
  linarith only [margin z,G.half_lo b,p,(abs_le.mp h.err).1]

theorem Ap.stay (h : G.Ap x u a) (p : G.Low u b) (z : a+b+1 ≤ G.depth) :
    G.Low x (b+1) := by
  have l := abs_sub_abs_le_abs_sub u x
  rw [abs_sub_comm] at l
  unfold Low at *
  linarith only [margin z,G.half_lo b,p,l,h.err]

theorem Ap.inv (h : G.Ap x u a) (p : G.Low u b) (z : a+b+1 ≤ G.depth) :
    G.Ap x⁻¹ u⁻¹ (a+(b+1)+b) := by
  have g := h.stay p z
  refine ⟨g.inv.more (by omega),p.inv.more (by omega),?_⟩
  rw [show x⁻¹-u⁻¹=(u-x)*x⁻¹*u⁻¹ by have := g.nz;have := p.nz;field_simp,
    abs_mul,abs_mul,abs_sub_comm,ha,ha,← mul_assoc,← mul_assoc]
  exact mul_le_mul (mul_le_mul h.err g.inv (abs_nonneg _) (mul_pos G.dp (G.hp _)).le)
    p.inv (abs_nonneg _) (mul_pos (mul_pos G.dp (G.hp _)) (G.hp _)).le

theorem Ap.div (h : G.Ap x u a) (f : G.Ap y v b) (p : G.Low v c)
    (z : b+c+1 ≤ G.depth) :
    G.Ap (x/y) (u/v) (a+(b+(c+1)+c)+1) := by
  rw [div_eq_mul_inv,div_eq_mul_inv]
  exact h.mul (f.inv p z)

theorem unit (G : Gauge) : G.Up 1 0 := by simp [Up]
theorem zero (G : Gauge) : G.Up 0 0 := by simp [Up]
theorem two (G : Gauge) : G.Up 2 1 := by
  rw [Up,ho,abs_of_pos (by norm_num : (0:ℝ) < 2)]
  linarith [G.large]
theorem one_low (G : Gauge) : G.Low 1 0 := by simp [Low]

end Gauge

end
end EpsNets3D.Transversals.Treetop
