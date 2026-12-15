module

public import EpsNetsAnalysis.Transversals.Grid.Fixed

@[expose] public section

namespace EpsNets3D.Transversals.Multi
noncomputable section
open scoped Classical
open Finset

open Real
variable {Ω : Type} [Nonempty Ω] {N k r n : ℕ} {η q : ℝ} {I G : Finset ℕ} {A : Finset Ω} {f : Ω → ℕ → ℕ}


/-- 同一输入规模的允许样本可以是无限族。只在所考察的门槛上要求反单调。 -/
structure Family (N : ℕ) (I : Finset ℕ) (f : Ω → ℕ → ℕ) : Prop where
  pos : 0 < N
  bound : ∀ x,∀ r ∈ I,f x r ≤ N
  dec : ∀ x, ∀ r ∈ I,∀ s ∈ I, r ≤ s → f x s ≤ f x r

def peak (f : Ω → ℕ → ℕ) (r : ℕ) : ℕ := sSup (Set.range fun x => f x r)
def total (f : Ω → ℕ → ℕ) (I : Finset ℕ) : ℕ := sSup (Set.range fun x => ∑ r ∈ I, f x r)
def U (N : ℕ) (I : Finset ℕ) (f : Ω → ℕ → ℕ) := (∑ r ∈ I, (peak f r:ℝ))/N
def V (N : ℕ) (I : Finset ℕ) (f : Ω → ℕ → ℕ) := (total f I:ℝ)/N

def Succeeds (f : Ω → ℕ → ℕ) (η : ℝ) (A : Finset Ω) (G : Finset ℕ) :=
  ∀ r ∈ G, ∃ x ∈ A, η*(peak f r:ℝ) ≤ f x r

def needed (I : Finset ℕ) (f : Ω → ℕ → ℕ) (η : ℝ) :=
  sInf {k | ∃ A : Finset Ω,Succeeds f η A I ∧ A.card=k}

omit [Nonempty Ω] in
theorem Family.bounded (h : Family N I f) (v : r ∈ I) :
    BddAbove (Set.range fun x => f x r) := by
  refine ⟨N,?_⟩
  rintro _ ⟨x,rfl⟩
  exact h.bound x r v

theorem Family.hit (h : Family N I f) (v : r ∈ I) : ∃ x, f x r=peak f r :=
  Nat.sSup_mem (Set.range_nonempty _) (h.bounded v)

theorem Family.peak_le (h : Family N I f) (v : r ∈ I) : peak f r ≤ N := by
  obtain ⟨x,e⟩ := h.hit v
  exact e.ge.trans (h.bound x r v)

omit [Nonempty Ω] in
theorem Family.total_bounded (h : Family N I f) :
    BddAbove (Set.range fun x => ∑ r ∈ I,f x r) := by
  refine ⟨∑ _ ∈ I,N,?_⟩
  rintro _ ⟨x,rfl⟩
  exact sum_le_sum (h.bound x)

theorem Family.realize (h : Family N I f) : ∃ x, (∑ r ∈ I,f x r) = total f I :=
  Nat.sSup_mem (Set.range_nonempty _) h.total_bounded

omit [Nonempty Ω] in
theorem Family.partial (h : Family N I f) (g : G ⊆ I) (x : Ω) :
    (∑ r ∈ G, (f x r:ℝ)) ≤ total f I := by
  rw [←Nat.cast_sum]
  apply Nat.cast_le.mpr
  exact (sum_le_sum_of_subset g).trans (le_csSup h.total_bounded ⟨x,rfl⟩)

omit [Nonempty Ω] in
theorem Family.weighted (h : Family N I f) (g : G ⊆ I) (u : Succeeds f η A G) :
    η * (∑ r ∈ G, (peak f r:ℝ)) ≤ A.card*(total f I:ℝ) := by
  rw [mul_sum]
  calc
    _ ≤ ∑ r ∈ G,∑ x ∈ A,(f x r:ℝ) := by
      apply sum_le_sum
      intro r v
      obtain ⟨x,w,p⟩ := u r v
      exact p.trans (single_le_sum (f:=fun x => (f x r:ℝ)) (fun _ _ => Nat.cast_nonneg _) w)
    _ ≤ _ := by
      rw [sum_comm]
      apply (sum_le_sum (s:=A) fun x _ => h.partial g x).trans
      rw [sum_const,nsmul_eq_mul]


end
end EpsNets3D.Transversals.Multi
