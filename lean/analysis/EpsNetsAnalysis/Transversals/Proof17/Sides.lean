module

public import EpsNetsAnalysis.Transversals.Proof17.Valuation

@[expose] public section
namespace EpsNets3D.Transversals.Records.Fan
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {V : Type} [AddCommGroup V] [Module ℝ V]
  {W Z : Submodule ℝ V} {U D : Set V} {L : List (V →ₗ[ℝ] ℝ)} {l : V →ₗ[ℝ] ℝ}

theorem Reads.more (r : Reads L Set.univ U) (k : l ∈ L) :
    Reads L Set.univ {x ∈ U | 0 < l x} :=
  fun _ a _ b h m => ⟨r a b h m.1,(h l k).2.mp m.2⟩

theorem Agree.less {x y : V} (c : Agree L x y) (k : l ∈ L) (u : l x < 0) : l y < 0 := by
  obtain ⟨a,b⟩ := c l k
  exact lt_of_le_of_ne (le_of_not_gt fun t => u.not_gt (b.mpr t)) fun t => u.ne (a.mpr t)

theorem Reads.less (r : Reads L Set.univ U) (k : l ∈ L) :
    Reads L Set.univ {x ∈ U | l x < 0} :=
  fun _ a _ b h m => ⟨r a b h m.1,h.less k m.2⟩

def off (W : Submodule ℝ V) : V → ℝ := fun x => flag (x ∈ W ∧ x ≠ 0)

theorem off_val [FiniteDimensional ℝ V] (r : Reads L Set.univ W)
    (z : Reads L Set.univ ({0} : Set V)) :
    cells L (off W) = (-1:ℝ)^Module.finrank ℝ W - 1 := by
  have h : off W = test (W:Set V) - test (↑(⊥ : Submodule ℝ V) : Set V) := by
    funext x
    by_cases w : x = 0
    · simp [w,off,test,flag]
    simp [w,off,test,flag]
  have t : Reads L Set.univ (↑(⊥ : Submodule ℝ V) : Set V) := by simpa using z
  rw [h,map_sub,value L (whole _) r,value L (whole _) t]
  simp [mass,show (W:Set V).Nonempty from ⟨0,W.zero_mem⟩]

def side (x : ℝ) : ℝ := if 0 < x then 1 else if x < 0 then -1 else 0

theorem side_zero : side 0 = 0 := by norm_num [side]
theorem side_pos {x : ℝ} (u : 0 < x) : side x = 1 := ite_eq_left u
theorem side_neg {x : ℝ} (u : x < 0) : side x = -1 := by simp [side,u,u.not_gt]

theorem side_negate (x : ℝ) : side (-x) = -side x := by
  rcases lt_trichotomy 0 x with s|s|s
  · rw [side_neg (neg_neg_of_pos s),side_pos s]
  · simp [← s,side_zero]
  rw [side_pos (neg_pos.mpr s),side_neg s,neg_neg]

theorem side_scale (x y : ℝ) : side (x*y) = side x * side y := by
  rcases lt_trichotomy 0 x with a|a|a <;> rcases lt_trichotomy 0 y with b|b|b
  · rw [side_pos a,side_pos b,side_pos (mul_pos a b),mul_one]
  · simp [← b,side_zero]
  · rw [side_pos a,side_neg b,side_neg (mul_neg_of_pos_of_neg a b),one_mul]
  · simp [← a,side_zero]
  · simp [← a,side_zero]
  · simp [← a,side_zero]
  · rw [side_neg a,side_pos b,side_neg (mul_neg_of_neg_of_pos a b),mul_one]
  · simp [← b,side_zero]
  rw [side_neg a,side_neg b,side_pos (mul_pos_of_neg_of_neg a b)]; ring

theorem side_sq {x : ℝ} (h : x ≠ 0) : side x ^ 2 = 1 := by
  rcases lt_or_gt_of_ne h with u|u
  · rw [side_neg u];norm_num
  rw [side_pos u,one_pow]

theorem side_sum (x y : ℝ) :
    side x * side y * side (x+y) = side x + side y - side (x+y) := by
  rcases lt_trichotomy 0 x with a|a|a <;> rcases lt_trichotomy 0 y with b|b|b
  · rw [side_pos a,side_pos b,side_pos (add_pos a b)];norm_num
  · simp [← b,side_zero]
  · rw [side_pos a,side_neg b];ring
  · simp [← a,side_zero]
  · simp [← a,side_zero]
  · simp [← a,side_zero]
  · rw [side_neg a,side_pos b];ring
  · simp [← b,side_zero]
  rw [side_neg a,side_neg b,side_neg (add_neg a b)];norm_num

theorem reduce_side {a b : ℝ} (ha : a ≠ 0) (hb : b ≠ 0) (x y : ℝ) :
    side x * side y * side (a*x+b*y) =
      side b * side x + side a * side y - (side a * side b) * side (a*x+b*y) := by
  have eq := congrArg (fun t : ℝ => (side a * side b) * t) (side_sum (a*x) (b*y))
  simp only [side_scale] at eq
  linear_combination eq - (side b ^ 2 * side x * side y * side (a*x+b*y) - side x * side b) *
    side_sq ha - (side x * side y * side (a*x+b*y) - side a * side y) * side_sq hb

theorem sign_test (U : Set V) (l : V →ₗ[ℝ] ℝ) :
    (fun x => test U x * side (l x)) =
    test {x ∈ U | 0 < l x} - test {x ∈ U | l x < 0} := by
  funext x
  by_cases h : x ∈ U
  · rcases lt_trichotomy 0 (l x) with a|a|a
    · simp [test,flag,h,a,a.not_gt,side_pos a]
    · simp [test,flag,h,← a,side_zero]
    simp [test,flag,h,a,a.not_gt,side_neg a]
  simp [test,flag,h]

theorem balanced [FiniteDimensional ℝ V] (k : l ∈ L) (p : Patch W U)
    (r : Reads L Set.univ U) (a : ∃ x ∈ U, 0 < l x) (b : ∃ x ∈ U, l x < 0) :
    cells L (fun x => test U x * side (l x)) = 0 := by
  rw [sign_test,map_sub,value L (p.more l) (r.more k),value L (p.less l) (r.less k)]
  exact sub_eq_zero.mpr ((ite_eq_left a).trans (ite_eq_left b).symm)

theorem balanced_two [FiniteDimensional ℝ V] (r : Reads L Set.univ W)
    {j : V →ₗ[ℝ] ℝ} (f : l ∈ L) (g : j ∈ L)
    (p : ∀ u v : ℝ, ∃ x ∈ W, l x = u ∧ j x = v) :
    cells L (fun x => test (W : Set V) x * (side (l x) * side (j x))) = 0 := by
  let U := {x ∈ (W:Set V) | 0 < l x}
  let D := {x ∈ (W:Set V) | l x < 0}
  have t : (fun x => test (W : Set V) x * (side (l x) * side (j x))) =
      (fun x => test U x * side (j x)) - (fun x => test D x * side (j x)) := by
    funext x
    simp only [Pi.sub_apply,← mul_assoc,← sub_mul]
    exact congrArg (· * side (j x)) (congrFun (sign_test (W:Set V) l) x)
  obtain ⟨a,wa,ha,ya⟩ := p 1 1
  obtain ⟨b,wb,hb,yb⟩ := p 1 (-1)
  obtain ⟨c,wc,hc,yc⟩ := p (-1) 1
  obtain ⟨d,wd,hd,yd⟩ := p (-1) (-1)
  rw [t,map_sub]
  unfold U D
  rw [balanced g ((whole W).more l) (r.more f)
    ⟨a,⟨wa,by rw [ha];norm_num⟩,by rw [ya];norm_num⟩
    ⟨b,⟨wb,by rw [hb];norm_num⟩,by rw [yb];norm_num⟩,
    balanced g ((whole W).less l) (r.less f)
    ⟨c,⟨wc,by rw [hc];norm_num⟩,by rw [yc];norm_num⟩
    ⟨d,⟨wd,by rw [hd];norm_num⟩,by rw [yd];norm_num⟩,sub_zero]

end
end EpsNets3D.Transversals.Records.Fan
