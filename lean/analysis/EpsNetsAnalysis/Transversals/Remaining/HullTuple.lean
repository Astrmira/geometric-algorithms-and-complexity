module

public import EpsNetsAnalysis.Transversals.Remaining.RecordSample
public import EpsNetsAnalysis.Transversals.Probability.Product

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal

variable {I J : Type} {m : ℕ} {R : I → J → Prop} {S : Finset I}

def support {A : Type} [Fintype A] (x : A → I) : Finset I := univ.image x
def without (x : Fin (m+1) → I) (k : Fin (m+1)) := support (x ∘ k.succAbove)

theorem seen {A : Type} [Fintype A] {x : A → I} {i : I} :
    i ∈ support x ↔ ∃ j, x j = i := by simp [support]

theorem survives {x : Fin (m+1) → I} {k : Fin (m+1)} {i : I} :
    i ∈ without x k ↔ ∃ j, j ≠ k ∧ x j = i := by
  rw [without,seen]
  constructor
  · rintro ⟨j,rfl⟩
    exact ⟨_,k.succAbove_ne j,rfl⟩
  · rintro ⟨j,h,rfl⟩
    obtain ⟨a,rfl⟩ := Fin.exists_succAbove_eq h
    exact ⟨a,rfl⟩

theorem reinsert (x : Fin (m+1) → I) (k : Fin (m+1)) :
    insert (x k) (without x k) = support x := by
  ext i
  rw [mem_insert,survives,seen]
  constructor
  · rintro (rfl|⟨j,_,rfl⟩)
    · exact ⟨_,rfl⟩
    · exact ⟨_,rfl⟩
  · rintro ⟨j,rfl⟩
    by_cases h : j = k
    · exact .inl (congrArg x h)
    exact .inr ⟨j,h,rfl⟩

theorem drop_le (x : Fin (m+1) → I) (k : Fin (m+1)) : without x k ⊆ support x := by
  rw [← reinsert x k]
  exact subset_insert _ _

variable [Fintype I]

def draws (p : Law I) (m : ℕ) : Law (Fin m → I) := product (fun _ => p)

theorem marginal (p : Law I) (k : Fin (m+1)) (g : I → (Fin m → I) → ℝ) :
    (draws p (m+1)).avg (fun x => g (x k) (x ∘ k.succAbove)) =
      (draws p m).avg (fun y => p.avg (fun i => g i y)) := by
  let e : (I × (Fin m → I)) ≃ (Fin (m+1) → I) := Fin.insertNthEquiv (fun _ => I) k
  unfold Law.avg
  rw [← e.sum_comp]
  rw [Fintype.sum_prod_type,sum_comm]
  refine sum_congr rfl fun y _ => ?_
  rw [mul_sum]
  refine sum_congr rfl fun i _ => ?_
  have a : e (i,y) k = i := Fin.insertNth_apply_same (α:=fun _ => I) k i y
  have b : e (i,y) ∘ k.succAbove = y := funext (Fin.insertNth_apply_succAbove (α:=fun _ => I) k i y)
  change (∏ j, p.mass (e (i,y) j))*g (e (i,y) k) (e (i,y) ∘ k.succAbove) = (∏ j, p.mass (y j))*(p.mass i*g i y)
  rw [Fin.prod_univ_succAbove _ k,a,b]
  simp only [show ∀ j, e (i,y) (k.succAbove j) = y j from congrFun b]
  ring

end
end EpsNets3D.Transversals.Records
