module

public import EpsNetsAnalysis.Transversals.Proof17.SectionMap

@[expose] public section
namespace EpsNets3D.Transversals.Records.Peel
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Module
variable {A E : Type} [DecidableEq A] [NormedAddCommGroup E] [NormedSpace ℝ E]
  [FiniteDimensional ℝ E] {S T U Q : Finset A} {p i j : A} {d k m : ℕ}
  {w : A → E} {f : E →ₗ[ℝ] ℝ} {x : E}

def sector (d k : ℕ) (w : A → E) (S T : Finset A) (p : A) :=
  (counts d k w S).filter (fun Q => Q ∩ T = {p})

variable {u a : E →ₗ[ℝ] ℝ}
omit [FiniteDimensional ℝ E] in
theorem raise_face (h : Shield (d+1) k w S T) (t : p ∈ T) (e : u (w p) = 1)
    (r : ∀ i ∈ S \ T, 0 < a (w i))
    (m : Q ∈ counts d (k-(d+1)) (imageAt w e a) (S \ T)) :
    insert p Q ∈ sector (d+1) k w S T p := by
  obtain ⟨l,c,f,n,s,v⟩ := counted.mp m
  have b : p ∉ Q := fun x => (Finset.mem_sdiff.mp (l x)).2 t
  have u (i) (x : i ∈ S \ T) :
      f (imageAt w e a i) = (a (w i))⁻¹ * f (sectionMap e (w i)) := by
    simp [imageAt]
  have z : insert p Q ∩ T = {p} := by
    ext i
    simp only [mem_insert,mem_inter,mem_singleton]
    exact ⟨fun y => y.1.resolve_right fun w => (Finset.mem_sdiff.mp (l w)).2 y.2,
      by rintro rfl;exact ⟨Or.inl rfl,t⟩⟩
  refine mem_filter.mpr ⟨counted.mpr ⟨insert_subset (h.sub t) (l.trans sdiff_subset),
    by rw [card_insert_of_notMem b,c],f.comp (sectionMap e),?_,?_,?_⟩,z⟩
  · intro j
    apply n
    ext x
    obtain ⟨y,rfl⟩ := onto e x
    exact DFunLike.congr_fun j y
  · intro i y
    rcases mem_insert.mp y with h|h
    · subst i;rw [LinearMap.comp_apply,vanishes,map_zero]
    rw [LinearMap.comp_apply]
    have j := s i h
    rw [u i (l h)] at j
    exact (mul_eq_zero.mp j).resolve_left (inv_ne_zero (r i (l h)).ne')
  have sub : above w S (f.comp (sectionMap e)) ⊆
      above (imageAt w e a) (S \ T) f ∪ T.erase p := by
    intro i m
    obtain ⟨c,g⟩ := mem_filter.mp m
    rw [LinearMap.comp_apply] at g
    by_cases j : i ∈ T
    · refine mem_union_right _ (mem_erase.mpr ⟨?_,j⟩)
      intro eq
      subst i
      rw [vanishes,map_zero] at g
      exact g.false
    have x := Finset.mem_sdiff.mpr ⟨c,j⟩
    exact mem_union_left _ (mem_filter.mpr ⟨x,by rw [u i x];exact mul_pos (inv_pos.mpr (r i x)) g⟩)
  have q := (card_le_card sub).trans (card_union_le ..)
  rw [card_erase_of_mem t,h.count] at q
  omega

end
end EpsNets3D.Transversals.Records.Peel
