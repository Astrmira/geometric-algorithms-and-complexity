module

public import EpsNetsAnalysis.Transversals.Remaining.SparseLeaf

@[expose] public section
namespace EpsNets3D.Transversals.Stars
open Finset
open scoped Classical
noncomputable section

variable {I : Type} {S T U : Graph I} {m : ℕ}

def Matching (S : Graph I) : Prop := ∀ v, (incident S v).card ≤ 1

theorem apart_inc (d : Disjoint (vertices S) (vertices T)) (v : I) :
    incident (S ∪ T) v = incident S v ∨ incident (S ∪ T) v = incident T v := by
  by_cases h : v ∈ vertices S
  · exact Or.inl (by rw [inc_join,inc_empty (disjoint_left.mp d h),union_empty])
  exact Or.inr (by rw [inc_join,inc_empty h,empty_union])

theorem Matching.join (s : Matching S) (t : Matching T) (d : Disjoint (vertices S) (vertices T)) :
    Matching (S ∪ T) := by
  intro v
  rcases apart_inc d v with e|e
  · rw [e]; exact s _
  rw [e]; exact t _

theorem Matching.solo (e : Finset I) : Matching {e} :=
  fun v => (card_le_card (inc_sub _ _)).trans (by simp)

theorem Matching.single (s : Matching S) {v : I} {e : Finset I} (m : e ∈ S) (u : v ∈ e) :
    incident S v = {e} :=
  (eq_of_subset_of_card_le (singleton_subset_iff.mpr (inc.mpr ⟨m,u⟩))
    (by rw [card_singleton]; exact s v)).symm

theorem Sparse.many (h : Sparse S m) (p : 0 < m) (s : Simple S)
    (d : ∀ v, (incident S v).card ≤ 4) : ∃ T ⊆ S, Matching T ∧ S.card ≤ 4*T.card := by
  induction S using strongInductionOn with
  | _ S ih =>
    rcases S.eq_empty_or_nonempty with z|q
    · exact ⟨∅,empty_subset _,fun v => (card_le_card (inc_sub _ _)).trans (by simp),by simp [z]⟩
    obtain ⟨v,e,u⟩ := h.leaf p s q
    obtain ⟨me,ve⟩ := inc.mp (show e ∈ incident S v by rw [u];simp)
    obtain ⟨w,n,ew⟩ := s.other me ve
    have we : w ∈ e := by rw [ew]; simp
    let W := S \ incident S w
    have ws : W ⊆ S := sdiff_subset
    have ne : e ∉ W := fun m => (mem_sdiff.mp m).2 (inc.mpr ⟨me,we⟩)
    have lt : W ⊂ S := ⟨ws,fun a => ne (a me)⟩
    obtain ⟨T,st,t,r⟩ := ih W lt (h.mono ws) (s.mono ws)
      (fun y => (card_le_card (inc_mono ws y)).trans (d y))
    have dis : Disjoint (vertices {e}) (vertices T) := by
      rw [show vertices {e} = e by simp [vertices]]
      apply disjoint_left.mpr
      intro x mx bx
      obtain ⟨a,ma,xa⟩ := verts.mp bx
      obtain ⟨sa,miss⟩ := mem_sdiff.mp (st ma)
      rw [ew,mem_insert,mem_singleton] at mx
      rcases mx with hv|hw
      · have ae : a ∈ incident S v := inc.mpr ⟨sa,hv ▸ xa⟩
        rw [u] at ae
        exact ne ((mem_singleton.mp ae) ▸ st ma)
      exact miss (inc.mpr ⟨sa,hw ▸ xa⟩)
    refine ⟨{e} ∪ T,union_subset (singleton_subset_iff.mpr me) (st.trans ws),
      (Matching.solo e).join t dis,?_⟩
    rw [singleton_union,card_insert_of_notMem (fun m => ne (st m))]
    have eq : W.card + (incident S w).card = S.card := card_sdiff_add_card_eq_card (inc_sub _ _)
    have cap := d w
    omega

def PairOK (U S : Graph I) := S ⊆ U ∧ Matching S

theorem matching_family (s : Simple U) : Family (PairOK U) id 2 1 := by
  refine ⟨?_,?_,?_,fun h => h.2⟩
  · exact fun h u => ⟨u.trans h.1,fun v => (card_le_card (inc_mono u v)).trans (h.2 v)⟩
  · exact fun a b z => ⟨union_subset a.1 b.1,a.2.join b.2 z⟩
  intro K h x m
  have c := s x (h.1 m)
  exact ⟨card_pos.mp (by change 0 < x.card; omega),c.le⟩

end
end EpsNets3D.Transversals.Stars
