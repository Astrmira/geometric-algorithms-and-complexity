module

public import EpsNetsAnalysis.Transversals.Remaining.SparsePages

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {g : ℕ} {S : Finset (CellE g)}

theorem remains (m : S.card < g) (h : crowded S) {u : CellE g} (t : u ∈ S) :
    (∃ i, u = baseRow i (origin g)) ∨ (∃ i, u = hinge g i) := by
  rcases u with y|⟨i,r|⟨⟩⟩
  · exact (page_empty m h none y t).elim
  · by_cases e : r = origin g
    · exact .inl ⟨i,by rw [e];rfl⟩
    exact (page_empty m h (some i) ⟨r,e⟩ t).elim
  exact .inr ⟨i,rfl⟩

theorem base_open (m : S.card < g) (h : crowded S) {a j : Pin}
    (w : openSlot S (baseRow a (origin g)) j) : j=0 := by
  by_contra n
  have v : cell g (baseRow a (origin g)) j = node a (wire g (origin g) j) := by
    simp [baseRow,cell,node,splitCheck,n]
  rcases w with ⟨u,t,ne,b,e⟩|⟨i,e⟩
  · rw [v] at e
    rcases remains m h t with ⟨i,rfl⟩|⟨i,rfl⟩
    · have q : i=a := congrArg Prod.fst (Sum.inr.inj e)
      exact ne (by rw [q])
    have k := (wire_inj (origin g)).ne n

    fin_cases b <;> simp [hinge,cell,node,port,knot,Ne.symm k] at e
  rw [v] at e
  cases e

theorem hinge_only (m : S.card < g) (h : crowded S) {u : CellE g} (t : u ∈ S) :
    ∃ i, u = hinge g i := by
  rcases remains m h t with ⟨i,rfl⟩|l
  · obtain ⟨a,b,n,u,v⟩ := h _ t
    exact (n ((base_open m h u).trans (base_open m h v).symm)).elim
  exact l

theorem hinge_open (m : S.card < g) (h : crowded S) {a j : Pin}
    (w : openSlot S (hinge g a) j) : j=1 := by
  rcases w with ⟨u,t,ne,b,e⟩|⟨i,e⟩
  · obtain ⟨i,rfl⟩ := hinge_only m h t
    have k : i ≠ a := fun q => ne (by rw [q])
    have z := (wire_inj (origin g)).ne k
    fin_cases j <;> fin_cases b <;> simp [hinge,cell,node,port,k,z] at e
  fin_cases j <;> first | rfl | cases e

theorem cell_empty (m : S.card < g) (h : crowded S) : S = ∅ := by
  apply eq_empty_of_forall_notMem
  intro u t
  obtain ⟨i,rfl⟩ := hinge_only m h t
  obtain ⟨a,b,n,v,w⟩ := h _ t
  exact n ((hinge_open m h v).trans (hinge_open m h w).symm)

end
end EpsNets3D.Transversals.LongGap
