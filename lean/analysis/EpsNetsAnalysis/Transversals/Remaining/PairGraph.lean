module

public import EpsNetsAnalysis.Transversals.Remaining.Conflict

@[expose] public section
namespace EpsNets3D.Transversals.Stars
open Finset
open scoped Classical
noncomputable section

abbrev Graph (I : Type) := Finset (Finset I)
variable {I : Type} {S T : Graph I} {v w : I} {e : Finset I}

def vertices (S : Graph I) : Finset I := S.biUnion id
def incident (S : Graph I) (v : I) : Graph I := meeting id S v
def Simple (S : Graph I) : Prop := ∀ e ∈ S, e.card = 2

@[simp] theorem inc : e ∈ incident S v ↔ e ∈ S ∧ v ∈ e := mem_filter

@[simp] theorem verts : v ∈ vertices S ↔ ∃ e ∈ S, v ∈ e := mem_biUnion

theorem inc_sub (S : Graph I) (v : I) : incident S v ⊆ S := filter_subset _ _

theorem inc_mono (h : S ⊆ T) (v : I) : incident S v ⊆ incident T v :=
  fun _ m => inc.mpr ⟨h (inc.mp m).1,(inc.mp m).2⟩

theorem vert_mono (h : S ⊆ T) : vertices S ⊆ vertices T := by
  intro v m
  obtain ⟨e,me,mv⟩ := verts.mp m
  exact verts.mpr ⟨e,h me,mv⟩

theorem into (m : e ∈ S) : e ⊆ vertices S := fun _ t => verts.mpr ⟨e,m,t⟩

theorem inc_empty (m : v ∉ vertices S) : incident S v = ∅ := by
  apply eq_empty_of_forall_notMem
  intro e q
  exact m (into (inc.mp q).1 (inc.mp q).2)

@[simp] theorem inc_join (S T : Graph I) (v : I) :
    incident (S ∪ T) v = incident S v ∪ incident T v := by
  ext; simp [or_and_right]

@[simp] theorem inc_diff (S T : Graph I) (v : I) :
    incident (S \ T) v = incident S v \ incident T v := by
  ext; simp; tauto

@[simp] theorem vert_join (S T : Graph I) :
    vertices (S ∪ T) = vertices S ∪ vertices T := union_biUnion

@[simp] theorem vert_add (S : Graph I) (e : Finset I) :
    vertices (insert e S) = e ∪ vertices S := by ext; simp

theorem Simple.mono (h : Simple T) (s : S ⊆ T) : Simple S :=
  fun e m => h e (s m)

theorem Simple.join (h : Simple S) (k : Simple T) : Simple (S ∪ T) :=
  fun e m => (mem_union.mp m).elim (h e) (k e)

theorem Simple.other (h : Simple S) (me : e ∈ S) (mv : v ∈ e) :
    ∃ w, w ≠ v ∧ e = {v,w} := by
  obtain ⟨w,t⟩ := card_eq_one.mp (show (e.erase v).card = 1 by
    rw [card_erase_of_mem mv,h e me])
  have r : w ∈ e.erase v := by rw [t]; simp
  exact ⟨w,(mem_erase.mp r).1,by rw [← t,insert_erase mv]⟩

theorem Simple.ends (h : Simple S) (me : e ∈ S) (mv : v ∈ e) (mw : w ∈ e) (d : v ≠ w) :
    e = {v,w} :=
  Eq.symm (eq_of_subset_of_card_le (insert_subset mv (singleton_subset_iff.mpr mw))
    (by simp [h e me,d]))

theorem Simple.degree (h : Simple S) (U : Finset I) (su : vertices S ⊆ U) :
    ∑ v ∈ U, (incident S v).card = 2*S.card := by
  have a := double_count (L:=U) (R:=S) (f:=id) (fun _ m => (into m).trans su)
  change ∑ e ∈ S, e.card = ∑ v ∈ U, (incident S v).card at a
  rw [← a,sum_congr rfl h,sum_const,smul_eq_mul,mul_comm]

theorem Simple.total [Fintype I] (h : Simple S) :
    ∑ v : I, (incident S v).card = 2*S.card := h.degree _ (subset_univ _)

theorem Simple.touch (h : Simple S) (m : T ⊆ S) (v : I) :
    ∀ e ∈ incident T v, ∃ w ≠ v, e = {v,w} :=
  fun _ a => h.other (m (inc.mp a).1) (inc.mp a).2

theorem cost_vertices (S : Graph I) (V : Finset I)
    (cover : ∀ e ∈ S, ∃ v ∈ V, v ∈ e) :
    S.card ≤ ∑ v ∈ V, (incident S v).card := by
  apply le_trans (card_le_card ?_) card_biUnion_le
  intro e me
  obtain ⟨v,mv,r⟩ := cover e me
  exact mem_biUnion.mpr ⟨v,mv,inc.mpr ⟨me,r⟩⟩

end
end EpsNets3D.Transversals.Stars
