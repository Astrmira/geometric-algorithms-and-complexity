module

public import EpsNetsAnalysis.Transversals.Remaining.Marking

@[expose] public section
namespace EpsNets3D.Transversals.Ternary
open Finset

private def reverseOrder : D × D × D ≃ Row where
  toFun p := row p.2.2 p.2.1 p.1
  invFun f := (f 2,f 1,f 0)
  left_inv _ := rfl
  right_inv _ := by funext i; fin_cases i <;> rfl

private def cyclicOrder : D × D × D ≃ Row where
  toFun p := row p.2.1 p.2.2 p.1
  invFun f := (f 2,f 0,f 1)
  left_inv _ := rfl
  right_inv _ := by funext i; fin_cases i <;> rfl

private def directOrder : D × D × D ≃ Row where
  toFun p := row p.1 p.2.1 p.2.2
  invFun f := (f 0,f 1,f 2)
  left_inv _ := rfl
  right_inv _ := by funext i; fin_cases i <;> rfl

theorem total (U : Pattern) : nfree U = ∑ i, bit (U i) := by
  let num (h : Fin 5) (r : Row) := bit (U (h,r))
  have plane (eq : D × D × D ≃ Row) (h : Fin 5) :
      (∑ r, num h r) = ∑ i, ∑ j, ∑ k, num h (eq (i,j,k)) := by
    rw [← eq.sum_comp (num h)]
    simp only [Fintype.sum_prod_type]
  change nfree U = ∑ i : Fin 5 × Row, num i.1 i.2
  rw [Fintype.sum_prod_type, Fin.sum_univ_five]
  rw [plane reverseOrder 0,plane reverseOrder 1,plane cyclicOrder 2,
    plane directOrder 3,plane directOrder 4]
  simp only [nfree,freeCount,center,area,score,sum_add_distrib]
  rw [add_assoc _ (∑ i, ∑ j, ∑ k, num 3 (directOrder (i,j,k)))
    (∑ i, ∑ j, ∑ k, num 4 (directOrder (i,j,k))),add_comm (∑ i, ∑ j, ∑ k, num 3 (directOrder (i,j,k)))
    (∑ i, ∑ j, ∑ k, num 4 (directOrder (i,j,k)))]; rfl

theorem complement (U : Pattern) : nfree U + (marked U).card = 135 := by
  have one (i : Label) : bit (U i) + (if U i = false then 1 else 0) = 1 := by
    cases U i <;> decide
  rw [total,marked,card_filter,← sum_add_distrib]
  simp only [one,sum_const,card_univ,PrefixTable.sizes,smul_eq_mul,mul_one]
  rfl

-- 位为一表示未选，编号为 27h + 9x + 3y + z。
def candidate (i : Label) : Bool :=
  (11710875646567779173748170984371140516416 : ℕ).testBit
    (27*i.1.val+9*(i.2 0).val+3*(i.2 1).val+(i.2 2).val)

set_option maxRecDepth 8192
set_option maxHeartbeats 3000000

theorem attained : Allowed candidate ∧ nfree candidate = 74 := by
  constructor
  · apply (test_iff _ _ _ _ _).mp
    decide +kernel
  · simp only [nfree,freeCount,area,score,center,Fin.sum_univ_three]
    decide +kernel

/-- 同时对原始 6561 个查询进行测试，包含所有多于三点的迹。 -/
theorem optimum :
    (∃ S, Hits S ∧ S.card = 61) ∧ ∀ S, Hits S → 61 ≤ S.card := by
  constructor
  · refine ⟨marked candidate,(hits_iff _).mpr attained.1,?_⟩
    have h := complement candidate
    rw [attained.2] at h
    omega
  · intro S h
    have c := complement (omitted S)
    rw [recover] at c
    have h' := (hits_iff (omitted S)).mp (by rwa [recover])
    have lim : nfree (omitted S) ≤ 74 := at_most _ _ _ _ _ h'
    omega

end EpsNets3D.Transversals.Ternary
