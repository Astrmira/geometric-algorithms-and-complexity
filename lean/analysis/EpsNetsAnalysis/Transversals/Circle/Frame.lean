module

public import EpsNetsAnalysis.Transversals.Circle.Ruler

@[expose] public section

namespace EpsNets3D.Transversals.Circle
noncomputable section
open scoped Classical
open Finset


open Nav
variable {I : Type} {a b c u v w : ℝ} {p : I → ℝ} {S : Finset I} {i j k : I}

open Real

theorem unit_period (a : ℝ) : unit (a+6) = unit a := by
  rw [unit,show π/3*(a+6) = π/3*a+2*π by ring,cos_add_two_pi,sin_add_two_pi]
  rfl

theorem along (a b : ℝ) : unit (a+arc a b) = unit b := by
  unfold arc
  split
  · rw [add_sub_cancel]
  rw [←add_assoc,add_sub_cancel,unit_period]

theorem chord (a : ℝ) : dist (unit a) (unit (a+1)) = 1 := by
  have h : dist (unit a) (unit (a+1))^2 = 1 := by
    rw [dist_eq_norm,norm_sub_sq_real,unit_norm,unit_norm,unit_inner,
      show arc a (a+1)=1 by rw [arc,ite_eq_left (by linarith)];ring,
      mul_one,cos_pi_div_three]
    norm_num
  nlinarith [dist_nonneg (x:=unit a) (y:=unit (a+1))]

structure Frame (x : I → Space 2) : Prop where
  one : ∀ i, ‖x i‖=1
  far : ∀ i j, i ≠ j → 1 ≤ dist (x i) (x j)

variable {x : I → Space 2}

theorem Frame.cut (f : Frame x) (b : I) :
    ∃ y t, Ruler (I:=I) t ∧ ∀ i, x i = unit (y+t i) := by
  obtain ⟨a,v,e⟩ := unit_chart x f.one
  have t (i j) (r : Near (a i) (a j)) : i=j := by
    by_contra d
    have w := (edge_arc (v i j)).mpr r
    rw [edge_iff,e,e,dist_zero_left,f.one] at w
    exact (f.far i j d).not_gt w
  refine ⟨a b,fun i => arc (a b) (a i),⟨fun i => (v b i).le,?_,?_⟩,
    fun i => ((along _ _).trans (e i)).symm⟩
  · intro i
    by_contra! k
    have w := t b i (Or.inr k)
    rw [w,arc_self] at k
    norm_num at k
  exact fun i j g h => t i j (near_diff (v b i) (v b j) (v i j) g h)

theorem Frame.six [Fintype I] (f : Frame x) : Fintype.card I ≤ 6 := by
  by_cases h : Nonempty I
  · obtain ⟨_,_,v,_⟩ := f.cut h.some
    exact v.six
  have : IsEmpty I := not_nonempty_iff.mp h
  simp

theorem Frame.hex [Fintype I] (f : Frame x) (s : 6 ≤ Fintype.card I) :
    ∃ (y : ℝ) (t : Fin 6 ≃ I), ∀ j, x (t j) = unit (y+j.val) := by
  have h : Nonempty I := Fintype.card_pos_iff.mp (by omega)
  obtain ⟨y,z,v,e⟩ := f.cut h.some
  obtain ⟨t,w⟩ := v.tight s
  exact ⟨y,t,fun j => by rw [e,w]⟩

end
end EpsNets3D.Transversals.Circle
