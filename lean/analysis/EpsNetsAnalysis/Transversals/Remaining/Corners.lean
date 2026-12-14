module

public import EpsNetsAnalysis.Transversals.Remaining.Ray

@[expose] public section
namespace EpsNets3D.Transversals.GreedyCap
noncomputable section

-- 用两个非负系数刻画线段，便于反复用于三个坐标及其直积。
def Stable (P : V → Prop) :=
  ∀ (x y : V) (a b : ℝ), 0 ≤ a → 0 ≤ b → a+b = 1 →
    P x → P y → P (a • x + b • y)

def Span (corners : List V) (p : V) :=
  ∀ P : V → Prop, Stable P → (∀ z ∈ corners, P z) → P p

theorem convex_len {a b : ℝ} (ha : 0 ≤ a) (hb : 0 ≤ b) (x y : V) :
    ‖a • x + b • y‖ ≤ a*‖x‖+b*‖y‖ := by
  simpa only [norm_smul,Real.norm_eq_abs,abs_of_nonneg ha,abs_of_nonneg hb] using
    (norm_add_le (a • x) (b • y))

theorem convex_sq {a b : ℝ} (ha : 0 ≤ a) (hb : 0 ≤ b) (one : a+b = 1) (x y : V) :
    ‖a • x + b • y‖^2 ≤ a*‖x‖^2+b*‖y‖^2 := by
  apply (pow_le_pow_left₀ (norm_nonneg _) (convex_len ha hb x y) 2).trans
  calc
    _ ≤ (a+b)*(a*‖x‖^2+b*‖y‖^2) := by
      linarith only [mul_nonneg (mul_nonneg ha hb) (sq_nonneg (‖x‖-‖y‖))]
    _ = _ := by rw [one,one_mul]

private theorem strict {p q r s a b : ℝ} (ha : 0 ≤ a) (hb : 0 ≤ b) (one : a+b = 1)
    (x : p < q) (y : r < s) : a*p+b*r < a*q+b*s := by
  rcases ha.eq_or_lt with e|e
  · subst a
    simp only [zero_add] at one
    simpa [one] using y
  · exact add_lt_add_of_lt_of_le (mul_lt_mul_of_pos_left x e) (mul_le_mul_of_nonneg_left y.le hb)

theorem norm_limit (r : ℝ) : Stable (fun x => ‖x‖ ≤ r) := by
  intro x y a b ha hb e px py
  exact (convex_len ha hb x y).trans (by
    linarith only [mul_le_mul_of_nonneg_left px ha,mul_le_mul_of_nonneg_left py hb,
      congrArg (fun z => z*r) e])

theorem angle_stable (v : V) :
    Stable (fun u => ‖u‖*‖v‖ < 2*inner ℝ u v) := by
  intro x y a b ha hb e px py
  rw [inner_add_left,real_inner_smul_left,real_inner_smul_left]
  linarith only [strict ha hb e px py,mul_le_mul_of_nonneg_right
    (convex_len ha hb x y) (norm_nonneg v)]

theorem forward_stable (v : V) (L H : ℝ) (hh : 0 ≤ H) :
    Stable (fun u => ‖u‖^2*H < 2*inner ℝ u v*L) := by
  intro x y a b ha hb e px py
  rw [inner_add_left,real_inner_smul_left,real_inner_smul_left]
  linarith only [strict ha hb e px py,mul_le_mul_of_nonneg_right
    (convex_sq ha hb e x y) hh]

theorem backward_stable (u : V) (L H : ℝ) :
    Stable (fun v => ‖u‖^2*H < 2*inner ℝ u v*L) := by
  intro x y a b ha hb e px py
  rw [inner_add_right,real_inner_smul_right,real_inner_smul_right]
  have c : (a+b)*(‖u‖^2*H) = ‖u‖^2*H := by rw [e,one_mul]
  linarith only [strict ha hb e px py,c]

variable {A B : List V} {u v : V} {r t : ℝ}

theorem reject_angle (a : Span A u) (b : Span B v) (p : Together u v r t)
    (h : ∀ x ∈ A, ∀ y ∈ B, ‖x‖*‖y‖ < 2*inner ℝ x y) : False := by
  apply (not_lt_of_ge p.1)
  apply a _ (angle_stable v)
  intro x mx
  rw [mul_comm ‖x‖,real_inner_comm]
  apply b _ (angle_stable x)
  intro y my
  rw [mul_comm ‖y‖,real_inner_comm]
  exact h x mx y my

theorem reject_weight (a : Span A u) (b : Span B v) {L H : ℝ}
    (p : 2*inner ℝ u v*r ≤ ‖u‖^2*t)
    (l : 0 ≤ L) (lr : L ≤ r) (th : t ≤ H) (ht : 0 < t)
    (h : ∀ x ∈ A, ∀ y ∈ B, ‖x‖^2*H < 2*inner ℝ x y*L) : False := by
  have pos := ht.le.trans th
  have e : ‖u‖^2*H < 2*inner ℝ u v*L := by
    apply a _ (forward_stable v L H pos)
    intro x mx
    exact b _ (backward_stable x L H) (h x mx)
  have d : 0 ≤ 2*inner ℝ u v := by
    by_contra! bad
    exact (mul_nonpos_of_nonpos_of_nonneg bad.le l).not_gt
      ((mul_nonneg (sq_nonneg _) pos).trans_lt e)
  exact e.not_ge ((mul_le_mul_of_nonneg_left lr d).trans
    (p.trans (mul_le_mul_of_nonneg_left th (sq_nonneg _))))

end
end EpsNets3D.Transversals.GreedyCap
