module

public import EpsNetsAnalysis.Transversals.Remaining.FanBill

@[expose] public section
namespace EpsNets3D.Transversals.Stars
open Finset
open scoped Classical
noncomputable section

variable {I : Type} {S : Graph I} {v w : I} {d : Task I} {e : Finset I}

def Task.surplus (d : Task I) (S : Graph I) (v : I) :=
  (incident S v).card - d.r v

def Task.loose (d : Task I) (S : Graph I) (e : Finset I) :=
  e.filter fun v => 0 < d.surplus S v

def Task.tight (d : Task I) (S : Graph I) :=
  S.filter fun e => (d.loose S e).card = 0

def Task.twins (d : Task I) (S : Graph I) :=
  S.filter fun e => (d.loose S e).card = 2

def Task.exceptional (d : Task I) (S : Graph I) (v : I) :=
  d.surplus S v = 1 ∧ d.r v = 4 ∧ v ∉ vertices (d.twins S)

theorem Task.balance (h : d.serve S) (v : I) :
    (incident S v).card = d.r v + d.surplus S v := by
  exact (Nat.add_sub_of_le (minimal (on_row h v))).symm

theorem Task.tight_at (m : e ∈ d.tight S) (a : v ∈ e) : d.surplus S v = 0 := by
  obtain ⟨_,k⟩ := mem_filter.mp m
  by_contra! t
  have g : v ∈ d.loose S e := mem_filter.mpr ⟨a,Nat.pos_of_ne_zero t⟩
  exact (card_pos.mpr ⟨v,g⟩).ne k.symm

theorem Task.tight_good (h : d.serve S) : d.good (d.tight S) := by
  intro v
  by_cases q : v ∈ vertices (d.tight S)
  · obtain ⟨e,u,m⟩ := verts.mp q
    exact ⟨incident S v,on_row h v,inc_mono (filter_subset _ _) v,by
      rw [balance h,tight_at u m,Nat.add_zero]⟩
  rw [inc_empty q]
  exact d.empty_row _

theorem Task.far (h : d.serve S) (p : d.exceptional S v) (m : e ∈ incident S v)
    (a : w ∈ e) (n : w ≠ v) : d.surplus S w = 0 := by
  by_contra! t
  obtain ⟨u,q⟩ := inc.mp m
  have b : {w,v} ⊆ d.loose S e := insert_subset
    (mem_filter.mpr ⟨a,Nat.pos_of_ne_zero t⟩)
    (singleton_subset_iff.mpr (mem_filter.mpr ⟨q,by rw [p.1]; decide⟩))
  have x : 2 ≤ (d.loose S e).card := by simpa [n] using card_le_card b
  have y : (d.loose S e).card ≤ 2 :=
    (card_le_card (filter_subset _ _)).trans (d.simple e (h.1 u)).le
  exact p.2.2 (verts.mpr ⟨e,mem_filter.mpr ⟨u,y.antisymm x⟩,q⟩)

variable [Fintype I]

def Task.sources (d : Task I) (S : Graph I) := univ.filter (d.exceptional S)

def spike (S : Graph I) (v : I) : Fan I := (v,incident S v)

def Task.witnesses (d : Task I) (S : Graph I) := (d.sources S).image (spike S)

theorem Task.num_witnesses (d : Task I) (S : Graph I) :
    (d.witnesses S).card = (d.sources S).card := by
  apply card_image_of_injective
  exact fun _ _ b => congrArg Prod.fst b

theorem Task.witness_valid (h : d.serve S) : d.legal (d.witnesses S) := by
  have sub : arms (d.witnesses S) ⊆ S := by
    intro e m
    obtain ⟨x,mx,l⟩ := mem_biUnion.mp m
    obtain ⟨v,_,rfl⟩ := mem_image.mp mx
    exact (inc.mp l).1
  have ok : ∀ x ∈ d.witnesses S, d.fan x := by
    intro x m
    obtain ⟨v,mv,rfl⟩ := mem_image.mp m
    have t := (mem_filter.mp mv).2
    exact ⟨on_row h v,by change (incident S v).card = 5; rw [balance h,t.2.1,t.1],t.2.1⟩
  refine ⟨ok,fun v => ?_⟩
  by_cases p : d.exceptional S v
  · have k : spike S v ∈ d.witnesses S := mem_image_of_mem _ (mem_filter.mpr ⟨mem_univ _,p⟩)
    refine .inr ⟨spike S v,Subset.antisymm ?_
      (singleton_subset_iff.mpr (mem_filter.mpr ⟨k,center (ok _ k)⟩)),rfl⟩
    intro y my
    obtain ⟨u,l⟩ := mem_filter.mp my
    obtain ⟨w,mw,rfl⟩ := mem_image.mp u
    by_cases n : v=w
    · rw [n]; simp
    obtain ⟨a,ma,t⟩ := verts.mp l
    have z := far h (mem_filter.mp mw).2 ma t n
    have one := p.1
    omega
  refine .inl ⟨?_,?_⟩
  · intro x m e
    obtain ⟨w,mw,rfl⟩ := mem_image.mp (mem_filter.mp m).1
    change w=v at e
    exact p (e ▸ (mem_filter.mp mw).2)
  rw [← arms_inc]
  by_cases b : v ∈ vertices (arms (d.witnesses S))
  · obtain ⟨e,m,a⟩ := verts.mp b
    obtain ⟨x,u,q⟩ := mem_biUnion.mp m
    obtain ⟨w,mw,rfl⟩ := mem_image.mp u
    have l := (mem_filter.mp mw).2
    have z := far h l q a (fun e => p (e.symm ▸ l))
    exact ⟨_,on_row h v,inc_mono sub v,by rw [balance h,z,Nat.add_zero]⟩
  rw [inc_empty b]
  exact d.empty_row _

end
end EpsNets3D.Transversals.Stars
