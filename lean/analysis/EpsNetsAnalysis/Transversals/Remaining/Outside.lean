module

public import EpsNetsAnalysis.Transversals.Remaining.SinglePairs

@[expose] public section
namespace EpsNets3D.Transversals.Stars
open Finset
open scoped Classical
noncomputable section

variable {I : Type} {U S T K : Graph I} {m n : ℕ} {ok : Graph I → Prop}

def outside (T K : Graph I) := T.filter fun e => Disjoint e (vertices K)

theorem outside_sub (T K : Graph I) : outside T K ⊆ T := filter_subset _ _

theorem outside_dis (T K : Graph I) : Disjoint (vertices K) (vertices (outside T K)) := by
  apply disjoint_left.mpr
  intro v a b
  obtain ⟨e,t,u⟩ := verts.mp b
  exact disjoint_left.mp (mem_filter.mp t).2 u a

theorem outside_loss (d : ∀ v, (incident T v).card ≤ 4) :
    T.card ≤ (outside T K).card + 4*(vertices K).card := by
  have c : (T \ outside T K).card ≤ 4*(vertices K).card := by
    refine (cost_vertices _ (vertices K) ?_).trans ?_
    · intro e m
      obtain ⟨u,w⟩ := mem_sdiff.mp m
      obtain ⟨v,me,mv⟩ := not_disjoint_iff.mp
        (show ¬ Disjoint e (vertices K) from fun x => w (mem_filter.mpr ⟨u,x⟩))
      exact ⟨v,mv,me⟩
    simpa [mul_comm] using sum_le_sum (s:=vertices K) (fun v _ =>
      (card_le_card (inc_mono (show T \ outside T K ⊆ T from sdiff_subset) v)).trans (d v))
  have h := card_sdiff_add_card_eq_card (outside_sub T K)
  omega

theorem Simple.apart (h : Simple S) (d : Disjoint (vertices S) (vertices T)) :
    Disjoint S T := by
  apply disjoint_left.mpr
  intro e m q
  obtain ⟨v,mv⟩ := card_pos.mp (show 0 < e.card by rw [h e m];decide)
  exact disjoint_left.mp d (into m mv) (into q mv)

structure Fit (ok : Graph I → Prop) (U : Graph I) : Prop where
  simple : Simple U
  nil : ok ∅
  down : ∀ {K S}, ok K → S ⊆ K → ok S
  join : ∀ {K S}, ok K → ok S → Disjoint (vertices K) (vertices S) → ok (K ∪ S)

def packed (ok : Graph I → Prop) (m : ℕ) (K : Graph I) :=
  ok K ∧ m*(vertices K).card ≤ (m+1)*K.card

theorem Fit.residual (h : Fit ok U) (k : Stable U m (packed ok m) K) (r : ok T)
    (b : T ⊆ U) : Sparse (outside T K) m := by
  intro S sub ns sm
  have u := sub.trans (outside_sub _ _)
  have ds := (outside_dis T K).mono_right (vert_mono sub)
  have de := (h.simple.mono k.sub).apart ds
  by_contra! dense
  apply k.stop
  refine ⟨K ∪ S,mem_filter.mpr ⟨mem_image.mpr ⟨(∅,S),mem_product.mpr
    ⟨menu_spec.mpr (by simp),menu_spec.mpr ⟨u.trans b,sm⟩⟩,by simp⟩,?_,
    h.join k.valid.1 (h.down r u) ds,?_⟩⟩
  · rw [card_union_of_disjoint de]
    exact Nat.lt_add_of_pos_right (card_pos.mpr ns)
  rw [vert_join,card_union_of_disjoint ds,card_union_of_disjoint de,mul_add,mul_add]
  exact Nat.add_le_add k.valid.2 dense

def eligible (ok : Graph I → Prop) (U K : Graph I) :=
  (outside U K).filter fun e => ok {e}

theorem Fit.matching (h : Fit ok U) (s : PairOK (eligible ok U K) S) : ok S := by
  induction S using Finset.induction_on with
  | empty => exact h.nil
  | @insert e S m ih =>
    have u := s.1 (mem_insert_self e S)
    have f : PairOK (eligible ok U K) S :=
      ⟨(subset_insert _ _).trans s.1,fun v =>
        (card_le_card (inc_mono (subset_insert _ _) v)).trans (s.2 v)⟩
    rw [← singleton_union]
    refine h.join (mem_filter.mp u).2 (ih f) ?_
    rw [show vertices {e} = e by simp [vertices]]
    apply disjoint_left.mpr
    intro v mv j
    obtain ⟨a,ma,r⟩ := verts.mp j
    have q := s.2.single (mem_insert_self e S) mv
    have wa : a ∈ incident (insert e S) v := inc.mpr ⟨mem_insert_of_mem ma,r⟩
    rw [q,mem_singleton] at wa
    exact m (wa ▸ ma)

end
end EpsNets3D.Transversals.Stars
