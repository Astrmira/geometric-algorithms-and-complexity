module

public import EpsNetsAnalysis.Transversals.Lattice.Physical
public import EpsNetsAnalysis.Transversals.Lattice.Locality

@[expose] public section

namespace EpsNets3D.Transversals.Lattice
noncomputable section
open scoped Classical
open Finset Real

open NetGraph Physical Locality
variable {I : Type} [Fintype I]

namespace Physical

/-- 候选列含一个已验证的覆盖组。 -/
def Supplies (P : I → Site) (R : Finset (Finset (I × I))) (U : Finset (I × I)) : Prop :=
  (∃ j ∈ U, j ∈ edges (forced (distP P))) ∨ ∃ r ∈ R, r ⊆ U

variable {P : I → Site} {R : Finset (Finset (I × I))} {s : I}

theorem Supplies.mono {U W : Finset (I × I)} (h : Supplies P R U) (m : U ⊆ W) :
    Supplies P R W := by
  rcases h with ⟨j,g,k⟩ | ⟨r,g,k⟩
  · exact Or.inl ⟨j,m g,k⟩
  · exact Or.inr ⟨r,g,k.trans m⟩

/-- 竖边以横坐标固定，横边以纵坐标固定。 -/
def atSide (p q : Site) (vertical : Bool) (d t : ℝ) :=
  if vertical then step p q d t else step p q t d

theorem interpolate {p q : Site} {vertical : Bool} {d a b t : ℝ}
    (lo : atSide p q vertical d a) (hi : atSide p q vertical d b)
    (l : a ≤ t) (u : t ≤ b) : atSide p q vertical d t := by
  cases vertical <;> simp only [atSide, Bool.false_eq_true, ite_false, ite_true, step] at *
  · rcases le_total 0 ((q.1:ℝ) - p.1) with h|h
    · linarith [mul_le_mul_of_nonneg_left l h]
    · linarith [mul_le_mul_of_nonpos_left u h]
  · rcases le_total 0 ((q.2:ℝ) - p.2) with h|h
    · linarith [mul_le_mul_of_nonneg_left l h]
    · linarith [mul_le_mul_of_nonpos_left u h]

/-- 区间证书只检验有限个闭段的两个端点。开区间只在一点相接时不能通过。 -/
inductive Fence (P : I → Site) (R : Finset (Finset (I × I))) (s : I)
    (vertical : Bool) (d : ℝ) : ℝ → ℝ → Prop
  | span {a b : ℝ} (U : Finset I) (h : Supplies P R (U.image (key s)))
      (ends : ∀ i ∈ U, atSide (P s) (P i) vertical d a ∧ atSide (P s) (P i) vertical d b) :
      Fence P R s vertical d a b
  | join {a b c : ℝ} (l : Fence P R s vertical d a b) (r : Fence P R s vertical d b c) :
      Fence P R s vertical d a c

theorem Fence.sound {vertical : Bool} {d a b t : ℝ}
    (f : Fence P R s vertical d a b) (l : a ≤ t) (r : t ≤ b) :
    ∃ U : Finset I, Supplies P R (U.image (key s)) ∧
      ∀ i ∈ U, atSide (P s) (P i) vertical d t := by
  induction f with
  | span U h e => exact ⟨U,h,fun i m => interpolate (e i m).1 (e i m).2 l r⟩
  | @join a b c _ _ il ir =>
    rcases le_total t b with h|h
    · exact il l h
    · exact ir h r

def FourSides (P : I → Site) (R : Finset (Finset (I × I))) (s : I) :=
  ∀ v : Bool, Fence P R s v (-900) (-900) 900 ∧ Fence P R s v 900 (-900) 900

theorem FourSides.ray (f : FourSides P R s) {x y : ℝ} (e : max |x| |y| = 900) :
    ∃ U : Finset I, Supplies P R (U.image (key s)) ∧
      ∀ i ∈ U, step (P s) (P i) x y := by
  have ⟨lx,ux⟩ := abs_le.mp (le_max_left |x| |y| |>.trans_eq e)
  have ⟨ly,uy⟩ := abs_le.mp (le_max_right |x| |y| |>.trans_eq e)
  rcases le_total |x| |y| with g|g
  · rw [max_eq_right g] at e
    rcases (abs_eq (by norm_num : (0:ℝ) ≤ 900)).mp e with rfl|rfl
    · exact (f false).2.sound lx ux
    · exact (f false).1.sound lx ux
  · rw [max_eq_left g] at e
    rcases (abs_eq (by norm_num : (0:ℝ) ≤ 900)).mp e with rfl|rfl
    · exact (f true).2.sound ly uy
    · exact (f true).1.sound ly uy

theorem FourSides.far (f : FourSides P R s) {t : I} (h : ¬within (P s) (P t) 900) :
    Supplies P R (row (distP P) s t) := by
  obtain ⟨x,y,k,e,hk,hx,hy⟩ := direction h
  obtain ⟨U,m,g⟩ := f.ray e
  apply m.mono
  intro j hj
  obtain ⟨u,hu,rfl⟩ := mem_image.mp hj
  have q := scale (g u hu) hk
  rw [hx,hy] at q
  exact mem_image.mpr ⟨u,mem_filter.mpr ⟨mem_univ _,(closer _ _ _).mp (strict q)⟩, rfl⟩

end Physical

end
end EpsNets3D.Transversals.Lattice
