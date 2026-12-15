module

public import EpsNetsAnalysis.Transversals.Remaining.FanSites

@[expose] public section
namespace EpsNets3D.Transversals.Stars
open Finset
open scoped Classical
noncomputable section

variable {I : Type} {K A : Finset (Fan I)} {d : Task I} {v : I} {x y : Fan I}

theorem Task.owns (h : d.legal K) (m : x ∈ K) : meeting sites K x.1 = {x} := by
  have a : x ∈ meeting sites K x.1 := mem_filter.mpr ⟨m,center (h.1 x m)⟩
  rcases h.2 x.1 with ⟨p,_⟩|⟨z,l,_⟩
  · exact (p x a rfl).elim
  rw [l] at a
  rw [l,mem_singleton.mp a]

theorem Task.owner (h : d.legal K) (m : x ∈ K) (r : y ∈ K) (q : x.1 ∈ sites y) : y = x := by
  have a : y ∈ meeting sites K x.1 := mem_filter.mpr ⟨r,q⟩
  rwa [owns h m,mem_singleton] at a

theorem Task.distinct (h : d.legal K) : (↑K : Set (Fan I)).InjOn Prod.fst := by
  intro x m y u t
  exact owner h u m (by change x.1=y.1 at t; rw [← t]; exact center (h.1 x m))

theorem Task.separate (h : d.legal K) : (↑K : Set (Fan I)).PairwiseDisjoint Prod.snd := by
  intro x m y u n
  apply disjoint_left.mpr
  intro e a b
  exact n (owner h m u (into b (inc.mp ((h.1 x m).1.1 a)).2)).symm

theorem Task.arm_count (h : d.legal K) : (arms K).card = 5*K.card := by
  rw [arms,card_biUnion (separate h),
    sum_congr rfl (g:=fun _ => 5) (fun x m => (h.1 x m).2.1),sum_const,smul_eq_mul,mul_comm]

theorem Task.share (h : d.legal K) (v : I) :
    (meeting sites K v).card ≤ (incident (arms (meeting sites K v)) v).card := by
  let A := meeting sites K v
  have g : ∀ x ∈ A, ∃ e ∈ x.2, v ∈ e :=
    fun _ m => verts.mp (mem_filter.mp m).2
  choose! f mf vf using g
  apply card_le_card_of_injOn f
  · exact fun x m => inc.mpr ⟨arm_sub m (mf x m),vf x m⟩
  intro x m y u e
  by_contra n
  exact disjoint_left.mp (separate h (mem_filter.mp m).1 (mem_filter.mp u).1 n)
    (mf x m) (by rw [e]; exact mf y u)

theorem Task.capacity (p : d.four) (h : d.legal K) (v : I) :
    (meeting sites K v).card ≤ 4 := by
  rcases h.2 v with ⟨_,S,_,sub,e⟩|⟨x,q,_⟩
  · exact (share h v).trans ((card_le_card sub).trans (e.le.trans (p v)))
  rw [q,card_singleton]; decide

theorem Task.families (p : d.four) : Family d.legal sites 6 4 := by
  refine ⟨?_,?_,fun h x m => ⟨⟨_,center (h.1 x m)⟩,scope (h.1 x m)⟩,fun h => capacity p h⟩
  · intro K A h s
    exact ⟨fun x m => h.1 x (s m),fun v => reduce (h.2 v)
      (fun _ q => mem_filter.mpr ⟨s (mem_filter.mp q).1,(mem_filter.mp q).2⟩)⟩
  intro K A k a d'
  refine ⟨fun x m => (mem_union.mp m).elim (k.1 x) (a.1 x),?_⟩
  intro v
  have eq : meeting sites (K ∪ A) v = meeting sites K v ∪ meeting sites A v := by
    ext; simp [meeting,or_and_right]
  rw [eq]
  by_cases t : v ∈ K.biUnion sites
  · have e : meeting sites A v = ∅ := by
      apply eq_empty_of_forall_notMem
      intro x m
      exact disjoint_left.mp d' t (mem_biUnion.mpr ⟨x,mem_filter.mp m⟩)
    rw [e,union_empty]; exact k.2 _
  have e : meeting sites K v = ∅ := by
    apply eq_empty_of_forall_notMem
    intro x m
    exact t (mem_biUnion.mpr ⟨x,mem_filter.mp m⟩)
  rw [e,empty_union]; exact a.2 _

end
end EpsNets3D.Transversals.Stars
