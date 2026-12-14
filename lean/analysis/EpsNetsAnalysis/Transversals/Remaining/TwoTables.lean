module

public import EpsNetsAnalysis.Transversals.Remaining.TwoSides

@[expose] public section
namespace EpsNets3D.Transversals.HalfPrice
open Finset
open scoped Classical
noncomputable section

variable {I J : Type} {d : Data I J} {T V : Finset J} {S U : Finset I} {l u : I}

def Data.pos (d : Data I J) (l u : I) (T : Finset J) :=
  (d.missed l u T).filter fun v => 0 < d.x v
def Data.neg (d : Data I J) (l u : I) (T : Finset J) :=
  (d.missed l u T).filter fun v => d.x v < 0

def Data.used (d : Data I J) (S : Finset I) (V : Finset J) :=
  S.filter fun i => ∃ v ∈ V, 1 < d.score i v

theorem enough (a : Serves d.score S T) (k : V ⊆ T) :
    Okay d.score S (d.used S V) V := by
  refine ⟨filter_subset _ _,fun v m => ?_⟩
  obtain ⟨i,b,q⟩ := a v (k m)
  exact ⟨i,mem_filter.mpr ⟨b,v,m,q⟩,q⟩

theorem Extreme.disjoint (e : Extreme d l u S) (T : Finset J) :
    Disjoint (d.used S (d.pos l u T)) (d.used S (d.neg l u T)) := by
  refine disjoint_left.mpr ?_
  intro i m k
  obtain ⟨a,v,mv,b⟩ := mem_filter.mp m
  obtain ⟨_,t,mt,c⟩ := mem_filter.mp k
  exact e.separate a (mem_filter.mp mv).1 (mem_filter.mp mt).1
    (mem_filter.mp mv).2 (mem_filter.mp mt).2 b c

theorem no_extreme (h : V ⊆ d.missed l u T) :
    Disjoint ({l,u} : Finset I) (d.used S V) := by
  apply disjoint_left.mpr
  intro i a m
  obtain ⟨_,v,b,c⟩ := mem_filter.mp m
  have q := (mem_filter.mp (h b)).2
  rw [mem_insert,mem_singleton] at a
  rcases a with rfl|rfl
  · exact c.not_ge q.1
  exact c.not_ge q.2

def Data.both (d : Data I J) (p : I → ℕ) (U : Finset I) (T : Finset J) (l u : I) :=
  {l,u} ∪ (resolve d.score p d.rank U (d.pos l u T) ∪
    resolve d.score p d.rank U (d.neg l u T))

theorem Extreme.best (e : Extreme d l u S) (a : Okay d.score U S T) (ml : l ∈ S) (mu : u ∈ S)
    (p : I → ℕ) : Okay d.score U (d.both p U T l u) T ∧ pay p (d.both p U T l u) ≤ pay p S := by
  let P := d.pos l u T
  let N := d.neg l u T
  have f : ∀ V ⊆ d.missed l u T, Okay d.score U (d.used S V) V := by
    intro V t
    exact ⟨(filter_subset _ S).trans a.1,(enough a.2 (t.trans (filter_subset _ _))).2⟩
  have r := (d.on_side (T:=P) (Or.inl fun _ m => (mem_filter.mp m).2)).solve p
    (f P (filter_subset _ _))
  have s := (d.on_side (T:=N) (Or.inr fun _ m => (mem_filter.mp m).2)).solve p
    (f N (filter_subset _ _))
  have sub : ({l,u} : Finset I) ⊆ S := insert_subset ml (singleton_subset_iff.mpr mu)
  refine ⟨⟨union_subset (sub.trans a.1) (union_subset r.1.1 s.1.1),?_⟩,?_⟩
  · intro t mt
    by_cases q : 1 < d.score l t
    · exact ⟨l,mem_union_left _ (by simp),q⟩
    by_cases b : 1 < d.score u t
    · exact ⟨u,mem_union_left _ (by simp),b⟩
    have z : t ∈ d.missed l u T := mem_filter.mpr ⟨mt,le_of_not_gt q,le_of_not_gt b⟩
    rcases (e.away a.2 z).lt_or_gt with n|n
    · obtain ⟨i,m,w⟩ := s.1.2 t (mem_filter.mpr ⟨z,n⟩)
      exact ⟨i,mem_union_right _ (mem_union_right _ m),w⟩
    obtain ⟨i,m,w⟩ := r.1.2 t (mem_filter.mpr ⟨z,n⟩)
    exact ⟨i,mem_union_right _ (mem_union_left _ m),w⟩
  have dis : Disjoint ({l,u} : Finset I) (d.used S P ∪ d.used S N) :=
    disjoint_union_right.mpr ⟨no_extreme (filter_subset _ _),no_extreme (filter_subset _ _)⟩
  have c : pay p ({l,u} ∪ (d.used S P ∪ d.used S N)) ≤ pay p S :=
    pay_mono _ (union_subset sub (union_subset (filter_subset _ _) (filter_subset _ _)))
  rw [pay_eq p dis,pay_eq p (e.disjoint T)] at c
  exact (pay_add _ _ _).trans ((Nat.add_le_add_left ((pay_add _ _ _).trans
    (Nat.add_le_add r.2 s.2)) _).trans c)

end
end EpsNets3D.Transversals.HalfPrice
