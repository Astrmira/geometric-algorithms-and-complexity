module

public import EpsNetsAnalysis.Transversals.Proof17.Average

@[expose] public section
namespace EpsNets3D.Transversals.Records.Prefix
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Polynomial Stair Gale
variable {A : Type} [DecidableEq A] {S T D L U : Finset A} {m r k : ℕ}

def event (T H V : Finset A) := flag (T ⊆ V ∧ Disjoint H V)

theorem sides_average (T H : Finset A) (n : T.card = 3) (h : Disjoint T H)
    (S : Finset A) (r : ℕ) :
    (∑ D ∈ S.powerset, pay S r D * event T H (S \ D)) =
      flag (T ⊆ S) * flag ((H ∩ S).card ≤ r) := by
  by_cases t : T ⊆ S
  · have b : H ∩ S ⊆ S \ T := fun x m => mem_sdiff.mpr
      ⟨(mem_inter.mp m).2,fun p => disjoint_left.mp h p (mem_inter.mp m).1⟩
    have w := interval_sum r b sdiff_subset
    have u := card_le_card t
    rw [card_sdiff_of_subset t,n,show S.card-(S.card-3)=3 by omega,
      cancel_pow 1 r 3,at_most] at w
    rw [show flag (T ⊆ S) = 1 from ite_eq_left t,one_mul,← w]
    refine sum_congr rfl fun D l => ?_
    have q := mem_powerset.mp l
    have e : T ⊆ S \ D ∧ Disjoint H (S \ D) ↔ H ∩ S ⊆ D ∧ D ⊆ S \ T := by
      constructor
      · rintro ⟨x,y⟩
        exact ⟨fun i m => Classical.byContradiction fun f =>
          disjoint_left.mp y (mem_inter.mp m).1 (mem_sdiff.mpr ⟨(mem_inter.mp m).2,f⟩),
          fun i m => mem_sdiff.mpr ⟨q m,fun f => (mem_sdiff.mp (x f)).2 m⟩⟩
      rintro ⟨x,y⟩
      exact ⟨fun i m => mem_sdiff.mpr ⟨t m,fun f => (mem_sdiff.mp (y f)).2 m⟩,
        disjoint_left.mpr fun _ m l => (mem_sdiff.mp l).2 (x (mem_inter.mpr ⟨m,(mem_sdiff.mp l).1⟩))⟩
    rw [event,e]
  rw [show flag (T ⊆ S) = 0 from ite_eq_right t,zero_mul]
  exact sum_eq_zero fun D _ => mul_eq_zero_of_right _
    (show event T H (S \ D) = 0 from ite_eq_right (fun s => t (s.1.trans sdiff_subset)))

variable [Fintype A] {v : A → Space 3}

def boundary (b : Selector v) (V : Finset A) :=
  ∑ T : Parts A 3, (event T.val (high b T) V + event T.val (low b T) V)

omit [DecidableEq A] in
theorem above_disjoint (b : Selector v) (T : Parts A 3) : Disjoint T.val (high b T) := by
  refine disjoint_left.mpr fun x m h => ?_
  exact (on_base b m).not_gt (mem_filter.mp h).2

omit [DecidableEq A] in
theorem below_disjoint (b : Selector v) (T : Parts A 3) : Disjoint T.val (low b T) := by
  refine disjoint_left.mpr fun x m h => ?_
  exact (on_base b m).not_lt (mem_filter.mp h).2

theorem boundary_avg (b : Selector v) (S : Finset A) (r : ℕ) :
    (∑ D ∈ S.powerset, pay S r D * boundary b (S \ D)) = smallFaces b S r := by
  unfold boundary smallFaces
  simp_rw [mul_sum]
  rw [sum_comm]
  refine sum_congr rfl fun T _ => ?_
  simp_rw [mul_add,sum_add_distrib]
  rw [sides_average _ _ (size_part T) (above_disjoint b T),
      sides_average _ _ (size_part T) (below_disjoint b T)]

end
end EpsNets3D.Transversals.Records.Prefix
