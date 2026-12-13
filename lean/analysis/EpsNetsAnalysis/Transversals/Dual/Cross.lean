module

public import EpsNetsAnalysis.Transversals.Dual.State

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.DS
variable {V : Type} {M : V → ℝ → Prop} {K I J : Finset V}
  {U S : Finset ℝ} {x y z : ℝ} {i j : V} {L : ℕ}

variable [Nonempty V]

def crossed (M : V → ℝ → Prop) (K I J : Finset V) (U : Finset ℝ) :=
  live M K U \ live M (I \ J) U

def fresh (M : V → ℝ → Prop) (K I J : Finset V) (U : Finset ℝ) :=
  live M (K ∪ J) (live M (I \ J) U) \ live M K U

def resolved (M : V → ℝ → Prop) (K I J : Finset V) (U : Finset ℝ) :=
  (U \ live M (I \ J) U) \ live M K U

def Gap (M : V → ℝ → Prop) (K J : Finset V) (U : Finset ℝ) :=
  ∀ i ∈ K, ∀ j ∈ J, ∀ x ∈ U, ∀ y ∈ U, ∀ z ∈ U, x < y → y < z →
    M j x → ¬M i x → M i y → M j z → ¬M i z → M j y

omit [Nonempty V] in
theorem crossed_mem (s : J ⊆ I) (h : Pending M K I U) :
    x ∈ crossed M K I J U ↔ x ∈ live M K U ∧ (labels M J x).Nonempty := by
  rw [crossed,mem_sdiff]
  constructor
  · rintro ⟨a,b⟩
    have t := (live_mem.mp a).1
    obtain ⟨i,p⟩ := h.rem _ t
    obtain ⟨r,e⟩ := mem_labels.mp p
    have j : i ∈ J := by
      by_contra z
      exact b (live_mem.mpr ⟨t,i,mem_labels.mpr ⟨mem_sdiff.mpr ⟨r,z⟩,e⟩⟩)
    exact ⟨a,i,mem_labels.mpr ⟨j,e⟩⟩
  rintro ⟨a,i,p⟩
  refine ⟨a,fun b => ?_⟩
  obtain ⟨j,q⟩ := (live_mem.mp b).2
  have m := lbl_sub M x s p
  have n := lbl_sub M x (show I \ J ⊆ I from sdiff_subset) q
  have eq := card_le_one.mp (h.other a).le _ m _ n
  exact (mem_sdiff.mp (mem_labels.mp q).1).2 (eq ▸ (mem_labels.mp p).1)

theorem crossed_label (s : J ⊆ I) (h : Pending M K I U) (e : x ∈ crossed M K I J U) :
    labels M I x = {pick M J x} := by
  obtain ⟨a,r⟩ := (crossed_mem s h).mp e
  have p := pick_hit (live_mem.mpr ⟨(live_mem.mp a).1,r⟩)
  exact (eq_of_subset_of_card_le (singleton_subset_iff.mpr
    (mem_labels.mpr ⟨s p.1,p.2⟩)) (by rw [card_singleton,h.other a])).symm

theorem crossed_inj (s : J ⊆ I) (h : Pending M K I U) :
    Set.InjOn (fun x => (pick M K x,pick M J x)) ↑(crossed M K I J U) := by
  intro x a y b t
  have u := ((crossed_mem s h).mp a).1
  have v := ((crossed_mem s h).mp b).1
  apply h.unique (live_mem.mp u).1 (live_mem.mp v).1
  rw [labels_union,labels_union,h.one u,h.one v,crossed_label s h a,crossed_label s h b]
  exact congrArg₂ (fun i j => ({i} : Finset V) ∪ {j}) (congrArg Prod.fst t) (congrArg Prod.snd t)

theorem guard_cross (s : J ⊆ I) (h : Pending M K I U) (g : Gap M K J U) :
    Protect (live M K U) (crossed M K I J U) (pick M K) (pick M J) := by
  intro x a y b z c l m e n o
  obtain ⟨p,t⟩ := (crossed_mem s h).mp a
  obtain ⟨q,v⟩ := (crossed_mem s h).mp c
  have w := pick_hit (live_mem.mpr ⟨(live_mem.mp p).1,t⟩)
  have u := pick_hit (live_mem.mpr ⟨(live_mem.mp q).1,v⟩)
  have r := pick_hit b
  have k := g _ r.1 _ w.1 _ (live_mem.mp p).1 _ (live_mem.mp b).1 _ (live_mem.mp q).1
    l m w.2 (fun hx => n (h.hit_eq p r.1 hx).symm) r.2 (by rw [e];exact u.2)
    (fun hz => o (h.hit_eq q r.1 hz).symm)
  have hit := mem_labels.mpr ⟨w.1,k⟩
  have d := (crossed_mem s h).mpr ⟨b,_,hit⟩
  have f := lbl_sub M y s hit
  rw [crossed_label s h d,mem_singleton] at f
  exact ⟨d,f.symm⟩

end
end EpsNets3D.Transversals.Dual
