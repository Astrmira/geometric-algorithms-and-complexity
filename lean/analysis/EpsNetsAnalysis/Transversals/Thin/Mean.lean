module

public import EpsNetsAnalysis.Transversals.Alteration

@[expose] public section

namespace EpsNets3D.Transversals.Thin
noncomputable section
open scoped Classical
open Finset


open Real
variable {V X : Type} {M : V → X → Prop} {I J A B E H : Finset V}
  {i : V} {x : X} {p s : ℝ} {k n m L : ℕ}

def avg (I : Finset V) (p : ℝ) (f : Finset V → ℝ) :=
  ∑ S ∈ I.powerset, prob I p S * f S

def event (I : Finset V) (p : ℝ) (g : Finset V → Prop) :=
  avg I p (fun S => if g S then 1 else 0)

theorem fprod (I : Finset V) (p : ℝ) (f g : V → ℝ) :
    avg I p (fun S => (∏ i ∈ S, f i) * ∏ i ∈ I \ S, g i) =
      ∏ i ∈ I, (p*f i+(1-p)*g i) := by
  rw [prod_add]
  refine sum_congr rfl fun S _ => ?_
  rw [prob,prod_mul_distrib,prod_mul_distrib,prod_const,prod_const]
  ring

theorem avg_mono (l : 0 ≤ p) (u : p ≤ 1) {f g : Finset V → ℝ}
    (b : ∀ S ⊆ I, f S ≤ g S) : avg I p f ≤ avg I p g := by
  apply sum_le_sum
  intro S e
  apply mul_le_mul_of_nonneg_left (b S (mem_powerset.mp e))
  exact mul_nonneg (pow_nonneg l _) (pow_nonneg (sub_nonneg.mpr u) _)

theorem avg_size (I : Finset V) (p : ℝ) : avg I p (fun S => S.card) = I.card*p := by
  have e := expected_count I p I (fun x => {x}) (fun _ h => singleton_subset_iff.mpr h)
  refine Eq.trans (b := ∑ S ∈ I.powerset, prob I p S *
    ((I.filter fun x => ({x} : Finset V) ⊆ S).card : ℝ)) ?_ (by simpa using e)
  refine sum_congr rfl fun S hs => ?_
  have eq : (I.filter fun x => ({x} : Finset V) ⊆ S) = S := by
    ext x
    simp only [mem_filter,singleton_subset_iff]
    exact ⟨And.right,fun h => ⟨mem_powerset.mp hs h,h⟩⟩
  rw [eq]

theorem avg_count {Y : Type} (I : Finset V) (p : ℝ) (U : Finset Y)
    (G : Y → Finset V → Prop) :
    avg I p (fun S => ((U.filter fun y => G y S).card : ℝ)) =
      ∑ y ∈ U, event I p (G y) := by
  have e (S : Finset V) : ((U.filter fun y => G y S).card : ℝ) =
      ∑ y ∈ U, if G y S then (1:ℝ) else 0 := by simp
  unfold avg
  simp_rw [e,mul_sum]
  rw [sum_comm]
  rfl

theorem avg_mul (I : Finset V) (p a : ℝ) (f : Finset V → ℝ) :
    avg I p (fun S => a*f S) = a*avg I p f := by
  unfold avg
  rw [mul_sum]
  exact sum_congr rfl fun _ _ => by ring

theorem avg_add (I : Finset V) (p : ℝ) (f g : Finset V → ℝ) :
    avg I p (fun S => f S + g S) = avg I p f + avg I p g := by
  simp [avg,mul_add,sum_add_distrib]

theorem exists_le (I : Finset V) (l : 0 ≤ p) (u : p ≤ 1) (f : Finset V → ℝ) :
    ∃ S ⊆ I, f S ≤ avg I p f := by
  obtain ⟨S,q,h⟩ := exists_min_image I.powerset f ⟨∅,mem_powerset.mpr (empty_subset _)⟩
  refine ⟨S,mem_powerset.mp q,?_⟩
  have r : avg I p (fun _ => f S) = f S := by rw [avg,←sum_mul,prob_sum,one_mul]
  exact r.ge.trans (avg_mono l u fun _ t => h _ (mem_powerset.mpr t))

end
end EpsNets3D.Transversals.Thin
