module

public import EpsNetsAnalysis.Transversals.Matching.Charge

@[expose] public section

namespace EpsNets3D.Transversals.NetGraph
noncomputable section
open scoped Classical
open Finset

variable {I : Type} {A F : Graph I} {a b c i j k s t x y z : I}

namespace Matching

variable {M N : Matching A} {l : List I}

variable [Fintype I]

theorem transpose (F : Graph I) (r : I → ℕ) :
    (∑ x, ∑ y ∈ F.adj x, r y) = ∑ y, (F.adj y).card * r y := by
  calc
    _ = ∑ x, ∑ y, if y ∈ F.adj x then r y else 0 := by
      refine sum_congr rfl fun x _ => ?_
      rw [← sum_filter]
      simp
    _ = ∑ y, (F.adj y).card * r y := by
      rw [sum_comm]
      refine sum_congr rfl fun y _ => ?_
      have e : univ.filter (fun x => y ∈ F.adj x) = F.adj y := by
        ext x
        simp only [mem_filter,mem_univ,true_and,F.symm x y]
      rw [← sum_filter,e]
      simp

theorem conservation (M : Matching A) (F : Graph I) :
    (∑ x, M.incoming F x) = ∑ x, M.give F x := transpose F (M.w F)

theorem charge_total (M : Matching A) (F : Graph I) :
    (∑ x, M.bill F x) = total F := by
  have eq : (∑ x, M.u F x) = ∑ y, (F.adj y).card * (if M.p y = y then 1 else 0) := by
    rw [← transpose F (fun y => if M.p y = y then 1 else 0)]
    simp [u,loose]
  unfold bill
  rw [sum_add_distrib,eq,← sum_add_distrib]
  refine sum_congr rfl fun i _ => ?_
  split <;> simp

theorem bit_total (M : Matching A) : (∑ i, M.bit i) = M.paired.card := by
  rw [paired,card_filter]
  apply sum_congr rfl
  intro i _
  by_cases h : M.p i = i <;> simp [bit,h]

theorem reindex (M : Matching A) (r : I → ℕ) :
    (∑ x, r (M.p x)) = ∑ x, r x :=
  Equiv.sum_comp (show Equiv.Perm I from ⟨M.p,M.p,M.inv,M.inv⟩) r

/-- 任意最大度至多四的比较子图，边数至多是局部匹配的五倍。 -/
theorem five (C : Compare M F) (d : ∀ i, (F.adj i).card ≤ 4) :
    total F ≤ 5 * M.paired.card := by
  have h := sum_le_sum (s:=univ) (fun x _ => (show
    4*(M.bill F x+M.bill F (M.p x))+M.incoming F x+M.incoming F (M.p x) ≤
      20*(M.bit x+M.bit (M.p x))+M.give F x+M.give F (M.p x) from C.charge d x))
  simp only [sum_add_distrib,← mul_sum] at h
  rw [reindex M (M.bill F),reindex M (M.incoming F),reindex M M.bit,
    reindex M (M.give F),charge_total,bit_total,conservation] at h
  omega

theorem output_five (A F : Graph I) (e : ∀ i, F.adj i ⊆ A.adj i)
    (d : ∀ i, (F.adj i).card ≤ 4) : total F ≤ 5 * (output A).paired.card :=
  five ⟨local_output A,e⟩ d
end Matching

end
end EpsNets3D.Transversals.NetGraph
