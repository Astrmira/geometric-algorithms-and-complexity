module

public import EpsNetsAnalysis.Transversals.Segments.Shell

@[expose] public section

namespace EpsNets3D.Transversals.Polyhedral
noncomputable section
open scoped Classical
open Finset

open Segments
variable {E I J : Type} [AddCommGroup E] [Module ℝ E] [Fintype I] [Fintype J]
  {P : I → Form E} {U : J → Form E} {s : Finset (I ⊕ J)} {x y : E} {i : I}


def left (s : Finset (I ⊕ J)) := univ.filter fun i => Sum.inl i ∈ s
def right (s : Finset (I ⊕ J)) := univ.filter fun j => Sum.inr j ∈ s

omit [Fintype J] in
@[simp] theorem mem_left : i ∈ left s ↔ Sum.inl i ∈ s := by simp [left]

omit [Fintype I] in
@[simp] theorem mem_right {j : J} : j ∈ right s ↔ Sum.inr j ∈ s := by simp [right]

theorem total_card (s : Finset (I ⊕ J)) : (left s).card+(right s).card=s.card := by
  have z : (left s).image Sum.inl ∪ (right s).image Sum.inr=s := by
    ext i
    cases i <;> simp
  have d : Disjoint ((left s).image (Sum.inl : I → I ⊕ J)) ((right s).image Sum.inr) := by
    rw [disjoint_left]
    rintro (i|j) <;> simp
  have h := congrArg Finset.card z
  rwa [card_union_of_disjoint d,card_image_of_injective _ Sum.inl_injective,
    card_image_of_injective _ Sum.inr_injective] at h

omit [Fintype J] in
theorem original (a : Touch (Sum.elim P U) s x) : Touch P (left s) x :=
  ⟨fun i => a.nonneg (.inl i),fun i => (a.hit (.inl i)).trans mem_left.symm⟩

omit [Fintype I] in
theorem added (a : Touch (Sum.elim P U) s x) : Touch U (right s) x :=
  ⟨fun i => a.nonneg (.inr i),fun i => (a.hit (.inr i)).trans mem_right.symm⟩

omit [Fintype I] in
theorem fits_added (a : Fit (Sum.elim P U) s) : Fit U (right s) := by
  intro f
  obtain ⟨y,g⟩ := a (Sum.elim (fun _ => 0) f)
  exact ⟨y,fun i m => g (.inr i) (mem_right.mp m)⟩

theorem wall_original (a : Wall (Sum.elim P U) s x) (h : right s=∅) : Wall P (left s) x := by
  refine ⟨original a.toTouch,a.proper,?_⟩
  intro y g
  apply a.rigid
  rintro (i|j) e
  · exact g i (mem_left.mpr e)
  have w := mem_right.mpr e
  rw [h] at w
  exact False.elim (notMem_empty _ w)

omit [Fintype I] [Fintype J] in
theorem full_union (a : Full P) (U : J → Form E) : Full (Sum.elim P U) :=
  fun x g => a x (fun i => g (.inl i))

omit [Fintype I] [Fintype J] in
theorem wall_union {u : Finset I} (h : Wall P u x) (v : ∀ m,0 < U m x) :
    Wall (Sum.elim P U) (u.image Sum.inl) x := by
  refine ⟨⟨?_,?_⟩,h.proper,fun y t => h.rigid y (fun i e => t _ (mem_image_of_mem _ e))⟩
  · rintro (i|m)
    · exact h.nonneg _
    exact (v m).le
  rintro (i|m)
  · simpa using h.hit i
  simp [(v m).ne']

omit [Fintype J] in
theorem vertex_in_face {u : Finset I} (a : Touch P u x) (b : i ∈ u)
    (f : ∀ j ∈ u,j ≠ i → P i y < P j y) : Vertex P i := by
  obtain ⟨t,r,g⟩ := close x y (univ.image (fun j => P j-P i))
  refine ⟨x+t • y,fun j d => ?_⟩
  by_cases l : j ∈ u
  · rw [map_add,map_add,map_smul,map_smul,smul_eq_mul,smul_eq_mul,
      a.zero b,a.zero l,zero_add,zero_add]
    exact mul_lt_mul_of_pos_left (f j l d) r
  exact sub_pos.mp (g _ (mem_image_of_mem (fun j => P j-P i) (mem_univ j))
    (show 0 < P j x-P i x by rw [a.zero b,sub_zero];exact a.strict l))

omit [Fintype I] [Fintype J] in
theorem add_vertex {j : J} (e : Outruns P U j) : Vertex (Sum.elim P U) (Sum.inr j) := by
  obtain ⟨x,v,w⟩ := e
  refine ⟨x,?_⟩
  rintro (i|m) d
  · exact w i
  exact v m (fun h => d (congrArg Sum.inr h))

end
end EpsNets3D.Transversals.Polyhedral
