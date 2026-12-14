module

public import EpsNetsAnalysis.Transversals.Remaining.BandDensity

@[expose] public section
namespace EpsNets3D.Transversals.Bands
open Finset Filter Topology
open scoped Classical
noncomputable section

variable {M t r : ℕ}
def tau (M t r : ℕ) := 2*M-2 + if r=t then 1 else 0

variable [NeZero M] [NeZero t] {F : Index M t → Pt}

theorem Board.lower (p : Board F) (ht : 3 ≤ t) (hi : r ≤ 2*t-2)
    {N : Finset (Index M t)} (n : Hitting F r N) : tau M t r ≤ #N := by
  have h : ∃ i : Fin M, ∀ j, j ≠ i → 2 ≤ #(marks N j) := by
    by_cases k : ∃ i, #(marks N i) ≤ 1
    · obtain ⟨i,f⟩ := k
      exact ⟨i,fun j e => by
        by_contra! w
        exact p.sparse n ht hi e.symm f (by omega)⟩
    exact ⟨0,fun j _ => by have u : ¬ #(marks N j) ≤ 1 := fun a => k ⟨j,a⟩;omega⟩
  obtain ⟨i,b⟩ := h
  have u : ∑ _j ∈ univ.erase i, 2 ≤ ∑ j ∈ univ.erase i, #(marks N j) :=
    sum_le_sum fun j e => b j (mem_erase.mp e).1
  simp [card_erase_of_mem] at u
  have e := sum_erase_add univ (fun j => #(marks N j)) (mem_univ i)
  rw [marks_total] at e
  unfold tau
  split
  · next x => subst r;have := p.some_mark n i;omega
  · omega

def ends (M t : ℕ) [NeZero M] [NeZero t] : Finset (Index M t) :=
  (univ.erase (lastC M)) ×ˢ {0,lastC t}

def select (M t r : ℕ) [NeZero M] [NeZero t] : Finset (Index M t) :=
  if r=t then insert (lastC M,0) (ends M t) else ends M t

theorem select_card (M t r : ℕ) [NeZero M] [NeZero t] (ht : 3 ≤ t) :
    #(select M t r) = tau M t r := by
  have lb : (0:Fin t) ≠ lastC t := by
    intro p;have h : 0 = t-1 := congrArg Fin.val p;omega
  have u : #(ends M t) = (M-1)*2 := by
    simp [ends,card_erase_of_mem,lb]
  have b : (lastC M,0) ∉ ends M t := by simp [ends]
  unfold select tau
  split
  · rw [card_insert_of_notMem b,u];omega
  · rw [u];omega

theorem in_select {i : Fin M} {a : Fin t} (p : i ≠ lastC M) (c : a=0 ∨ a=lastC t) :
    (i,a) ∈ select M t r := by
  have u : (i,a) ∈ ends M t := by simp [ends,p,c]
  unfold select;split
  · exact mem_insert_of_mem u
  · exact u

theorem in_zero (i : Fin M) : (i,0) ∈ select M t t := by
  by_cases i0 : i = lastC M
  · simp [select,i0]
  exact in_select i0 (.inl rfl)

theorem Board.upper (p : Board F) (lo : t ≤ r) : Hitting F r (select M t r) := by
  intro B b
  by_contra! n
  have q : Quiet F B := by
    intro i e
    exact ⟨mt in_hits.mpr (n (i,0) (in_select e (.inl rfl))),
      mt in_hits.mpr (n (i,lastC t) (in_select e (.inr rfl)))⟩
  obtain ⟨x,hx⟩ := card_pos.mp ((NeZero.pos t).trans_le (lo.trans b))
  have s : hits F B ⊆ strip x.1 univ := by
    intro y hy
    exact in_strip.mpr ⟨p.shield B q y x (in_hits.mp hy) (in_hits.mp hx),mem_univ _⟩
  have z : #(strip x.1 (univ : Finset (Fin t))) = t := by simp
  have f := card_le_card s
  have w : hits F B = strip x.1 univ := eq_of_subset_of_card_le s (by omega)
  have e : r = t := by omega
  subst r
  exact n (x.1,0) (in_zero x.1) (by rw [w];simp)

end
end EpsNets3D.Transversals.Bands
