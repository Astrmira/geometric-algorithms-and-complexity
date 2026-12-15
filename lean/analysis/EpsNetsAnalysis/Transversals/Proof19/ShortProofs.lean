module

public import EpsNetsAnalysis.Transversals.Proof19.Cancellation

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Code
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I J F : Type} [Fintype I] [Field F] [Fintype F]
  {S T : Finset I} {i j : I} {a b c : I → F} {d t τ : ℕ}
  {f g : Act I} {D : (I → F) → ℝ}
  {l : Option F ↪ I} {H : J → Option F ↪ I} {e : J} {A B : Finset J}

/-- 任意不超过两倍预算的行的并足够大。四倍写法保留整数舍入。 -/
def Expands (H : J → Option F ↪ I) (τ : ℕ) :=
  ∀ A : Finset J, A.card ≤ 2*τ →
    4*(Fintype.card F+1)*A.card ≤ 4*(scope H A).card + 5*A.card

def Der (H : J → Option F ↪ I) (τ : ℕ) (a : I → F) :=
  ∃ (A : Finset J) (x : J → I → F), A.card ≤ τ ∧
    (∀ e ∈ A, Dual (H e) (x e)) ∧ ∑ e ∈ A, x e = a

omit [Fintype I] in
theorem zero_der (H : J → Option F ↪ I) (τ : ℕ) : Der H τ 0 :=
  ⟨∅,fun _ => 0,by simp⟩

omit [Fintype I] in
theorem Der.mono (h : Der H t a) (r : t ≤ τ) : Der H τ a := by
  obtain ⟨A,x,k,p,u⟩ := h
  exact ⟨A,x,k.trans r,p,u⟩

omit [Fintype I] in
theorem one_der (p : Dual (H e) a) (h : 1 ≤ τ) : Der H τ a :=
  ⟨{e},fun _ => a,by simpa using h,by simpa using p,by simp⟩

omit [Fintype I] in
theorem Der.neg (h : Der H τ a) : Der H τ (-a) := by
  obtain ⟨A,x,u,p,rfl⟩ := h
  exact ⟨A,fun e => -x e,u,fun e r => (p e r).neg,by rw [sum_neg_distrib]⟩

omit [Fintype I] in
theorem Der.add (p : Der H τ a) (q : Der H τ b) : Der H (2*τ) (a+b) := by
  obtain ⟨A,x,u,r,rfl⟩ := p
  obtain ⟨B,y,v,t,rfl⟩ := q
  let z := fun e => (if e ∈ A then x e else 0) + (if e ∈ B then y e else 0)
  refine ⟨A∪B,z,(card_union_le ..).trans (by omega),fun e _ => Dual.add ?_ ?_,?_⟩
  · by_cases h : e ∈ A
    · simpa [h] using r e h
    simpa [h] using dual_zero (H e)
  · by_cases h : e ∈ B
    · simpa [h] using t e h
    simpa [h] using dual_zero (H e)
  have g : (A∪B).filter (· ∈ A) = A := by ext;simp
  have h : (A∪B).filter (· ∈ B) = B := by ext;simp
  simp only [z,sum_add_distrib,←sum_filter,g,h]

omit [Fintype I] in
theorem active (h : Der H τ a) : ∃ (A : Finset J) (x : J → I → F),
    A.card ≤ τ ∧ (∀ e ∈ A, Dual (H e) (x e)) ∧
      (∀ e ∈ A, x e ≠ 0) ∧ ∑ e ∈ A, x e = a := by
  obtain ⟨A,x,u,r,rfl⟩ := h
  refine ⟨A.filter (fun e => x e ≠ 0),x,(card_filter_le ..).trans u,
    fun e t => r e (mem_filter.mp t).1, fun e t => (mem_filter.mp t).2,?_⟩
  apply sum_subset (filter_subset ..)
  intro e t z
  by_contra p;exact z (mem_filter.mpr ⟨t,p⟩)

end
end EpsNets3D.Transversals.Hard.Code
