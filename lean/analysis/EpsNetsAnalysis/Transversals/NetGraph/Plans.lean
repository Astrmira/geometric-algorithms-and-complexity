module

public import EpsNetsAnalysis.Transversals.NetGraph.Forced
public import EpsNetsAnalysis.Transversals.Matching.Five

@[expose] public section

namespace EpsNets3D.Transversals.NetGraph
noncomputable section
open scoped Classical
open Finset

variable {I : Type} {u v t : I} {d : I → I → ℝ}

variable [Fintype I] {P : I → ℂ} {G : Graph I} {S : Finset I}

/-- 按基数最小化，每次只需查看至多四点的候选表。 -/
def need (d : I → I → ℝ) (i : I) :=
  if h : (plans d i).Nonempty then ((plans d i).image Finset.card).min' (h.image _)
  else 0

def minimal (d : I → I → ℝ) (i : I) :=
  (plans d i).filter fun s => s.card = need d i

theorem need_attained (a : Small d) (i : I) : (minimal d i).Nonempty := by
  obtain ⟨s,m,q⟩ := mem_image.mp (min'_mem _ ((a i).image Finset.card))
  exact ⟨s,mem_filter.mpr ⟨m,by rw [need,dite_eq_left (a i)]; exact q⟩⟩

theorem need_four (a : Small d) (i : I) : need d i ≤ 4 := by
  obtain ⟨s,m⟩ := need_attained a i
  rw [← (mem_filter.mp m).2]
  exact (plan_iff.mp (mem_filter.mp m).1).1

theorem need_le (a : Small d) (g : Completes d u S) : need d u ≤ S.card := by
  rcases le_total 4 S.card with p|p
  · exact (need_four a u).trans p
  rw [need,dite_eq_left (a u)]
  exact min'_le _ _ (mem_image.mpr ⟨S,plan_iff.mpr ⟨p,g⟩,rfl⟩)

theorem minimal_iff (a : Small d) :
    S ∈ minimal d u ↔ Completes d u S ∧ S.card = need d u := by
  rw [minimal,mem_filter,plan_iff]
  exact ⟨fun h => ⟨h.1.2,h.2⟩,fun h => ⟨⟨h.2.trans_le (need_four a u),h.1⟩,h.2⟩⟩

def useful (d : I → I → ℝ) (i j : I) : Prop :=
  ∃ s ∈ minimal d i, j ∈ s

def available (d : I → I → ℝ) : Graph I where
  adj i := univ.filter fun j => i ≠ j ∧ j ∉ (forced d).adj i ∧ useful d i j ∧ useful d j i
  symm := by
    intro i j
    simp only [mem_filter,mem_univ,true_and,(forced d).symm i j]
    exact ⟨fun a => ⟨a.1.symm,a.2.1,a.2.2.2,a.2.2.1⟩,fun a =>
      ⟨a.1.symm,a.2.1,a.2.2.2,a.2.2.1⟩⟩
  free := fun i g => (mem_filter.mp g).2.1 rfl

def compatible (M : Matching (available d)) (i : I) :=
  (minimal d i).filter fun S => M.p i = i ∨ M.p i ∈ S

theorem nonempty_compatible (a : Small d) (M : Matching (available d)) (i : I) :
    (compatible M i).Nonempty := by
  by_cases e : M.p i = i
  · obtain ⟨s,m⟩ := need_attained a i
    exact ⟨s,mem_filter.mpr ⟨m,.inl e⟩⟩
  obtain ⟨s,m,h⟩ := (mem_filter.mp (M.ok i e)).2.2.2.1
  exact ⟨s,mem_filter.mpr ⟨m,.inr h⟩⟩

def select (a : Small d) (M : Matching (available d)) (i : I) : Finset I :=
  (compatible M i).toList.head (by simpa using (nonempty_compatible a M i).ne_empty)

theorem chosen (a : Small d) (M : Matching (available d)) (i : I) :
    Completes d i (select a M i) ∧ (select a M i).card = need d i ∧
    (M.p i ≠ i → M.p i ∈ select a M i) := by
  have m : select a M i ∈ compatible M i := mem_toList.mp (List.head_mem _)
  obtain ⟨g,n⟩ := mem_filter.mp m
  obtain ⟨b,v⟩ := (minimal_iff a).mp g
  exact ⟨b,v,n.resolve_left⟩

def assembly (a : Small d) (M : Matching (available d)) : Graph I where
  adj i := (forced d).adj i ∪ (select a M i ∪ reverse (select a M) i)
  symm := by
    intro i j
    simp only [mem_union,mem_reverse,(forced d).symm i j]
    tauto
  free := by
    intro i m
    simp only [mem_union,mem_reverse] at m
    exact (chosen a M i).1.1 (mem_union.mpr (m.imp_right (fun t => t.elim id id)))

theorem assembly_good (a : Small d) (M : Matching (available d)) : good d (assembly a M) := by
  intro i
  refine Row.mono (chosen a M i).1 ?_ ((assembly a M).free i)
  intro j m
  exact mem_union.mpr ((mem_union.mp m).imp_right (fun h => mem_union_left _ h))

/-- 长度二的每条配对在两行都出现，去重后每条无向边只收费一次。 -/
theorem twice_selected (a : Small d) (M : Matching (available d)) (i : I) :
    M.bit i ≤ (select a M i ∩ reverse (select a M) i).card := by
  by_cases h : M.p i = i
  · simp [Matching.bit,h]
  rw [Matching.bit,ite_eq_right h]
  refine one_le_card.mpr ⟨M.p i,mem_inter.mpr ⟨(chosen a M i).2.2 h,mem_reverse.mpr ?_⟩⟩
  simpa only [Matching.back] using
    (chosen a M (M.p i)).2.2 (Matching.opposite h)

theorem assembly_bound (a : Small d) (M : Matching (available d)) :
    total (assembly a M) + M.paired.card ≤ total (forced d) + 2 * ∑ i, need d i := by
  have h (i : I) :
      ((assembly a M).adj i).card + M.bit i ≤
        ((forced d).adj i).card + (select a M i).card + (reverse (select a M) i).card := by
    have e := card_union_add_card_inter (select a M i) (reverse (select a M) i)
    have l := card_union_le ((forced d).adj i) (select a M i ∪ reverse (select a M) i)
    have k := twice_selected a M i
    change ((forced d).adj i ∪ (select a M i ∪ reverse (select a M) i)).card + M.bit i ≤ _
    omega
  have b := sum_le_sum (s:=univ) (fun i _ => h i)
  simp only [sum_add_distrib,M.bit_total] at b
  have q : mass (select a M) = ∑ i, need d i := sum_congr rfl (fun i _ => (chosen a M i).2.1)
  change total (assembly a M) + M.paired.card ≤ total (forced d) +
    mass (select a M) + mass (reverse (select a M)) at b
  rw [mass_reverse,q] at b
  omega

end
end EpsNets3D.Transversals.NetGraph
