module

public import EpsNetsAnalysis.Transversals.Proof17.AssignmentBound

@[expose] public section
namespace EpsNets3D.Transversals.Records.Assign
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Cluster
variable {e a : Arc} {i j : Label} {b : Bool} {s : ℕ} {L : List Arc}

def original : Choice := fun _ => false

def baseCenter (e : Arc) : Center :=
  let D := data (key e)
  (-(D.b:ℝ)/(2*D.a),-(D.c:ℝ)/(2*D.a))

theorem sign_center (e : Arc) : OnSide (baseCenter e) (!side (key e)) := by
  have h : (0:ℝ) < (data (key e)).a := by exact_mod_cast (circles _).1
  have k : (data (key e)).b ≠ 0 := (circles _).2
  by_cases t : 0 < (data (key e)).b
  swap
  all_goals simp [OnSide,baseCenter,side,t]
  · have n : ((data (key e)).b:ℝ) < 0 := by exact_mod_cast (show (data (key e)).b < 0 by omega)
    exact div_pos (neg_pos.mpr n) (by positivity)
  have n : (0:ℝ) < (data (key e)).b := by exact_mod_cast (show 0 < (data (key e)).b by omega)
  exact div_neg_of_neg_of_pos (neg_neg_of_pos n) (by positivity)

theorem initial_contact (e : Arc) : contact (key e) (tip e false) := ⟨regular e,rfl⟩

theorem base_label : has (bucket e false) i ↔ full (key e) i := by
  rw [labels]
  have r := initial_contact e
  constructor
  · rintro ⟨h,k⟩
    exact h.resolve_right fun z => k (z.2.symm.trans r.2)
  exact fun h => ⟨.inl h,fun k => disjoint r (k ▸ h)⟩

theorem base_compare (e : Arc) (i : Label) :
    distance2 i (baseCenter e) - distance2 (tip e false) (baseCenter e) =
      (score (key e) i:ℝ)/(data (key e)).a := by
  have g := chart (key e) (tip e false)
  rw [ite_eq_left (initial_contact e)] at g
  have z : (score (key e) (tip e false):ℝ) = 0 := by exact_mod_cast g.2.1
  have a : (0:ℝ) < (data (key e)).a := by exact_mod_cast (circles _).1
  rw [←linear,←sub_zero (score (key e) i:ℝ),←z]
  simp only [value,raw,score,baseCenter]
  push_cast
  field_simp;ring

theorem base_realized : Realized original baseCenter := by
  intro e j h
  change j ≠ tip e false at h
  have c : ¬contact (key e) j :=
    fun k => h (k.2.symm.trans (initial_contact e).2)
  have a : (0:ℝ) < (data (key e)).a := by exact_mod_cast (circles _).1
  have v := chart (key e) j
  simp only [c,↓reduceIte] at v
  simp only [original,base_label]
  split_ifs at v ⊢
  · rw [←sub_neg,base_compare];exact div_neg_of_neg_of_pos (by exact_mod_cast v) a
  rw [←sub_pos,base_compare];exact div_pos (by exact_mod_cast v) a

end
end EpsNets3D.Transversals.Records.Assign
