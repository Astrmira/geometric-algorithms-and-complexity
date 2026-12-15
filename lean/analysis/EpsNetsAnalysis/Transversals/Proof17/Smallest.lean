module

public import EpsNetsAnalysis.Transversals.Proof17.Cap

@[expose] public section
namespace EpsNets3D.Transversals.Records.Small
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Fan
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {x y z w a b i j p q : A} {U V S T D : Finset A} {k : ℕ}

theorem Cap.block (u : Cap v T U) (g : General v univ)
    (p : x ∈ U) (q : y ∈ (T ∪ U)ᶜ) : x ∉ nb v y := by
  intro b
  obtain ⟨c,r,m,o⟩ := under (show ({x,y} : Finset A).Nonempty from ⟨x,by simp⟩) (in_nb.mp b).2
  obtain ⟨i,w,d⟩ := exists_max_image T (fun i => c (v i)) (card_pos.mp (by rw [u.size];decide))
  have t := o i (by
    simp only [mem_insert,mem_singleton,not_or]
    exact ⟨fun h => u.away p (h ▸ w),fun h => u.other.away q (h ▸ w)⟩)
  exact (u.move g p q d (t.le.trans_eq (m x (by simp)).symm)).not_gt (t.trans_eq (m y (by simp)).symm)

def Narrow (v : A → Space 3) (U : Finset A) :=
  ∀ ⦃D V⦄, Cap v D V → U.card ≤ V.card

theorem smallest (g : General v univ) (h : ∃ S, Rim v S) :
    ∃ T U, Cap v T U ∧ Narrow v U := by
  let m := univ.filter (fun U => ∃ T, Cap v T U)
  have z : m.Nonempty := by
    obtain ⟨S,t⟩ := h
    obtain ⟨V,q⟩ := t.cut g
    exact ⟨V,mem_filter.mpr ⟨mem_univ _,S,q⟩⟩
  obtain ⟨U,u,s⟩ := exists_min_image m Finset.card z
  obtain ⟨T,t⟩ := (mem_filter.mp u).2
  exact ⟨T,U,t,fun _ V f => s V (mem_filter.mpr ⟨mem_univ _,_,f⟩)⟩

theorem Cap.orient (u : Cap v T U) (g : General v univ) (r : Rim v D) :
    ∃ V, Cap v D V ∧ Disjoint T V := by
  obtain ⟨V,w⟩ := r.cut g
  by_cases h : Disjoint T V
  · exact ⟨V,w,h⟩
  obtain ⟨i,t,s⟩ := not_disjoint_iff.mp h
  refine ⟨_,w.other,disjoint_left.mpr fun j l n => ?_⟩
  have e : i ≠ j := fun q => mem_compl.mp n (mem_union_right _ (q ▸ s))
  exact w.block g s n (u.edges t l e)

/-- 最小一侧内触及内部点的三角形必是支撑面，否则分出的另一侧严格更小。 -/
theorem Cap.triangle (u : Cap v T U) (g : General v univ) (s : Narrow v U)
    (n : D.card = 3) (c : Clique v D) (m : x ∈ U) (l : x ∈ D) :
    Fan.facet v D := by
  by_contra h
  obtain ⟨V,w,d⟩ := u.orient g ⟨n,c,h⟩
  obtain ⟨a,r,f,p⟩ := w.plane
  have t : V ⊆ U.erase x := by
    intro y b
    have z := disjoint_left.mp d
    refine mem_erase.mpr ⟨fun e => w.away b (e ▸ l),?_⟩
    by_contra v'
    have e : y ∈ (T ∪ U)ᶜ := mem_compl.mpr
      (fun k => (mem_union.mp k).elim (fun o => z o b) v')
    have nr (j) (o : j ∈ T) : a (v j) ≤ r :=
      le_of_not_gt fun j' => z o ((p j).mp j')
    exact (u.move g m e nr ((f x).mpr l).ge).not_gt ((p y).mpr b)
  exact (card_lt_card (erase_ssubset m)).not_ge ((s w).trans (card_le_card t))

theorem Narrow.half (s : Narrow v U) (u : Cap v T U) :
    2*U.card + 3 ≤ Fintype.card A := by
  have h := s u.other
  have a := card_le_univ (T ∪ U)
  rw [card_compl] at h
  rw [card_union_of_disjoint u.disjoint,u.size] at h a
  omega

end
end EpsNets3D.Transversals.Records.Small
